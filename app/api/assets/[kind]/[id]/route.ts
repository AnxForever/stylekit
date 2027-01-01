import { NextResponse } from "next/server";
import { getPublicAsset, isAssetKind } from "@/lib/assets";
import { getTemplateProject, type TemplateProject, type TemplateProjectManifest } from "@/lib/templates/project";

export const runtime = "nodejs";

const HEADERS = { "Cache-Control": "public, max-age=60, s-maxage=300" };
const MAX_FILE_PATH_LENGTH = 500;
const MAX_FILE_CHUNK_LENGTH = 20_000;
const DEFAULT_FILE_CHUNK_LENGTH = 12_000;
const MAX_FILE_SUGGESTIONS = 20;

function integer(value: string | null, fallback: number, min: number, max: number): number | null {
  if (value === null) return fallback;
  if (!/^\d+$/.test(value)) return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed >= min && parsed <= max ? parsed : null;
}

function isSafeTemplateFilePath(value: string): boolean {
  return value.length > 0 && value.length <= MAX_FILE_PATH_LENGTH &&
    !value.startsWith("/") && !/^[A-Za-z]:/.test(value) && !value.includes("\\") && !value.includes("\0") &&
    value.split("/").every((segment) => segment !== "" && segment !== "." && segment !== "..");
}

function isHighSurrogate(value: number): boolean {
  return value >= 0xd800 && value <= 0xdbff;
}

function isLowSurrogate(value: number): boolean {
  return value >= 0xdc00 && value <= 0xdfff;
}

function isManifest(project: TemplateProject | TemplateProjectManifest): project is TemplateProjectManifest {
  return Array.isArray(project.files);
}

let cachedProductionTemplate: { id: string; project: Promise<TemplateProject | null> } | null = null;

function getTemplateProjectForRequest(id: string): Promise<TemplateProject | null> {
  if (process.env.NODE_ENV !== "production") return getTemplateProject(id);
  if (cachedProductionTemplate?.id === id) return cachedProductionTemplate.project;

  const entry = { id, project: getTemplateProject(id) };
  cachedProductionTemplate = entry;
  void entry.project.then((project) => {
    if (!project && cachedProductionTemplate === entry) cachedProductionTemplate = null;
  });
  return entry.project;
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ kind: string; id: string }> }
) {
  const { kind, id } = await params;
  if (!isAssetKind(kind) || !/^[a-z0-9][a-z0-9-]{0,127}$/.test(id)) {
    return NextResponse.json({ error: "Invalid asset kind or id" }, { status: 400 });
  }
  const query = new URL(request.url).searchParams;
  const listValues = query.getAll("listFiles");
  if (listValues.length > 1 || listValues.some((value) => value !== "true" && value !== "false")) {
    return NextResponse.json({ error: "listFiles must be a single boolean" }, { status: 400 });
  }
  const listFiles = listValues[0] === "true";
  if (listFiles && (kind !== "template" || query.has("file") || query.has("offset") || query.has("limit"))) {
    return NextResponse.json({ error: "Use listFiles=true on a template without file, offset or limit" }, { status: 400 });
  }
  const fileValues = query.getAll("file");
  const hasFile = fileValues.length === 1;
  if (fileValues.length > 1) {
    return NextResponse.json({ error: "Provide one file path" }, { status: 400 });
  }
  const file = hasFile ? fileValues[0] : undefined;
  if (file !== undefined && (kind !== "template" || !isSafeTemplateFilePath(file))) {
    return NextResponse.json({ error: "A template file must use a safe project-relative path" }, { status: 400 });
  }
  if (file === undefined && (query.has("offset") || query.has("limit"))) {
    return NextResponse.json({ error: "offset and limit require a file path" }, { status: 400 });
  }
  const offsetValues = query.getAll("offset");
  const limitValues = query.getAll("limit");
  if (offsetValues.length > 1 || limitValues.length > 1) {
    return NextResponse.json({ error: "Provide one offset and one limit" }, { status: 400 });
  }
  const offset = integer(query.get("offset"), 0, 0, Number.MAX_SAFE_INTEGER);
  const limit = integer(query.get("limit"), DEFAULT_FILE_CHUNK_LENGTH, 4, MAX_FILE_CHUNK_LENGTH);
  if (offset === null || limit === null || limit % 4 !== 0) {
    return NextResponse.json({ error: "Use offset >= 0 and a limit from 4 to 20,000 in multiples of four" }, { status: 400 });
  }
  const asset = getPublicAsset(kind, id);
  if (!asset) {
    return NextResponse.json({ error: "Asset not found" }, { status: 404 });
  }
  if ((listFiles || file !== undefined) && asset.metadata.availability !== "remote") {
    return NextResponse.json({ error: "This template does not expose bundled project files" }, { status: 400 });
  }
  if (kind === "template" && asset.metadata.availability === "remote") {
    try {
      const project = listFiles
        ? await getTemplateProject(id, { listFiles: true })
        : await getTemplateProjectForRequest(id);
      if (!project || listFiles !== isManifest(project)) {
        return NextResponse.json({ error: "Template source unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
      }
      const catalogData = asset.data && typeof asset.data === "object" && !Array.isArray(asset.data) ? asset.data : {};
      const dependencies = Object.entries(project.dependencies).map(([name, version]) => `${name}@${version}`);
      if (isManifest(project)) {
        return NextResponse.json({
          ...asset,
          data: {
            ...catalogData,
            sourceFilesIncluded: false,
            files: project.files,
            totalFiles: project.files.length,
            dependencies: project.dependencies,
            devDependencies: project.devDependencies,
          },
          dependencies,
        }, { headers: HEADERS });
      }
      if (file !== undefined) {
        if (!Object.hasOwn(project.files, file)) {
          const paths = Object.keys(project.files);
          const binaryFiles = new Set(project.binaryFiles);
          return NextResponse.json({
            ...asset,
            data: {
              ...catalogData,
              sourceFilesIncluded: false,
              fileSelection: { path: file, available: false, offset: 0, limit, totalLength: 0, nextOffset: null, hasMore: false, encoding: null },
              selectedFile: null,
              totalFiles: paths.length,
              files: paths.slice(0, MAX_FILE_SUGGESTIONS).map((path) => {
                const binary = binaryFiles.has(path);
                return { path, size: Buffer.byteLength(project.files[path], binary ? "base64" : "utf8"), binary };
              }),
            },
            dependencies,
          }, { headers: HEADERS });
        }

        const content = project.files[file];
        const binary = project.binaryFiles.includes(file);
        if (binary && offset % 4 !== 0) {
          return NextResponse.json({ error: "Base64 file offsets must be multiples of four" }, { status: 400 });
        }
        const start = Math.min(offset, content.length);
        let end = Math.min(content.length, start + limit);
        if (!binary && end < content.length && end > start &&
            isHighSurrogate(content.charCodeAt(end - 1)) && isLowSurrogate(content.charCodeAt(end))) {
          end += 1;
        }
        const encoding = binary ? "base64" : "utf-8";
        const chunk = content.slice(start, end);
        const hasMore = end < content.length;
        return NextResponse.json({
          ...asset,
          data: {
            ...catalogData,
            sourceFilesIncluded: false,
            fileSelection: {
              path: file,
              available: true,
              offset: start,
              limit,
              totalLength: content.length,
              nextOffset: hasMore ? end : null,
              hasMore,
              encoding,
            },
            selectedFile: { path: file, encoding, content: chunk },
            totalFiles: Object.keys(project.files).length,
          },
          dependencies,
        }, { headers: HEADERS });
      }
      return NextResponse.json({
        ...asset,
        data: {
          ...catalogData,
          sourceFilesIncluded: true,
          files: project.files,
          binaryFiles: project.binaryFiles,
          fileEncoding: "UTF-8 text; paths listed in binaryFiles contain base64",
          license: project.license,
          dependencies: project.dependencies,
          devDependencies: project.devDependencies,
        },
        dependencies,
      }, { headers: HEADERS });
    } catch {
      return NextResponse.json({ error: "Template source unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
    }
  }
  return NextResponse.json(asset, { headers: HEADERS });
}

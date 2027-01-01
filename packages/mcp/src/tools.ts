/** Registers all StyleKit MCP tools on a server instance. */

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import {
  buildDesignPrompt,
  DESIGN_FOCUS,
  searchStylesLive,
  getStyleDetailLive,
  getTokensLive,
  getImplementationBriefLive,
  getComponentRecipeLive,
  ASSET_KINDS,
  listPublicAssetsLive,
  getPublicAssetLive,
  lintCodeWithRules,
  rulesFromBrief,
  SITE_URL,
  type AssetKind,
  type PublicAssetDetail,
  type StyleCategory,
  type StyleLintComponent,
} from "./data.js";
import type { RemoteOptions } from "stylekit-core/discovery";
import { CHARACTER_LIMIT, toolResult, errorResult } from "./format.js";

const READ_ONLY = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: true,
} as const;

const CATEGORIES = ["modern", "retro", "minimal", "expressive"] as const;

const RANKING_LABEL = {
  exact: "exact slug/name match prioritized",
  hybrid: "hybrid search (BM25 + vector + RRF)",
  keyword: "keyword search (vector path unavailable)",
  local: "local scorer",
} as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function publicApiUrl(baseUrl: string | undefined, path: string): string | null {
  try {
    const configuredBase = baseUrl === undefined ? SITE_URL : baseUrl.trim();
    if (!configuredBase) return null;
    const url = new URL(configuredBase);
    if ((url.protocol !== "http:" && url.protocol !== "https:") || url.username || url.password || url.search || url.hash) {
      return null;
    }
    return `${url.toString().replace(/\/+$/, "")}${path}`;
  } catch {
    return null;
  }
}

// Shared output shapes (so clients get typed structuredContent).
const SOURCE = z.enum(["live", "bundled"]);
const SOURCED_SHAPE = {
  source: SOURCE,
  origin: SOURCE.describe("Deprecated alias of source"),
  fallbackReason: z.string().optional(),
} as const;

function provenanceFields({ origin, fallbackReason }: { origin: "live" | "bundled"; fallbackReason?: string }) {
  return { source: origin, origin, ...(fallbackReason ? { fallbackReason } : {}) };
}

const PAGE_SHAPE = {
  hasMore: z.boolean(),
  nextOffset: z.number().int().nonnegative().optional(),
} as const;

function pagination(offset: number, count: number, more: boolean) {
  return more && count > 0 ? { hasMore: true, nextOffset: offset + count } : { hasMore: false };
}

const SUMMARY_SHAPE = {
  slug: z.string(),
  name: z.string(),
  nameEn: z.string(),
  category: z.string(),
  tags: z.array(z.string()),
  description: z.string(),
} as const;

const DETAIL_SHAPE = {
  ...SUMMARY_SHAPE,
  philosophy: z.string(),
  colors: z.object({
    primary: z.string(),
    secondary: z.string(),
    accent: z.array(z.string()),
  }),
  doList: z.array(z.string()),
  dontList: z.array(z.string()),
  keywords: z.array(z.string()),
  hasTokens: z.boolean(),
  hasRecipes: z.boolean(),
  recipeIds: z.array(z.string()),
  shadcnInstall: z.string(),
  url: z.string(),
  quality: z.object({
    tier: z.enum(["curated", "baseline"]),
    capabilities: z.object({
      tokens: z.enum(["complete", "partial", "fallback", "missing"]),
      recipes: z.enum(["complete", "partial", "fallback", "missing"]),
      componentCode: z.enum(["complete", "partial", "fallback", "missing"]),
      variants: z.enum(["complete", "partial", "fallback", "missing"]),
      readiness: z.enum(["curated", "fallback"]),
      darkMode: z.enum(["complete", "partial", "fallback", "missing"]),
      accessibility: z.enum(["scored", "unavailable"]),
    }),
    accessibilityScore: z.number().nullable(),
    flags: z.array(z.string()),
  }),
  ...SOURCED_SHAPE,
} as const;

const STYLE_TOKENS_SHAPE = z.object({
  border: z.object({
    width: z.string(),
    color: z.string(),
    radius: z.string(),
    style: z.string().optional(),
  }),
  shadow: z.object({
    sm: z.string(),
    md: z.string(),
    lg: z.string(),
    none: z.string(),
    hover: z.string(),
    focus: z.string(),
    colored: z.record(z.string(), z.string()).optional(),
  }),
  interaction: z.object({
    hoverScale: z.string().optional(),
    hoverTranslate: z.string().optional(),
    hoverOpacity: z.string().optional(),
    transition: z.string(),
    active: z.string().optional(),
  }),
  typography: z.object({
    heading: z.string(),
    subtitle: z.string().optional(),
    body: z.string(),
    mono: z.string().optional(),
    sizes: z.object({
      hero: z.string(),
      h1: z.string(),
      h2: z.string(),
      h3: z.string(),
      body: z.string(),
      small: z.string(),
    }),
    neonStroke: z.record(z.string(), z.unknown()).optional(),
  }),
  spacing: z.object({
    section: z.string(),
    container: z.string(),
    card: z.string(),
    gap: z.object({ sm: z.string(), md: z.string(), lg: z.string() }),
  }),
  colors: z.object({
    background: z.object({
      primary: z.string(),
      secondary: z.string(),
      accent: z.array(z.string()),
    }),
    text: z.object({
      primary: z.string(),
      secondary: z.string(),
      muted: z.string(),
    }),
    button: z.object({
      primary: z.string(),
      secondary: z.string(),
      danger: z.string().optional(),
    }),
  }),
  forbidden: z.object({
    classes: z.array(z.string()),
    patterns: z.array(z.string()),
    reasons: z.record(z.string(), z.string()),
  }),
  // StyleTokens.required also carries any other recipe id (nav, badge, heading,
  // style-specific components), so the schema must not reject extra keys.
  required: z.object({
    button: z.array(z.string()),
    card: z.array(z.string()),
    input: z.array(z.string()),
  }).catchall(z.array(z.string())),
});

function unknownSlug(slug: string) {
  return errorResult(
    `Unknown style "${slug}". Use stylekit_search_styles to find a valid slug (e.g. "glassmorphism", "neo-brutalist").`,
  );
}

type SourceIssue = {
  failureKind?: "not-found" | "unavailable" | "unsupported";
  fallbackReason?: string;
};

function sourceUnavailable(subject: string, source: SourceIssue) {
  const reason = source.fallbackReason ? ` StyleKit reported: ${source.fallbackReason}.` : "";
  return errorResult(`StyleKit source is unavailable; ${subject} could not be confirmed.${reason} Try again when the live source is available.`);
}

function styleLookupFailure(slug: string, source: SourceIssue) {
  return source.failureKind === "not-found"
    ? unknownSlug(slug)
    : sourceUnavailable(`Style "${slug}"`, source);
}

const ASSET_AVAILABILITY = ["bundled", "remote", "external", "restricted"] as const;
const ASSET_CONTENT_LEVEL = ["source", "metadata", "remote", "restricted"] as const;

const ASSET_LICENSE_SHAPE = z.object({
  name: z.string(),
  url: z.string().optional(),
  notes: z.string().optional(),
});

const ASSET_ATTRIBUTION_SHAPE = z.object({
  source: z.string(),
  author: z.string().optional(),
  license: z.string().optional(),
  url: z.string().optional(),
});

const LOCALIZED_REFERENCE_TEXT = z.object({ en: z.string(), zh: z.string() });
const ASSET_REFERENCE_SHAPE = z.object({
  category: z.string().optional(),
  platforms: z.array(z.string()).optional(),
  scenarios: z.array(z.string()).optional(),
  summary: LOCALIZED_REFERENCE_TEXT.optional(),
  bestFor: LOCALIZED_REFERENCE_TEXT.optional(),
  caution: LOCALIZED_REFERENCE_TEXT.optional(),
  components: z.array(LOCALIZED_REFERENCE_TEXT).optional(),
  checkedAt: z.string().optional(),
  repositoryUrl: z.string().optional(),
  demoUrl: z.string().optional(),
  previewImage: z.string().optional(),
  licenseUrl: z.string().optional(),
});

const ASSET_SUMMARY_SHAPE = z.object({
  id: z.string(),
  kind: z.enum(ASSET_KINDS),
  name: z.string(),
  nameZh: z.string().optional(),
  description: z.string(),
  tags: z.array(z.string()),
  availability: z.enum(ASSET_AVAILABILITY),
  contentLevel: z.enum(ASSET_CONTENT_LEVEL),
  sourceRef: z.string().optional(),
  websiteUrl: z.string().optional(),
  sourceUrls: z.array(z.string()).optional(),
  license: ASSET_LICENSE_SHAPE.optional(),
  attribution: ASSET_ATTRIBUTION_SHAPE.optional(),
  capabilities: z.array(z.string()).optional(),
  reference: ASSET_REFERENCE_SHAPE.optional(),
});

const ASSET_DETAIL_SHAPE = z.object({
  schemaVersion: z.literal("1"),
  metadata: ASSET_SUMMARY_SHAPE,
  data: z.unknown(),
  code: z.union([z.string(), z.array(z.string())]).optional(),
  codeLanguage: z.enum(["css", "tsx", "json", "text"]).optional(),
  dependencies: z.array(z.string()),
  attribution: ASSET_ATTRIBUTION_SHAPE.optional(),
  license: ASSET_LICENSE_SHAPE.optional(),
  sourceUrls: z.array(z.string()),
  capabilities: z.array(z.string()),
}).passthrough();

function isTemplatePath(path: string) {
  return path.length > 0 && path.length <= 500 && !path.startsWith("/") &&
    !path.includes("\\") && !path.includes("\0") &&
    path.split("/").every((part) => part !== "" && part !== "." && part !== "..");
}

const TEMPLATE_FILE_ENTRY = z.strictObject({
  path: z.string().refine(isTemplatePath),
  size: z.number().int().nonnegative(),
  binary: z.boolean(),
});

// A server running an older API may ignore listFiles. Never forward an
// unexpected file map, source or base64 content in response to this mode.
const TEMPLATE_MANIFEST = z.object({
  sourceFilesIncluded: z.literal(false),
  files: z.array(TEMPLATE_FILE_ENTRY).min(1),
  totalFiles: z.number().int().positive(),
  dependencies: z.record(z.string(), z.string()).optional(),
  devDependencies: z.record(z.string(), z.string()).optional(),
}).refine(({ files, totalFiles }) => files.length === totalFiles);

function assetDetailForOutput(detail: PublicAssetDetail, selectedFile?: string): PublicAssetDetail {
  const restricted = detail.metadata.availability === "restricted" ||
    detail.metadata.contentLevel === "restricted";
  const metadataOnly = detail.metadata.availability === "external" ||
    detail.metadata.contentLevel === "metadata" || restricted;
  const incompleteRemoteTemplate = detail.metadata.kind === "template" &&
    detail.metadata.availability === "remote" && !hasCompleteTemplateFiles(detail, selectedFile);
  if (!metadataOnly && !incompleteRemoteTemplate) {
    return detail;
  }

  // Keep the public identity, license, attribution, and links, but suppress
  // source payloads that are restricted, metadata-only, or incomplete.
  const safeData: Record<string, unknown> = {};
  if (incompleteRemoteTemplate && isRecord(detail.data)) {
    const data = detail.data;
    if (data.sourceFilesIncluded === false) safeData.sourceFilesIncluded = false;
    if (typeof data.downloadUrl === "string") safeData.downloadUrl = data.downloadUrl;
  }
  return {
    schemaVersion: detail.schemaVersion,
    metadata: {
      ...detail.metadata,
      contentLevel: restricted
        ? "restricted"
        : incompleteRemoteTemplate
          ? detail.metadata.contentLevel
          : "metadata",
    },
    data: safeData,
    dependencies: [],
    ...(detail.attribution ?? detail.metadata.attribution
      ? { attribution: detail.attribution ?? detail.metadata.attribution }
      : {}),
    ...(detail.license ?? detail.metadata.license
      ? { license: detail.license ?? detail.metadata.license }
      : {}),
    sourceUrls: detail.sourceUrls ?? detail.metadata.sourceUrls ?? [],
    capabilities: detail.capabilities ?? detail.metadata.capabilities ?? [],
  };
}

function hasCompleteTemplateFiles(detail: PublicAssetDetail, selectedFile?: string): boolean {
  if (detail.metadata.kind !== "template" || detail.metadata.availability !== "remote") return true;
  const data = detail.data;
  if (!isRecord(data)) return false;
  if (selectedFile !== undefined) {
    const selection = data.fileSelection;
    const file = data.selectedFile;
    return isRecord(selection) && selection.path === selectedFile && selection.available === true &&
      isRecord(file) && file.path === selectedFile && typeof file.content === "string" &&
      (file.encoding === "utf-8" || file.encoding === "base64");
  }
  if (data.sourceFilesIncluded !== true || !isRecord(data.files)) return false;
  const fileMap = data.files;
  const entries = Object.entries(fileMap);
  if (entries.length === 0 || entries.some(([path, content]) =>
    typeof content !== "string" || path.length === 0 || path.startsWith("/") ||
    path.includes("\\") || path.split("/").includes(".."),
  )) return false;
  if (typeof fileMap["app/page.tsx"] !== "string" ||
      typeof fileMap["app/globals.css"] !== "string" ||
      typeof fileMap["package.json"] !== "string") return false;
  try {
    const packageJson: unknown = JSON.parse(fileMap["package.json"] as string);
    return Boolean(packageJson) && typeof packageJson === "object" && !Array.isArray(packageJson);
  } catch {
    return false;
  }
}

function getTemplateFileSelection(detail: PublicAssetDetail): Record<string, unknown> | null {
  if (!isRecord(detail.data)) return null;
  const selection = detail.data.fileSelection;
  return isRecord(selection) ? selection : null;
}

function assetFailure(
  kind: AssetKind,
  id: string,
  source: { origin: "live" | "bundled"; failureKind?: "not-found" | "unavailable" | "unsupported"; fallbackReason?: string },
  partial?: PublicAssetDetail,
) {
  const failureKind = source.failureKind ?? "unavailable";
  const message = failureKind === "not-found"
    ? `Unknown public asset "${kind}/${id}". Use stylekit_list_assets to find a valid namespaced id.`
    : failureKind === "unsupported"
      ? `StyleKit lists "${kind}/${id}", but its detail endpoint is unsupported.`
      : `The source for "${kind}/${id}" is unavailable. No complete asset source was returned.`;
  return errorResult(JSON.stringify({
    error: message,
    kind,
    id,
    source: source.origin,
    failureKind,
    ...(source.fallbackReason ? { fallbackReason: source.fallbackReason } : {}),
    ...(partial ? { asset: assetDetailForOutput(partial) } : {}),
  }));
}

export function registerStyleKitTools(server: McpServer, remoteOptions: RemoteOptions = {}): void {
  // 1) Search
  server.registerTool(
    "stylekit_search_styles",
    {
      title: "Search StyleKit styles",
      description: `Search StyleKit design styles by keyword and/or category, with pagination. Exact slug or name matches are ranked first.

Args:
  - query (string, optional): matches slug, name, description, tags, keywords (case-insensitive).
  - category ('modern'|'retro'|'minimal'|'expressive', optional): restrict to one category.
  - limit (number 1-50, default 15): page size.
  - offset (number >=0, default 0): results to skip (for paging).

Returns total, count, offset, hasMore, nextOffset when more results exist, source, optional fallbackReason, and results. A valid query with no matches returns an empty results array.

Examples:
  - "find a glassy frosted style" -> query: "glass"
  - "next page of retro styles" -> category: "retro", offset: 15
  - For full tokens of one style, call stylekit_get_style with include: ["tokens"] instead.`,
      inputSchema: {
        query: z.string().max(100).optional().describe("Keyword to match"),
        category: z
          .enum(CATEGORIES)
          .optional()
          .describe("Style category filter"),
        limit: z
          .number()
          .int()
          .min(1)
          .max(50)
          .default(15)
          .describe("Page size"),
        offset: z
          .number()
          .int()
          .min(0)
          .default(0)
          .describe("Results to skip for pagination"),
      },
      outputSchema: {
        total: z.number(),
        count: z.number(),
        offset: z.number(),
        ...PAGE_SHAPE,
        has_more: z.boolean().describe("Deprecated alias of hasMore"),
        ranking: z.enum(["exact", "hybrid", "keyword", "local"]).optional(),
        source: SOURCE,
        fallbackReason: z.string().optional(),
        results: z.array(z.object(SUMMARY_SHAPE)),
      },
      annotations: READ_ONLY,
    },
    async ({ query, category, limit, offset }) => {
      const search = await searchStylesLive({
        query,
        category: category as StyleCategory | undefined,
      }, remoteOptions);
      const { total, results: all } = search.data;
      const page = all.slice(offset, offset + limit);
      const cursor = pagination(offset, page.length, offset + page.length < total);
      const sourceLabel = search.origin === "live" ? "live catalogue" : "bundled snapshot";
      const lines = [
        `# StyleKit styles${query ? ` matching "${query}"` : ""}`,
        `Found ${total} (showing ${page.length}${offset ? ` from offset ${offset}` : ""})${search.ranking ? ` · ranked by ${RANKING_LABEL[search.ranking]}` : ""}.`,
        `Source: ${sourceLabel}${search.fallbackReason ? `; live lookup unavailable (${search.fallbackReason})` : ""}.`,
        "",
        ...(page.length > 0
          ? page.map(
              (r) =>
                `- **${r.nameEn}** (\`${r.slug}\`) — ${r.category} · ${r.tags.join(", ")}\n  ${r.description}`,
            )
          : [`No styles match${query ? ` "${query}"` : ""}${category ? ` in category "${category}"` : ""}${offset ? ` at offset ${offset}` : ""}. Try a broader query, drop the category filter, or lower the offset.`]),
        ...(cursor.hasMore ? ["", `…more available — call again with offset: ${cursor.nextOffset}.`] : []),
      ];
      return toolResult(lines.join("\n"), {
        total,
        count: page.length,
        offset,
        ...cursor,
        has_more: cursor.hasMore,
        ...(search.ranking ? { ranking: search.ranking } : {}),
        source: search.origin,
        ...(search.fallbackReason ? { fallbackReason: search.fallbackReason } : {}),
        results: page,
      });
    },
  );

  // Public design assets and templates.
  server.registerTool(
    "stylekit_list_assets",
    {
      title: "List public StyleKit assets",
      description: `Browse every public, reusable StyleKit asset by namespace and query. Kinds include styles, recipes, animations, motion vocabulary, collections, UI patterns, mobile guidance and library references, shader presets, interaction rooms and primitives, reusable visual effects, brand file URLs, templates, and external design references. Use the returned kind/id pair with stylekit_get_asset.

Args:
  - kind (optional): one public namespace such as animation, component-pattern, template, or experience-pack.
  - query (optional): search public names, descriptions and tags.
  - offset (number >=0, default 0): results to skip.
  - limit (number 1-100, default 20): page size.

Returns the full JSON page, including availability, contentLevel, license, attribution, source provenance, and kind counts. An empty page is a successful result. Private user kits and unpublished submissions are not listed.`,
      inputSchema: {
        kind: z.enum(ASSET_KINDS).optional().describe("Public asset namespace"),
        query: z.string().max(500).optional().describe("Search names, descriptions and tags"),
        offset: z.number().int().min(0).default(0).describe("Results to skip"),
        limit: z.number().int().min(1).max(100).default(20).describe("Page size"),
      },
      outputSchema: {
        schemaVersion: z.literal("1"),
        assets: z.array(ASSET_SUMMARY_SHAPE),
        total: z.number(),
        offset: z.number(),
        limit: z.number(),
        ...PAGE_SHAPE,
        kindCounts: z.record(z.string(), z.number()),
        source: SOURCE,
        fallbackReason: z.string().optional(),
      },
      annotations: READ_ONLY,
    },
    async ({ kind, query, offset, limit }) => {
      const page = await listPublicAssetsLive({
        ...remoteOptions,
        kind: kind as AssetKind | undefined,
        query,
        offset,
        limit,
      });
      const structured = {
        ...page.data,
        ...pagination(page.data.offset, page.data.assets.length, page.data.hasMore),
        source: page.origin,
        ...(page.fallbackReason ? { fallbackReason: page.fallbackReason } : {}),
      };
      return toolResult(JSON.stringify(structured), structured, true);
    },
  );

  server.registerTool(
    "stylekit_get_asset",
    {
      title: "Get a public StyleKit asset",
      description: `Retrieve one public asset by its exact kind and id. Source is returned only where the asset's contentLevel and license permit it. External references expose curated platform, scenario, license, attribution, and source-link metadata without copying upstream code. Restricted assets never expose their source.

For hosted templates, start with listFiles: true to discover paths without downloading source. Then pass file alone and follow data.fileSelection.nextOffset as fileOffset. Omitting both options requests the entire project. Each chunk is capped at 20,000 characters.

Args:
  - kind: the namespace returned by stylekit_list_assets.
  - id: the exact identifier within that namespace.
  - listFiles (optional): return paths, byte sizes, binary flags and dependencies only. Do not combine with file, fileOffset or fileLimit.
  - file (optional): safe project-relative file path; supported for StyleKit-hosted templates.
  - fileOffset (optional, default 0): offset returned by the prior chunk; text uses UTF-16 code units and binary base64 uses ASCII characters.
  - fileLimit (optional, default 12,000): chunk length from 4 to 20,000, in multiples of four.

Returns complete structured JSON and JSON text for ordinary assets. File selection returns structured metadata and the selected code/base64 chunk, with nextOffset when more content remains.`,
      inputSchema: {
        kind: z.enum(ASSET_KINDS).describe("Public asset namespace"),
        id: z.string().regex(/^[a-z0-9][a-z0-9-]{0,127}$/).describe("Exact asset id within the namespace"),
        listFiles: z.boolean().optional().describe("List hosted template paths and sizes without file contents"),
        file: z.string().min(1).max(500).optional().describe("Project-relative template file path"),
        fileOffset: z.number().int().min(0).optional().describe("Character offset from the previous fileSelection.nextOffset"),
        fileLimit: z.number().int().min(4).max(20_000).multipleOf(4).optional().describe("Chunk size, multiple of four"),
      },
      outputSchema: {
        ...ASSET_DETAIL_SHAPE.shape,
        source: SOURCE,
        fallbackReason: z.string().optional(),
      },
      annotations: READ_ONLY,
    },
    async ({ kind, id, listFiles, file, fileOffset, fileLimit }) => {
      if (listFiles && (kind !== "template" || file !== undefined || fileOffset !== undefined || fileLimit !== undefined)) {
        return errorResult('Use "listFiles" only with a template and without "file", "fileOffset" or "fileLimit".');
      }
      if (file === undefined && (fileOffset !== undefined || fileLimit !== undefined)) {
        return errorResult('Pass "file" when using "fileOffset" or "fileLimit".');
      }
      if (file !== undefined && (kind !== "template" || !isTemplatePath(file))) {
        return errorResult('Use a safe project-relative file path with a template asset.');
      }
      const source = await getPublicAssetLive(kind as AssetKind, id, {
        ...remoteOptions,
        ...(listFiles ? { listFiles: true } : {}),
        ...(file !== undefined ? { file, fileOffset, fileLimit } : {}),
      });
      const detail = source.data;
      const hasUnavailableRemoteSource = Boolean(
        detail && source.failureKind === "unavailable" &&
        (detail.metadata.availability === "remote" || detail.metadata.contentLevel === "remote"),
      );
      if (!detail || source.failureKind === "not-found" ||
          (source.failureKind === "unsupported" && source.origin === "live") ||
          hasUnavailableRemoteSource) {
        return assetFailure(kind as AssetKind, id, source, listFiles ? undefined : detail ?? undefined);
      }
      if (listFiles) {
        const manifest = TEMPLATE_MANIFEST.safeParse(detail.data);
        if (!manifest.success || detail.metadata.kind !== "template" ||
            detail.metadata.availability !== "remote" || detail.metadata.contentLevel !== "remote") {
          return errorResult("This template does not provide a file manifest. Check the id and the live API version.");
        }
        const structured = {
          ...assetDetailForOutput(detail),
          data: manifest.data,
          dependencies: detail.dependencies,
          source: source.origin,
        };
        return toolResult(JSON.stringify(structured), structured, true);
      }
      if (file !== undefined) {
        const selection = getTemplateFileSelection(detail);
        if (selection?.available === false) {
          const files = isRecord(detail.data) && Array.isArray(detail.data.files)
            ? detail.data.files.slice(0, 20) : [];
          const suggestions = z.array(TEMPLATE_FILE_ENTRY).safeParse(files);
          const hint = suggestions.success && suggestions.data.length
            ? " Available files: " + JSON.stringify(suggestions.data) : "";
          return errorResult(`Template file "${file}" was not found in "${id}". Call stylekit_get_asset with the same kind and id and listFiles: true for all paths.${hint}`);
        }
      }
      if (!hasCompleteTemplateFiles(detail, file)) {
        return assetFailure(kind as AssetKind, id, {
          origin: source.origin,
          failureKind: "unavailable",
          fallbackReason: "remote template detail did not include the actual project files",
        }, detail);
      }
      const structured = {
        ...assetDetailForOutput(detail, file),
        source: source.origin,
        ...(source.fallbackReason ? { fallbackReason: source.fallbackReason } : {}),
      };
      if (file !== undefined) {
        const selection = getTemplateFileSelection(detail);
        const data = isRecord(detail.data) ? detail.data : null;
        const selected = data && isRecord(data.selectedFile) ? data.selectedFile : null;
        const content = selected?.content;
        const encoding = selection?.encoding === "base64" ? "base64" : "UTF-8";
        const text = typeof content === "string"
          ? `# ${detail.metadata.name}\n\nFile: \`${file}\` · ${encoding} · offset ${String(selection?.offset ?? 0)} / ${String(selection?.totalLength ?? 0)}\n\n\`\`\`${encoding === "base64" ? "text" : ""}\n${content}\n\`\`\`\n\n${selection?.hasMore ? `Next fileOffset: ${String(selection.nextOffset)}` : "File complete."}`
          : JSON.stringify(structured);
        return toolResult(text, structured);
      }
      return toolResult(JSON.stringify(structured), structured, true);
    },
  );

  const focus = z.enum(DESIGN_FOCUS);
  server.registerTool(
    "stylekit_design_prompt",
    {
      title: "Compose a UI design prompt",
      description: "Get responsive layout, animation and interaction instructions from one English or Chinese task. No style lookup needed. Use browse only to explore names and IDs; pass an ID as query for that method. For code, send assetKind and id to stylekit_get_asset as kind and id.",
      inputSchema: {
        query: z.string().trim().min(1).max(500).optional().describe("Task or ID, e.g. 'kanban, drag to reorder' or '地图找房，依次淡入'. Optional when browsing."),
        browse: z.boolean().optional().describe("List matching names and IDs instead of instructions"),
        limit: z.number().int().min(1).max(20).optional().describe("Browse page size, default 8"),
        offset: z.number().int().min(0).optional().describe("Browse from nextOffset"),
        focus: focus.optional().describe("Limit instructions to one aspect"),
        locale: z.enum(["en", "zh"]).optional().describe("Defaults to the task language"),
      },
      outputSchema: {
        source: z.literal("bundled"),
        locale: z.enum(["en", "zh"]),
        methods: z.array(z.object({ kind: focus, id: z.string(), name: z.string().optional(), assetKind: z.enum(["style", "animation"]).optional() })),
        total: z.number().optional(),
        ...PAGE_SHAPE,
        prompt: z.string(),
      },
      annotations: { ...READ_ONLY, openWorldHint: false },
    },
    (input) => {
      const result = buildDesignPrompt({ ...input, query: input.query ?? "" });
      if ("error" in result) return errorResult(result.error);
      return toolResult(result.prompt, { ...result, hasMore: result.nextOffset !== undefined });
    },
  );

  // 2) Style detail, with optional tokens, recipe, and implementation brief
  server.registerTool(
    "stylekit_get_style",
    {
      title: "Get StyleKit style detail",
      description: `Get one style's profile and, optionally, its design tokens, one component recipe, and the full implementation brief. Everything ships through this single tool so the server stays small: pass include: ["tokens"], ["recipe"], ["brief"] or a combination.

Style data is read from the live catalogue with a five-minute cache. Each section reports source and an optional fallbackReason when using a bundled snapshot.

Args:
  - slug (string): style identifier, e.g. "glassmorphism", "neo-brutalist".
  - include (array, optional): sections to attach — "tokens", "recipe", "brief".
  - component (string, optional): recipe id for include: ["recipe"], e.g. "button"; defaults to the style's first recipe.

Returns structured JSON with the shape below. When a canonical design.md is available, the human-readable text includes its complete Markdown; the full machine-readable brief remains at its URL.

Examples:
  - "how should I use neo-brutalist?" -> slug: "neo-brutalist"
  - "give me the glassmorphism button code" -> slug: "glassmorphism", include: ["recipe"], component: "button"
  - Returns an error with a hint if the slug is unknown.`,
      inputSchema: {
        slug: z.string().min(1).describe("Style slug, e.g. 'glassmorphism'"),
        include: z
          .array(z.enum(["tokens", "recipe", "brief"]))
          .optional()
          .describe('Sections to attach: "tokens", "recipe", "brief"'),
        component: z
          .string()
          .min(1)
          .optional()
          .describe("Recipe id when include contains 'recipe'; defaults to the first recipe"),
      },
      outputSchema: {
        ...DETAIL_SHAPE,
        tokens: STYLE_TOKENS_SHAPE.extend({
          ...SOURCED_SHAPE,
        }).optional(),
        recipe: z
          .object({
            slug: z.string(),
            component: z.string(),
            className: z.string(),
            code: z.string(),
            ...SOURCED_SHAPE,
          })
          .optional(),
        brief: z.record(z.string(), z.unknown()).optional(),
      },
      annotations: READ_ONLY,
    },
    async ({ slug, include, component }) => {
      const detailSource = await getStyleDetailLive(slug, remoteOptions);
      const detail = detailSource.data;
      if (!detail) return styleLookupFailure(slug, detailSource);
      const structured: Record<string, unknown> = {
        ...detail,
        ...provenanceFields(detailSource),
      };
      const lines = [
        `# ${detail.nameEn} (${detail.name}) — \`${detail.slug}\``,
        `Catalogue origin: ${detailSource.origin}${detailSource.fallbackReason ? `; fallback: ${detailSource.fallbackReason}` : ""}.`,
        `Category: ${detail.category} · Tags: ${detail.tags.join(", ")}`,
        "",
        detail.philosophy,
        "",
        `**Palette**: primary ${detail.colors.primary}, secondary ${detail.colors.secondary}, accents ${detail.colors.accent.join(", ")}`,
        "",
        "**Do**:",
        ...detail.doList.map((d) => `- ${d}`),
        "",
        "**Don't**:",
        ...detail.dontList.map((d) => `- ${d}`),
        "",
        `Tokens: ${detail.hasTokens ? "yes" : "no"} · Recipes: ${detail.recipeIds.join(", ") || "none"}`,
        `Install theme: \`${detail.shadcnInstall}\``,
      ];
      const selectedSectionLines: string[] = [];

      const wanted = new Set(include ?? []);

      if (wanted.has("tokens")) {
        const tokensSource = await getTokensLive(slug, remoteOptions);
        const tokens = tokensSource.data;
        if (!tokens) {
          if (tokensSource.failureKind === "unavailable" || tokensSource.failureKind === "unsupported") {
            return sourceUnavailable(`Tokens for style "${slug}"`, tokensSource);
          }
          return errorResult(
            `Style "${slug}" exists but has no registered design tokens. Use the palette and rules above instead.`,
          );
        }
        structured.tokens = {
          ...(tokens as unknown as Record<string, unknown>),
          ...provenanceFields(tokensSource),
        };
        selectedSectionLines.push(
          "",
          "## Tokens",
          `Origin: ${tokensSource.origin}${tokensSource.fallbackReason ? `; fallback: ${tokensSource.fallbackReason}` : ""}.`,
          "```json",
          JSON.stringify(tokens, null, 2),
          "```",
        );
      }

      if (wanted.has("recipe")) {
        const recipeId = component ?? detail.recipeIds[0];
        if (!recipeId) {
          return errorResult(`Style "${slug}" has no component recipes.`);
        }
        const recipeSource = await getComponentRecipeLive(slug, recipeId, remoteOptions);
        const recipe = recipeSource.data;
        if (!recipe) {
          return errorResult(
            `Cannot render "${recipeId}" for "${slug}". Available recipes: ${detail.recipeIds.join(", ") || "none"}.`,
          );
        }
        structured.recipe = {
          ...recipe,
          ...provenanceFields(recipeSource),
        };
        selectedSectionLines.push(
          "",
          `## Recipe — ${recipeId}`,
          "```tsx",
          recipe.code,
          "```",
          "",
          `**className**: \`${recipe.className}\``,
        );
      }

      if (wanted.has("brief")) {
        const briefSource = await getImplementationBriefLive(slug, remoteOptions);
        if (!briefSource.data) {
          if (briefSource.failureKind === "not-found") return unknownSlug(slug);
          if (briefSource.failureKind === "unsupported") {
            return errorResult(
              `Style "${slug}" exists, but this StyleKit source does not expose a compatible implementation brief.${briefSource.fallbackReason ? ` ${briefSource.fallbackReason}.` : ""}`,
            );
          }
          return sourceUnavailable(`Implementation brief for style "${slug}"`, briefSource);
        }
        structured.brief = {
          ...briefSource.data,
          ...provenanceFields(briefSource),
        };
        const briefData: Record<string, unknown> = isRecord(briefSource.data) ? briefSource.data : {};
        const provenance: Record<string, unknown> = isRecord(briefData["provenance"]) ? briefData["provenance"] : {};
        const document = isRecord(briefData["designDocument"]) ? briefData["designDocument"] : null;
        const documentLocale = document?.["locale"] === "zh" ? "zh" : "en";
        const canonicalMarkdown =
          document?.["schemaVersion"] === "stylekit-design-document-v1" &&
          document["fileName"] === "design.md" &&
          document["contentType"] === "text/markdown" &&
          (document["locale"] === "en" || document["locale"] === "zh") &&
          typeof document["content"] === "string" &&
          document["content"].length > 0
            ? document["content"]
            : null;
        const canonicalDocumentUrl = publicApiUrl(
          remoteOptions.baseUrl,
          `/api/design/${encodeURIComponent(slug)}/design.md?locale=${documentLocale}`,
        );
        const fullBriefUrl = publicApiUrl(
          remoteOptions.baseUrl,
          `/api/styles/${encodeURIComponent(slug)}/brief`,
        );
        const profileSummary = [lines[0], lines[1], lines[2]];
        const optionalRequested = wanted.has("tokens") || wanted.has("recipe");
        const fullBriefReference = fullBriefUrl
          ? `Full machine-readable brief JSON: ${fullBriefUrl}`
          : "The full machine-readable brief remains in structuredContent; no safe HTTP URL is configured.";
        const tokenUrl = wanted.has("tokens")
          ? publicApiUrl(remoteOptions.baseUrl, `/api/styles/${encodeURIComponent(slug)}/tokens`)
          : null;
        const recipeUrl = wanted.has("recipe")
          ? publicApiUrl(remoteOptions.baseUrl, `/api/styles/${encodeURIComponent(slug)}/recipes`)
          : null;
        const optionalSectionUrls = [
          ...(tokenUrl ? [`Tokens JSON: ${tokenUrl}`] : []),
          ...(recipeUrl ? [`Component recipes JSON: ${recipeUrl}`] : []),
        ];
        const optionalSectionsNote =
          'Requested tokens and/or recipe are not embedded; call include: ["tokens"] or include: ["recipe"] separately.';
        const optionalFallback = optionalRequested
          ? [
              optionalSectionsNote,
              ...optionalSectionUrls,
            ]
          : [];
        const requestedSections = selectedSectionLines.join("\n").trim();

        if (!canonicalMarkdown) {
          const sourceKind = provenance["source"];
          const reason = briefSource.origin === "bundled"
            ? "The bundled fallback does not include a canonical design.md."
            : sourceKind === "community"
              ? "This community style has no canonical design.md."
              : "This source did not return a canonical design.md.";
          const summaryLines = [
            ...profileSummary,
            "",
            "## Implementation brief",
            reason,
            ...(briefSource.fallbackReason ? [`Source note: ${briefSource.fallbackReason}`] : []),
            fullBriefReference,
          ];
          const withRequestedSections = requestedSections
            ? [...summaryLines, "", requestedSections].join("\n")
            : summaryLines.join("\n");
          if (withRequestedSections.length <= CHARACTER_LIMIT) {
            return toolResult(withRequestedSections, structured);
          }
          return toolResult(
            [
              ...summaryLines,
              "",
              "Requested sections exceed the text budget and were not partially included.",
              ...optionalFallback,
            ].join("\n"),
            structured,
          );
        }

        const canonicalLines = [
          ...profileSummary,
          "",
          "## Canonical design.md",
          canonicalMarkdown,
        ];
        const canonicalWithBothUrls = [
          ...canonicalLines,
          ...(canonicalDocumentUrl ? ["", `Canonical design.md URL: ${canonicalDocumentUrl}`] : []),
          "",
          fullBriefReference,
        ].join("\n");
        const canonicalWithBriefUrl = [...canonicalLines, "", fullBriefReference].join("\n");
        const inlineReserve = optionalRequested ? optionalSectionsNote.length + 2 : 0;
        const canonicalBaseText = canonicalWithBothUrls.length + inlineReserve <= CHARACTER_LIMIT
          ? canonicalWithBothUrls
          : canonicalWithBriefUrl;
        if (canonicalWithBriefUrl.length + inlineReserve > CHARACTER_LIMIT) {
          const urlFallback = [
            ...profileSummary,
            "",
            "## Implementation brief",
            `The complete canonical design.md cannot fit within the ${CHARACTER_LIMIT}-character MCP text budget, so it is not embedded partially.`,
            ...(canonicalDocumentUrl ? [`Read the complete design.md: ${canonicalDocumentUrl}`] : ["The complete design.md is available in structuredContent.brief.designDocument.content; no safe HTTP URL is configured."]),
            fullBriefReference,
            ...optionalFallback,
          ].join("\n");
          return toolResult(urlFallback, structured);
        }

        const withRequestedSections = requestedSections
          ? `${canonicalBaseText}\n\n${requestedSections}`
          : canonicalBaseText;
        if (withRequestedSections.length <= CHARACTER_LIMIT) {
          return toolResult(withRequestedSections, structured);
        }

        const conciseWithOptionalFallback = [
          canonicalBaseText,
          "",
          "Requested sections exceed the text budget and were not partially included.",
          ...optionalFallback,
        ].join("\n");
        if (conciseWithOptionalFallback.length <= CHARACTER_LIMIT) {
          return toolResult(conciseWithOptionalFallback, structured);
        }

        const conciseNarrowerCallFallback = [
          canonicalBaseText,
          "",
          optionalSectionsNote,
        ].join("\n");
        if (conciseNarrowerCallFallback.length <= CHARACTER_LIMIT) {
          return toolResult(conciseNarrowerCallFallback, structured);
        }

        const referencesFallback = [
          ...profileSummary,
          "",
          "The canonical design.md is not embedded because the complete document and requested section references do not fit the MCP text budget.",
          ...(canonicalDocumentUrl ? [`Read the complete design.md: ${canonicalDocumentUrl}`] : []),
          fullBriefReference,
          ...optionalFallback,
        ].join("\n");
        return toolResult(referencesFallback, structured);
      }

      const text = [...lines, ...selectedSectionLines].join("\n");
      if (text.length <= CHARACTER_LIMIT) return toolResult(text, structured);
      const tokenUrl = wanted.has("tokens")
        ? publicApiUrl(remoteOptions.baseUrl, `/api/styles/${encodeURIComponent(slug)}/tokens`)
        : null;
      const recipeUrl = wanted.has("recipe")
        ? publicApiUrl(remoteOptions.baseUrl, `/api/styles/${encodeURIComponent(slug)}/recipes`)
        : null;
      const sectionUrls = [
        ...(tokenUrl ? [`Tokens JSON: ${tokenUrl}`] : []),
        ...(recipeUrl ? [`Component recipes JSON: ${recipeUrl}`] : []),
      ];
      return toolResult([
        ...lines.slice(0, 3),
        "",
        `The requested sections exceed the ${CHARACTER_LIMIT}-character text limit and were not partially included.`,
        "Full selected data remains in structuredContent.",
        ...(sectionUrls.length === 0 ? ["No safe HTTP URL is available; use a narrower include request or structuredContent."] : []),
        ...sectionUrls,
      ].join("\n"), structured);
    },
  );

  // 6) Lint generated code against the style
  server.registerTool(
    "stylekit_lint_code",
    {
      title: "Lint code against a StyleKit style",
      description: `Check whether code actually follows a style's rules. Use this AFTER generating or editing UI code to verify it matches the style, instead of assuming it does.

Reports forbidden classes with the reason they are banned and a concrete replacement. Understands JSX/HTML class attributes, cn()/clsx() calls, and template literals; variant prefixes (dark:, md:, hover:) are resolved before matching.

Args:
  - slug (string): style identifier, e.g. "glassmorphism".
  - code (string): the source to check. JSX/TSX, HTML, or a bare class string.
  - checkRequired (array of component ids, optional): also report required classes the code is missing. Ids are recipe names such as 'button', 'card', 'input', 'nav', 'badge', 'heading', or a style-specific component. Only pass components the code is supposed to contain.

Returns JSON: { slug, ok, violations: [{ className, baseClassName, line, severity, source, rule, reason, fix }], missingRequired, checkedClasses, ruleSources, source, contentSource, fallbackReason? }. The top-level source reports how the rules were retrieved. contentSource identifies the original content in the implementation brief.

Examples:
  - "does this button match neo-brutalist?" -> slug: "neo-brutalist", code: "<button className=...>", checkRequired: ["button"]
  - strict (boolean, default false): fail missing required classes in a static component snippet. Required checks cover the whole input, not each element.
  - status is pass, fail, or inconclusive. Runtime class expressions cannot be fully verified. ok is true only for a conclusive static pass; visual quality still needs review.`,
      inputSchema: {
        slug: z.string().min(1).describe("Style slug, e.g. 'glassmorphism'"),
        code: z
          .string()
          .min(1)
          .max(100_000)
          .describe("Source code or class string to lint"),
        checkRequired: z
          .array(z.string().min(1).max(64))
          .optional()
          .describe("Component ids (recipe names: button, card, input, nav, badge, heading, or style-specific) to also check for missing required classes"),
        strict: z.boolean().default(false).describe("Fail missing required classes in a static snippet"),
      },
      outputSchema: {
        slug: z.string(),
        ok: z.boolean(),
        status: z.enum(["pass", "fail", "inconclusive"]),
        coverage: z.object({ classAttributes: z.number(), dynamicAttributes: z.number(), requiredScope: z.literal("file") }),
        warnings: z.array(z.string()),
        violations: z.array(
          z.object({
            className: z.string(),
            baseClassName: z.string(),
            line: z.number(),
            severity: z.string(),
            source: z.string(),
            rule: z.string(),
            reason: z.string(),
            fix: z.string().optional(),
          }),
        ),
        missingRequired: z.array(
          z.object({
            component: z.string(),
            missing: z.array(z.string()),
            source: z.string(),
          }),
        ),
        checkedClasses: z.number(),
        ruleSources: z.array(z.string()),
        ...SOURCED_SHAPE,
        contentSource: z.enum(["bundled", "static", "community"]),
      },
      annotations: READ_ONLY,
    },
    async ({ slug, code, checkRequired, strict }) => {
      const briefSource = await getImplementationBriefLive(slug, remoteOptions);
      const brief = briefSource.data;
      if (!brief) {
        if (briefSource.failureKind === "not-found") return unknownSlug(slug);
        if (briefSource.failureKind === "unsupported") {
          return errorResult(`Style "${slug}" exists, but no compatible implementation brief is available for linting.${briefSource.fallbackReason ? ` ${briefSource.fallbackReason}.` : ""}`);
        }
        return sourceUnavailable(`Lint rules for style "${slug}"`, briefSource);
      }
      const rules = rulesFromBrief(brief);
      if (!rules) {
        return errorResult(`The implementation brief for "${slug}" contains an invalid stylekit-lint-v1 rule contract.`);
      }

      const report = lintCodeWithRules(rules, code, {
        checkRequired: checkRequired as StyleLintComponent[] | undefined,
        strict,
        slug,
      });
      const structured = {
        ...report,
        ...provenanceFields(briefSource),
        contentSource: brief.provenance.source,
      };

      const lines = [
        `# Lint report — \`${slug}\``,
        `Status: ${report.status}`,
        `Rules origin: ${briefSource.origin} · content provenance: ${brief.provenance.source}${briefSource.fallbackReason ? ` · fallback: ${briefSource.fallbackReason}` : ""}`,
        ...report.warnings,
      ];

      if (report.ok) {
        lines.push(
          "",
          `No violations across ${report.checkedClasses} classes checked.`,
        );
      } else {
        lines.push(
          "",
          `${report.violations.length} violation(s) across ${report.checkedClasses} classes checked.`,
          "",
        );
        for (const v of report.violations) {
          lines.push(`- **${v.className}** (line ${v.line}) — ${v.reason}`);
          if (v.fix) lines.push(`  Fix: ${v.fix}`);
        }
      }

      for (const missing of report.missingRequired) {
        lines.push(
          "",
          `**Missing required ${missing.component} classes**: ${missing.missing.join(", ")}`,
        );
      }

      return toolResult(lines.join("\n"), structured);
    },
  );

}

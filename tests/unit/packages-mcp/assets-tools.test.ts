import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  searchStyles: vi.fn(),
  searchStylesLive: vi.fn(),
  getStyleDetail: vi.fn(),
  getComponentRecipe: vi.fn(),
  knownSlug: vi.fn(),
  getStyleDetailLive: vi.fn(),
  getTokensLive: vi.fn(),
  knownSlugLive: vi.fn(),
  getComponentRecipeLive: vi.fn(),
  shadcnInstallCommand: vi.fn(),
  registryUrl: vi.fn(),
  lintStyleCode: vi.fn(),
  lintCodeWithRules: vi.fn(),
  rulesFromBrief: vi.fn(),
  hasLintableRules: vi.fn(),
  getImplementationBriefLive: vi.fn(),
  ASSET_KINDS: [
    "style", "recipe", "animation", "background", "gradient", "shadow", "typography", "palette",
    "component-pattern", "spacing", "layout-grid", "design-principle", "visual-hierarchy", "type-scale",
    "archetype", "prompt", "template", "experience-pack", "style-collection", "motion-vocabulary",
    "mobile-pattern", "mobile-guideline", "mobile-library", "shader", "interaction-room",
    "interaction-primitive", "visual-effect", "brand-asset", "design-reference",
  ],
  listPublicAssetsLive: vi.fn(),
  getPublicAssetLive: vi.fn(),
}));

vi.mock("../../../packages/mcp/src/data.js", async () => ({
  ...mocks,
  ...await vi.importActual<Record<string, unknown>>("@/lib/prompts/design"),
}));

import { registerStyleKitTools } from "../../../packages/mcp/src/tools";

type ToolResult = {
  structuredContent?: Record<string, unknown>;
  isError?: boolean;
  content?: Array<{ text: string }>;
};

const metadata = {
  id: "sidebar-fixed-standard-breadcrumb",
  kind: "component-pattern",
  name: "Fixed sidebar breadcrumb",
  description: "A fixed sidebar with breadcrumbs.",
  tags: ["sidebar", "breadcrumb"],
  availability: "bundled",
  contentLevel: "source",
  license: { name: "MIT" },
};
const detail = {
  schemaVersion: "1",
  metadata,
  data: { previewId: "sidebar-fixed-standard-breadcrumb" },
  code: "export function Sidebar() { return <aside />; }",
  codeLanguage: "tsx",
  dependencies: ["react"],
  sourceUrls: ["https://github.com/AnxForever/stylekit"],
  capabilities: ["component-pattern-source"],
};

function registeredHandler<T extends Record<string, unknown>>(toolName: string) {
  const registerTool = vi.fn();
  registerStyleKitTools({ registerTool } as never);
  const registration = registerTool.mock.calls.find(([name]) => name === toolName);
  expect(registration).toBeDefined();
  return registration?.[2] as unknown as (input: T) => Promise<ToolResult>;
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.searchStyles.mockReturnValue({ total: 0, results: [] });
  mocks.searchStylesLive.mockResolvedValue({ origin: "bundled", data: { total: 0, results: [] } });
});

describe("public asset MCP tools", () => {
  it("keeps focused animation discovery scoped and paginated", async () => {
    const browse = registeredHandler("stylekit_design_prompt");
    const result = await browse({ browse: true, focus: "animation", locale: "zh", limit: 2 });
    expect(result.structuredContent).toMatchObject({
      locale: "zh",
      source: "bundled",
      hasMore: true,
      nextOffset: 2,
      methods: [{ kind: "animation" }, { kind: "animation" }],
    });
  });

  it("stops browsing after the last page without returning a stale cursor", async () => {
    const browse = registeredHandler("stylekit_design_prompt");
    const result = await browse({ browse: true, focus: "animation", offset: 10000 });
    expect(result.structuredContent).toMatchObject({ hasMore: false, methods: [] });
    expect(result.structuredContent).not.toHaveProperty("nextOffset");
  });

  it("omits explicitly excluded effects from the instructions sent to the agent", async () => {
    const compose = registeredHandler("stylekit_design_prompt");
    const result = await compose({ query: "split screen, don't use hover glow", locale: "en" });
    expect(result.isError).toBeUndefined();
    expect(result.structuredContent?.methods).toEqual([
      { kind: "layout", id: "split-screen", assetKind: "style" },
    ]);
    expect(result.content?.[0]?.text).toContain("768px");
    expect(result.content?.[0]?.text).not.toContain("Interaction:");
  });

  it("returns successful structured JSON and complete JSON text for an empty list page", async () => {
    const page = {
      schemaVersion: "1",
      assets: [],
      total: 12,
      offset: 200,
      limit: 20,
      hasMore: false,
      kindCounts: { style: 5, "component-pattern": 7 },
    };
    mocks.listPublicAssetsLive.mockResolvedValue({ data: page, origin: "live" });
    const handler = registeredHandler<{ kind?: string; query?: string; offset: number; limit: number }>(
      "stylekit_list_assets",
    );

    const result = await handler({ kind: "component-pattern", query: "missing", offset: 200, limit: 20 });

    expect(mocks.listPublicAssetsLive).toHaveBeenCalledWith({
      kind: "component-pattern", query: "missing", offset: 200, limit: 20,
    });
    expect(result.isError).toBeUndefined();
    expect(result.structuredContent).toMatchObject({ total: 12, assets: [], offset: 200, source: "live" });
    expect(result.structuredContent).not.toHaveProperty("nextOffset");
    expect(JSON.parse(result.content?.[0]?.text ?? "{}")).toEqual(result.structuredContent);
  });

  it("advances asset pagination by the number of assets actually returned", async () => {
    mocks.listPublicAssetsLive.mockResolvedValue({
      data: { schemaVersion: "1", assets: [metadata], total: 9, offset: 3, limit: 4, hasMore: true, kindCounts: {} },
      origin: "bundled",
    });
    const result = await registeredHandler("stylekit_list_assets")({ offset: 3, limit: 4 });
    expect(result.structuredContent).toMatchObject({ source: "bundled", hasMore: true, nextOffset: 4 });
  });

  it("lists template paths and dependencies without sending project contents", async () => {
    const files = [{ path: "app/page.tsx", size: 1257, binary: false }, { path: "public/logo.png", size: 319, binary: true }];
    const manifest = {
      ...detail,
      metadata: { ...metadata, kind: "template", id: "starter", availability: "remote", contentLevel: "remote" },
      data: { sourceFilesIncluded: false, files, totalFiles: 2, dependencies: { react: "19" }, devDependencies: {} },
      dependencies: ["react@19"], code: undefined, codeLanguage: undefined,
    };
    mocks.getPublicAssetLive.mockResolvedValue({ data: manifest, origin: "live" });
    const handler = registeredHandler("stylekit_get_asset");
    const result = await handler({ kind: "template", id: "starter", listFiles: true });
    expect(mocks.getPublicAssetLive).toHaveBeenCalledWith("template", "starter", { listFiles: true });
    expect(result.isError).toBeUndefined();
    expect(result.structuredContent).toMatchObject({
      source: "live", data: manifest.data, dependencies: ["react@19"],
    });
    expect(JSON.parse(result.content![0].text)).toEqual(result.structuredContent);
    // An older server can ignore the new query flag and return the entire project.
    mocks.getPublicAssetLive.mockResolvedValue({
      data: { ...manifest, data: { sourceFilesIncluded: true, files: { "app/page.tsx": "unexpected source" } } },
      origin: "live",
    });
    const incompatible = await handler({ kind: "template", id: "starter", listFiles: true });
    expect(incompatible.isError).toBe(true);
    expect(JSON.stringify(incompatible)).not.toContain("unexpected source");
  });

  it.each([{ kind: "style" }, { file: "app/page.tsx" }, { fileOffset: 0 }, { fileLimit: 4 }])(
    "rejects incompatible listFiles inputs before requesting a project: %j",
    async (invalid) => {
      const result = await registeredHandler("stylekit_get_asset")({
        kind: "template", id: "starter", listFiles: true, ...invalid,
      });
      expect(result.isError).toBe(true);
      expect(mocks.getPublicAssetLive).not.toHaveBeenCalled();
    },
  );

  it("returns permitted component-pattern source with a namespaced metadata identity", async () => {
    mocks.getPublicAssetLive.mockResolvedValue({ data: detail, origin: "live" });
    const handler = registeredHandler<{ kind: string; id: string }>("stylekit_get_asset");

    const result = await handler({ kind: "component-pattern", id: metadata.id });

    expect(mocks.getPublicAssetLive).toHaveBeenCalledWith("component-pattern", metadata.id, {});
    expect(result.isError).toBeUndefined();
    expect(result.structuredContent).toMatchObject({
      metadata: { kind: "component-pattern", id: metadata.id },
      code: detail.code,
      source: "live",
    });
    expect(JSON.parse(result.content?.[0]?.text ?? "{}")).toEqual(result.structuredContent);
  });

  it("returns unavailable for remote templates without pretending metadata is their source", async () => {
    const remoteDetail = {
      ...detail,
      metadata: { ...metadata, kind: "template", id: "starter-dashboard", availability: "remote", contentLevel: "remote" },
      data: { sourceFilesIncluded: false, downloadUrl: "https://stylekit.top/api/templates/starter-dashboard/download" },
      code: undefined,
      dependencies: [],
    };
    mocks.getPublicAssetLive.mockResolvedValue({
      data: remoteDetail,
      origin: "bundled",
      failureKind: "unavailable",
      fallbackReason: "HTTP 503; bundled metadata only",
    });
    const handler = registeredHandler<{ kind: string; id: string }>("stylekit_get_asset");

    const result = await handler({ kind: "template", id: "starter-dashboard" });
    const payload = JSON.parse(result.content?.[0]?.text ?? "{}");

    expect(result.isError).toBe(true);
    expect(payload).toMatchObject({
      kind: "template",
      id: "starter-dashboard",
      source: "bundled",
      failureKind: "unavailable",
      asset: { metadata: { availability: "remote" } },
    });
    expect(payload.asset.code).toBeUndefined();
    expect(payload.asset.data.files).toBeUndefined();
    expect(payload.asset.data.sourceFilesIncluded).toBe(false);
    expect(payload.asset.data.downloadUrl).toContain("/download");
  });

  it("returns one selected template file chunk with a continuation offset", async () => {
    const templateDetail = {
      ...detail,
      metadata: { ...metadata, kind: "template", id: "starter-dashboard", availability: "remote", contentLevel: "remote" },
      data: {
        sourceFilesIncluded: false,
        fileSelection: {
          path: "app/page.tsx", available: true, offset: 0, limit: 4, totalLength: 8,
          nextOffset: 4, hasMore: true, encoding: "utf-8",
        },
        selectedFile: { path: "app/page.tsx", encoding: "utf-8", content: "expo" },
      },
      code: undefined,
      dependencies: [],
    };
    mocks.getPublicAssetLive.mockResolvedValue({ data: templateDetail, origin: "live" });
    const handler = registeredHandler<{ kind: string; id: string; file: string; fileOffset: number; fileLimit: number }>("stylekit_get_asset");

    const result = await handler({ kind: "template", id: "starter-dashboard", file: "app/page.tsx", fileOffset: 0, fileLimit: 4 });

    expect(mocks.getPublicAssetLive).toHaveBeenCalledWith("template", "starter-dashboard", {
      file: "app/page.tsx", fileOffset: 0, fileLimit: 4,
    });
    expect(result.isError).toBeUndefined();
    expect(result.structuredContent?.data).toMatchObject({ selectedFile: { content: "expo" } });
    expect(result.content?.[0]?.text).toContain("Next fileOffset: 4");
    expect(result.content?.[0]?.text).toContain("expo");
  });

  it("retains safe external reference metadata in MCP output", async () => {
    const externalReference = {
      ...detail,
      metadata: {
        ...metadata,
        kind: "mobile-library",
        availability: "external",
        contentLevel: "metadata",
        reference: {
          platforms: ["swiftui"],
          caution: { en: "Check platform constraints.", zh: "检查平台限制。" },
          checkedAt: "2026-10-04",
          repositoryUrl: "https://github.com/example/mobile-ui",
        },
      },
      data: { privateSource: "must not escape" },
      code: "must not escape",
      dependencies: ["private-package"],
    };
    mocks.getPublicAssetLive.mockResolvedValue({ data: externalReference, origin: "live" });
    const handler = registeredHandler<{ kind: string; id: string }>("stylekit_get_asset");

    const result = await handler({ kind: "mobile-library", id: "mobile-ui" });

    expect(result.structuredContent?.metadata).toMatchObject({
      reference: { platforms: ["swiftui"], checkedAt: "2026-10-04", repositoryUrl: "https://github.com/example/mobile-ui" },
    });
    expect(result.structuredContent?.data).toEqual({});
    expect(JSON.stringify(result.structuredContent)).not.toContain("must not escape");
    expect(JSON.stringify(result.structuredContent)).not.toContain("private-package");
  });

  it("requires a file path when an offset or chunk size is supplied", async () => {
    const handler = registeredHandler<{ kind: string; id: string; fileLimit: number }>("stylekit_get_asset");
    const result = await handler({ kind: "template", id: "starter-dashboard", fileLimit: 12000 });
    expect(result.isError).toBe(true);
    expect(result.content?.[0]?.text).toContain('Pass "file"');
    expect(mocks.getPublicAssetLive).not.toHaveBeenCalled();
  });

  it("returns a clear tool error when a template file path does not exist", async () => {
    const missingFile = {
      ...detail,
      metadata: { ...metadata, kind: "template", id: "starter-dashboard", availability: "remote", contentLevel: "remote" },
      data: {
        sourceFilesIncluded: false,
        fileSelection: { path: "missing.tsx", available: false, offset: 0, limit: 12_000, totalLength: 0, nextOffset: null, hasMore: false, encoding: null },
        files: [{ path: "app/page.tsx", size: 1240, binary: false }],
        totalFiles: 1,
        selectedFile: null,
      },
      code: undefined,
      dependencies: [],
    };
    mocks.getPublicAssetLive.mockResolvedValue({ data: missingFile, origin: "live" });
    const handler = registeredHandler<{ kind: string; id: string; file: string }>("stylekit_get_asset");

    const result = await handler({ kind: "template", id: "starter-dashboard", file: "missing.tsx" });

    expect(result.isError).toBe(true);
    expect(result.content?.[0]?.text).toContain("was not found");
    expect(result.content?.[0]?.text).toContain("listFiles");
    expect(result.content?.[0]?.text).toContain("app/page.tsx");
  });

  it("keeps the bundled snapshot usable when the live asset detail API is unsupported", async () => {
    mocks.getPublicAssetLive.mockResolvedValue({
      data: detail,
      origin: "bundled",
      failureKind: "unsupported",
      fallbackReason: "live detail and list APIs are unsupported; using the bundled snapshot",
    });
    const handler = registeredHandler<{ kind: string; id: string }>("stylekit_get_asset");

    const result = await handler({ kind: "component-pattern", id: metadata.id });

    expect(result.isError).toBeUndefined();
    expect(result.structuredContent).toMatchObject({
      metadata: { kind: "component-pattern", id: metadata.id },
      code: detail.code,
      source: "bundled",
      fallbackReason: expect.stringContaining("unsupported"),
    });
  });

  it("does not return source for an asset confirmed absent from the live catalogue", async () => {
    mocks.getPublicAssetLive.mockResolvedValue({
      data: null,
      origin: "live",
      failureKind: "not-found",
      fallbackReason: "asset was not found in the live catalogue",
    });
    const handler = registeredHandler<{ kind: string; id: string }>("stylekit_get_asset");

    const result = await handler({ kind: "component-pattern", id: metadata.id });
    const payload = JSON.parse(result.content?.[0]?.text ?? "{}");

    expect(result.isError).toBe(true);
    expect(payload).toMatchObject({ failureKind: "not-found" });
    expect(payload.asset).toBeUndefined();
    expect(JSON.stringify(payload)).not.toContain(detail.code);
  });

  it("strips accidental source from restricted detail payloads", async () => {
    const restricted = {
      ...detail,
      metadata: { ...metadata, kind: "experience-pack", availability: "restricted", contentLevel: "restricted" },
      data: { privateSource: "must not leak" },
      code: "must not leak",
      dependencies: ["private-package"],
    };
    mocks.getPublicAssetLive.mockResolvedValue({ data: restricted, origin: "live" });
    const handler = registeredHandler<{ kind: string; id: string }>("stylekit_get_asset");

    const result = await handler({ kind: "experience-pack", id: metadata.id });

    expect(result.structuredContent).toMatchObject({ metadata: { availability: "restricted" }, data: {}, dependencies: [] });
    expect(JSON.stringify(result.structuredContent)).not.toContain("must not leak");
    expect(JSON.stringify(result.structuredContent)).not.toContain("private-package");
    expect(JSON.parse(result.content?.[0]?.text ?? "{}")).toEqual(result.structuredContent);
  });

  it("strips source from metadata-only assets regardless of availability", async () => {
    const metadataOnly = {
      ...detail,
      metadata: { ...metadata, availability: "bundled", contentLevel: "metadata" },
      data: { accidentalSource: "must not escape" },
      code: "must not escape",
      dependencies: ["private-package"],
    };
    mocks.getPublicAssetLive.mockResolvedValue({ data: metadataOnly, origin: "live" });
    const handler = registeredHandler<{ kind: string; id: string }>("stylekit_get_asset");

    const result = await handler({ kind: "component-pattern", id: metadata.id });

    expect(result.structuredContent).toMatchObject({
      metadata: { availability: "bundled", contentLevel: "metadata" },
      data: {},
      dependencies: [],
    });
    expect(JSON.stringify(result.structuredContent)).not.toContain("must not escape");
    expect(JSON.stringify(result.structuredContent)).not.toContain("private-package");
  });

  it("keeps partial remote template files out of the unavailable error payload", async () => {
    const partialTemplate = {
      ...detail,
      metadata: { ...metadata, kind: "template", id: "starter-dashboard", availability: "remote", contentLevel: "remote" },
      data: { sourceFilesIncluded: true, files: { "README.md": "partial" } },
      code: "partial source must not escape",
      dependencies: ["partial-dependency"],
    };
    mocks.getPublicAssetLive.mockResolvedValue({ data: partialTemplate, origin: "live" });
    const handler = registeredHandler<{ kind: string; id: string }>("stylekit_get_asset");

    const result = await handler({ kind: "template", id: "starter-dashboard" });
    const payload = JSON.parse(result.content?.[0]?.text ?? "{}");

    expect(result.isError).toBe(true);
    expect(payload).toMatchObject({
      failureKind: "unavailable",
      asset: { metadata: { contentLevel: "remote" }, data: {} },
    });
    expect(payload.asset.code).toBeUndefined();
    expect(payload.asset.dependencies).toEqual([]);
    expect(JSON.stringify(payload)).not.toContain("partial source must not escape");
    expect(JSON.stringify(payload)).not.toContain("partial-dependency");
  });
});

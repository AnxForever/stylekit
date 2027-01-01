// Smoke test: spawn the built server over stdio and exercise every tool.
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const transport = new StdioClientTransport({
  command: "node",
  args: ["--import", new URL("../../../tools/scripts/offline-package-smoke.mjs", import.meta.url).href, "dist/index.js"],
});
const client = new Client({ name: "stylekit-mcp-smoke", version: "1.0.0" });

let failures = 0;
function check(cond, label) {
  console.log(`${cond ? "PASS" : "FAIL"}: ${label}`);
  if (!cond) failures++;
}

await client.connect(transport);

const instructions = client.getInstructions();
check(
  ["stylekit_search_styles", "stylekit_get_style", "stylekit_get_asset", "listFiles", "nextOffset"]
    .every((phrase) => instructions?.includes(phrase)),
  "stdio initialization explains discovery and paging",
);

const { tools } = await client.listTools();
const names = tools.map((t) => t.name);
check(
  ["stylekit_get_asset", "stylekit_get_style", "stylekit_lint_code", "stylekit_list_assets", "stylekit_search_styles", "stylekit_design_prompt"]
    .every((name) => names.includes(name)),
  `required tools registered (${names.join(", ")})`,
);
check(
  tools.every((t) => t.annotations?.readOnlyHint === true),
  "all tools annotated readOnlyHint",
);
check(
  tools.every((t) => t.annotations?.openWorldHint === (t.name !== "stylekit_design_prompt")),
  "only design prompts operate entirely on bundled data",
);

const prompt = await client.callTool({
  name: "stylekit_design_prompt",
  arguments: { query: "商品列表用瀑布流，卡片依次淡入，悬停抬升" },
});
check(
  prompt.structuredContent?.methods.map(({ id }) => id).join(",") === "masonry-flow,stagger-children,hover-lift" &&
    prompt.content[0].text === prompt.structuredContent.prompt && prompt.content[0].text.includes("75ms"),
  "a single Chinese task yields layout, sequencing and feedback without a prior catalog lookup",
);
const catalog = await client.callTool({
  name: "stylekit_design_prompt", arguments: { browse: true, focus: "interaction", locale: "zh", limit: 2 },
});
check(catalog.structuredContent?.hasMore === true && catalog.structuredContent.nextOffset === 2 && catalog.structuredContent.methods.every((m) => m.kind === "interaction" && m.name),
  "MCP can discover interactions by name without fetching all instructions");
const noMethod = await client.callTool({ name: "stylekit_design_prompt", arguments: { query: "no-such-method" } });
check(noMethod.isError && noMethod.content[0].text.includes("split screen"), "unknown methods return actionable guidance");

const assetPage = await client.callTool({
  name: "stylekit_list_assets",
  arguments: { kind: "component-pattern", limit: 2 },
});
check(
  assetPage.isError !== true &&
    assetPage.structuredContent?.schemaVersion === "1" &&
    Array.isArray(assetPage.structuredContent?.assets) &&
    typeof assetPage.structuredContent?.total === "number" &&
    assetPage.structuredContent?.hasMore === true && assetPage.structuredContent.nextOffset === 2 &&
    typeof assetPage.structuredContent?.source === "string" &&
    assetPage.structuredContent.assets.every((asset) => asset.kind === "component-pattern"),
  "list_assets returns a namespaced, sourced page",
);
const emptyAssetPage = await client.callTool({
  name: "stylekit_list_assets",
  arguments: { kind: "component-pattern", offset: 100000, limit: 1 },
});
check(
  emptyAssetPage.isError !== true &&
    emptyAssetPage.structuredContent?.assets?.length === 0 &&
    emptyAssetPage.structuredContent?.hasMore === false &&
    typeof emptyAssetPage.structuredContent?.source === "string",
  "list_assets returns a successful empty offset page",
);
const patternAsset = await client.callTool({
  name: "stylekit_get_asset",
  arguments: { kind: "component-pattern", id: "sidebar-fixed-standard-breadcrumb" },
});
let patternTextJson = null;
try {
  patternTextJson = JSON.parse(patternAsset.content[0].text);
} catch {
  /* ignore */
}
check(
  patternAsset.isError !== true &&
    patternAsset.structuredContent?.metadata?.kind === "component-pattern" &&
    patternAsset.structuredContent?.metadata?.id === "sidebar-fixed-standard-breadcrumb" &&
    patternAsset.structuredContent?.metadata?.contentLevel === "source" &&
    typeof patternAsset.structuredContent?.code === "string" &&
    patternAsset.structuredContent.code.includes("previewId") &&
    patternTextJson?.code === patternAsset.structuredContent?.code,
  "get_asset returns full permitted pattern source as structured and complete JSON text",
);

const search = await client.callTool({
  name: "stylekit_search_styles",
  arguments: { query: "glass" },
});
check(/glass/i.test(search.content[0].text), "search 'glass' finds glass styles");
check(
  Array.isArray(search.structuredContent?.results) &&
    search.structuredContent.results.length > 0,
  "search returns structuredContent.results",
);
check(
  typeof search.structuredContent?.has_more === "boolean" &&
    search.structuredContent.hasMore === search.structuredContent.has_more &&
    search.structuredContent?.offset === 0,
  "search keeps the legacy has_more flag aligned with hasMore",
);

const exactSearch = await client.callTool({
  name: "stylekit_search_styles",
  arguments: { query: "glassmorphism", limit: 1 },
});
check(
  exactSearch.structuredContent?.results?.[0]?.slug === "glassmorphism" &&
    exactSearch.structuredContent?.ranking === "exact",
  "search ranks an exact slug before semantic matches",
);
check(
  typeof exactSearch.structuredContent?.source === "string",
  "search returns source provenance",
);

const emptyPage = await client.callTool({
  name: "stylekit_search_styles",
  arguments: { query: "glass", offset: 100000 },
});
check(
  emptyPage.isError !== true &&
    emptyPage.structuredContent?.hasMore === false && !("nextOffset" in emptyPage.structuredContent) &&
    emptyPage.structuredContent?.count === 0 &&
    Array.isArray(emptyPage.structuredContent?.results) &&
    emptyPage.structuredContent.results.length === 0 &&
    typeof emptyPage.structuredContent?.source === "string",
  "search returns a successful structured empty page",
);

const detail = await client.callTool({
  name: "stylekit_get_style",
  arguments: { slug: "neo-brutalist" },
});
check(/neo-brutalist/i.test(detail.content[0].text), "get_style neo-brutalist");
check(
  detail.structuredContent?.shadcnInstall?.includes("/r/neo-brutalist.json"),
  "get_style includes shadcn install command",
);
check(
  Array.isArray(detail.structuredContent?.keywords) &&
    typeof detail.structuredContent?.hasRecipes === "boolean",
  "get_style returns keywords + hasRecipes",
);
check(
  detail.structuredContent?.quality?.capabilities?.readiness === "curated" &&
    Array.isArray(detail.structuredContent?.quality?.flags) &&
    ["live", "bundled"].includes(detail.structuredContent?.origin) &&
    (detail.structuredContent.origin === "live" || typeof detail.structuredContent.fallbackReason === "string"),
  "get_style returns quality capabilities and truthful live or fallback origin",
);

const tokens = await client.callTool({
  name: "stylekit_get_style",
  arguments: { slug: "neo-brutalist", include: ["tokens"] },
});
check(/radius|border/i.test(tokens.content[0].text), "get_style_tokens returns tokens");
check(
  typeof tokens.structuredContent?.tokens?.colors?.background?.primary === "string",
  "get_style_tokens returns typed structured tokens",
);
check(
  ["live", "bundled"].includes(tokens.structuredContent?.tokens?.origin) &&
    (tokens.structuredContent.tokens.origin === "live" || typeof tokens.structuredContent.tokens.fallbackReason === "string"),
  "get_style include tokens reports live origin or its bundled fallback reason",
);

const recipe = await client.callTool({
  name: "stylekit_get_style",
  arguments: { slug: "glassmorphism", include: ["recipe"], component: "button" },
});
check(
  recipe.structuredContent?.recipe?.className?.length > 0 &&
    ["live", "bundled"].includes(recipe.structuredContent?.recipe?.origin),
  "get_component_recipe returns a className and its data origin",
);

const install = await client.callTool({
  name: "stylekit_get_style",
  arguments: { slug: "synthwave" },
});
check(
  /npx shadcn add .*synthwave\.json/.test(install.structuredContent?.shadcnInstall ?? "") &&
    ["live", "bundled"].includes(install.structuredContent?.origin),
  "get_shadcn_install returns the command and separate style lookup origin",
);

const unknown = await client.callTool({
  name: "stylekit_get_style",
  arguments: { slug: "does-not-exist-xyz" },
});
check(unknown.isError === true, "unknown slug returns isError");

// lint_code must catch a real violation and hand back a usable fix.
const lintBad = await client.callTool({
  name: "stylekit_lint_code",
  arguments: {
    slug: "neo-brutalist",
    code: '<div className="rounded-xl shadow-lg" />',
  },
});
check(
  lintBad.structuredContent?.ok === false &&
    lintBad.structuredContent?.violations?.length >= 2,
  "lint_code flags forbidden classes",
);
check(
  lintBad.structuredContent?.violations?.every((v) => typeof v.reason === "string") &&
    lintBad.structuredContent?.violations?.some((v) => typeof v.fix === "string"),
  "lint_code returns reasons and at least one concrete fix",
);

// The style's own canonical classes must never be reported.
const lintGood = await client.callTool({
  name: "stylekit_lint_code",
  arguments: {
    slug: "neo-brutalist",
    code: '<div className="rounded-none border-2 border-black hidden md:block" />',
  },
});
check(lintGood.structuredContent?.ok === true, "lint_code passes conforming code");

const lintMissing = await client.callTool({
  name: "stylekit_lint_code",
  arguments: {
    slug: "neo-brutalist",
    code: '<button className="px-4" />',
    checkRequired: ["button"],
  },
});
check(
  lintMissing.structuredContent?.missingRequired?.[0]?.missing?.length > 0,
  "lint_code reports missing required classes when asked",
);

const brief = await client.callTool({ name: "stylekit_get_style", arguments: { slug: "neo-brutalist", include: ["brief"] } });
check(
  [detail.structuredContent, tokens.structuredContent?.tokens, recipe.structuredContent?.recipe, brief.structuredContent?.brief, lintBad.structuredContent]
    .every((data) => data?.source === "bundled" && data.origin === data.source),
  "style, recipe, brief and lint results expose source and the compatible origin alias",
);
check(brief.structuredContent?.brief?.schemaVersion === "stylekit-brief-v1" &&
  brief.structuredContent?.brief?.components?.button?.code?.includes("className") &&
  brief.structuredContent?.brief?.recipes?.button?.skeleton?.baseClasses?.length > 0 &&
  brief.structuredContent?.brief?.lintRules?.sources?.includes("curated") &&
  brief.structuredContent?.brief?.aiRules?.length > 0,
  "implementation brief includes instructions, template code, recipes and merged rules");
const designDocument = brief.structuredContent?.brief?.designDocument;
const briefText = brief.content[0].text;
check(
  designDocument?.schemaVersion === "stylekit-design-document-v1"
    ? designDocument.fileName === "design.md" &&
      typeof designDocument.content === "string" && designDocument.content.length > 0 &&
      briefText.includes("## Canonical design.md") && briefText.includes(designDocument.content)
    : /## Implementation brief/.test(briefText) && brief.structuredContent?.brief?.schemaVersion === "stylekit-brief-v1",
  "brief text renders the complete canonical document or its explicit legacy fallback",
);
check(
  ["live", "bundled"].includes(brief.structuredContent?.brief?.origin) &&
    ["bundled", "static", "community"].includes(brief.structuredContent?.brief?.provenance?.source) &&
    (brief.structuredContent.brief.origin === "live" || typeof brief.structuredContent.brief.fallbackReason === "string"),
  "implementation brief separates transport origin from content provenance and explains fallback",
);
check(
  lintBad.structuredContent?.contentSource === brief.structuredContent?.brief?.provenance?.source &&
    JSON.stringify([...lintBad.structuredContent.ruleSources].sort()) === JSON.stringify([...brief.structuredContent.brief.lintRules.sources].sort()),
  "lint_code uses the same brief rules and reports the distinct content source",
);
const strict = await client.callTool({ name: "stylekit_lint_code", arguments: {
  slug: "neo-brutalist", code: '<button className="p-4" />', checkRequired: ["button"], strict: true,
} });
check(strict.structuredContent?.status === "fail" && strict.structuredContent?.ok === false, "strict lint fails missing requirements");
const dynamic = await client.callTool({ name: "stylekit_lint_code", arguments: {
  slug: "neo-brutalist", code: '<div className={styles.card} />',
} });
check(dynamic.structuredContent?.status === "inconclusive" && dynamic.structuredContent?.ok === false, "runtime classes return an inconclusive structured report");

await client.close();
console.log(
  failures === 0
    ? "\nALL SMOKE TESTS PASSED"
    : `\n${failures} FAILURE(S)`,
);
process.exit(failures === 0 ? 0 : 1);

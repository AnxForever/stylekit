import { ASSET_KINDS, ASSET_SCHEMA_VERSION, isAssetKind } from "./types";
import type {
  AssetAttribution,
  AssetContentLevel,
  AssetKind,
  AssetLicense,
  AssetSummary,
  ListPublicAssetsOptions,
  PublicAssetDetail,
  PublicAssetListResponse,
} from "./types";
import { animations } from "@/lib/animations";
import { backgrounds } from "@/lib/backgrounds";
import { componentPatterns } from "@/lib/component-patterns";
import { DESIGN_PRINCIPLES } from "@/lib/design-principles";
import { getAllArchetypes } from "@/lib/archetypes";
import { gradients } from "@/lib/gradients";
import { shadows } from "@/lib/shadows";
import { getAllStyleColors } from "@/lib/styles/colors";
import { stylesMeta } from "@/lib/styles/meta";
import { getStyleBySlug } from "@/lib/styles/registry";
import { getAllRecipes } from "@/lib/styles/recipes";
import { getImplementationBrief } from "@/lib/implementation-brief";
import { SPACING_PRESETS, GRID_PRESETS, generateSpacingCSS, generateSpacingTailwind } from "@/lib/spacing";
import { SCALE_RATIOS, generateScale, generateScaleCSS, generateScaleTailwind } from "@/lib/type-scale";
import { HIERARCHY_LEVERS, SAMPLE_ELEMENTS, TEXT_LEVELS, generateHierarchyCSS } from "@/lib/visual-hierarchy";
import { fontPairings } from "@/lib/typography";
import { templateCatalog } from "@/lib/templates/catalog";
import { promptTopics } from "@/lib/prompts";
import { UI_PROMPT_EXAMPLES } from "@/lib/seo/ui-prompt-examples";
import { componentPatternPreviewSource } from "@/lib/assets/component-pattern-preview-source.generated";
import { BRAND_ASSETS } from "@/lib/brand/assets";
import { SHADER_ASSET_CATALOG } from "./shader-catalog.generated";
import { ROOMS } from "@/lib/mouse-interactions/rooms";
import { mobileLibraries } from "@/lib/mobile/catalog";
import { mobileGuidelines, mobilePatterns } from "@/lib/mobile/patterns";
import { openSourceDesignSites } from "@/lib/resources/open-source-designs";
import { STYLE_COLLECTIONS, getCollectionStyles } from "@/lib/styles/collections";
import { vocabulary } from "@/lib/animations/vocabulary";
import { translations } from "@/lib/i18n/translations";
import { DEFAULT_LIQUID_GLASS_SETTINGS } from "@/lib/liquid-glass";

const SITE_ORIGIN = "https://www.stylekit.top";
const GITHUB_ORIGIN = "https://github.com/AnxForever/stylekit/blob/main";
const MIT_LICENSE: AssetLicense = {
  name: "MIT",
  url: "https://github.com/AnxForever/stylekit/blob/main/LICENSE",
};

interface AssetInput<TData = unknown> {
  id: string;
  kind: AssetKind;
  name: string;
  nameZh?: string;
  description: string;
  tags?: string[];
  availability?: AssetSummary["availability"];
  contentLevel?: AssetContentLevel;
  sourceRef?: string;
  websiteUrl?: string;
  sourceUrls?: string[];
  license?: AssetLicense;
  attribution?: AssetAttribution;
  capabilities?: string[];
  reference?: AssetSummary["reference"];
  data: TData;
  code?: string | string[];
  codeLanguage?: PublicAssetDetail["codeLanguage"];
  dependencies?: string[];
}

function createDetail<TData>(input: AssetInput<TData>): PublicAssetDetail<TData> {
  const sourceUrls = input.sourceUrls ?? [];
  const capabilities = input.capabilities ?? [];
  const metadata: AssetSummary = {
    id: input.id,
    kind: input.kind,
    name: input.name,
    ...(input.nameZh ? { nameZh: input.nameZh } : {}),
    description: input.description,
    tags: input.tags ?? [],
    availability: input.availability ?? "bundled",
    contentLevel: input.contentLevel ?? "source",
    ...(input.sourceRef ? { sourceRef: input.sourceRef } : {}),
    ...(input.websiteUrl ? { websiteUrl: input.websiteUrl } : {}),
    ...(sourceUrls.length ? { sourceUrls: [...sourceUrls] } : {}),
    ...(input.license ? { license: input.license } : {}),
    ...(input.attribution ? { attribution: input.attribution } : {}),
    ...(capabilities.length ? { capabilities: [...capabilities] } : {}),
    ...(input.reference ? { reference: input.reference } : {}),
  };
  return {
    schemaVersion: ASSET_SCHEMA_VERSION,
    metadata,
    data: input.data,
    ...(input.code ? { code: input.code } : {}),
    ...(input.codeLanguage ? { codeLanguage: input.codeLanguage } : {}),
    dependencies: [...(input.dependencies ?? [])],
    ...(input.attribution ? { attribution: input.attribution } : {}),
    ...(input.license ? { license: input.license } : {}),
    sourceUrls: [...sourceUrls],
    capabilities: [...capabilities],
  };
}

function website(path: string): string {
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

function github(path: string): string {
  return `${GITHUB_ORIGIN}/${path}`;
}

function cssVars(entries: Array<[string, string]>): string {
  return [":root {", ...entries.map(([key, value]) => `  --${key}: ${value};`), "}"].join("\n");
}

function snippetDependencies(language: "css" | "tsx", code: string): string[] {
  const dependencies = new Set<string>();
  if (language === "tsx") dependencies.add("react");
  const imports = /\bfrom\s*["']([^"']+)["']|\bimport\s*["']([^"']+)["']/g;
  for (const match of code.matchAll(imports)) {
    const specifier = match[1] ?? match[2];
    if (!specifier || specifier.startsWith(".") || specifier.startsWith("@/")) continue;
    const segments = specifier.split("/");
    dependencies.add(specifier.startsWith("@") ? segments.slice(0, 2).join("/") : segments[0]);
  }
  return [...dependencies].sort();
}
const assets: PublicAssetDetail[] = [];
const colorPalettes = getAllStyleColors();

// Full style records, plus the complete implementation brief, component recipes,
// lint rules, tokens, readiness notes, and associated palette when present.
for (const meta of stylesMeta) {
  const style = getStyleBySlug(meta.slug);
  if (!style) continue;
  const brief = getImplementationBrief(meta.slug);
  const palette = colorPalettes.find((entry) => entry.slug === meta.slug) ?? null;
  const sourceRef = `lib/styles/${meta.slug}.ts`;
  const sourceUrls = [website(`/api/styles/${meta.slug}`), github(sourceRef), website(style.cover)];
  assets.push(createDetail({
    id: meta.slug,
    kind: "style",
    name: meta.nameEn || meta.name,
    nameZh: meta.name,
    description: meta.descriptionEn || meta.description,
    tags: [...meta.tags, meta.category, meta.styleType],
    sourceRef,
    websiteUrl: website(`/styles/${meta.slug}`),
    sourceUrls,
    license: MIT_LICENSE,
    capabilities: ["full-style-definition", "component-code", "design-tokens", "implementation-brief", "lint-rules", "component-recipes", "readiness-guidance"],
    data: { style, brief, palette },
    code: style.globalCss,
    codeLanguage: "css",
    dependencies: ["react", "tailwindcss"],
  }));
}

// These are the site's curated compositions (visual style + layout + motion),
// not the lower-level per-style button/card/input recipe skeletons.
for (const recipe of getAllRecipes()) {
  const sourceRef = "lib/styles/recipe-registry.ts";
  assets.push(createDetail({
    id: recipe.id,
    kind: "recipe",
    name: recipe.name,
    nameZh: recipe.nameZh,
    description: recipe.description,
    tags: [...recipe.tags, recipe.useCase, recipe.visualStyle, recipe.layout, ...(recipe.animations ?? [])],
    sourceRef,
    websiteUrl: website(`/recipes/${recipe.id}`),
    sourceUrls: [github(sourceRef)],
    license: MIT_LICENSE,
    capabilities: ["composition-recipe", "visual-style-reference", "layout-reference", "motion-reference"],
    data: recipe,
    code: JSON.stringify(recipe, null, 2),
    codeLanguage: "json",
    dependencies: [],
  }));
}

for (const animation of animations) {
  const sourceRef = animation.attribution?.source === "UI Moments"
    ? "lib/animations/ui-moments/motifs.ts"
    : `lib/animations/${animation.slug}/index.ts`;
  const websiteUrl = website(`/animations/${animation.slug}`);
  const codeSnippets = animation.codeSnippets.map((snippet) => ({
    ...snippet,
    dependencies: snippetDependencies(snippet.language, snippet.code),
  }));
  const dependencies = [...new Set(codeSnippets.flatMap((snippet) => snippet.dependencies))].sort();
  const upstreamAttribution: AssetAttribution | undefined = animation.attribution ?? (animation.slug === "border-beam"
    ? { source: "border-beam", author: "Jakub Antalík", license: "MIT", url: "https://github.com/Jakubantalik/border-beam" }
    : undefined);
  assets.push(createDetail({
    id: animation.slug,
    kind: "animation",
    name: animation.nameEn || animation.name,
    nameZh: animation.name,
    description: animation.descriptionEn || animation.description,
    tags: [...animation.tags, animation.category, animation.trigger, animation.difficulty],
    sourceRef,
    websiteUrl,
    sourceUrls: [github(sourceRef), ...(upstreamAttribution?.url ? [upstreamAttribution.url] : [])],
    ...(upstreamAttribution ? { attribution: upstreamAttribution } : {}),
    license: upstreamAttribution ? { name: "MIT", url: upstreamAttribution.url } : MIT_LICENSE,
    capabilities: ["animation-snippets", "performance-guidance", "accessibility-guidance"],
    data: { ...animation, codeSnippets },
    code: codeSnippets.map((snippet) => snippet.code),
    dependencies,
  }));
}

for (const background of backgrounds) {
  const sourceRef = "lib/backgrounds/index.ts";
  const attribution = background.attribution;
  const license = attribution
    ? { name: attribution.license, url: attribution.url, notes: "Follow the source attribution terms when redistributing this pattern." }
    : MIT_LICENSE;
  assets.push(createDetail({
    id: background.id,
    kind: "background",
    name: background.name,
    nameZh: background.nameZh,
    description: `${background.category} background pattern for ${background.mood.join(", ")} use cases.`,
    tags: [...background.tags, background.category, ...background.mood],
    sourceRef,
    websiteUrl: website("/resources?tab=backgrounds"),
    sourceUrls: [github(sourceRef), ...(attribution?.url ? [attribution.url] : [])],
    ...(attribution ? { attribution } : {}),
    license,
    capabilities: ["css", "tailwind-classes"],
    data: background,
    code: background.css,
    codeLanguage: "css",
    dependencies: [],
  }));
}

for (const gradient of gradients) {
  const sourceRef = "lib/gradients/index.ts";
  assets.push(createDetail({
    id: gradient.id,
    kind: "gradient",
    name: gradient.name,
    nameZh: gradient.nameZh,
    description: `${gradient.type ?? "linear"} gradient palette in the ${gradient.category} family.`,
    tags: [...gradient.mood, gradient.category, ...(gradient.type ? [gradient.type] : [])],
    sourceRef,
    websiteUrl: website("/resources?tab=gradients"),
    sourceUrls: [github(sourceRef)],
    license: MIT_LICENSE,
    capabilities: ["css", "tailwind-classes", "color-stops"],
    data: gradient,
    code: gradient.css,
    codeLanguage: "css",
    dependencies: [],
  }));
}

for (const shadow of shadows) {
  const sourceRef = "lib/shadows/index.ts";
  assets.push(createDetail({
    id: shadow.id,
    kind: "shadow",
    name: shadow.name,
    nameZh: shadow.nameZh,
    description: `${shadow.category} box-shadow preset for ${(shadow.tags ?? []).join(", ")}.`,
    tags: [...shadow.tags, shadow.category],
    sourceRef,
    websiteUrl: website("/resources?tab=shadows"),
    sourceUrls: [github(sourceRef)],
    license: MIT_LICENSE,
    capabilities: ["css", "tailwind-classes"],
    data: shadow,
    code: shadow.css,
    codeLanguage: "css",
    dependencies: [],
  }));
}

for (const pairing of fontPairings) {
  const sourceRef = "lib/typography/index.ts";
  const families = [pairing.heading, pairing.body];
  const fontUrls = families.map((spec) => {
    const family = encodeURIComponent(spec.family).replace(/%20/g, "+");
    return `https://fonts.googleapis.com/css2?family=${family}:wght@${spec.weight}&display=swap`;
  });
  const imports = fontUrls.map((url) => `@import url("${url}");`);
  const code = [
    ...imports,
    "",
    `:root { --font-heading: '${pairing.heading.family}', sans-serif; --font-body: '${pairing.body.family}', sans-serif; }`,
  ].join("\n");
  assets.push(createDetail({
    id: pairing.id,
    kind: "typography",
    name: pairing.name,
    nameZh: pairing.nameZh,
    description: pairing.description,
    tags: [...pairing.tags, pairing.category, ...pairing.mood],
    sourceRef,
    websiteUrl: website("/resources?tab=typography"),
    sourceUrls: [...new Set([pairing.sourceUrl, github(sourceRef), ...fontUrls])],
    license: { name: pairing.license, url: "https://openfontlicense.org/" },
    capabilities: ["font-pairing", "google-fonts-import", "css-variables"],
    data: pairing,
    code,
    codeLanguage: "css",
    dependencies: [],
  }));
}

for (const palette of colorPalettes) {
  const sourceRef = "lib/styles/colors.ts";
  const code = cssVars([
    ["color-primary", palette.colors.primary],
    ["color-secondary", palette.colors.secondary],
    ...palette.colors.accent.map((color, index) => [`color-accent-${index + 1}`, color] as [string, string]),
  ]);
  assets.push(createDetail({
    id: palette.slug,
    kind: "palette",
    name: palette.nameEn || palette.name,
    nameZh: palette.name,
    description: `${palette.category} color palette with ${palette.swatches.length} unique swatches.`,
    tags: [palette.category, palette.slug, ...palette.swatches],
    sourceRef,
    websiteUrl: website(`/colors?style=${encodeURIComponent(palette.slug)}`),
    sourceUrls: [github(sourceRef), website(`/api/styles/${palette.slug}`)],
    license: MIT_LICENSE,
    capabilities: ["color-swatches", "css-custom-properties", "style-reference"],
    data: palette,
    code,
    codeLanguage: "css",
    dependencies: [],
  }));
}

for (const pattern of componentPatterns) {
  const sourceRef = "components/component-patterns/pattern-previews.tsx";
  assets.push(createDetail({
    id: pattern.id,
    kind: "component-pattern",
    name: pattern.name,
    nameZh: pattern.nameZh,
    description: pattern.summary,
    tags: [...pattern.tags, pattern.family, pattern.category, pattern.sourceStyleSlug],
    sourceRef,
    websiteUrl: website(pattern.sourceHref),
    sourceUrls: [github(sourceRef)],
    license: MIT_LICENSE,
    capabilities: ["react-preview-source", "tailwind-utilities", "preview-selector"],
    data: { pattern, entryPoint: "PatternPreview", selector: { prop: "previewId", value: pattern.previewId }, sourceFile: "component-pattern-previews.tsx" },
    code: componentPatternPreviewSource,
    codeLanguage: "tsx",
    dependencies: ["react", "tailwindcss"],
  }));
}

for (const preset of SPACING_PRESETS) {
  const sourceRef = "lib/spacing/index.ts";
  const code = generateSpacingCSS(preset);
  assets.push(createDetail({
    id: preset.id,
    kind: "spacing",
    name: preset.name,
    description: preset.hint,
    tags: ["spacing", "design-tokens", `${preset.base}px-grid`],
    sourceRef,
    websiteUrl: website("/spacing"),
    sourceUrls: [github(sourceRef)],
    license: MIT_LICENSE,
    capabilities: ["spacing-scale", "css-custom-properties", "tailwind-v4-theme"],
    data: { ...preset, tokens: preset.values.map((value) => ({ ...value, rem: value.px / 16 })), tailwindV4: generateSpacingTailwind(preset) },
    code,
    codeLanguage: "css",
    dependencies: [],
  }));
}

for (const preset of GRID_PRESETS) {
  const sourceRef = "lib/spacing/index.ts";
  const code = [
    `.container {`,
    `  display: grid;`,
    `  grid-template-columns: repeat(${preset.columns}, minmax(0, 1fr));`,
    `  gap: ${preset.gutter}px;`,
    `  width: min(100% - ${preset.margin * 2}px, ${preset.maxWidth}px);`,
    `  margin-inline: auto;`,
    `}`,
  ].join("\n");
  assets.push(createDetail({
    id: preset.id,
    kind: "layout-grid",
    name: `${preset.label} ${preset.columns}-column grid`,
    description: `Responsive starting grid for ${preset.label.toLowerCase()} layouts, capped at ${preset.maxWidth}px.`,
    tags: [preset.label.toLowerCase(), "grid", `${preset.columns}-column`, "responsive-layout"],
    sourceRef,
    websiteUrl: website("/spacing"),
    sourceUrls: [github(sourceRef)],
    license: MIT_LICENSE,
    capabilities: ["css-grid", "layout-guidance"],
    data: preset,
    code,
    codeLanguage: "css",
    dependencies: [],
  }));
}

for (const principle of DESIGN_PRINCIPLES) {
  const sourceRef = "lib/design-principles/index.ts";
  assets.push(createDetail({
    id: principle.id,
    kind: "design-principle",
    name: principle.name,
    nameZh: principle.nameZh,
    description: principle.definition,
    tags: ["crap", principle.letter.toLowerCase(), principle.id],
    sourceRef,
    websiteUrl: website("/design-principles"),
    sourceUrls: [github(sourceRef)],
    license: MIT_LICENSE,
    capabilities: ["design-guidance", "self-review-checklist", "css-example"],
    data: principle,
    code: principle.snippet.code,
    codeLanguage: principle.snippet.lang === "css" ? "css" : "text",
    dependencies: [],
  }));
}

for (const lever of HIERARCHY_LEVERS) {
  const sourceRef = "lib/visual-hierarchy/index.ts";
  assets.push(createDetail({
    id: `lever-${lever.id}`,
    kind: "visual-hierarchy",
    name: `${lever.name} lever`,
    nameZh: `${lever.nameZh}杠杆`,
    description: lever.desc,
    tags: ["hierarchy-lever", lever.id],
    sourceRef,
    websiteUrl: website("/visual-hierarchy"),
    sourceUrls: [github(sourceRef)],
    license: MIT_LICENSE,
    capabilities: ["visual-hierarchy-guidance"],
    data: lever,
    dependencies: [],
  }));
}
for (const level of TEXT_LEVELS) {
  const sourceRef = "lib/visual-hierarchy/index.ts";
  const code = `.text-${level.name} {\n  font-size: ${level.size};\n  font-weight: ${level.weight};\n  opacity: ${level.opacity};\n}`;
  assets.push(createDetail({
    id: `text-${level.name}`,
    kind: "visual-hierarchy",
    name: `${level.name} text level`,
    nameZh: level.name === "primary" ? "主要文字层级" : level.name === "secondary" ? "次要文字层级" : "辅助文字层级",
    description: `${level.size} text at weight ${level.weight} with ${level.opacity} opacity.`,
    tags: ["text-hierarchy", level.name],
    sourceRef,
    websiteUrl: website("/visual-hierarchy"),
    sourceUrls: [github(sourceRef)],
    license: MIT_LICENSE,
    capabilities: ["typographic-hierarchy", "css"],
    data: level,
    code,
    codeLanguage: "css",
    dependencies: [],
  }));
}
assets.push(createDetail({
  id: "sample-elements",
  kind: "visual-hierarchy",
  name: "Sample visual hierarchy composition",
  nameZh: "视觉层级示例组合",
  description: "Example content roles with their relative size, weight, color, and space strengths.",
  tags: ["sample", "composition", "scan-order"],
  sourceRef: "lib/visual-hierarchy/index.ts",
  websiteUrl: website("/visual-hierarchy"),
  sourceUrls: [github("lib/visual-hierarchy/index.ts")],
  license: MIT_LICENSE,
  capabilities: ["sample-content", "visual-weight-input"],
  data: { elements: SAMPLE_ELEMENTS, css: generateHierarchyCSS() },
  code: generateHierarchyCSS(),
  codeLanguage: "css",
  dependencies: [],
}));

for (const ratio of SCALE_RATIOS) {
  const sourceRef = "lib/type-scale/index.ts";
  const scale = generateScale(16, ratio.value);
  const code = generateScaleCSS(scale);
  assets.push(createDetail({
    id: `ratio-${String(ratio.value).replace(".", "-")}`,
    kind: "type-scale",
    name: ratio.name,
    description: ratio.hint,
    tags: ["modular-scale", "typography", ratio.name.toLowerCase().replace(/ /g, "-")],
    sourceRef,
    websiteUrl: website("/type-scale"),
    sourceUrls: [github(sourceRef)],
    license: MIT_LICENSE,
    capabilities: ["modular-scale", "fluid-scale-generator", "css-custom-properties", "tailwind-v4-theme"],
    data: { ratio, basePx: 16, scale, css: code, tailwindV4: generateScaleTailwind(scale) },
    code,
    codeLanguage: "css",
    dependencies: [],
  }));
}

for (const archetype of getAllArchetypes()) {
  const sourceRef = "lib/archetypes/index.ts";
  assets.push(createDetail({
    id: archetype.id,
    kind: "archetype",
    name: archetype.name,
    nameZh: archetype.nameZh,
    description: archetype.description,
    tags: [...(archetype.tags ?? []), archetype.category],
    sourceRef,
    sourceUrls: [github(sourceRef)],
    license: MIT_LICENSE,
    capabilities: ["page-structure", "section-layouts", "responsive-guidance", "content-slots"],
    data: archetype,
    code: JSON.stringify(archetype, null, 2),
    codeLanguage: "json",
    dependencies: [],
  }));
}

for (const topic of promptTopics) {
  const sourceRef = "lib/prompts/topics.ts";
  const promptText = topic.prompts.map((prompt) => `## ${prompt.titleEn} (${prompt.tool})\n\n${prompt.prompt}`).join("\n\n");
  assets.push(createDetail({
    id: topic.slug,
    kind: "prompt",
    name: topic.titleEn,
    nameZh: topic.titleZh,
    description: topic.descriptionEn,
    tags: [...topic.keywords, ...topic.relatedStyleSlugs, "prompt-topic"],
    sourceRef,
    websiteUrl: website(`/prompts/${topic.slug}`),
    sourceUrls: [github(sourceRef)],
    license: MIT_LICENSE,
    capabilities: ["bilingual-topic-guidance", "tool-specific-prompts", "faq", "use-cases"],
    data: topic,
    code: promptText,
    codeLanguage: "text",
    dependencies: [],
  }));
}

for (const example of UI_PROMPT_EXAMPLES) {
  const sourceRef = "lib/seo/ui-prompt-examples.ts";
  const code = `English\n\n${example.prompt.en}\n\nChinese\n\n${example.prompt.zh}`;
  assets.push(createDetail({
    id: `example-${example.id}`,
    kind: "prompt",
    name: example.title.en,
    nameZh: example.title.zh,
    description: `${example.sourceLabel.en} / ${example.sourceLabel.zh}`,
    tags: ["prompt-example", example.id],
    sourceRef,
    websiteUrl: website("/ui-prompts"),
    sourceUrls: [github(sourceRef), website(example.sourceHref)],
    license: MIT_LICENSE,
    capabilities: ["bilingual-copyable-prompt", "source-topic-link"],
    data: example,
    code,
    codeLanguage: "text",
    dependencies: [],
  }));
}
for (const template of templateCatalog) {
  if (template.external) {
    assets.push(createDetail({
      id: template.id,
      kind: "template",
      name: template.name.en,
      nameZh: template.name.zh,
      description: template.description.en,
      tags: [template.type, ...(template.additionalTypes ?? []), "external-template"],
      availability: "external",
      contentLevel: "metadata",
      sourceRef: "lib/templates/catalog.ts",
      websiteUrl: template.external.siteUrl,
      sourceUrls: [template.external.repoUrl, template.external.siteUrl],
      license: {
        name: template.external.license?.label ?? "External project license",
        ...(template.external.license ? { url: template.external.license.url } : {}),
        notes: "Review the linked repository's license and asset or brand terms before reuse.",
      },
      capabilities: ["external-project-reference"],
      data: { ...template, sourceFilesIncluded: false },
      dependencies: [],
    }));
    continue;
  }

  const downloadUrl = website(`/api/templates/${encodeURIComponent(template.id)}/download`);
  assets.push(createDetail({
    id: template.id,
    kind: "template",
    name: template.name.en,
    nameZh: template.name.zh,
    description: template.description.en,
    tags: [template.type, ...(template.additionalTypes ?? []), template.styleSlug, "nextjs", "tailwind-v4"].filter(Boolean),
    availability: "remote",
    contentLevel: "remote",
    sourceRef: template.codePath,
    websiteUrl: website(template.href),
    sourceUrls: [downloadUrl],
    license: MIT_LICENSE,
    capabilities: ["runnable-project-download", "nextjs", "tailwind-v4"],
    data: { ...template, downloadUrl, downloadMethod: "GET", downloadFormat: "zip", sourceFilesIncluded: false },
    dependencies: [],
  }));
}

// This allow-list intentionally copies only the public product card and license
// fields. The restricted pack manifest and its installable source are never
// imported into this package.
const restrictedExperiencePacks = [
  {
    slug: "corporate-clean-saas",
    styleSlug: "corporate-clean",
    version: "0.1.0",
    tier: "pro",
    status: "preview",
    title: "Corporate Clean SaaS Workspace",
    summary: "A self-contained B2B SaaS analytics workspace with responsive navigation, business states, scoped styles, documentation, and an owned product illustration.",
    categories: ["saas", "dashboard", "corporate-clean"],
    license: {
      id: "stylekit-pro-v1",
      name: "StyleKit Pro License v1",
      sourceRedistribution: "prohibited",
      assetRedistribution: "prohibited",
      termsUrl: "https://www.stylekit.top/packs/corporate-clean-saas/license",
    },
  },
] as const;
for (const pack of restrictedExperiencePacks) {
  const termsUrl = pack.license.termsUrl;
  const license: AssetLicense = {
    name: pack.license.name,
    url: termsUrl,
    notes: "Source redistribution is prohibited. Only the public catalogue and license metadata are included here.",
  };
  assets.push(createDetail({
    id: pack.slug,
    kind: "experience-pack",
    name: pack.title,
    description: pack.summary,
    tags: [...pack.categories, pack.tier],
    availability: "restricted",
    contentLevel: "restricted",
    sourceRef: "lib/experience-packs/manifests/corporate-clean-saas.ts",
    websiteUrl: website(`/styles/${pack.styleSlug}`),
    sourceUrls: [termsUrl],
    license,
    capabilities: ["catalogue-metadata", "license-terms-link"],
    data: {
      slug: pack.slug,
      styleSlug: pack.styleSlug,
      version: pack.version,
      tier: pack.tier,
      status: pack.status,
      presentation: { title: pack.title, summary: pack.summary, categories: [...pack.categories] },
      license: { ...pack.license },
      installableSourceIncluded: false,
    },
    dependencies: [],
  }));
}


const collectionSourceRef = "lib/styles/collections.ts";
for (const collection of STYLE_COLLECTIONS) {
  const members = getCollectionStyles(collection);
  assets.push(createDetail({
    id: collection.slug,
    kind: "style-collection",
    name: collection.titleEn,
    nameZh: collection.titleZh,
    description: collection.introEn,
    tags: [collection.tag, "style-collection", "curated-styles"],
    sourceRef: collectionSourceRef,
    websiteUrl: website(`/collections/${collection.slug}`),
    sourceUrls: [github(collectionSourceRef), website(`/collections/${collection.slug}`)],
    license: MIT_LICENSE,
    capabilities: ["curated-style-collection", "member-style-links"],
    data: {
      ...collection,
      memberStyleSlugs: members.map((style) => style.slug),
      memberCount: members.length,
    },
    code: JSON.stringify({ slug: collection.slug, tag: collection.tag, memberStyleSlugs: members.map((style) => style.slug) }, null, 2),
    codeLanguage: "json",
    dependencies: [],
  }));
}

const animationBySlug = new Map(animations.map((animation) => [animation.slug, animation]));
for (const category of vocabulary) {
  for (const term of category.terms) {
    const sourceRef = "lib/animations/vocabulary.ts";
    const name = translations.en[term.nameKey];
    const nameZh = translations.zh[term.nameKey];
    const definition = translations.en[term.definitionKey];
    const definitionZh = translations.zh[term.definitionKey];
    const examples = term.examplePatterns.map((slug) => ({
      slug,
      name: animationBySlug.get(slug)?.nameEn ?? slug,
      url: website(`/animations/${slug}`),
    }));
    assets.push(createDetail({
      id: term.id,
      kind: "motion-vocabulary",
      name,
      nameZh,
      description: definition,
      tags: [category.id, "motion-vocabulary", ...term.examplePatterns],
      sourceRef,
      websiteUrl: website("/animations/vocabulary"),
      sourceUrls: [github(sourceRef), website("/animations/vocabulary")],
      license: MIT_LICENSE,
      capabilities: ["bilingual-motion-definition", "animation-cross-links"],
      data: {
        termId: term.id,
        name: { en: name, zh: nameZh },
        definition: { en: definition, zh: definitionZh },
        category: {
          id: category.id,
          name: { en: translations.en[category.nameKey], zh: translations.zh[category.nameKey] },
          description: { en: translations.en[category.blurbKey], zh: translations.zh[category.blurbKey] },
        },
        relatedTerms: [...(term.relatedTerms ?? [])],
        examples,
      },
      dependencies: [],
    }));
  }
}

for (const pattern of mobilePatterns) {
  const sourceRef = "lib/mobile/patterns.ts";
  assets.push(createDetail({
    id: pattern.id,
    kind: "mobile-pattern",
    name: pattern.name.en,
    nameZh: pattern.name.zh,
    description: pattern.description.en,
    tags: ["mobile", "mobile-pattern", pattern.id, pattern.styleSlug],
    sourceRef,
    websiteUrl: website("/mobile"),
    sourceUrls: [github(sourceRef), website(`/styles/${pattern.styleSlug}`)],
    license: MIT_LICENSE,
    capabilities: ["mobile-layout-pattern", "interaction-checklist", "responsive-guidance"],
    data: pattern,
    code: JSON.stringify(pattern, null, 2),
    codeLanguage: "json",
    dependencies: [],
  }));
}

for (const guideline of mobileGuidelines) {
  const id = guideline.title.en.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const sourceRef = "lib/mobile/patterns.ts";
  assets.push(createDetail({
    id,
    kind: "mobile-guideline",
    name: guideline.title.en,
    nameZh: guideline.title.zh,
    description: guideline.body.en,
    tags: ["mobile", "guideline", guideline.source.toLowerCase().replace(/[^a-z0-9]+/g, "-")],
    sourceRef,
    websiteUrl: website("/mobile"),
    sourceUrls: [github(sourceRef), guideline.url],
    attribution: { source: guideline.source, url: guideline.url },
    license: MIT_LICENSE,
    capabilities: ["mobile-usability-guidance", "external-standard-reference"],
    data: { ...guideline, id },
    dependencies: [],
  }));
}

for (const library of mobileLibraries) {
  const description = `${library.summary.en} Best for: ${library.bestFor.en} Caution: ${library.caution.en} Platforms: ${library.platforms.join(", ")}. Checked ${library.checkedAt}.`;
  const sourceUrls = [library.repository, library.docs];
  assets.push(createDetail({
    id: library.id,
    kind: "mobile-library",
    name: library.name,
    description,
    tags: ["mobile", "external-library", library.category, ...library.platforms, ...library.scenarios],
    availability: "external",
    contentLevel: "metadata",
    websiteUrl: library.docs,
    sourceUrls,
    attribution: { source: library.name, license: library.license, url: library.repository },
    license: { name: library.license },
    reference: {
      category: library.category,
      platforms: [...library.platforms],
      scenarios: [...library.scenarios],
      summary: { ...library.summary },
      bestFor: { ...library.bestFor },
      caution: { ...library.caution },
      components: library.components.map((component) => ({ ...component })),
      checkedAt: library.checkedAt,
      repositoryUrl: library.repository,
      demoUrl: library.docs,
    },
    capabilities: ["external-mobile-library-reference", "platform-and-license-metadata"],
    data: {
      id: library.id,
      name: library.name,
      platforms: [...library.platforms],
      category: library.category,
      summary: { ...library.summary },
      bestFor: { ...library.bestFor },
      caution: { ...library.caution },
      components: library.components.map((component) => ({ ...component })),
      license: library.license,
      repository: library.repository,
      docs: library.docs,
      checkedAt: library.checkedAt,
      scenarios: [...library.scenarios],
    },
    dependencies: [],
  }));
}

for (const shader of SHADER_ASSET_CATALOG.entries) {
  const sourceRef = SHADER_ASSET_CATALOG.provenance.source;
  // The generated snapshot guarantees JSON object defaults, so dynamic parameter keys are safe.
  const defaultParams = shader.defaultParams as Record<string, unknown>;
  const props = shader.visibleParamKeys.flatMap((key) => {
    const value = defaultParams[key];
    return value === undefined ? [] : [`      ${key}={${JSON.stringify(value)}}`];
  });
  if ("defaultImage" in shader) props.push('      image="/your-image.jpg"');
  const component = shader.componentExportName;
  const code = [
    `import { ${component} } from "@paper-design/shaders-react";`,
    "",
    "export function ShaderBackground() {",
    "  return (",
    `    <${component}`,
    ...props,
    '      style={{ width: "100%", height: "100%" }}',
    "    />",
    "  );",
    "}",
  ].join("\n");
  assets.push(createDetail({
    id: shader.id,
    kind: "shader",
    name: shader.nameEn,
    nameZh: shader.nameZh,
    description: shader.descEn,
    tags: ["shader", "webgl", "visual-effect", shader.category],
    sourceRef,
    websiteUrl: website("/resources?tab=shaders"),
    sourceUrls: [github(sourceRef), website("/resources?tab=shaders"), "https://www.npmjs.com/package/@paper-design/shaders-react"],
    attribution: {
      source: SHADER_ASSET_CATALOG.provenance.dependency,
      license: SHADER_ASSET_CATALOG.provenance.license,
      url: "https://www.npmjs.com/package/@paper-design/shaders-react",
    },
    license: { name: SHADER_ASSET_CATALOG.provenance.license, url: "https://www.apache.org/licenses/LICENSE-2.0" },
    capabilities: ["react-webgl-shader", "parameter-presets", "typed-control-metadata"],
    data: {
      ...shader,
      provenance: { ...SHADER_ASSET_CATALOG.provenance },
      catalogHiddenParamKeys: [...SHADER_ASSET_CATALOG.hiddenParams],
    },
    code,
    codeLanguage: "tsx",
    dependencies: ["react", SHADER_ASSET_CATALOG.provenance.dependency],
  }));
}

const interactionPrimitiveSources: Record<string, string> = {
  MouseStage: "components/mouse-interactions/primitives/_stage.tsx",
  FollowAura: "components/mouse-interactions/primitives/_cursor-effects.tsx",
  Trail: "components/mouse-interactions/primitives/_cursor-effects.tsx",
  Spotlight: "components/mouse-interactions/primitives/_cursor-effects.tsx",
  GlitchRGB: "components/mouse-interactions/primitives/_cursor-effects.tsx",
  Scanline: "components/mouse-interactions/primitives/_cursor-effects.tsx",
  PressDent: "components/mouse-interactions/primitives/_physics-effects.tsx",
  Mirror: "components/mouse-interactions/primitives/_physics-effects.tsx",
  Grid3D: "components/mouse-interactions/primitives/_physics-effects.tsx",
  Tilt3D: "components/mouse-interactions/primitives/_physics-effects.tsx",
  MagneticTarget: "components/mouse-interactions/primitives/_physics-effects.tsx",
  Warp: "components/mouse-interactions/primitives/_physics-effects.tsx",
  Squish: "components/mouse-interactions/primitives/_physics-effects.tsx",
  Ripple: "components/mouse-interactions/primitives/_particles.tsx",
  Confetti: "components/mouse-interactions/primitives/_particles.tsx",
  EmblemSpin: "components/mouse-interactions/primitives/_particles.tsx",
  GeometricFragments: "components/mouse-interactions/primitives/_particles.tsx",
  SpeedLine: "components/mouse-interactions/primitives/_particles.tsx",
  PaperLayer: "components/mouse-interactions/primitives/_particles.tsx",
};
const primitiveRooms = new Map<string, Array<{ room: string; props?: Record<string, unknown> }>>();
for (const room of ROOMS) {
  for (const primitive of room.stage?.primitives ?? []) {
    const examples = primitiveRooms.get(primitive.type) ?? [];
    examples.push({ room: room.slug, ...(primitive.props ? { props: primitive.props } : {}) });
    primitiveRooms.set(primitive.type, examples);
  }
}
for (const [type, sourceRef] of Object.entries(interactionPrimitiveSources)) {
  const examples = primitiveRooms.get(type) ?? [];
  assets.push(createDetail({
    id: type.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`).replace(/^-/, ""),
    kind: "interaction-primitive",
    name: type,
    description: `Composable pointer or motion primitive exposed by the StyleKit interaction room library${examples.length ? `; used in ${examples.map((example) => example.room).join(", ")}` : ""}.`,
    tags: ["interaction", "primitive", type, ...examples.map((example) => example.room)],
    sourceRef,
    websiteUrl: website("/animations/interactions"),
    sourceUrls: [github(sourceRef), github("components/mouse-interactions/primitives.tsx")],
    license: MIT_LICENSE,
    capabilities: ["react-interaction-primitive", "room-composition"],
    data: {
      type,
      sourceRef,
      importPath: "@/components/mouse-interactions/primitives",
      requiresMouseStage: type !== "MouseStage",
      roomExamples: examples,
    },
    code: JSON.stringify({ importPath: "@/components/mouse-interactions/primitives", component: type, wrapper: "MouseStage", roomExamples: examples }, null, 2),
    codeLanguage: "json",
    dependencies: ["react"],
  }));
}

for (const room of ROOMS) {
  const sourceRef = "components/mouse-interactions/rooms/registry.ts";
  const componentSource = `components/mouse-interactions/rooms/${room.slug}-room.tsx`;
  const stage = room.stage;
  assets.push(createDetail({
    id: room.slug,
    kind: "interaction-room",
    name: room.name.en,
    nameZh: room.name.zh,
    description: room.tagline.en,
    tags: ["interaction", "room", ...room.effects.en, ...room.effects.zh],
    sourceRef,
    websiteUrl: website("/animations/interactions"),
    sourceUrls: [github(sourceRef), ...(stage ? [] : [github(componentSource)])],
    license: MIT_LICENSE,
    capabilities: [stage ? "json-stage-composition" : "react-room-reference", "interactive-demo", "motion-reference"],
    data: { ...room },
    ...(stage ? { code: JSON.stringify(stage, null, 2), codeLanguage: "json" as const } : {}),
    dependencies: stage ? [] : ["react"],
  }));
}

interface VisualEffectAsset {
  id: string;
  name: string;
  nameZh: string;
  description: string;
  sourceRef: string;
  importPath: string;
  implementationRefs?: string[];
  props: Record<string, unknown>;
  usage: string;
  dependencies: string[];
  attribution?: AssetAttribution;
}
const effectAssets: VisualEffectAsset[] = [
  {
    id: "editorial-aura-frame",
    name: "Editorial Aura Frame",
    nameZh: "编辑光晕边框",
    description: "A pointer-aware, reduced-motion-aware Three.js aura rendered around foreground content.",
    sourceRef: "components/effects/editorial-aura-frame.tsx",
    implementationRefs: ["components/effects/editorial-aura-frame.module.css"],
    importPath: "@/components/effects",
    props: { accent: ["#6366f1", "#fb7185", "#2dd4bf"], intensity: "subtle", interactive: true, reducedMotionFallback: true },
    usage: 'import { EditorialAuraFrame } from "@/components/effects";\n\nexport function Preview() {\n  return <EditorialAuraFrame intensity="subtle"><div>Content</div></EditorialAuraFrame>;\n}',
    dependencies: ["react", "three"],
  },
  {
    id: "shader-field",
    name: "Shader Field",
    nameZh: "流动着色器背景",
    description: "A softly animated shader background with restrained pointer bias and reduced-motion fallback.",
    sourceRef: "components/effects/shader-field.tsx",
    implementationRefs: ["components/effects/shader-field.module.css"],
    importPath: "@/components/effects",
    props: { speed: 1, intensity: 0.7, interactive: true, reducedMotionFallback: true },
    usage: 'import { ShaderField } from "@/components/effects";\n\nexport function Preview() {\n  return <ShaderField speed={1} intensity={0.7}><div>Content</div></ShaderField>;\n}',
    dependencies: ["react", "three"],
  },
  {
    id: "constellation-field",
    name: "Constellation Field",
    nameZh: "星点粒子背景",
    description: "A seeded Three.js particle field with configurable density, point size, pointer response, and motion fallback.",
    sourceRef: "components/effects/constellation-field.tsx",
    implementationRefs: ["components/effects/constellation-field.module.css"],
    importPath: "@/components/effects",
    props: { density: "sparse", pointSize: 2.2, interactive: false, reducedMotionFallback: true },
    usage: 'import { ConstellationField } from "@/components/effects";\n\nexport function Preview() {\n  return <ConstellationField density="sparse"><div>Content</div></ConstellationField>;\n}',
    dependencies: ["react", "three"],
  },
  {
    id: "liquid-glass",
    name: "Liquid Glass",
    nameZh: "液态玻璃",
    description: "A refraction surface with a curved rim, neutral center, reduced-transparency fallback, and bounded displacement-map generation.",
    sourceRef: "components/liquid-glass/liquid-glass.tsx",
    implementationRefs: ["components/liquid-glass/liquid-glass.module.css", "lib/liquid-glass/index.ts", "lib/liquid-glass/optics.ts"],
    importPath: "@/components/liquid-glass/liquid-glass",
    props: { settings: DEFAULT_LIQUID_GLASS_SETTINGS, appearance: "default", radius: 28 },
    usage: 'import { LiquidGlass } from "@/components/liquid-glass/liquid-glass";\n\nexport function Preview() {\n  return <LiquidGlass appearance="clear" radius={28}><div>Content</div></LiquidGlass>;\n}',
    dependencies: ["react"],
  },
  {
    id: "fluid-glass",
    name: "Fluid Glass",
    nameZh: "流体玻璃交互",
    description: "An interactive glass material adapter with interruptible spring motion; text remains outside the gel deformation layer.",
    sourceRef: "components/liquid-glass/fluid-glass.tsx",
    implementationRefs: ["components/liquid-glass/fluid-glass.module.css", "components/liquid-glass/liquid-glass.tsx", "lib/liquid-glass/index.ts"],
    importPath: "@/components/liquid-glass/fluid-glass",
    props: { draggable: true },
    usage: 'import { FluidGlass } from "@/components/liquid-glass/fluid-glass";\n\nexport function Preview() {\n  return <FluidGlass draggable><div>Content</div></FluidGlass>;\n}',
    dependencies: ["react"],
    attribution: { source: "9und30/glassy-liquid", author: "thirtynine", license: "MIT", url: "https://github.com/9und30/glassy-liquid/tree/2361eb1f03979703db988180028ccc6d5fc23fe5" },
  },
  {
    id: "liquid-fusion",
    name: "Liquid Fusion",
    nameZh: "液态融合演示",
    description: "A standalone WebGL liquid surface and highlight demo for the StyleKit liquid-glass showcase.",
    sourceRef: "components/liquid-glass/liquid-fusion.tsx",
    importPath: "@/components/liquid-glass/liquid-fusion",
    implementationRefs: ["components/liquid-glass/liquid-glass.module.css"],
    props: { locale: "en" },
    usage: 'import { LiquidFusion } from "@/components/liquid-glass/liquid-fusion";\n\nexport function Preview() {\n  return <LiquidFusion locale="en" />;\n}',
    dependencies: ["react"],
  },
];
for (const effect of effectAssets) {
  const sourceRefs = [effect.sourceRef, ...(effect.implementationRefs ?? [])];
  assets.push(createDetail({
    id: effect.id,
    kind: "visual-effect",
    name: effect.name,
    nameZh: effect.nameZh,
    description: effect.description,
    tags: ["visual-effect", "react", effect.id],
    sourceRef: effect.sourceRef,
    websiteUrl: website(effect.id.includes("glass") ? "/liquid-glass" : "/resources"),
    sourceUrls: [...sourceRefs.map((sourceRef) => github(sourceRef)), ...(effect.attribution?.url ? [effect.attribution.url] : [])],
    ...(effect.attribution ? { attribution: effect.attribution } : {}),
    license: MIT_LICENSE,
    capabilities: ["reusable-react-visual-effect", ...(effect.dependencies.includes("three") ? ["webgl"] : [])],
    data: { componentPath: effect.sourceRef, sourceRefs, props: effect.props, importPath: effect.importPath },
    code: effect.usage,
    codeLanguage: "tsx",
    dependencies: [...effect.dependencies],
  }));
}

const brandMediaType = (path: string) => path.endsWith(".svg")
  ? "image/svg+xml"
  : path.endsWith(".png")
    ? "image/png"
    : path.endsWith(".ico")
      ? "image/x-icon"
      : "application/manifest+json";
for (const [key, path] of Object.entries(BRAND_ASSETS)) {
  const id = key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`).replace(/^-/, "");
  const mediaType = brandMediaType(path);
  assets.push(createDetail({
    id,
    kind: "brand-asset",
    name: `StyleKit ${key.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`)}`,
    description: `Versioned StyleKit brand file (${mediaType}); this reference grants no trademark or reuse permission.`,
    tags: ["brand", "identity", "v3", mediaType],
    availability: "remote",
    contentLevel: "remote",
    sourceRef: "lib/brand/assets.ts",
    websiteUrl: website(path),
    sourceUrls: [website(path)],
    capabilities: ["brand-file-url", "media-type"],
    data: { key, path, url: website(path), mediaType, brandVersion: "v3", usageNote: "Brand identity asset. Repository MIT licensing does not grant trademark or brand reuse permission." },
    dependencies: [],
  }));
}

for (const site of openSourceDesignSites) {
  assets.push(createDetail({
    id: site.slug,
    kind: "design-reference",
    name: site.name,
    description: site.description.en,
    tags: ["open-source", "design-reference", "external-project", site.license.toLowerCase()],
    availability: "external",
    contentLevel: "metadata",
    websiteUrl: site.demoUrl,
    sourceUrls: [site.repositoryUrl, site.demoUrl, site.licenseUrl, website(site.previewImage)],
    attribution: { source: site.name, license: site.license, url: site.repositoryUrl },
    license: { name: site.license, url: site.licenseUrl, notes: "The linked project's license governs its code and assets; review brand and media terms separately." },
    reference: {
      summary: { ...site.description },
      repositoryUrl: site.repositoryUrl,
      demoUrl: site.demoUrl,
      previewImage: website(site.previewImage),
      licenseUrl: site.licenseUrl,
    },
    capabilities: ["external-design-inspiration", "license-pinned-reference"],
    data: { ...site, previewImage: website(site.previewImage), sourceIncluded: false },
    dependencies: [],
  }));
}
const duplicateIdCounts = new Map<string, number>();
for (let index = 0; index < assets.length; index += 1) {
  const detail = assets[index];
  const originalId = detail.metadata.id;
  const key = `${detail.metadata.kind}:${originalId}`;
  const occurrence = (duplicateIdCounts.get(key) ?? 0) + 1;
  duplicateIdCounts.set(key, occurrence);
  if (occurrence < 2) continue;

  const variantId = `${originalId}-variant-${occurrence}`;
  const sourceData = detail.data;
  const data = sourceData && typeof sourceData === "object" && !Array.isArray(sourceData)
    ? { ...(sourceData as Record<string, unknown>), id: variantId, sourceId: originalId }
    : { sourceId: originalId, value: sourceData };
  assets[index] = {
    ...detail,
    metadata: {
      ...detail.metadata,
      id: variantId,
      description: `${detail.metadata.description} (catalog variant ${occurrence}; original source id: ${originalId}).`,
      tags: [...detail.metadata.tags, "id-variant", `variant-${occurrence}`],
    },
    data,
  };
}
function normalize(value: string): string {
  return value.normalize("NFKD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

function searchScore(metadata: AssetSummary, query: string): number {
  if (!query) return 0;
  const id = normalize(metadata.id);
  const name = normalize(metadata.name);
  const nameZh = normalize(metadata.nameZh ?? "");
  if (id === query) return 1000;
  if (name === query || nameZh === query) return 900;
  if (id.startsWith(query)) return 800;
  if (name.startsWith(query) || nameZh.startsWith(query)) return 700;
  if (id.includes(query)) return 600;
  if (name.includes(query) || nameZh.includes(query)) return 500;
  return 0;
}
function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

const searchable = assets.map((detail) => ({
  detail,
  searchText: normalize(JSON.stringify({ metadata: detail.metadata, data: detail.data, code: detail.code })),
}));
const assetByKey = new Map<string, PublicAssetDetail>();
for (const detail of assets) {
  const key = `${detail.metadata.kind}:${detail.metadata.id}`;
  if (assetByKey.has(key)) throw new Error(`Duplicate public asset key: ${key}`);
  assetByKey.set(key, detail);
}
const kindCounts = Object.fromEntries(
  ASSET_KINDS.map((kind) => [kind, assets.filter((asset) => asset.metadata.kind === kind).length]),
) as Record<AssetKind, number>;

/** Search the complete public bundled catalogue and return deterministic pages. */
export function listPublicAssets(options: ListPublicAssetsOptions = {}): PublicAssetListResponse {
  const { kind, query } = options;
  const offset = options.offset ?? 0;
  const limit = options.limit ?? 20;
  if (kind !== undefined && !isAssetKind(kind)) throw new RangeError(`Unknown asset kind: ${String(kind)}`);
  if (!Number.isInteger(offset) || offset < 0) throw new RangeError("offset must be a non-negative integer");
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) throw new RangeError("limit must be an integer from 1 to 100");
  if (query !== undefined && (typeof query !== "string" || query.length > 500)) throw new RangeError("query must be a string of at most 500 characters");

  const normalizedQuery = normalize(query?.trim() ?? "");
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  const matching = searchable
    .filter(({ detail, searchText }) =>
      (kind === undefined || detail.metadata.kind === kind) &&
      tokens.every((token) => searchText.includes(token)),
    )
    .map((entry, order) => ({ ...entry, order }))
    .sort((a, b) => searchScore(b.detail.metadata, normalizedQuery) - searchScore(a.detail.metadata, normalizedQuery) || a.order - b.order);
  const page = matching.slice(offset, offset + limit).map(({ detail }) => clone(detail.metadata));
  return {
    schemaVersion: ASSET_SCHEMA_VERSION,
    assets: page,
    total: matching.length,
    offset,
    limit,
    hasMore: offset + page.length < matching.length,
    kindCounts: { ...kindCounts },
  };
}

/** Return a copy of one public asset detail, or null when no record exists. */
export function getPublicAsset(kind: AssetKind, id: string): PublicAssetDetail | null {
  if (!isAssetKind(kind) || typeof id !== "string" || !id.trim()) return null;
  const detail = assetByKey.get(`${kind}:${id.trim()}`);
  return detail ? clone(detail) : null;
}

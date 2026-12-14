import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { animations } from "@/lib/animations";
import { getAllArchetypes } from "@/lib/archetypes";
import { backgrounds } from "@/lib/backgrounds";
import { componentPatterns } from "@/lib/component-patterns";
import { DESIGN_PRINCIPLES } from "@/lib/design-principles";
import { gradients } from "@/lib/gradients";
import { promptTopics } from "@/lib/prompts";
import { shadows } from "@/lib/shadows";
import { getAllStyleColors } from "@/lib/styles/colors";
import { stylesMeta } from "@/lib/styles/meta";
import { getAllRecipes } from "@/lib/styles/recipes";
import { SPACING_PRESETS, GRID_PRESETS } from "@/lib/spacing";
import { SCALE_RATIOS } from "@/lib/type-scale";
import { HIERARCHY_LEVERS, TEXT_LEVELS } from "@/lib/visual-hierarchy";
import { fontPairings } from "@/lib/typography";
import { templateCatalog } from "@/lib/templates/catalog";
import { UI_PROMPT_EXAMPLES } from "@/lib/seo/ui-prompt-examples";
import { componentPatternPreviewSource } from "@/lib/assets/component-pattern-preview-source.generated";
import { STYLE_COLLECTIONS } from "@/lib/styles/collections";
import { vocabulary } from "@/lib/animations/vocabulary";
import { mobileLibraries } from "@/lib/mobile/catalog";
import { mobileGuidelines, mobilePatterns } from "@/lib/mobile/patterns";
import { openSourceDesignSites } from "@/lib/resources/open-source-designs";
import { ROOMS } from "@/lib/mouse-interactions/rooms";
import { BRAND_ASSETS } from "@/lib/brand/assets";
import { SHADER_ASSET_CATALOG } from "@/packages/core/src/assets/shader-catalog.generated";
import {
  ASSET_KINDS,
  getPublicAsset,
  isAssetKind,
  listPublicAssets,
} from "@/lib/assets";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

function isExampleWithSlug(value: unknown): value is { slug: string } {
  return value !== null && typeof value === "object" && !Array.isArray(value) &&
    "slug" in value && typeof value.slug === "string";
}

function ids(kind: (typeof ASSET_KINDS)[number]): string[] {
  const result = listPublicAssets({ kind, limit: 100 });
  const all = [...result.assets];
  for (let offset = result.limit; offset < result.total; offset += result.limit) {
    all.push(...listPublicAssets({ kind, offset, limit: result.limit }).assets);
  }
  return all.map((asset) => asset.id);
}

describe("public asset registry", () => {
  it("exposes a runtime kind list and covers each public source registry", () => {
    expect(ASSET_KINDS).toContain("prompt");
    expect(ASSET_KINDS).not.toContain("knowledge");
    expect(isAssetKind("component-pattern")).toBe(true);
    expect(isAssetKind("user-kit")).toBe(false);
    expect(isAssetKind("knowledge")).toBe(false);

    const all = listPublicAssets({ limit: 100 });
    expect(all.schemaVersion).toBe("1");
    expect(all.total).toBeGreaterThan(0);
    expect(all.kindCounts.style).toBe(stylesMeta.length);
    expect(all.kindCounts.recipe).toBe(getAllRecipes().length);
    expect(all.kindCounts.animation).toBe(animations.length);
    expect(all.kindCounts.background).toBe(backgrounds.length);
    expect(all.kindCounts.gradient).toBe(gradients.length);
    expect(all.kindCounts.shadow).toBe(shadows.length);
    expect(all.kindCounts.typography).toBe(fontPairings.length);
    expect(all.kindCounts.palette).toBe(getAllStyleColors().length);
    expect(all.kindCounts["component-pattern"]).toBe(componentPatterns.length);
    expect(all.kindCounts.spacing).toBe(SPACING_PRESETS.length);
    expect(all.kindCounts["layout-grid"]).toBe(GRID_PRESETS.length);
    expect(all.kindCounts["design-principle"]).toBe(DESIGN_PRINCIPLES.length);
    expect(all.kindCounts["visual-hierarchy"]).toBe(HIERARCHY_LEVERS.length + TEXT_LEVELS.length + 1);
    expect(all.kindCounts["type-scale"]).toBe(SCALE_RATIOS.length);
    expect(all.kindCounts.archetype).toBe(getAllArchetypes().length);
    expect(all.kindCounts.prompt).toBe(promptTopics.length + UI_PROMPT_EXAMPLES.length);
    expect(all.kindCounts.template).toBe(templateCatalog.length);
    expect(all.kindCounts["experience-pack"]).toBe(1);

    for (const kind of ASSET_KINDS) {
      const records = ids(kind);
      expect(new Set(records).size, `${kind} IDs should be unique`).toBe(records.length);
      expect(all.kindCounts[kind], `${kind} count should have a public detail for every list row`).toBe(records.length);
      for (const id of records) {
        const detail = getPublicAsset(kind, id);
        expect(detail, `${kind}/${id} should have a detail record`).not.toBeNull();
        expect(detail!.metadata.tags).toBeInstanceOf(Array);
        expect(detail!.metadata.id).toBe(id);
      }
    }
  });

  it("returns stable, paginated summaries and searches across separated words", () => {
    const first = listPublicAssets({ kind: "animation", limit: 5 });
    const second = listPublicAssets({ kind: "animation", offset: 5, limit: 5 });
    expect(first.assets).toHaveLength(5);
    expect(first.hasMore).toBe(true);
    expect(first.total).toBe(animations.length);
    expect(first.kindCounts.animation).toBe(animations.length);
    expect(second.assets[0].id).not.toBe(first.assets[0].id);
    expect(second.offset).toBe(5);

    const disjoint = listPublicAssets({ kind: "animation", query: "glow hover", limit: 10 });
    expect(disjoint.assets.map((asset) => asset.id)).toContain("hover-glow");
    const exactName = listPublicAssets({ kind: "animation", query: "cursor aura", limit: 10 });
    expect(exactName.assets[0].id).toBe("cursor-aura");
    expect(listPublicAssets({ kind: "animation", query: "nothing-matches-this" }).total).toBe(0);
  });

  it("provides full styles, composition recipes, and dependency-aware code", () => {
    const style = getPublicAsset("style", "glassmorphism")!;
    expect(style.data).toHaveProperty("style.slug", "glassmorphism");
    expect(style.data).toHaveProperty("style.components.button.code", expect.stringContaining("<button"));
    expect(style.data).toHaveProperty("brief.slug", "glassmorphism");
    expect(style.data).toHaveProperty("brief.tokens", expect.any(Object));
    expect(style.data).toHaveProperty("palette.colors.primary", expect.any(String));
    expect(style.dependencies).toEqual(["react", "tailwindcss"]);
    expect(style.sourceUrls?.some((url) => url.endsWith("/styles/glassmorphism.svg"))).toBe(true);

    const recipe = getPublicAsset("recipe", "saas-modern-glass")!;
    expect(recipe.data).toHaveProperty("visualStyle", "liquid-glass");
    expect(recipe.data).toHaveProperty("layout", "bento-grid");
    expect(recipe.codeLanguage).toBe("json");

    const cursorAura = getPublicAsset("animation", "cursor-aura")!;
    expect(cursorAura.dependencies).toContain("react");
    const handwriting = getPublicAsset("animation", "handwriting-reveal")!;
    expect(handwriting.dependencies).toContain("framer-motion");
    expect(handwriting.data).toHaveProperty("codeSnippets", expect.arrayContaining([expect.objectContaining({ dependencies: expect.arrayContaining(["framer-motion"]) })]));

    const borderBeam = getPublicAsset("animation", "border-beam")!;
    expect(borderBeam.attribution).toEqual({
      source: "border-beam",
      author: "Jakub Antalík",
      license: "MIT",
      url: "https://github.com/Jakubantalik/border-beam",
    });
  });

  it("keeps all component previews usable and in parity with the source file", async () => {
    const source = await readFile(path.join(projectRoot, "components/component-patterns/pattern-previews.tsx"), "utf8");
    const newline = String.fromCharCode(10);
    const normalizedSource = source.split(String.fromCharCode(13) + newline).join(newline);
    const expected = normalizedSource
      .split(newline)
      .filter((line) => line !== 'import type { ComponentPatternPreviewId } from "@/lib/component-patterns";')
      .join(newline)
      .replace(/ComponentPatternPreviewId/g, "string");
    expect(componentPatternPreviewSource).toBe(expected);

    for (const pattern of componentPatterns) {
      const asset = getPublicAsset("component-pattern", pattern.id)!;
      expect(asset.code).toContain(`case "${pattern.previewId}"`);
      expect(asset.data).toHaveProperty("entryPoint", "PatternPreview");
      expect(asset.data).toHaveProperty("selector", { prop: "previewId", value: pattern.previewId });
      expect(asset.dependencies).toEqual(["react", "tailwindcss"]);
    }
  });

  it("preserves attribution and applies public/restricted availability correctly", () => {
    for (const background of backgrounds.filter((item) => item.attribution)) {
      const asset = getPublicAsset("background", background.id)!;
      expect(asset.attribution).toEqual(background.attribution);
      expect(asset.license?.name).toBe(background.attribution!.license);
    }

    const localTemplate = getPublicAsset("template", "brutal-landing")!;
    expect(localTemplate.metadata.availability).toBe("remote");
    expect(localTemplate.metadata.contentLevel).toBe("remote");
    expect(localTemplate.data).toHaveProperty("downloadUrl", "https://www.stylekit.top/api/templates/brutal-landing/download");
    expect(localTemplate.data).toHaveProperty("sourceFilesIncluded", false);
    const externalTemplate = getPublicAsset("template", "nextdevtpl")!;
    expect(externalTemplate.metadata.availability).toBe("external");
    expect(externalTemplate.data).toHaveProperty("external.repoUrl", "https://github.com/evepupil/NextDevTpl");

    const personalSite = getPublicAsset("template", "anx-portfolio")!;
    expect(personalSite.metadata.tags).toEqual(expect.arrayContaining(["portfolio", "blog"]));
    expect(personalSite.metadata.availability).toBe("external");
    expect(personalSite.license).toMatchObject({
      name: "MIT",
      url: "https://github.com/AnxForever/anx-portfolio/blob/main/LICENSE",
    });
    expect(personalSite.data).not.toHaveProperty("downloadUrl");
    expect(personalSite).not.toHaveProperty("code");

    const pack = getPublicAsset("experience-pack", "corporate-clean-saas")!;
    expect(pack.metadata.availability).toBe("restricted");
    expect(pack.metadata.contentLevel).toBe("restricted");
    expect(pack.data).toHaveProperty("installableSourceIncluded", false);
    expect(pack.data).toHaveProperty("license.sourceRedistribution", "prohibited");
    expect(pack.data).not.toHaveProperty("assets");
    expect(pack.data).not.toHaveProperty("blocks");
    expect(pack.data).not.toHaveProperty("templates");
    expect(pack).not.toHaveProperty("code");
  });

  it("maps every added public design source into searchable, provenance-aware records", () => {
    const all = listPublicAssets({ limit: 100 });
    const vocabularyCount = vocabulary.reduce((count, category) => count + category.terms.length, 0);
    expect(all.kindCounts["style-collection"]).toBe(STYLE_COLLECTIONS.length);
    expect(all.kindCounts["motion-vocabulary"]).toBe(vocabularyCount);
    expect(all.kindCounts["mobile-pattern"]).toBe(mobilePatterns.length);
    expect(all.kindCounts["mobile-guideline"]).toBe(mobileGuidelines.length);
    expect(all.kindCounts["mobile-library"]).toBe(mobileLibraries.length);
    expect(all.kindCounts.shader).toBe(SHADER_ASSET_CATALOG.entries.length);
    expect(all.kindCounts["interaction-room"]).toBe(ROOMS.length);
    expect(all.kindCounts["interaction-primitive"]).toBe(19);
    expect(all.kindCounts["visual-effect"]).toBe(6);
    expect(all.kindCounts["brand-asset"]).toBe(Object.keys(BRAND_ASSETS).length);
    expect(all.kindCounts["design-reference"]).toBe(openSourceDesignSites.length);

    const collections = ids("style-collection");
    expect(collections).toEqual(expect.arrayContaining(STYLE_COLLECTIONS.map((collection) => collection.slug)));
    for (const collection of STYLE_COLLECTIONS) {
      expect(getPublicAsset("style-collection", collection.slug)?.data).toHaveProperty("memberStyleSlugs");
    }

    for (const category of vocabulary) {
      for (const term of category.terms) {
        const asset = getPublicAsset("motion-vocabulary", term.id)!;
        expect(asset.data).toHaveProperty("definition.en", expect.any(String));
        expect(asset.data).toHaveProperty("definition.zh", expect.any(String));
        const data = asset.data;
        if (!data || typeof data !== "object" || Array.isArray(data) || !("examples" in data) || !Array.isArray(data.examples)) {
          throw new Error(`Motion term ${term.id} has no example list`);
        }
        const examples: unknown[] = data.examples;
        const validExamples = examples.filter(isExampleWithSlug);
        expect(validExamples).toHaveLength(examples.length);
        expect(validExamples.every((example) => animations.some((animation) => animation.slug === example.slug))).toBe(true);
      }
    }

    const mobileLibrary = getPublicAsset("mobile-library", mobileLibraries[0].id)!;
    expect(mobileLibrary.metadata.sourceRef).toBeUndefined();
    expect(mobileLibrary.metadata.reference).toMatchObject({
      platforms: mobileLibraries[0].platforms,
      scenarios: mobileLibraries[0].scenarios,
      caution: mobileLibraries[0].caution,
      checkedAt: mobileLibraries[0].checkedAt,
      repositoryUrl: mobileLibraries[0].repository,
    });
    expect(mobileLibrary.data).toHaveProperty("license", mobileLibraries[0].license);

    const shader = getPublicAsset("shader", SHADER_ASSET_CATALOG.entries[0].id)!;
    expect(shader.data).toHaveProperty("presets", expect.any(Array));
    expect(shader.data).toHaveProperty("visibleParamKeys", expect.any(Array));
    expect(shader.data).toHaveProperty("provenance.license", "Apache-2.0");
    expect(shader.code).toContain(SHADER_ASSET_CATALOG.entries[0].componentExportName);
    expect(shader.dependencies).toContain("@paper-design/shaders-react");

    const brand = ids("brand-asset").map((id) => getPublicAsset("brand-asset", id)!);
    const brandPaths = brand.map((asset) => {
      const data = asset.data;
      if (!data || typeof data !== "object" || Array.isArray(data) || !("path" in data) || typeof data.path !== "string") {
        throw new Error(`Brand asset ${asset.metadata.id} has no file path`);
      }
      return data.path;
    });
    expect(brandPaths.sort()).toEqual(Object.values(BRAND_ASSETS).sort());
    expect(brand.every((asset) => asset.metadata.contentLevel === "remote")).toBe(true);

    const fusion = getPublicAsset("visual-effect", "liquid-fusion")!;
    expect(fusion.code).toContain("\n");
    expect(fusion.code).not.toContain("\\n");
    expect(fusion.sourceUrls).toContain("https://github.com/AnxForever/stylekit/blob/main/components/liquid-glass/liquid-glass.module.css");

    const designReference = getPublicAsset("design-reference", openSourceDesignSites[0].slug)!;
    expect(designReference.metadata.availability).toBe("external");
    expect(designReference.metadata.reference).toMatchObject({
      repositoryUrl: openSourceDesignSites[0].repositoryUrl,
      demoUrl: openSourceDesignSites[0].demoUrl,
      licenseUrl: openSourceDesignSites[0].licenseUrl,
    });
    expect(designReference.data).toHaveProperty("sourceIncluded", false);
  });

  it("keeps bundled style colors and standalone palettes isolated across reads", () => {
    const palette = getAllStyleColors()[0];
    const style = getPublicAsset("style", palette.slug)!;
    const embedded = (style.data as { palette: typeof palette }).palette;
    expect(embedded).toEqual(palette);
    embedded.swatches.length = 0;
    expect(getPublicAsset("palette", palette.slug)?.data).toEqual(palette);
    expect(getPublicAsset("style", palette.slug)?.data).toHaveProperty("palette", palette);
  });

  it("isolates returned data and rejects invalid pagination", () => {
    const first = getPublicAsset("background", "dot-grid")!;
    const data = first.data as { tags: string[] };
    data.tags.push("mutated-by-consumer");
    expect(getPublicAsset("background", "dot-grid")!.data).not.toHaveProperty("tags", expect.arrayContaining(["mutated-by-consumer"]));
    expect(getPublicAsset("palette", "missing-color-style")).toBeNull();
    expect(() => listPublicAssets({ offset: -1 })).toThrow(RangeError);
    expect(() => listPublicAssets({ limit: 101 })).toThrow(RangeError);
    expect(() => listPublicAssets({ query: "x".repeat(501) })).toThrow(RangeError);
  });
});

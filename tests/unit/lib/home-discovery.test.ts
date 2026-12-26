import { describe, expect, it } from "vitest";
import { getAllAnimationsMeta } from "@/lib/animations/meta";
import { buildHomeDiscovery } from "@/lib/home/discovery";
import { LAYOUT_PATTERN_COUNT, VISUAL_STYLE_COUNT } from "@/lib/product/catalog-facts";
import { getCatalogSearchItems } from "@/lib/search/catalog-items";
import { getAllStylesMeta } from "@/lib/styles/meta";
import { getStyleScenarios } from "@/lib/styles/scenarios";
import { templateCatalog } from "@/lib/templates/catalog";
import { templateCoverSlugs } from "@/lib/templates/covers.generated";

const styles = getAllStylesMeta();
const animations = getAllAnimationsMeta();
const discovery = buildHomeDiscovery(styles, animations);

describe("homepage discovery", () => {
  it("keeps counts aligned with the default lists and samples distinct", () => {
    expect(discovery.counts).toEqual({
      "/styles": VISUAL_STYLE_COUNT,
      "/layouts": LAYOUT_PATTERN_COUNT,
      "/animations": animations.length,
    });
    expect(VISUAL_STYLE_COUNT + LAYOUT_PATTERN_COUNT).toBe(styles.length);
    expect(discovery.trending).toHaveLength(VISUAL_STYLE_COUNT);
    for (const list of [discovery.animations, discovery.layouts, discovery.featured]) {
      expect(new Set(list.map(({ slug }) => slug)).size).toBe(4);
    }
    expect(discovery.featured.every((style) => style.styleType === "visual")).toBe(true);
    expect(discovery.animations[0]).not.toHaveProperty("codeSnippets");
    expect(discovery.trending[0]).not.toHaveProperty("description");
  });

  it("keeps the eight homepage covers in order when the catalog is reordered", () => {
    const reordered = buildHomeDiscovery([...styles].reverse(), animations);
    expect(reordered.styles.map(({ slug }) => slug)).toEqual([
      "neo-brutalist", "editorial", "neumorphism", "bento-grid",
      "corporate-clean", "minimalist-flat", "soft-ui", "natural-organic",
    ]);
  });

  it("pairs the original visual systems with their page covers regardless of catalog order", () => {
    const reordered = buildHomeDiscovery([...styles].reverse(), animations);
    expect(reordered.featured.map(({ slug }) => slug)).toEqual([
      "neo-brutalist", "editorial", "neumorphism", "glassmorphism",
    ]);
    for (const { slug, templateId } of reordered.featured) {
      expect(templateCatalog.find(({ id }) => id === templateId)?.styleSlug).toBe(slug);
      expect(templateCoverSlugs.has(templateId)).toBe(true);
    }
  });

  it("links each combination to live entries and counts only visual styles for its use case", () => {
    expect(new Set(discovery.scenarios.map((entry) => entry.scenario)).size).toBe(6);
    for (const { scenario, style, motion, layout, count } of discovery.scenarios) {
      expect(getStyleScenarios(style)).toContain(scenario);
      expect(getStyleScenarios(layout)).toContain(scenario);
      expect(animations.some(({ slug }) => slug === motion.slug)).toBe(true);
      const matching = styles.filter((item) => item.styleType === "visual" && getStyleScenarios(item).includes(scenario));
      expect(matching.some((item) => item.slug === style.slug)).toBe(true);
      expect(count).toBe(matching.length);
    }
  });

  it("never includes a broken combination when a referenced item is missing", () => {
    const withoutMotion = buildHomeDiscovery(styles, []);
    expect(withoutMotion.scenarios).toEqual([]);
    expect(withoutMotion.animations).toEqual([]);
  });

  it.each(["zh", "en"] as const)("indexes each destination once in %s", (locale) => {
    const items = getCatalogSearchItems(locale);
    expect(new Set(items.map(({ id }) => id)).size).toBe(styles.length + animations.length);
    expect(new Set(items.map(({ href }) => href)).size).toBe(items.length);
    expect(items.filter((item) => item.type === "layout")).toHaveLength(LAYOUT_PATTERN_COUNT);
    expect(items.filter((item) => item.type === "animation")).toHaveLength(animations.length);
  });
});

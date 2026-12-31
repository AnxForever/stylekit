import { describe, expect, it } from "vitest";
import { buildHomeDiscovery } from "@/lib/home/discovery";
import { VISUAL_STYLE_COUNT } from "@/lib/product/catalog-facts";
import { getAllStylesMeta } from "@/lib/styles/meta";
import { getStyleScenarios } from "@/lib/styles/scenarios";

const styles = getAllStylesMeta();
const discovery = buildHomeDiscovery(styles);

describe("published homepage discovery", () => {
  it("keeps the published carousel and style catalog in the same order when the registry changes", () => {
    const reordered = buildHomeDiscovery([...styles].reverse());
    expect(reordered.styles.map(({ slug }) => slug)).toEqual([
      "neo-brutalist", "editorial", "neumorphism", "bento-grid",
      "corporate-clean", "minimalist-flat", "soft-ui", "natural-organic",
    ]);
    expect(reordered.styles).toEqual(discovery.styles);
  });

  it("keeps full descriptions on featured cards and sends only ranking fields for visual styles", () => {
    for (const style of discovery.styles) {
      expect(style.description).toBeTruthy();
      expect(style.descriptionEn).toBeTruthy();
    }
    expect(discovery.trending).toHaveLength(VISUAL_STYLE_COUNT);
    expect(discovery.trending.map((item) => item.slug)).not.toContain("bento-grid");
    expect(discovery.trending[0]).not.toHaveProperty("description");
    expect(discovery.trending[0]).toMatchObject({
      colors: expect.objectContaining({ primary: expect.any(String), secondary: expect.any(String) }),
      category: expect.any(String),
    });
  });

  it("keeps the published scenario order and counts only matching visual styles", () => {
    expect(discovery.scenarios.map(({ scenario }) => scenario)).toEqual([
      "saas", "dashboard", "portfolio", "blog", "marketing", "creative",
    ]);
    for (const { scenario, count } of discovery.scenarios) {
      const matching = styles.filter((item) => item.styleType === "visual" && getStyleScenarios(item).includes(scenario));
      expect(count).toBe(matching.length);
    }
  });

  it("omits unavailable styles and scenarios instead of emitting broken links", () => {
    const subset = buildHomeDiscovery(styles.filter(({ slug }) => slug === "editorial"));
    expect(subset.styles.map(({ slug }) => slug)).toEqual(["editorial"]);
    expect(subset.scenarios).toEqual([
      { scenario: "portfolio", count: 1 },
      { scenario: "blog", count: 1 },
    ]);
    expect(buildHomeDiscovery([])).toEqual({ styles: [], scenarios: [], trending: [] });
  });
});

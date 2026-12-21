import { describe, expect, it } from "vitest";
import { styles } from "@/lib/styles/registry";
import { recommendLayouts } from "@/lib/styles/layout-recommendations";

const layouts = styles.filter((style) => style.styleType === "layout");
const visualStyles = styles.filter((style) => style.styleType === "visual");

describe("layout recommendations", () => {
  it("gives every visual style three distinct layout choices", () => {
    for (const style of visualStyles) {
      const recommendations = recommendLayouts(style, layouts);
      expect(recommendations, style.slug).toHaveLength(3);
      expect(new Set(recommendations.map((item) => item.layout.slug)).size).toBe(3);
      expect(recommendations.every((item) => item.layout.styleType === "layout")).toBe(true);
    }
  });

  it("states why every layout was recommended", () => {
    for (const style of visualStyles) {
      for (const recommendation of recommendLayouts(style, layouts)) {
        if (recommendation.reason === "compatible") {
          expect(recommendation.layout.compatibleWith, `${style.slug}: ${recommendation.layout.slug}`).toContain(style.slug);
        }
        if (recommendation.reason === "scenario") {
          expect(recommendation.sharedScenarios.length, `${style.slug}: ${recommendation.layout.slug}`).toBeGreaterThan(0);
        }
        if (recommendation.reason === "family") {
          expect(recommendation.sharedScenarios, `${style.slug}: ${recommendation.layout.slug}`).toEqual([]);
        }
      }
    }
  });

  it("prioritizes an explicitly compatible layout", () => {
    const style = styles.find((candidate) => candidate.slug === "glassmorphism");
    expect(style).toBeDefined();
    const recommendations = recommendLayouts(style!, layouts);
    expect(recommendations[0].layout.slug).toBe("card-stack");
    expect(recommendations[0].reason).toBe("compatible");
  });

  it("never recommends a layout for a layout", () => {
    expect(recommendLayouts(layouts[0], layouts)).toEqual([]);
  });
});

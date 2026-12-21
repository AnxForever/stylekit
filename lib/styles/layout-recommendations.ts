import { getStyleScenarios } from "./scenarios";
import type { StyleScenario } from "./scenarios";
import type { DesignStyle } from "./types";

export type LayoutRecommendationReason = "compatible" | "scenario" | "family";

export interface LayoutRecommendation {
  layout: DesignStyle;
  reason: LayoutRecommendationReason;
  sharedScenarios: StyleScenario[];
}

/**
 * Prefer explicit compatibility, then the page jobs the layout declares through
 * scenarios, then shared visual families. The fallback keeps every visual style
 * selectable while curated pairs are filled in over time.
 */
export function recommendLayouts(
  style: DesignStyle,
  layouts: readonly DesignStyle[],
  limit = 3,
): LayoutRecommendation[] {
  if (style.styleType !== "visual") return [];
  const styleScenarios = new Set(getStyleScenarios(style));
  const styleTags = new Set(style.tags ?? []);

  return layouts
    .filter((layout) => layout.styleType === "layout" && layout.slug !== style.slug)
    .map((layout) => {
      const layoutScenarios = getStyleScenarios(layout);
      const sharedScenarios = layoutScenarios.filter((scenario) => styleScenarios.has(scenario));
      const compatible = layout.compatibleWith?.includes(style.slug) ?? false;
      const sharedTags = (layout.tags ?? []).filter((tag) => styleTags.has(tag)).length;
      const score =
        (compatible ? 100 : 0) +
        sharedScenarios.length * 10 +
        sharedTags * 2 +
        (layout.category === style.category ? 1 : 0);

      return {
        layout,
        reason: compatible
          ? "compatible" as const
          : sharedScenarios.length > 0
            ? "scenario" as const
            : "family" as const,
        sharedScenarios,
        score,
      };
    })
    .sort(
      (left, right) =>
        right.score - left.score ||
        left.layout.slug.localeCompare(right.layout.slug),
    )
    .slice(0, Math.max(0, limit))
    .map(({ layout, reason, sharedScenarios }) => ({ layout, reason, sharedScenarios }));
}

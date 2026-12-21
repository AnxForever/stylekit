/**
 * The structural family a layout pattern belongs to.
 *
 * Shared by the wireframe card and the composed preview so a layout cannot be
 * drawn one way in the selector and previewed another way.
 */
export type LayoutStructure =
  | "bento"
  | "masonry"
  | "split"
  | "full-page"
  | "timeline"
  | "stack"
  | "sidebar"
  | "magazine"
  | "hero"
  | "f-pattern"
  | "z-pattern"
  | "holy-grail"
  | "dashboard"
  | "asymmetric"
  | "parallax"
  | "horizontal";

export const LAYOUT_STRUCTURE_BY_SLUG: Record<string, LayoutStructure> = {
  "bento-grid": "bento",
  "masonry-flow": "masonry",
  "split-screen": "split",
  "full-page-scroll": "full-page",
  "timeline-vertical": "timeline",
  "card-stack": "stack",
  "sidebar-fixed": "sidebar",
  "magazine-grid": "magazine",
  "hero-fullscreen": "hero",
  "f-pattern-layout": "f-pattern",
  "z-pattern-layout": "z-pattern",
  "holy-grail-layout": "holy-grail",
  "dashboard-layout": "dashboard",
  "asymmetric-grid": "asymmetric",
  "parallax-sections": "parallax",
  scrollytelling: "parallax",
  "parallax-editorial": "magazine",
  "horizontal-gallery": "horizontal",
};

export function getLayoutStructure(slug: string): LayoutStructure {
  return LAYOUT_STRUCTURE_BY_SLUG[slug] ?? "magazine";
}

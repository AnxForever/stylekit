import type { AnimationMeta } from "@/lib/animations/types";
import type { StyleMeta } from "@/lib/styles/meta";
import { getStyleScenarios, type StyleScenario } from "@/lib/styles/scenarios";

export type PreviewItem = Pick<StyleMeta, "slug" | "name" | "nameEn">;

// Pick the examples deliberately. Registry order also serves tools and is not
// an editorial order. Each row is a usable combination of three real assets.
const combinations = [
  ["portfolio", "immersive-photo", "morphing-dialog", "bento-grid"],
  ["dashboard", "corporate-clean", "image-compare", "dashboard-layout"],
  ["saas", "linear-style", "segmented-control", "card-stack"],
  ["blog", "editorial", "text-roll", "magazine-grid"],
  ["ecommerce", "natural-organic", "card-spread", "masonry-flow"],
  ["marketing", "swiss-poster", "animated-timeline", "split-screen"],
] as const satisfies readonly [StyleScenario, string, string, string][];

function toPreview({ slug, name, nameEn }: PreviewItem): PreviewItem {
  return { slug, name, nameEn };
}

function pick<T extends PreviewItem>(items: T[], slugs: readonly string[]): T[] {
  const bySlug = new Map(items.map((item) => [item.slug, item]));
  return slugs.flatMap((slug) => bySlug.get(slug) ?? []);
}

export function buildHomeDiscovery(styles: StyleMeta[], animations: AnimationMeta[]) {
  const visual = styles.filter((item) => item.styleType === "visual");
  const layouts = styles.filter((item) => item.styleType === "layout");
  const scenarios = combinations.flatMap(([scenario, styleSlug, motionSlug, layoutSlug]) => {
    const style = visual.find((item) => item.slug === styleSlug);
    const motion = animations.find((item) => item.slug === motionSlug);
    const layout = layouts.find((item) => item.slug === layoutSlug);
    if (!style || !motion || !layout) return [];
    return [{
      scenario,
      style: toPreview(style),
      motion: toPreview(motion),
      layout: toPreview(layout),
      // /styles?scenario=… defaults to visual styles only.
      count: visual.filter((item) => getStyleScenarios(item).includes(scenario)).length,
    }];
  });

  return {
    counts: {
      "/styles": visual.length,
      "/animations": animations.length,
      "/layouts": layouts.length,
    },
    // The homepage carousel includes Bento Grid, which belongs to the layout catalog.
    styles: pick(styles, [
      "neo-brutalist", "editorial", "neumorphism", "bento-grid",
      "corporate-clean", "minimalist-flat", "soft-ui", "natural-organic",
    ]),
    animations: pick(animations, [
      "morphing-dialog", "image-compare", "segmented-control", "animated-timeline",
    ]).map(toPreview),
    layouts: pick(layouts, [
      "bento-grid", "dashboard-layout", "masonry-flow", "split-screen",
    ]).map(toPreview),
    scenarios,
    featured: pick(visual, ["vhs-aesthetic", "victorian-botanical", "witchcore", "zen-garden"]),
    trending: visual.map(toPreview),
  };
}

export type HomeDiscovery = ReturnType<typeof buildHomeDiscovery>;

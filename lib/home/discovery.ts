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

// Pair each original system with a page built from it. Keep the short captions
// local to the homepage so the catalog can use its full descriptions.
const featuredSystems = [
  {
    slug: "neo-brutalist",
    templateId: "brutal-landing",
    description: "粗黑描边围住亮色按钮，硬阴影向右下方偏移。",
    descriptionEn: "Bold outlines and hard shadows frame buttons and cards.",
  },
  {
    slug: "editorial",
    templateId: "editorial-blog",
    description: "大号衬线标题领起正文，细线和留白隔开旁注。",
    descriptionEn: "Serif headlines and fine rules guide the eye into the story.",
  },
  {
    slug: "neumorphism",
    templateId: "neumorphism-landing",
    description: "按钮和输入框沿用底色，明暗两道阴影区分凹凸。",
    descriptionEn: "Paired shadows lift buttons and recess inputs on one surface.",
  },
  {
    slug: "glassmorphism",
    templateId: "glass-landing",
    description: "磨砂面板透出背景色彩，边缘的高光勾勒出轮廓。",
    descriptionEn: "Fine highlights trace translucent panels over a blurred backdrop.",
  },
];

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
    featured: featuredSystems.flatMap((system) => {
      const style = visual.find((item) => item.slug === system.slug);
      return style ? [{ ...style, ...system }] : [];
    }),
    trending: visual.map(toPreview),
  };
}

export type HomeDiscovery = ReturnType<typeof buildHomeDiscovery>;

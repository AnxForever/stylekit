import type { AnimationMeta } from "@/lib/animations/types";
import type { StyleMeta } from "@/lib/styles/meta";
import { getStyleScenarios, type StyleScenario } from "@/lib/styles/scenarios";

export type PreviewItem = Pick<StyleMeta, "slug" | "name" | "nameEn">;
export type TrendingStyleItem = PreviewItem & Pick<StyleMeta, "colors" | "category">;

// The carousel and catalog share the published order, including the Bento layout.
const homeStyleSlugs = [
  "neo-brutalist", "editorial", "neumorphism", "bento-grid",
  "corporate-clean", "minimalist-flat", "soft-ui", "natural-organic",
] as const;

// These three catalog entries have longer descriptions in the style library.
// Use the published card copy on the homepage.
const homeDescriptions: Partial<Record<string, Pick<StyleMeta, "description" | "descriptionEn">>> = {
  neumorphism: {
    description: "柔和的内凹外凸立体效果，通过双重阴影模拟光源，浅色背景配同色系元素，营造精致的立体感。",
    descriptionEn: "Soft concave and convex 3D effects using dual shadows to simulate light sources. Light backgrounds with same-tone elements create a refined sense of depth.",
  },
  "soft-ui": {
    description: "温和友好的界面风格，柔和的阴影、圆润的边角、低饱和度的配色。适合消费类应用、社交产品、生活服务类 App。",
    descriptionEn: "Gentle and friendly interface style with soft shadows, rounded corners, and low-saturation colors. Ideal for consumer apps, social products, and lifestyle service apps.",
  },
  "natural-organic": {
    description: "温暖自然的有机风格，大地色系、自然纹理、手工感元素。适合健康品牌、有机食品、环保产品、手工艺品。",
    descriptionEn: "Warm and natural organic style with earth tones, natural textures, and handcrafted elements. Ideal for health brands, organic food, eco-friendly products, and artisan crafts.",
  },
};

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

function toTrendingStyle({ slug, name, nameEn, colors, category }: StyleMeta): TrendingStyleItem {
  return { slug, name, nameEn, colors, category };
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
    styles: pick(styles, homeStyleSlugs).map((style) => ({ ...style, ...homeDescriptions[style.slug] })),
    animations: pick(animations, [
      "morphing-dialog", "image-compare", "segmented-control", "animated-timeline",
    ]).map(toPreview),
    layouts: pick(layouts, [
      "bento-grid", "dashboard-layout", "masonry-flow", "split-screen",
    ]).map(toPreview),
    scenarios,
    trending: visual.map(toTrendingStyle),
  };
}

export type HomeDiscovery = ReturnType<typeof buildHomeDiscovery>;

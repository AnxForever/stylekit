import type { StyleMeta } from "@/lib/styles/meta";
import { getStyleScenarios, type StyleScenario } from "@/lib/styles/scenarios";

export type TrendingStyleItem = Pick<StyleMeta, "slug" | "name" | "nameEn" | "colors" | "category">;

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

const homeScenarios = [
  "saas", "dashboard", "portfolio", "blog", "marketing", "creative",
] as const satisfies readonly StyleScenario[];

export function buildHomeDiscovery(styles: StyleMeta[]) {
  const bySlug = new Map(styles.map((style) => [style.slug, style]));
  const visual = styles.filter((style) => style.styleType === "visual");
  return {
    styles: homeStyleSlugs.flatMap((slug) => {
      const style = bySlug.get(slug);
      return style ? [{ ...style, ...homeDescriptions[slug] }] : [];
    }),
    // The scenario links open the visual catalog with its default type filter.
    scenarios: homeScenarios.map((scenario) => ({
      scenario,
      count: visual.filter((style) => getStyleScenarios(style).includes(scenario)).length,
    })).filter(({ count }) => count > 0),
    trending: visual.map(({ slug, name, nameEn, colors, category }) =>
      ({ slug, name, nameEn, colors, category })),
  };
}

export type HomeDiscovery = ReturnType<typeof buildHomeDiscovery>;

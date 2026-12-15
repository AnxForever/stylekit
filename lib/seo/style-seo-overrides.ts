// Per-style metadata overrides, driven by real GSC query data. Only add an
// entry when search data shows the default title formula misses the dominant
// intent for that style. Evidence date + queries are noted per entry.

import type { Locale } from "@/lib/i18n/translations";

export interface StyleSeoOverride {
  titleEn?: string;
  titleZh?: string;
  descriptionEn?: string;
  descriptionZh?: string;
}

// GSC 90-day window ending 2026-07-29.
export const STYLE_SEO_OVERRIDES: Record<string, StyleSeoOverride> = {
  // ~331 imp, dominant intent "stripe brand color(s) #635bff #0a2540" — users
  // want the hex codes, not just the style guide.
  "stripe-style": {
    titleEn: "Stripe-Inspired Design System: Colors #635bff & #0a2540",
    descriptionEn:
      "Build a Stripe-style payment page with purple buttons, navy text and layered card shadows. Explore the palette, copy design tokens and try the UI examples.",
    titleZh: "Stripe 风格 — 品牌色 #635bff / #0a2540、AI 提示词与设计 Tokens",
    descriptionZh:
      "Stripe 品牌配色（主色 #635bff、深海军蓝 #0a2540）整理为可直接使用的设计 tokens、组件配方和 AI 提示词，稳定复刻 Stripe 式金融科技界面。",
  },
  "apple-style": {
    titleEn: "Apple Style UI: Colors, Typography & Layout Examples",
    descriptionEn: "Design an Apple-style product page with a #f5f5f7 background, #0071e3 accents and system fonts. Preview the layout and copy the color tokens.",
  },
  "frutiger-aero": {
    titleEn: "Frutiger Aero UI: Glass Panels, Glossy Buttons & CSS",
    descriptionEn: "Create a Frutiger Aero interface with sky-blue gradients, translucent panels and glossy buttons. Preview the UI and copy Tailwind examples.",
  },
  // Search Console, 28 days ending 2026-12-10: surface the practical examples
  // behind the glassmorphism and Swiss style landing pages.
  glassmorphism: {
    titleEn: "Glassmorphism UI: Frosted Glass CSS, Cards & AI Prompts",
    descriptionEn: "Build a glassmorphism card with backdrop blur, a translucent fill and a light top edge. Preview the result and copy Tailwind examples and AI prompts.",
    titleZh: "玻璃拟态 UI：毛玻璃 CSS 效果、卡片示例与 AI 提示词",
    descriptionZh: "用背景模糊、半透明底色与顶部高光实现毛玻璃卡片。查看实际界面、Tailwind 示例和可复制的 AI 提示词。",
  },
  "swiss-style": {
    titleEn: "Swiss International Style: Grid Layouts & Typography for UI",
    descriptionEn: "Explore Swiss graphic design on the web. See how grids, sans-serif type and asymmetric spacing organize a page, with UI examples and prompts.",
    titleZh: "瑞士国际主义风格 (Swiss International Style) — 网格排版与 AI 提示词",
    descriptionZh:
      "瑞士国际主义（国际主义平面设计风格）：严格网格、无衬线字体、客观排版。包含设计 tokens、组件配方和 AI 提示词指南。",
  },
  // zh query "包豪斯配色" — surface the palette intent.
  bauhaus: {
    titleZh: "包豪斯风格 (Bauhaus) — 配色、几何构成与 AI 提示词",
    descriptionZh:
      "包豪斯经典配色（红黄蓝三原色 + 黑白）与功能主义几何构成，整理为设计 tokens、组件配方和 AI 提示词指南。",
  },
};

export function getStyleSeoOverride(
  slug: string,
  locale: Locale
): { title?: string; description?: string } {
  const override = STYLE_SEO_OVERRIDES[slug];
  if (!override) return {};
  return locale === "zh"
    ? { title: override.titleZh, description: override.descriptionZh }
    : { title: override.titleEn, description: override.descriptionEn };
}

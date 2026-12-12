import type { DesignSpec } from "../types";

export const swissBauhausPixelSpec: DesignSpec = {
  slug: "swiss-bauhaus-pixel",
  name: "瑞士包豪斯像素海报",
  nameEn: "Swiss-Bauhaus Pixel Poster",
  sourceUrl: "https://gitskins.blessc.com/#swiss-bauhaus-pixel",
  cover: "/styles/swiss-bauhaus-pixel.svg",
  theme: "light",
  northStar: {
    zh: "零圆角瑞士网格承载像素字标与 6px 正交编织纹，正文保持纯白或纯墨高对比。",
    en: "Zero-radius Swiss grid architecture meets geometric pixel wordmarks and 6px orthogonal weaves, while content panels remain flat and high-contrast.",
  },
  summary: {
    zh: "Swiss-Bauhaus Pixel Poster 将平面海报的 0px 直角网格与像素图形语法扩展为完整的响应式网页设计系统。浅色模式以暖画廊纸（#FAF9F5）和纯白面板为主，深色模式切换为石板墨（#101115）与深灰表面（#16181F）。四种 6px 正交编织纹理（plus、cross、tartan、basket）只用于 Hero 右侧色块和项目卡 54px 顶带，配合 4px 硬边缘包豪斯阴影与括弧索引标签，在桌面 4 栏与移动端单列之间稳定折叠。",
    en: "Swiss-Bauhaus Pixel Poster translates graphic poster rigor into a full responsive web system. Light mode pairs warm gallery paper (#FAF9F5) with crisp white surfaces; dark mode shifts to slate ink (#101115) and #16181F panels. Four 6px orthogonal pixel weaves (plus, cross, tartan, basket) stay confined to hero swatches and 54px card header bands, accented by 4px hard Bauhaus offset shadows and parenthetical monospace indices across desktop and mobile breakpoints.",
  },
  colors: [
    {
      name: "墨黑",
      nameEn: "Obsidian Ink",
      value: "#0a0a0a",
      group: "brand",
      role: {
        zh: "1px 网格线、主按钮填充、4px 硬阴影与主标题文字。",
        en: "1px structural grid rules, primary buttons, 4px hard shadows, and primary headlines.",
      },
      token: "--sbp-ink",
    },
    {
      name: "暖画廊纸",
      nameEn: "Warm Gallery Paper",
      value: "#faf9f5",
      group: "surface",
      role: {
        zh: "浅色模式页面底色，与纯白卡片形成微妙纸面层次。",
        en: "Light mode page ground, establishing subtle paper separation against pure white cards.",
      },
      token: "--sbp-paper",
    },
    {
      name: "钴蓝",
      nameEn: "Bauhaus Cobalt",
      value: "#2370e8",
      group: "accent",
      role: {
        zh: "主交互悬停高亮、键盘焦点环与第一序列项目卡编织顶带。",
        en: "Primary hover highlight, keyboard focus rings, and flagship card weave band.",
      },
      token: "--sbp-cobalt",
    },
    {
      name: "晴空蓝",
      nameEn: "Hydro Sky",
      value: "#7cc4fa",
      group: "accent",
      role: {
        zh: "Hero 右侧编织主视觉块与命令按钮像素指示点。",
        en: "Hero right-field weave surface and button pixel indicator square.",
      },
      token: "--sbp-sky",
    },
    {
      name: "兰紫 / 翠绿 / 琥珀",
      nameEn: "Orchid / Emerald / Amber",
      value: "#f3acf0",
      group: "accent",
      role: {
        zh: "第二至第四项目卡编织顶带分类色，不可直接承载小号正文。",
        en: "Secondary card header weave bands (paired with #2ba676 and #f5b700); avoid placing dense small body text over weaves.",
      },
      token: "--sbp-orchid",
    },
  ],
  fonts: [
    {
      family: "JetBrains Mono",
      substitute: "ui-monospace, SFMono-Regular, Consolas, monospace",
      weights: [400, 600, 700, 800],
      sizes: [11, 12, 14, 18, 28, 44],
      lineHeight: { display: 1.05, heading: 1.2, body: 1.5 },
      tracking: { display: "-0.02em", label: "0.06em" },
      role: {
        zh: "像素风格标题、括弧编号标签 (01)、指标数值与命令行交互条。",
        en: "Pixel-inspired display titles, parenthetical index tags (01), metric readouts, and command bars.",
      },
      token: "--font-mono",
    },
    {
      family: "Inter Tight",
      substitute: "Inter, system-ui, sans-serif",
      weights: [400, 500, 600, 700],
      sizes: [12, 14, 15, 18, 22],
      lineHeight: { display: 1.15, heading: 1.3, body: 1.55 },
      tracking: { display: "-0.02em", label: "0.02em" },
      role: {
        zh: "卡片项目描述、正文说明与双语内容混排。",
        en: "Project summaries, body explanations, and bilingual UI copy.",
      },
      token: "--font-sans",
    },
  ],
  typeScale: [
    { role: "display", font: "mono", weight: 800, size: 44, lineHeight: 1.05, tracking: "-0.03em", token: "--text-display" },
    { role: "heading", font: "mono", weight: 700, size: 28, lineHeight: 1.2, tracking: "-0.02em", token: "--text-heading" },
    { role: "card-title", font: "sans", weight: 700, size: 20, lineHeight: 1.25, token: "--text-card-title" },
    { role: "body", font: "sans", weight: 400, size: 15, lineHeight: 1.55, token: "--text-body" },
    { role: "meta", font: "mono", weight: 600, size: 12, lineHeight: 1.4, tracking: "0.04em", token: "--text-meta" },
  ],
  spacing: {
    base: 4,
    density: "compact",
    scale: [4, 8, 12, 16, 20, 24, 32, 48],
    maxWidth: 1152,
    sectionGap: 36,
    cardPadding: 16,
    elementGap: 12,
  },
  radii: [
    { element: "cards", value: "0" },
    { element: "buttons", value: "0" },
    { element: "inputs", value: "0" },
    { element: "badges", value: "0" },
  ],
  surfaces: [
    { level: 0, name: "Gallery Paper / Slate Ink", value: "#faf9f5", purpose: "Light page ground (Dark: #101115)." },
    { level: 1, name: "Poster Panel", value: "#ffffff", purpose: "Card and hero container surface (Dark: #16181f)." },
    { level: 2, name: "Weave Header Band", value: "#7cc4fa", purpose: "54px orthogonal pixel weave header zone." },
  ],
  elevation: [
    { name: "Grid Rule", value: "1px solid #0a0a0a (Dark: #2e313d)" },
    { name: "Bauhaus Offset", value: "4px 4px 0 0 #0a0a0a (featured frames and portrait)" },
  ],
  components: [
    {
      name: "Pixel Block Button",
      role: { zh: "主操作命令按钮", en: "Primary poster action trigger" },
      construction: {
        zh: "0px 直角，1px 墨黑边框，左侧 6x6px 亮青像素方块，最小高度 44px，悬停切换钴蓝。",
        en: "0px corners, 1px ink border, 6x6px cyan pixel square, min-height 44px, shifts to cobalt on hover.",
      },
      sizes: "min-height 44px; padding 10px 16px",
      states: "default: ink fill; hover: cobalt fill; focus-visible: 2px cobalt outline; disabled: 60% opacity",
    },
    {
      name: "Weave-Band Project Card",
      role: { zh: "带编织顶带与像素徽标的项目卡", en: "Project showcase card with weave header" },
      construction: {
        zh: "顶部 54px 正交编织带承载黑色 (01) 索引块与 44px 像素徽标，底部纯白正文区配 1px 底部分割线与 4px 硬偏移阴影。",
        en: "54px top weave band carrying black (01) badge and 44px pixel emblem over a crisp white body panel and 4px hard offset shadow.",
      },
      states: "default: 1px #0a0a0a border; hover: #2370e8 border highlight",
    },
    {
      name: "Grid Query Input",
      role: { zh: "等宽检索框", en: "Monospace filter input" },
      construction: {
        zh: "0px 直角纯白底框，1px 实线边框，44px 高度，占位文本对比度 >= 4.5:1。",
        en: "0px square white field with 1px ink rule, 44px height, and >= 4.5:1 placeholder contrast.",
      },
      states: "default: #0a0a0a rule; focus-visible: 2px #2370e8 ring",
    },
  ],
  imagery: {
    zh: "使用 CSS 6px 正交编织图案与 16x16 / 28x28 crispEdges 像素 SVG，不依赖位图纹理或渐变模糊。",
    en: "Use CSS 6px orthogonal weaves and crispEdges pixel SVGs rather than raster textures or soft gradients.",
  },
  layout: {
    zh: "桌面端采用 1.5fr / 1fr 分栏海报主图与 4 栏底部指标条；窄屏自动折叠为单列海报与 2x2 指标网格。",
    en: "Desktop pairs a 1.5fr/1fr split poster hero with a 4-column metric bar; narrow screens collapse cleanly to single column and 2x2 metrics.",
  },
  dos: [
    { zh: "保持全站 0px 直角与 1px 网格线纪律。", en: "Enforce 0px corners and 1px grid rules across every surface." },
    { zh: "仅在顶带与主图色块中使用 6px 正交像素编织纹。", en: "Confine 6px orthogonal weaves to header bands and hero swatches." },
    { zh: "同时实现浅色暖画廊纸与深色石板墨主题。", en: "Provide balanced Light Gallery Paper and Dark Slate Ink modes." },
    { zh: "为像素闪烁动画提供 prefers-reduced-motion 降级。", en: "Respect prefers-reduced-motion on pixel cursor and portrait blink animations." },
  ],
  donts: [
    { zh: "不要使用 rounded-md/lg/full 等圆角或胶囊徽章。", en: "Do not introduce rounded-md, rounded-lg, or pill radii." },
    { zh: "不要使用模糊阴影或 backdrop-blur。", en: "Avoid blurred shadows or backdrop-blur glass panels." },
    { zh: "不要把小号长段落正文直接叠放在编织纹理上。", en: "Never place dense small body copy directly over weave patterns." },
  ],
  promptGuide: {
    quickColors: {
      ink: "#0a0a0a",
      paper: "#faf9f5",
      cobalt: "#2370e8",
      sky: "#7cc4fa",
      orchid: "#f3acf0",
      emerald: "#2ba676",
    },
    prompts: [
      {
        zh: "使用瑞士包豪斯像素海报（Swiss-Bauhaus Pixel Poster）风格构建开发者展示页：严格 0px 直角与 1px #0a0a0a 网格，浅色 #faf9f5 / 深色 #101115 双主题切换，Hero 含像素标题与 6px 正交编织色块，项目卡片带 54px 编织顶带与 4px 硬阴影，支持 44px 触控与移动端 2x2 折叠。",
        en: "Build a developer showcase in Swiss-Bauhaus Pixel Poster style: strict 0px corners and 1px #0a0a0a rules, Light (#faf9f5) and Dark (#101115) toggle, split Hero with pixel headline and 6px orthogonal weave field, 54px weave-topped project cards with 4px hard shadow, 44px touch targets, and responsive 2x2 mobile collapse.",
      },
    ],
  },
  similar: [
    { name: "Bauhaus", slug: "bauhaus", why: { zh: "同源包豪斯几何原色与硬朗对齐，本风格叠加了 6px 像素编织与双主题网格。", en: "Shares Bauhaus primary color geometry while adding 6px pixel weaves and dual-theme poster grids." } },
    { name: "Swiss Style", slug: "swiss-style", why: { zh: "共用瑞士国际网格纪律，本风格注入像素字标与硬边缘偏移阴影。", en: "Shares Swiss grid discipline enhanced with pixel wordmarks and hard offset shadows." } },
  ],
  completeness: "full",
};

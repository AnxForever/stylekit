import type { DesignStyle } from "./types";

export const watercolorStyle: DesignStyle = {
  slug: "watercolor-style",
  name: "水彩渐变风",
  nameEn: "Watercolor Wash",
  description:
    "以 CSS 轻量渐变模拟水彩洗色：柔和色带、纸张色背景与轻微模糊边缘，使用少量渐变即可形成通透的艺术界面。",
  descriptionEn:
    "A lightweight CSS-gradient take on watercolor: soft color washes, warm paper backgrounds, and gently blurred edges create an artistic, airy interface without heavy paint simulations.",
  cover: "/styles/watercolor-style.svg",
  styleType: "visual",
  tags: [],
  category: "expressive",
  colors: {
    primary: "#4a6fa5",
    secondary: "#faf8f5",
    accent: ["#e8a87c", "#85cdca", "#c38d94", "#d4a373"],
  },
  keywords: ["水彩", "水彩渐变", "CSS 渐变", "轻量", "柔和", "纸张", "艺术", "流动", "诗意", "expressive", "bold", "vibrant"],
  keywordsEn: ["watercolor wash", "CSS gradients", "lightweight gradients", "soft gradients", "blurred edges", "watercolor background", "pastel wash", "flowing colors", "paper texture", "artistic UI", "poetic design", "watercolor website"],

  philosophy: `Watercolor Wash 是一种以 CSS 轻量渐变模拟水彩洗色的设计风格，通过柔和的颜色渐变、模糊的边缘和流动的色彩扩散，为界面注入艺术气息和诗意感受。

核心理念：
- CSS 洗色：优先用 linear-gradient 与 radial-gradient 叠加少量色带，避免重型图像或复杂滤镜
- 流动感：颜色像水彩一样自然渗透和扩散
- 柔和边缘：没有硬朗的边界线，一切都柔和过渡
- 纸张质感：底层保留水彩纸的温暖纹理
- 透明叠加：透明只用于背景与装饰层，正文和控件文字使用实心、足够不透明的颜色

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问`,

  philosophyEn: `Watercolor Wash uses lightweight CSS gradients to evoke watercolor painting, injecting artistic atmosphere and poetic feeling into interfaces through soft color washes, blurred edges, and flowing color diffusion.

Core principles:
- CSS washes: Layer a few linear-gradient and radial-gradient bands instead of heavy images or complex filters
- Fluidity: Colors naturally permeate and diffuse like watercolors
- Soft edges: No hard boundary lines, everything transitions softly
- Paper texture: Underlying warm watercolor paper texture preserved
- Transparent layering: Reserve transparency for backgrounds and decoration; keep body and control text solid and sufficiently opaque`,

  doList: [
    "使用柔和的渐变 bg-gradient-to-* 模拟水彩渗透",
    "半透明色彩 opacity 或 rgba 仅用于背景与装饰，正文和控件文字使用实心高对比色",
    "使用大圆角 rounded-3xl 或 rounded-full 柔化边缘",
    "使用温暖的纸张色背景 bg-[#faf8f5]",
    "使用柔和的阴影 shadow-lg 配合低透明度",
    "使用衬线字体增加艺术感",
  ],

  doListEn: [
    "Use soft gradients bg-gradient-to-* to simulate watercolor permeation",
    "Use opacity or rgba transparency only for backgrounds and decoration; use solid, high-contrast colors for body and control text",
    "Use large border radii rounded-3xl or rounded-full to soften edges",
    "Use warm paper-colored background bg-[#faf8f5]",
    "Use soft shadows shadow-lg with low opacity",
    "Use serif fonts to add artistic feel",
  ],

  dontList: [
    "禁止使用硬边框 border-4 border-black",
    "禁止使用硬边阴影 shadow-[px_px_0_color]",
    "禁止使用纯黑色背景",
    "禁止使用直角 rounded-none",
    "禁止使用过于饱和或刺眼的颜色",
  ],

  dontListEn: [
    "Do NOT use hard borders border-4 border-black",
    "Do NOT use hard-edge shadows shadow-[px_px_0_color]",
    "Do NOT use pure black backgrounds",
    "Do NOT use sharp corners rounded-none",
    "Do NOT use overly saturated or glaring colors",
  ],

  components: {
    button: {
      name: "按钮",
      description: "水彩渐变按钮，柔和渐变和模糊边缘",
      code: `<button className="px-8 py-4 bg-gradient-to-r from-[#4a6fa5]/25 to-[#85cdca]/45 rounded-full text-[#243b53] font-serif shadow-lg shadow-[#4a6fa5]/20 hover:shadow-[0_10px_40px_rgba(74,111,165,0.35)] hover:from-[#4a6fa5]/35 hover:to-[#85cdca]/55 active:scale-[0.98] active:shadow-[0_2px_10px_rgba(74,111,165,0.2)] transition-[background-image,box-shadow,transform] duration-200 ease-in-out">
  Explore
</button>`,
    },
    card: {
      name: "卡片",
      description: "水彩渐变风卡片",
      code: `<div className="group p-8 bg-gradient-to-br from-[#e8a87c]/20 via-white to-[#85cdca]/20 rounded-3xl shadow-lg shadow-[#4a6fa5]/10 border border-[#4a6fa5]/10 backdrop-blur-sm hover:from-[#e8a87c]/30 hover:to-[#85cdca]/30 hover:shadow-[0_12px_40px_rgba(74,111,165,0.18)] transition-[background-image,box-shadow,transform] duration-200 ease-in-out relative overflow-hidden">
  <div className="absolute -top-8 -right-8 w-24 h-24 bg-[#85cdca]/30 rounded-full blur-2xl group-hover:scale-150 group-hover:bg-[#85cdca]/40 transition-[background-color,transform] duration-200 ease-in-out" />
  <h3 className="relative z-10 text-xl font-serif text-[#4a6fa5] mb-3 group-hover:text-[#3a5f95] transition-colors duration-200">
    Watercolor Card
  </h3>
  <p className="relative z-10 text-[#6b7280] leading-relaxed">
    Colors flowing like water on paper
  </p>
</div>`,
    },
    input: {
      name: "输入框",
      description: "水彩风格输入框",
      code: `<input
  type="text"
  placeholder="Write here..."
  className="
    w-full px-5 py-4
    bg-white/60
    border border-[#4a6fa5]/20
    rounded-2xl
    text-[#4a6fa5] placeholder-[#4a6fa5]
    font-serif
    focus:outline-none focus:border-[#4a6fa5]/40 focus:bg-white/80
    focus:shadow-lg focus:shadow-[#4a6fa5]/10
    transition-[background-color,background-image,border-color,box-shadow,transform] duration-200
  "
/>`,
    },
    nav: {
      name: "导航栏",
      description: "水彩风格导航栏",
      code: `<nav className="
  px-6 py-4
  bg-gradient-to-r from-[#faf8f5] via-[#e8a87c]/10 to-[#85cdca]/10
  border-b border-[#4a6fa5]/10
">
  <div className="max-w-4xl mx-auto flex items-center justify-between">
    <a href="/" className="text-[#4a6fa5] font-serif text-xl italic">
      Aquarelle
    </a>
    <div className="flex gap-6">
      <a href="#" className="text-[#4a6fa5] hover:text-[#4a6fa5] font-serif transition-colors">
        Gallery
      </a>
      <a href="#" className="text-[#4a6fa5] hover:text-[#4a6fa5] font-serif transition-colors">
        About
      </a>
    </div>
  </div>
</nav>`,
    },
    hero: {
      name: "Hero 区块",
      description: "水彩风格 Hero 展示区域",
      code: `<section className="
  min-h-screen
  flex flex-col items-center justify-center
  bg-[#faf8f5]
  px-6 py-20
  relative overflow-hidden
">
  <div className="absolute top-20 left-10 w-64 h-64 bg-[#e8a87c]/20 rounded-full blur-3xl" />
  <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#85cdca]/20 rounded-full blur-3xl" />
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#c38d94]/10 rounded-full blur-3xl" />
  <h1 className="
    text-4xl md:text-6xl
    font-serif italic
    text-[#4a6fa5]
    mb-4
    relative z-10
  ">
    Watercolor Wash
  </h1>
  <p className="text-xl font-serif text-[#6b7280] mb-8 relative z-10">
    Where colors dance and flow freely
  </p>
  <button className="
    relative z-10
    px-8 py-4
    bg-gradient-to-r from-[#4a6fa5]/25 to-[#85cdca]/45
    rounded-full
    text-[#243b53] font-serif text-lg
    shadow-lg shadow-[#4a6fa5]/20
    hover:from-[#4a6fa5]/35 hover:to-[#85cdca]/55
    hover:shadow-xl hover:shadow-[#4a6fa5]/30
    transition-[background-color,background-image,border-color,box-shadow,transform] duration-200
  ">
    Begin Painting
  </button>
</section>`,
    },
  },

  globalCss: `/* Watercolor Wash 全局样式 */

:root {
  --wc-blue: #4a6fa5;
  --wc-paper: #faf8f5;
  --wc-peach: #e8a87c;
  --wc-teal: #85cdca;
  --wc-rose: #c38d94;
  --wc-sand: #d4a373;
}

/* 水彩纸张背景 */
.wc-paper {
  background-color: var(--wc-paper);
}

/* 水彩晕染效果 */
.wc-wash {
  background: radial-gradient(ellipse at 30% 50%, rgba(232, 168, 124, 0.15) 0%, transparent 60%),
              radial-gradient(ellipse at 70% 30%, rgba(133, 205, 202, 0.15) 0%, transparent 60%),
              radial-gradient(ellipse at 50% 80%, rgba(195, 141, 148, 0.1) 0%, transparent 60%);
}

/* 水彩边缘模糊 */
.wc-soft-edge {
  border-radius: 24px;
  box-shadow: 0 8px 30px rgba(74, 111, 165, 0.1);
}

/* 水彩文字 */
.wc-text {
  font-family: 'Georgia', 'Playfair Display', serif;
  font-style: italic;
  color: var(--wc-blue);
}

/* 水彩色块 */
.wc-swatch {
  border-radius: 50%;
  filter: blur(1px);
  opacity: 0.7;
}

/* 水彩卡片 */
.wc-card {
  background: linear-gradient(135deg, rgba(232, 168, 124, 0.15), white, rgba(133, 205, 202, 0.15));
  border-radius: 24px;
  border: 1px solid rgba(74, 111, 165, 0.1);
  box-shadow: 0 8px 30px rgba(74, 111, 165, 0.1);
}

/* 水彩分割线 */
.wc-divider {
  height: 2px;
  background: linear-gradient(to right, transparent, var(--wc-blue), transparent);
  opacity: 0.2;
}
@keyframes watercolor-style-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes watercolor-style-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.watercolor-style-card {
  position: relative;
  overflow: hidden;
}

.watercolor-style-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.2s ease;
  background: linear-gradient(135deg, rgba(74, 111, 165, 0.05), transparent);
  pointer-events: none;
}

.watercolor-style-card:hover::before {
  opacity: 1;
}

.watercolor-style-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(74, 111, 165, 0.08);
}

.watercolor-style-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.watercolor-style-animate-in {
  animation: watercolor-style-fade-in 0.5s ease-out both;
}`,

  aiRules: `你是一位专精于 Watercolor Wash（水彩渐变风）的前端开发专家。生成的所有代码都必须严格遵守以下约束：

## 绝对禁止

- 使用硬边框 border-4 border-black
- 使用硬边阴影 shadow-[px_px_0_color]
- 使用纯黑色背景 bg-black
- 使用直角 rounded-none
- 使用过于饱和的颜色
- 使用粗体无衬线大写文字

## 必须遵守

- 纸张色背景 bg-[#faf8f5]
- 使用 CSS linear-gradient / radial-gradient 的轻量柔和渐变
- 大圆角 rounded-3xl 或 rounded-full
- 柔和阴影 shadow-lg 配合低透明度色彩
- 衬线斜体字体 font-serif italic
- 半透明仅用于背景与装饰，正文和控件文字保持实心高对比

## 配色方案

主色：
- 蓝灰色：#4a6fa5（文字与主要元素）
- 纸张色：#faf8f5（背景）

水彩色（以半透明方式使用）：
- 蜜桃色：#e8a87c
- 青绿色：#85cdca
- 玫瑰色：#c38d94
- 沙色：#d4a373

## 特殊效果

水彩晕染：叠加多个 radial-gradient
色彩扩散：使用 blur-3xl 大色块
柔和边缘：rounded-3xl + 低透明度边框
纸张纹理：暖色调背景 + 微妙纹理

## 自检清单

每次生成代码后请核对：
1. 没有硬边框和直角
2. 使用了柔和的渐变与半透明色
3. 背景是温暖的纸张色
4. 文字使用衬线斜体
5. 整体观感如同一幅水彩画作品

## 动效与交互规则

- 颜料晕开（Pigment Bloom）：悬停时不要做生硬的上浮（translate-y），而是让同色系的彩色大阴影向外大幅扩散（如 \`hover:shadow-[0_10px_40px_rgba(74,111,165,0.35)]\`），模拟水彩颜料在湿纸上晕开的效果。
- 湿纸效果（Damp Paper）：卡片悬停时背景微微提亮或加深（如 from-[#e8a87c]/20 加深至 /30），模拟纸张吸水后的质感变化。
- 液态反馈（Liquid Response）：保留水彩的柔和感，但对背景、阴影和变换使用明确的 \`transition-[background-image,box-shadow,transform] duration-200 ease-in-out\`，避免未声明属性的过渡和迟缓交互。
- 柔和按压（Soft Press）：点击时使用 \`active:scale-[0.98]\` 配合内阴影加深，模拟湿润纸面上的轻柔按压感，避免剧烈的弹簧回弹。`,

  aiRulesEn: `You are a Watercolor Wash design frontend development expert. All generated code must strictly follow these constraints:

## Absolute Prohibitions

- Using hard borders border-4 border-black
- Using hard-edge shadows shadow-[px_px_0_color]
- Using pure black backgrounds bg-black
- Using sharp corners rounded-none
- Using overly saturated colors
- Using bold sans-serif uppercase text

## Must Follow

- Paper-colored background bg-[#faf8f5]
- Lightweight CSS linear-gradient and radial-gradient washes
- Large border radii rounded-3xl or rounded-full
- Soft shadows shadow-lg with low-opacity color
- Serif italic fonts font-serif italic
- Transparency only for backgrounds and decoration; solid, high-contrast body and control text

## Color Palette

Primary:
- Blue-gray: #4a6fa5 (text and main elements)
- Paper: #faf8f5 (background)

Watercolor colors (used semi-transparently):
- Peach: #e8a87c
- Teal: #85cdca
- Rose: #c38d94
- Sand: #d4a373

## Special Effects

Watercolor wash: Using multiple radial-gradient overlays
Color diffusion: Using blur-3xl large color blocks
Soft edges: rounded-3xl + low-opacity borders
Paper texture: Warm-toned background + subtle texture

## Self-Check

After generating code, verify:
1. No hard borders or sharp corners
2. Using soft gradients and semi-transparent colors
3. Background is warm paper color
4. Text uses serif italic
5. Overall feel is like a watercolor painting

## Animation & Interaction Rules

- Pigment Bloom: On hover, instead of rigid float (translate-y), let same-hue colored shadow spread outward significantly (e.g., \`hover:shadow-[0_10px_40px_rgba(74,111,165,0.35)]\`), simulating watercolor pigment blooming on wet paper.
- Damp Paper: On card hover, background slightly brightens or deepens (e.g., from-[#e8a87c]/20 deepens to /30), simulating paper texture change after absorbing water.
- Liquid Response: Keep the watercolor feel while using explicit \`transition-[background-image,box-shadow,transform] duration-200 ease-in-out\` for background, shadow, and transform changes; avoid blanket transitions and sluggish interactions.
- Soft Press: On click \`active:scale-[0.98]\` with deepened inner shadow, simulating gentle press on damp paper surface, avoiding violent spring bounce-back.`,

  examplePrompts: [
    {
      title: "水彩画廊",
      titleEn: "Watercolor Gallery",
      description: "水彩风格的艺术画廊页面",
      descriptionEn: "Watercolor-style art gallery page",
      prompt: `用 Watercolor Wash 风格创建一个艺术画廊页面，要求：
1. 温暖的纸张色背景 #faf8f5
2. 柔和的水彩渐变色块作为装饰
3. 作品卡片使用半透明渐变背景
4. 衬线斜体字体标题
5. 大圆角和柔和阴影
6. 背景使用 blur 模糊色块模拟水彩晕染`,
    },
    {
      title: "水彩个人主页",
      titleEn: "Watercolor Portfolio",
      description: "水彩渐变风的个人介绍页",
      descriptionEn: "Watercolor-style personal page",
      prompt: `用 Watercolor Wash 风格设计一个个人介绍页，要求：
1. 全屏背景使用多个水彩晕染色块
2. 文字浮在水彩色块之上
3. 导航使用柔和的半透明效果
4. 联系方式卡片使用水彩渐变背景
5. 整体色调温暖柔和，像一幅水彩画`,
    },
  {
      title: "作品集展示",
      titleEn: "Portfolio Showcase",
      description: "生成水彩渐变风的作品集页面",
      descriptionEn: "Generate a portfolio showcase in Watercolor Wash style",
      prompt: `Create a portfolio showcase page using Watercolor Wash style with project grid, about section, contact form, and consistent visual language.`,
    }],

  variants: [
    {
      id: "watercolor-style-warm",
      name: "水彩渐变风暖色版",
      nameEn: "Watercolor Wash Warm",
      description: "Warm-toned variant with shifted hues toward amber/orange",
      colors: {
        primary: "#6b64ae",
        secondary: "#fbf9f6",
        accent: ["#c6b469", "#93c6e5", "#bb9180", "#b3ae65"],
      },
    },
    {
      id: "watercolor-style-cool",
      name: "水彩渐变风冷色版",
      nameEn: "Watercolor Wash Cool",
      description: "Cool-toned variant with shifted hues toward blue/teal",
      colors: {
        primary: "#31798d",
        secondary: "#e1dfdd",
        accent: ["#fc9f9e", "#86d0ac", "#c08caa", "#ea9a8f"],
      },
    },
  ],
};

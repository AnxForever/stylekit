import type { DesignStyle } from "./types";

export const watercolorArt: DesignStyle = {
  slug: "watercolor-art",
  name: "水彩湿染风",
  nameEn: "Wet-on-Wet Watercolor",
  description:
    "以 SVG 湿染滤镜和颜料池化为核心的水彩风格：feTurbulence 与 feDisplacementMap 形成有机边缘，颜色在湿纸上扩散、沉积，搭配纸张纹理与植物装饰。",
  descriptionEn:
    "An SVG wet-on-wet watercolor style built around pigment pooling: feTurbulence and feDisplacementMap create organic bleeding edges, while color spreads and settles on wet paper with grain and botanical accents.",
  cover: "/styles/watercolor-art.svg",
  styleType: "visual",
  tags: [],
  category: "expressive",
  colors: {
    primary: "#d4a0a0",
    secondary: "#faf6f0",
    accent: ["#7bb8d4", "#8cc5a8", "#c3a0d4", "#e8c87a"],
  },
  keywords: ["水彩", "湿染", "SVG", "颜料池化", "晕染", "透明", "纸张", "植物", "有机", "expressive", "bold"],
  keywordsEn: ["wet-on-wet watercolor", "SVG watercolor", "watercolor painting", "paint bleed", "pigment pooling", "feTurbulence", "feDisplacementMap", "botanical watercolor", "hand painted", "organic edges", "paper texture", "watercolor illustration", "artistic web design"],

  philosophy: `水彩湿染风追求真实水彩画的自然有机美学，以 SVG 湿染滤镜和颜料池化为核心，强调颜料在湿纸上的流动、渗透和沉积效果。

核心理念：
- 有机边缘：使用 SVG feTurbulence + feDisplacementMap 模拟真实的水彩渗透边缘
- 颜料池化：颜色在边缘处浓缩变深，中心区域保持透明层叠
- 纸张纹理：温暖的手工纸底色带有微妙的纤维纹理
- 植物装饰：叶片和花朵形态的水彩点缀增添自然气息
- 湿染技法：色彩在湿润表面自然扩散、融合、产生意外之美
- 可读层次：透明颜料只用于背景和装饰，正文、占位符和控件文字保持实心且足够不透明

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问`,

  philosophyEn: `Wet-on-Wet Watercolor uses SVG filters to pursue the natural, organic aesthetics of real watercolor painting, emphasizing the flow, seepage, and pooling of pigment on wet paper.

Core principles:
- Organic edges: SVG feTurbulence + feDisplacementMap simulate authentic watercolor bleeding edges
- Pigment pooling: Colors concentrate and deepen at edges while center areas remain transparent and layered
- Paper texture: Warm handmade paper base with subtle fiber texture
- Botanical accents: Leaf and flower-shaped watercolor touches add a natural atmosphere
- Wet-on-wet technique: Colors naturally spread, merge, and create unexpected beauty on wet surfaces
- Readable hierarchy: Reserve transparent pigment for backgrounds and decoration; keep body, placeholder, and control text solid and sufficiently opaque`,

  doList: [
    "使用超柔和的阴影和极低透明度（0.08-0.18）的边框",
    "背景使用纸张纹理叠加（feTurbulence grain overlay）",
    "按钮使用 radial-gradient 模拟颜料从中心向边缘池化",
    "卡片使用有机边角 rounded-3xl 和极淡的边框",
    "采用衬线字体（font-serif）配合宽松字距",
    "大量留白，让水彩元素有呼吸空间",
    "透明感用于水彩背景和装饰；文字、图标和控件保持实心高对比",
  ],

  doListEn: [
    "Use ultra-soft shadows and extremely low opacity (0.08-0.18) borders",
    "Use paper texture overlay on backgrounds (feTurbulence grain overlay)",
    "Use radial-gradient on buttons to simulate pigment pooling from center to edges",
    "Use organic corners rounded-3xl and very faint borders on cards",
    "Use serif font (font-serif) with generous letter spacing",
    "Generous whitespace to let watercolor elements breathe",
    "Use transparency for watercolor backgrounds and decoration; keep text, icons, and controls solid and high contrast",
  ],

  dontList: [
    "禁止使用锐利边角（rounded-none/rounded-sm）",
    "禁止使用硬边偏移阴影（shadow-[Npx_Npx_0px]）",
    "禁止使用粗边框（border-2 以上）",
    "禁止使用纯黑背景或高饱和度霓虹色",
    "禁止使用等宽字体（font-mono）",
    "禁止使用大写文字（uppercase）",
  ],

  dontListEn: [
    "No sharp corners (rounded-none/rounded-sm)",
    "No hard offset shadows (shadow-[Npx_Npx_0px])",
    "No thick borders (border-2 or above)",
    "No pure black backgrounds or highly saturated neon colors",
    "No monospace fonts (font-mono)",
    "No uppercase text (uppercase)",
  ],

  components: {
    button: {
      name: "按钮",
      description: "水彩颜料池化按钮，使用径向渐变模拟颜料从中心扩散的效果",
      code: `<button className="px-10 py-4 bg-[#d4a0a0] text-[#452d2d] font-serif font-medium tracking-widest rounded-3xl shadow-[0_4px_20px_rgba(212,160,160,0.3),inset_0_1px_0_rgba(255,255,255,0.2)] hover:bg-[#c99595] hover:shadow-[0_10px_40px_rgba(212,160,160,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] active:scale-[0.98] active:shadow-[0_2px_10px_rgba(212,160,160,0.3),inset_0_2px_4px_rgba(90,62,62,0.1)] transition-[background-color,box-shadow,transform] duration-200 ease-in-out">
  Wet-on-Wet
</button>`,
    },
    card: {
      name: "卡片",
      description: "纸张质感卡片，有机圆角和水彩渗透边缘阴影",
      code: `<div className="group p-10 bg-[#faf6f0]/80 backdrop-blur-sm border border-[#d4a0a0]/20 rounded-[2rem] shadow-[0_4px_24px_rgba(212,160,160,0.15)] hover:bg-[#faf6f0]/95 hover:shadow-[0_15px_50px_rgba(212,160,160,0.25)] transition-[background-color,box-shadow,transform] duration-200 ease-in-out cursor-default relative overflow-hidden">
  <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#d4a0a0]/20 rounded-full blur-3xl group-hover:scale-150 group-hover:bg-[#d4a0a0]/30 transition-[background-color,box-shadow,transform] duration-200 ease-in-out" />
  <h3 className="relative z-10 text-2xl font-serif font-semibold text-[#5a3e3e] mb-4 group-hover:text-[#8a5e5e] transition-colors duration-200">
    Color Bleed
  </h3>
  <p className="relative z-10 text-[#5a3e3e] font-serif leading-relaxed text-lg">
    Pigments flow and merge on damp paper, avoiding sharp boundaries.
  </p>
</div>`,
    },
    input: {
      name: "输入框",
      description: "水彩风格输入框，纸张纹理背景和柔和的渗透聚焦效果",
      code: `<input
  type="text"
  placeholder="Type softly..."
  className="
    w-full px-5 py-3.5
    bg-[#faf6f0]
    border border-[#d4a0a0]/20
    rounded-2xl
    text-[#5a3e3e] placeholder-[#5a3e3e]
    font-serif
    focus:border-[#d4a0a0]/35
    focus:shadow-[0_0_0_3px_rgba(212,160,160,0.10)]
    focus:outline-none
    transition-[background-color,border-color,box-shadow,transform] duration-200
  "
/>`,
    },
    hero: {
      name: "Hero 区块",
      description: "水彩全幅英雄区域，有机形态的水彩渲染背景和流动排版",
      code: `<section className="
  min-h-screen
  flex items-center justify-center
  bg-[#faf6f0]
  relative overflow-hidden
">
  <div className="relative z-10 text-center px-6">
    <h1 className="text-6xl md:text-8xl font-serif font-semibold text-[#8a5e5e] tracking-tight leading-none mb-4">
      Watercolor
    </h1>
    <h2 className="text-4xl md:text-6xl font-serif font-semibold text-[#3f6f82] mb-8">
      Art
    </h2>
    <p className="text-lg text-[#5a3e3e] font-serif mb-12 max-w-xl mx-auto leading-relaxed">
      Pigments flow freely across warm paper
    </p>
    <button className="
      px-10 py-4
      bg-[#d4a0a0] text-[#452d2d]
      font-serif font-medium tracking-wide
      rounded-2xl
      shadow-[0_4px_24px_rgba(212,160,160,0.30)]
      hover:scale-[1.02]
      transition-[background-color,border-color,box-shadow,transform] duration-200
    ">
      Explore
    </button>
  </div>
</section>`,
    },
  },

  globalCss: `/* Wet-on-Wet Watercolor Global Styles */

:root {
  --wc-rose: #d4a0a0;
  --wc-paper: #faf6f0;
  --wc-cerulean: #7bb8d4;
  --wc-sage: #8cc5a8;
  --wc-lavender: #c3a0d4;
  --wc-ochre: #e8c87a;
  --wc-text: #5a3e3e;
}

/* Paper grain texture overlay */
.wc-paper::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence baseFrequency='0.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paper)' opacity='0.03'/%3E%3C/svg%3E");
  pointer-events: none;
}

/* Watercolor wash section background */
.wc-wash {
  position: relative;
  overflow: hidden;
}
.wc-wash::before {
  content: "";
  position: absolute;
  inset: -20%;
  background: radial-gradient(ellipse at 30% 50%, var(--wc-rose) 0%, transparent 60%),
              radial-gradient(ellipse at 70% 30%, var(--wc-cerulean) 0%, transparent 50%);
  opacity: 0.06;
  pointer-events: none;
}

/* Organic bleeding edge border radius */
.wc-bleed {
  border-radius: 40% 60% 50% 50% / 50% 40% 60% 50%;
}

/* Botanical accent decoration */
.wc-botanical::before {
  content: "";
  position: absolute;
  width: 40px;
  height: 40px;
  background: var(--wc-sage);
  opacity: 0.12;
  border-radius: 0 100% 0 100%;
  filter: blur(4px);
}
@keyframes watercolor-art-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes watercolor-art-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.watercolor-art-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(212, 160, 160, 0.08);
}

.watercolor-art-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.watercolor-art-animate-in {
  animation: watercolor-art-fade-in 0.5s ease-out both;
}`,

  aiRulesEn: `You are a Wet-on-Wet Watercolor design style frontend development expert. All generated code must strictly follow these constraints:

## Absolutely Forbidden

- Sharp edges (rounded-none, rounded-sm)
- Hard offset shadows (shadow-[Npx_Npx_0px])
- Thick borders (border-2 or higher)
- Neon or highly saturated colors
- Monospace fonts (font-mono)
- Uppercase text (uppercase)
- Pure black backgrounds (bg-black)

## Must Follow

- Warm paper background bg-[#faf6f0]
- Rose pink as primary color #d4a0a0
- Serif fonts font-serif with generous tracking
- Soft organic corners rounded-2xl (buttons) / rounded-3xl (cards)
- Ultra-soft shadows using rgba with low opacity (0.08-0.18)
- Delicate borders with 15-25% opacity; text and placeholders remain solid and readable
- Radial gradient backgrounds for watercolor wash effects
- Generous whitespace throughout

## Color Palette

Primary:
- Rose Wash: #d4a0a0
- Warm Paper: #faf6f0
- Cerulean: #7bb8d4
- Sage Green: #8cc5a8
- Lavender Bloom: #c3a0d4
- Ochre Gold: #e8c87a
- Text: #5a3e3e

## Unique Elements

- Paper grain texture overlay (feTurbulence SVG filter)
- Radial gradient buttons simulating pigment pooling
- Watercolor wash section backgrounds (multiple radial-gradients)
- Botanical watercolor accent decorations (leaf/flower shapes)
- Organic blob-like border-radius values

## Animation & Interaction Rules

- Pigment Bloom: Abandon hard 3D translate on hover. The core interaction simulates "watercolor bleeding." Use a large, soft, same-palette colored shadow that spreads outward on hover (e.g., \`hover:shadow-[0_10px_40px_rgba(212,160,160,0.5)]\`), like pigment dissolving on wet paper. Never use \`hover:scale\` or \`hover:-translate-y\`.
- Damp Paper Effect: On card hover, shift background opacity or tint slightly (e.g., \`bg-[#faf6f0]/80\` → \`bg-[#faf6f0]/95\`), simulating paper absorbing moisture.
- Liquid Response: Preserve the wet-paint feel with explicit \`transition-[background-color,box-shadow,transform] duration-200 ease-in-out\`; avoid blanket transitions and sluggish UI transitions.
- Soft Press: On \`:active\`, do not use aggressive scale-down. Add a subtle inset shadow (\`active:shadow-[inset_0_2px_4px_rgba(90,62,62,0.1)]\`) to simulate a brush pressing gently on damp paper surface.`,

  aiRules: `你是一位专精于水彩湿染风（Wet-on-Wet Watercolor）的前端开发专家。生成的所有代码都必须严格遵循以下规范：

## 绝对禁止

- 锐利边角（rounded-none、rounded-sm）
- 硬边偏移阴影（shadow-[Npx_Npx_0px]）
- 粗边框（border-2 及以上）
- 霓虹色或高饱和度色彩
- 等宽字体（font-mono）
- 大写文字（uppercase）
- 纯黑背景（bg-black）

## 必须遵守

- 温暖的纸张背景 bg-[#faf6f0]
- 玫瑰粉作为主色 #d4a0a0
- 衬线字体 font-serif，配合宽松字距
- 柔和的有机圆角：按钮用 rounded-2xl / 卡片用 rounded-3xl
- 使用 rgba 低透明度（0.08-0.18）的超柔和阴影
- 15%-25% 透明度的精致边框；正文和 placeholder 使用实心可读文字
- 使用 radial-gradient 背景表现水彩晕染效果
- 全局保持大量留白

## 配色方案

主色：
- 玫瑰晕染：#d4a0a0
- 暖调纸张：#faf6f0
- 天蓝：#7bb8d4
- 鼠尾草绿：#8cc5a8
- 薰衣草紫：#c3a0d4
- 赭石金：#e8c87a
- 文字色：#5a3e3e

## 独特元素

- 纸张颗粒纹理叠加（feTurbulence SVG 滤镜）
- 使用 radial-gradient 按钮模拟颜料池化
- 水彩晕染区块背景（多个 radial-gradient 叠加）
- 植物水彩点缀装饰（叶片/花朵形态）
- 有机团状的 border-radius 取值

## 动效与交互规则

- 颜料晕染（Pigment Bloom）：hover 时放弃生硬的 3D translate。核心交互要模拟"水彩渗透"效果——使用与色板同色系、大而柔和的阴影在 hover 时向外扩散（例如 \`hover:shadow-[0_10px_40px_rgba(212,160,160,0.5)]\`），如同颜料在湿纸上溶解开来。禁止使用 \`hover:scale\` 或 \`hover:-translate-y\`。
- 湿纸效果（Damp Paper Effect）：卡片 hover 时轻微改变背景透明度或色调（例如 \`bg-[#faf6f0]/80\` → \`bg-[#faf6f0]/95\`），模拟纸张吸收水分的过程。
- 液态反馈（Liquid Response）：保留湿画质感，但对背景、阴影和变换使用明确的 \`transition-[background-color,box-shadow,transform] duration-200 ease-in-out\`，避免未声明属性的过渡和迟缓交互。
- 轻柔按压（Soft Press）：\`:active\` 状态下不要使用激进的缩小效果，改为添加细微的内阴影（\`active:shadow-[inset_0_2px_4px_rgba(90,62,62,0.1)]\`），模拟画笔轻轻压在湿润纸面上的触感。`,

  examplePrompts: [
    {
      title: "水彩艺术作品集",
      titleEn: "Wet-on-Wet Watercolor Portfolio",
      description: "水彩风格的艺术作品展示页面，带有植物装饰和纸张纹理",
      descriptionEn:
        "Art portfolio with watercolor washes, botanical accents, and paper grain texture",
      prompt: `Use Wet-on-Wet Watercolor style to create a portfolio page:
1. Background: warm paper #faf6f0 with grain texture overlay
2. Title: elegant serif font with rose pink tones
3. Cards: organic rounded-3xl corners with ultra-soft shadows
4. Use radial-gradient washes as section backgrounds
5. Add botanical leaf/flower decorations at organic positions
6. Maintain generous whitespace and breathing room
7. Buttons use radial-gradient for pigment pooling effect`,
    },
  {
      title: "SaaS 着陆页",
      titleEn: "SaaS Landing Page",
      description: "生成水彩湿染风的 SaaS 产品着陆页",
      descriptionEn: "Generate a SaaS product landing page in Wet-on-Wet Watercolor style",
      prompt: `Create a SaaS landing page using Wet-on-Wet Watercolor style with hero section, feature grid, testimonials, pricing table, and footer.`,
    },
    {
      title: "作品集展示",
      titleEn: "Portfolio Showcase",
      description: "生成水彩湿染风的作品集页面",
      descriptionEn: "Generate a portfolio showcase in Wet-on-Wet Watercolor style",
      prompt: `Create a portfolio showcase page using Wet-on-Wet Watercolor style with project grid, about section, contact form, and consistent visual language.`,
    }],

  variants: [
    {
      id: "watercolor-art-warm",
      name: "水彩湿染风暖色版",
      nameEn: "Wet-on-Wet Watercolor Warm",
      description: "Warm-toned variant with shifted hues toward amber/orange",
      colors: {
        primary: "#c9a58d",
        secondary: "#fbf7f2",
        accent: ["#95aee8", "#8ac3bf", "#d49dc3", "#bcd575"],
      },
    },
    {
      id: "watercolor-art-cool",
      name: "水彩湿染风冷色版",
      nameEn: "Wet-on-Wet Watercolor Cool",
      description: "Cool-toned variant with shifted hues toward blue/teal",
      colors: {
        primary: "#d49eb6",
        secondary: "#e1ddd8",
        accent: ["#6ebfb6", "#99c395", "#aba6da", "#ffbb94"],
      },
    },
  ],
};

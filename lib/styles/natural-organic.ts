import type { DesignStyle } from "./types";

export const naturalOrganic: DesignStyle = {
  slug: "natural-organic",
  name: "自然有机风",
  nameEn: "Natural Organic",
  description:
    "自然有机风以大地色系、自然纹理和手工感元素建立温暖可信的品牌体验，明确适合健康品牌、有机食品、环保品牌与手工艺产品。",
  descriptionEn:
    "Natural Organic uses earth tones, natural textures, and handcrafted elements to create warm, trustworthy brand experiences for wellness brands, organic food, eco-friendly brands, and artisan products.",
  cover: "/styles/natural-organic.svg",
  styleType: "visual",
  tags: [],
  category: "minimal",
  colors: {
    primary: "#5c4033",
    secondary: "#faf6f1",
    accent: ["#8b9d77", "#d4a373", "#e9e0d4", "#75a191"],
  },
  keywords: ["自然", "有机", "大地色", "手工", "健康品牌", "有机食品", "环保品牌", "可持续", "minimal", "clean", "simple"],
  keywordsEn: ["organic design", "natural design", "earth tones", "organic shapes", "natural textures", "eco-friendly brands", "handcrafted feel", "warm neutrals", "wellness brands", "organic food website", "sustainable branding"],

  philosophy: `Natural Organic 风格从自然界汲取灵感，通过大地色系、有机形状和自然纹理，为健康、食品和环保品牌创造温暖亲切的体验。

核心理念：
- 自然和谐：色彩和形状来自自然界
- 温暖亲切：让用户感到舒适和信任
- 手工质感：避免过于工业化的冷感
- 可持续美学：简约但不冷淡

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问`,

  philosophyEn: `Natural Organic style draws inspiration from the natural world, creating warm and inviting experiences through earth tones, organic shapes, and natural textures.

Core principles:
- Natural harmony: Colors and shapes come from nature
- Warm and inviting: Make users feel comfortable and trusting
- Handcrafted texture: Avoid overly industrial coldness
- Sustainable aesthetics: Simple but not cold`,

  doList: [
    "使用大地色系 amber, stone, olive, sage",
    "背景使用温暖的米色 bg-[#faf6f1], bg-amber-50",
    "使用不规则圆角 rounded-[2rem] 或 blob 形状",
    "添加纸张/织物纹理 (可通过 CSS 或 SVG)",
    "使用手写风格或衬线字体",
    "按钮使用柔和的过渡 hover:bg-stone-200",
    "图片使用自然/有机/手工内容",
  ],

  doListEn: [
    "Use earth tone colors amber, stone, olive, sage",
    "Backgrounds use warm cream bg-[#faf6f1], bg-amber-50",
    "Use irregular rounded corners rounded-[2rem] or blob shapes",
    "Add paper/fabric textures (via CSS or SVG)",
    "Use handwritten-style or serif fonts",
    "Buttons use soft transitions hover:bg-stone-200",
    "Images use natural/organic/handcrafted content",
  ],

  dontList: [
    "禁止使用冷色调（蓝、紫除非作为辅助）",
    "禁止使用纯黑 #000000",
    "禁止使用尖锐的几何形状",
    "禁止使用高科技感的设计元素",
    "禁止使用霓虹/高饱和度颜色",
    "禁止使用完美的圆形/矩形",
  ],

  dontListEn: [
    "Do not use cool tones (blue, purple unless as auxiliary)",
    "Do not use pure black #000000",
    "Do not use sharp geometric shapes",
    "Do not use high-tech design elements",
    "Do not use neon/high-saturation colors",
    "Do not use perfect circles/rectangles",
  ],

  components: {
    button: {
      name: "按钮",
      description: "Natural Organic 风格的按钮",
      code: `// Primary Button
<button
  className="px-10 py-4 bg-stone-800 text-stone-50 hover:bg-[#8b9d77] hover:text-stone-900 active:scale-95 transition-[background-color,color,transform] duration-200 ease-in-out font-serif tracking-wide"
  style={{ borderRadius: "30px 40px 40px 30px / 40px 30px 40px 40px" }}
>
  Shop Nature
</button>

// Secondary Button
<button className="px-6 py-3 bg-transparent text-stone-800 border border-stone-300 rounded-[28px] hover:bg-stone-100 hover:border-stone-400 transition-[background-color,border-color] duration-200 ease-in-out font-medium">
  Learn More
</button>

// Earthy Accent
<button className="px-6 py-3 bg-[#8b9d77] text-stone-900 rounded-[26px] hover:bg-[#7a8c66] transition-colors duration-200 ease-in-out font-medium">
  Subscribe
</button>`,
    },
    card: {
      name: "卡片",
      description: "Natural Organic 风格的卡片",
      code: `<div
  className="group bg-[#faf6f1] p-10 border border-stone-200 hover:bg-[#f2ece4] hover:border-stone-300 hover:translate-y-0.5 transition-[background-color,border-color,transform] duration-200 ease-in-out"
  style={{ borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%" }}
>
  <div
    className="w-16 h-16 bg-[#8b9d77]/20 flex items-center justify-center mb-6 group-hover:bg-[#8b9d77]/30 group-hover:scale-105 transition-[background-color,transform] duration-200 ease-in-out"
    style={{ borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" }}
  >
    <Leaf className="w-8 h-8 text-[#8b9d77]" />
  </div>
  <h3 className="text-2xl font-serif text-stone-800 mb-4 group-hover:text-[#6a7a58] transition-colors duration-200">Organic Roots</h3>
  <p className="text-stone-600 leading-relaxed">
    Sourced from sustainable earth and shaped by slow natural rhythms.
  </p>
</div>`,
    },
    input: {
      name: "输入框",
      description: "Natural Organic 风格的输入框",
      code: `<div className="space-y-2">
  <label className="block text-sm font-medium text-stone-700">Your Email</label>
  <input
    type="email"
    className="w-full px-5 py-3 bg-white border border-stone-200 rounded-full text-stone-800 placeholder:text-stone-600 focus:outline-none focus:border-stone-400 focus:ring-2 focus:ring-stone-200 transition-[background-color,border-color,box-shadow] duration-200"
    placeholder="hello@example.com"
  />
</div>`,
    },
  },

  globalCss: `/* Natural Organic Global Styles */
@layer base {
  body {
    @apply bg-[#faf6f1] text-stone-800 antialiased;
  }

  h1, h2, h3, h4 {
    @apply font-serif;
  }
}

/* Optional paper texture overlay */
.organic-texture {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.04'/%3E%3C/svg%3E");
}
/* Natural Organic Design Tokens */
:root {
  --natural-organic-primary: #5c4033;
  --natural-organic-secondary: #faf6f1;
  --natural-organic-accent: #8b9d77;
  --natural-organic-glow: rgba(92, 64, 51, 0.3);
}

@keyframes natural-organic-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes natural-organic-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.natural-organic-card {
  position: relative;
  overflow: hidden;
}

.natural-organic-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.2s ease;
  background: linear-gradient(135deg, rgba(92, 64, 51, 0.05), transparent);
  pointer-events: none;
}

.natural-organic-card:hover::before {
  opacity: 1;
}

.natural-organic-gradient {
  background: linear-gradient(135deg, #5c4033, #8b9d77);
}

.natural-organic-gradient-text {
  background: linear-gradient(135deg, #5c4033, #8b9d77);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.natural-organic-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(92, 64, 51, 0.08);
}

.natural-organic-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.natural-organic-animate-in {
  animation: natural-organic-fade-in 0.5s ease-out both;
}`,

  aiRules: `STYLE: Natural Organic
TYPE: Warm, earthy, nature-inspired design

MUST USE:
- Earth tones: stone, amber, olive, sage colors
- Warm background: bg-[#faf6f1], bg-amber-50
- Organic shapes: rounded-[2rem] and blob-style irregular radii
- Serif fonts for headings: font-serif
- Soft transitions: explicit properties with duration-200 and ease-in-out
- Natural imagery and icons (leaves, plants, earth)

MUST AVOID:
- Cold colors (blue, purple as primary)
- Pure black (#000000)
- Sharp geometric shapes
- High-tech design elements
- Neon/high saturation colors
- Perfect circles/rectangles

COLOR PALETTE:
- Primary: Stone/Brown (#5c4033)
- Background: Warm cream (#faf6f1)
- Accent: Sage green (#8b9d77)
- Secondary: Warm tan (#d4a373)

TYPOGRAPHY:
- Headings: font-serif, tracking-tight
- Body: font-sans, stone-600
- Comfortable line-height

## Animation & Interaction Rules

- Organic Morphing: 使用不规则圆角（blob）并在交互中缓慢变化，避免工业化标准圆角。
- Soft Earth Press: hover 可轻微下沉（translate-y-0.5）并加深土色层次，不做漂浮弹跳。
- Botanical Response: 交互使用明确的属性与 duration-200 + ease-in-out，保留自然生长的柔和感而避免迟缓的 UI 反馈。
- Verdant Tint: 交互时文字/图标向深绿色缓慢过渡，表达植物被光照唤醒的生命感。

## Layout & Spacing
- Section padding: py-16 md:py-24
- Card padding: p-6 md:p-8
- Gap between cards: gap-6 md:gap-8
- Max content width: max-w-6xl mx-auto

## Responsive Design
- Mobile-first approach with Tailwind breakpoints
- Stack elements vertically on mobile (flex-col), row on desktop (md:flex-row)
- Reduce font sizes on mobile: text-3xl md:text-5xl for headings
- Touch-friendly targets: min 44px for interactive elements

## Self-Check Verification
After generating code, verify:
1. All interactive elements have hover/focus/active states
2. Color contrast meets WCAG 2.1 AA (4.5:1 for text)
3. Layout is responsive across breakpoints
4. Typography hierarchy is clear (h1 > h2 > h3 > body)
5. Spacing is consistent using the defined scale
6. All animations respect prefers-reduced-motion`,

  aiRulesEn: `STYLE: Natural Organic
TYPE: Warm, earthy, nature-inspired design

MUST USE:
- Earth tones: stone, amber, olive, sage colors
- Warm background: bg-[#faf6f1], bg-amber-50
- Organic shapes: rounded-[2rem] and blob-style irregular radii
- Serif fonts for headings: font-serif
- Soft transitions: explicit properties with duration-200 and ease-in-out
- Natural imagery and icons (leaves, plants, earth)

MUST AVOID:
- Cold colors (blue, purple as primary)
- Pure black (#000000)
- Sharp geometric shapes
- High-tech design elements
- Neon/high saturation colors
- Perfect circles/rectangles

COLOR PALETTE:
- Primary: Stone/Brown (#5c4033)
- Background: Warm cream (#faf6f1)
- Accent: Sage green (#8b9d77)
- Secondary: Warm tan (#d4a373)

TYPOGRAPHY:
- Headings: font-serif, tracking-tight
- Body: font-sans, stone-600
- Comfortable line-height

## Animation & Interaction Rules

- Organic Morphing: Use irregular rounded corners (blob) that slowly change during interaction, avoiding industrial standard rounded corners.
- Soft Earth Press: Hover can slightly sink (translate-y-0.5) and deepen earth tone layers, no floating or bouncing.
- Botanical Response: Use explicit properties with duration-200 and ease-in-out for interaction, preserving a gentle natural feel without sluggish UI feedback.
- Verdant Tint: During interaction, text/icons slowly transition toward deep green, expressing the life force of plants awakened by light.`,

  examplePrompts: [
    {
      title: "有机品牌",
      titleEn: "Organic Brand Site",
      description: "生成有机食品品牌网站",
      descriptionEn: "Generate organic food brand website",
      prompt: `Create an organic brand website using Natural Organic style:
- Hero with large product image on cream background
- Feature cards with organic shapes and sage green accents
- Testimonials with hand-drawn style elements
- Newsletter signup with rounded-full input
- Footer with earth-tone color blocks
- Font-serif for headings, warm color palette`,
    },
  {
      title: "SaaS 着陆页",
      titleEn: "SaaS Landing Page",
      description: "生成 自然有机风风格的 SaaS 产品着陆页",
      descriptionEn: "Generate a SaaS product landing page in Natural Organic style",
      prompt: `Create a SaaS landing page using Natural Organic style with hero section, feature grid, testimonials, pricing table, and footer.`,
    },
    {
      title: "作品集展示",
      titleEn: "Portfolio Showcase",
      description: "生成 自然有机风风格的作品集页面",
      descriptionEn: "Generate a portfolio showcase in Natural Organic style",
      prompt: `Create a portfolio showcase page using Natural Organic style with project grid, about section, contact form, and consistent visual language.`,
    }],

  variants: [
    {
      id: "natural-organic-warm",
      name: "自然有机风暖色版",
      nameEn: "Natural Organic Warm",
      description: "Warm-toned variant with shifted hues toward amber/orange",
      colors: {
        primary: "#50452a",
        secondary: "#fbf7f2",
        accent: ["#7da081", "#b3ae65", "#e1e2d2"],
      },
    },
    {
      id: "natural-organic-cool",
      name: "自然有机风冷色版",
      nameEn: "Natural Organic Cool",
      description: "Cool-toned variant with shifted hues toward blue/teal",
      colors: {
        primary: "#623d41",
        secondary: "#e1ddd9",
        accent: ["#9c9875", "#ea9a8f", "#eededa"],
      },
    },
  ],
};

import type { DesignStyle } from "./types";

export const warmOrganic: DesignStyle = {
  slug: "warm-organic",
  name: "暖陶有机风",
  nameEn: "Warm Clay Organic",
  description:
    "暖陶有机风是面向建筑师、室内设计师、产品设计师、陶瓷艺术家与景观设计师的作品集风格：陶土与黏土色系、天然质感、柔和阴影和有机曲线，让作品像手工印制在纹理纸上。",
  descriptionEn:
    "Warm Clay Organic is a portfolio style for architects, interior designers, product designers, ceramic artists, and landscape architects. Terracotta and clay colors, natural textures, soft shadows, and organic curves make the work feel handmade, as if printed on textured paper.",
  cover: "/styles/warm-organic.svg",
  styleType: "visual",
  tags: ["texture-heavy"],
  category: "minimal",
  colors: {
    primary: "#2D2A24",
    secondary: "#F5F0EB",
    accent: ["#C86A4A", "#7A8B5E", "#D4BFA5", "#E8DED1"],
  },
  keywords: ["暖陶", "有机", "温暖", "自然", "大地色", "陶土", "黏土", "作品集", "手工", "建筑师", "产品设计", "室内设计"],
  keywordsEn: ["warm clay organic", "clay portfolio", "organic", "warm", "natural", "earthy", "terracotta", "portfolio", "handcrafted", "architect", "product design", "interior"],

  philosophy: `暖陶有机风是面向作品集的"大地色系呼吸感"：把陶土、黏土、沙粒与橄榄枝的颜色织进数字界面，让建筑、室内、产品和陶艺作品像手捏的陶器一样温暖而有触感。

核心理念：
- 大地即是色盘：#F5F0EB 的未漂纸色不是空缺，而是黏土的底色；#C86A4A 的陶土色不是装饰，是火烧过的痕迹；#7A8B5E 的橄榄绿不是点缀，是窗外那棵树的颜色
- 有机即真实：曲线不应被强制拉直，边界不应被完美切割。圆角是水流打磨过的鹅卵石，不是气泡——rounded-lg 但不 rounded-2xl，有温度但不刻意
- 质感即内容：软阴影（claymorphism-lite）让卡片像轻压在纸面上，自然的米色分层暗示纸张的叠放与材质的厚度
- 手工感即信任：不打磨到绝对光滑，保留一点"未完成"的呼吸。设计师并不隐藏手迹，就像陶艺家不会磨掉指纹

设计原则：
- 温润的明暗对比：深褐 #2D2A24 与暖白 #F5F0EB 之间不追求极端对比，而是阳光透过亚麻窗帘后的柔和反差
- 圆角克制：只做 rounded-lg，但 corners 的曲率足够让所有锐利边缘消失，像被水冲刷过的卵石
- 阴影带温度：box-shadow 不用冷灰 #000，用暖褐 #2D2A24 半透明，让影子落在大地上而不是水泥上
- 纹理是底色：纯色块保留一点肌理暗示（通过 background pattern 或噪点），不让数字表面过于冰冷
- 绿色代表生长：橄榄绿 #7A8B5E 作为自然隐喻出现在植物插图、生态数据或二级强调中，衬在陶土旁就像一株盆栽立在陶罐边`,

  philosophyEn: `Warm Clay Organic is "the breath of the earth palette": weaving the colors of terracotta, clay, sand, and olive branch into a digital interface until the page feels as warm and tactile as a hand-thrown vessel.

Core principles:
- The earth is the palette: #F5F0EB unbleached paper is not emptiness but the clay's base tone; #C86A4A terracotta is not decoration but the mark of fire; #7A8B5E olive green is not an accent but the color of the tree outside the window
- Organic is real: curves should not be forced straight, edges should not be perfectly cut. Radii are river-smoothed pebbles, not bubbles — rounded-lg but not rounded-2xl, warm without being deliberate
- Texture is content: soft shadows (claymorphism-lite) make cards feel pressed onto paper; layered warm tones suggest stacked sheets and material depth
- Handcraft is trust: resist the urge to polish until smooth; leave a trace of the hand. The designer does not hide their marks, just as a potter does not erase their fingerprints

Design principles:
- Warm contrast: the gap between deep brown #2D2A24 and warm white #F5F0EB does not chase extreme contrast but the soft tension of sunlight through a linen curtain
- Restrained radii: rounded-lg only, but enough curvature to dissolve every sharp edge, like pebbles smoothed by water
- Shadows carry warmth: box-shadows use warm brown #2D2A24 with transparency, not cold gray #000, so shadows fall on earth not concrete
- Texture as ground: flat color blocks retain a hint of grain (via background pattern or noise) so the digital surface is never too cold
- Green is growth: olive #7A8B5E appears as a natural metaphor in botanical illustrations, ecological data, or secondary emphasis, sitting beside terracotta like a potted plant next to a clay vase`,

  doList: [
    "背景使用 bg-[#F5F0EB] 暖白底色，卡片和面板用 bg-[#E8DED1] 或 bg-white/60 半透明白叠加",
    "圆角统一为 rounded-lg，粗看是圆角但曲率自然，像水流打磨过的鹅卵石",
    "卡片阴影用 warm shadow：shadow-[0_4px_20px_-4px_rgba(45,42,36,0.12)] 暖褐半透，不用冷灰",
    "正文使用 font-sans text-[#2D2A24] leading-relaxed，标题用 font-serif font-medium 或 font-sans font-light tracking-wide",
    "强调色用 text-[#A04A2A] 陶土红做链接与 CTA，bg-[#B55A3A] 做按钮；橄榄绿 text-[#56663F] 做二级标签与自然元素",
    "分割线用 warm hairline：border-t border-[#D4BFA5] opacity-60，像纸张叠放留下的自然阴影",
    "输入框用 bg-[#E8DED1]/40 暖灰底、border-[#D4BFA5] 边线、focus 时切换陶土色 border-[#C86A4A] ring-1 ring-[#C86A4A]/20",
    "装饰分隔元素用圆形或有机形状：w-12 h-12 rounded-full bg-[#D4BFA5]/30 配合极细橄榄绿点",
  ],

  doListEn: [
    "Set the page background to bg-[#F5F0EB] warm off-white; cards and panels use bg-[#E8DED1] or bg-white/60 translucent white",
    "Use unified rounded-lg radii everywhere — curves that look natural like river-smoothed pebbles, not artificial bubbles",
    "Cards cast warm shadows: shadow-[0_4px_20px_-4px_rgba(45,42,36,0.12)] with warm brown undertone, never cold gray",
    "Body text uses font-sans text-[#2D2A24] leading-relaxed; headings use font-serif font-medium or font-sans font-light tracking-wide",
    "Accent colors: text-[#A04A2A] terracotta for links and CTAs, bg-[#B55A3A] for buttons; olive green text-[#56663F] for secondary tags and natural elements",
    "Dividers use warm hairlines: border-t border-[#D4BFA5] opacity-60, like the natural shadow between stacked sheets of paper",
    "Inputs use bg-[#E8DED1]/40 warm gray background, border-[#D4BFA5] edges, switching to terracotta border-[#C86A4A] with ring-1 ring-[#C86A4A]/20 on focus",
    "Decorative dividers use circular or organic shapes: w-12 h-12 rounded-full bg-[#D4BFA5]/30 with a hairline olive dot",
  ],

  dontList: [
    "禁止使用冷灰色 #999 / #6B7280 作为文字或背景中性色——所有中性色必须偏暖",
    "禁止直角 rounded-none 或极微小圆角 rounded-sm——有机风格需要圆润的边缘",
    "禁止冷色投影（shadow 用 #000 或冷灰），阴影必须带暖褐底色",
    "禁止高饱和霓虹色或冷调蓝；#C86A4A 与 #7A8B5E 仅作装饰色板，文字、链接和按钮必须使用 #B55A3A、#A04A2A、#56663F 的 AA 对比组合",
    "禁止玻璃拟态（backdrop-blur + 半透明白）——有机质感来自暖色分层与软阴影，不是毛玻璃",
    "禁止正文使用纯黑 #000000，#2D2A24 深褐是正文颜色的上限",
  ],

  dontListEn: [
    "Never use cool grays like #999 or #6B7280 for text or background neutrals — every neutral must lean warm",
    "Never use sharp rounded-none or tiny rounded-sm — the organic aesthetic needs soft, rounded edges",
    "Never use cool shadows (shadow with #000 or cold gray); shadows must carry a warm brown undertone",
    "Never use saturated neon colors or cool blues. #C86A4A and #7A8B5E belong to the decorative palette; text, links and buttons use the AA-tested combinations of #B55A3A, #A04A2A and #56663F",
    "Never use glassmorphism (backdrop-blur + translucent white) — organic texture comes from warm color layers and soft shadows, not frosted glass",
    "Never use pure black #000000 for body text; deep brown #2D2A24 is the maximum darkness for text",
  ],

  components: {
    button: {
      name: "陶土按钮",
      description: "暖陶主操作按钮，陶土色圆角按钮，hover 时加深，像烧制后的黏土",
      code: `<button className="px-6 py-2.5 bg-[#B55A3A] text-white text-sm font-medium rounded-lg hover:bg-[#A04A2A] active:bg-[#8F4025] shadow-[0_2px_12px_-3px_rgba(200,106,74,0.3)] transition-[background-color,border-color,box-shadow,transform] duration-200">Get in Touch</button>`,
    },
    card: {
      name: "暖感卡片",
      description: "米色底暖感卡片，软阴影伴随暖褐半透，衬在纹理纸上一般温润",
      code: `<div className="bg-[#E8DED1] rounded-lg p-6 shadow-[0_4px_20px_-4px_rgba(45,42,36,0.10)]">
  <p className="text-[10px] uppercase tracking-[0.15em] text-[#56663F] mb-2">Project</p>
  <h3 className="font-serif text-lg font-medium text-[#2D2A24] mb-2">Clay House</h3>
  <p className="text-sm leading-relaxed text-[#2D2A24]">A residential project in the Catalonian countryside, built with rammed earth and local terracotta tiles.</p>
  <div className="mt-4 pt-4 border-t border-[#D4BFA5]/60 flex items-center gap-3">
    <span className="inline-block w-2 h-2 rounded-full bg-[#7A8B5E]/50"></span>
    <span className="text-xs text-[#56663F]">Architecture · 2025</span>
  </div>
</div>`,
    },
    input: {
      name: "黏土输入框",
      description: "暖灰底、黏土色边线输入框，聚焦时陶土色光晕，如写在手工纸上",
      code: `<input
  type="text"
  placeholder="Your email address"
  className="w-full px-4 py-3 bg-[#E8DED1]/40 border border-[#D4BFA5] rounded-lg text-sm text-[#2D2A24] placeholder:text-[#2D2A24] focus:outline-none focus:border-[#C86A4A] focus:ring-1 focus:ring-[#C86A4A]/20 transition-[background-color,border-color,box-shadow,transform] duration-200"
/>`,
    },
    nav: {
      name: "暖感导航",
      description: "暖色系品牌导航，logo 用衬线字，链接用浅褐小字与陶土 hover 指示",
      code: `<nav className="flex items-center justify-between px-6 py-5 bg-[#F5F0EB] border-b border-[#D4BFA5]/40">
  <span className="font-serif text-xl font-medium tracking-tight text-[#2D2A24]">Clay & Olive</span>
  <div className="flex items-center gap-8 text-sm text-[#2D2A24]">
    <span className="hover:text-[#A04A2A] transition-colors duration-200 cursor-pointer">Work</span>
    <span className="hover:text-[#A04A2A] transition-colors duration-200 cursor-pointer">Studio</span>
    <span className="hover:text-[#A04A2A] transition-colors duration-200 cursor-pointer">Journal</span>
    <span className="px-4 py-1.5 bg-[#B55A3A] text-white text-xs rounded-lg hover:bg-[#A04A2A] transition-colors duration-200 cursor-pointer">Contact</span>
  </div>
</nav>`,
    },
    hero: {
      name: "作品集主页头部",
      description: "建筑师/设计师风格的标题区：衬线 big title、橄榄绿标签、陶土装饰元素与手写感副标题",
      code: `<section className="bg-[#F5F0EB] px-6 py-20 md:py-28">
  <div className="max-w-3xl mx-auto">
    <div className="flex items-center gap-2 mb-6">
      <span className="inline-block w-3 h-3 rounded-full bg-[#B55A3A]/60"></span>
      <span className="text-[10px] uppercase tracking-[0.2em] text-[#56663F]">Portfolio · 2025</span>
    </div>
    <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-tight text-[#2D2A24] mb-4">Objects with Soul</h1>
    <p className="font-sans text-lg text-[#2D2A24] leading-relaxed max-w-2xl">We design spaces and objects that feel like they have always been there — warm, grounded, and unmistakably human.</p>
    <div className="mt-8 flex items-center gap-4">
      <button className="px-6 py-2.5 bg-[#B55A3A] text-white text-sm font-medium rounded-lg hover:bg-[#A04A2A] shadow-[0_2px_12px_-3px_rgba(200,106,74,0.3)] transition-[background-color,border-color,box-shadow,transform] duration-200">View Projects</button>
      <button className="px-6 py-2.5 bg-transparent text-[#2D2A24] text-sm font-medium rounded-lg border border-[#D4BFA5] hover:bg-[#E8DED1]/60 transition-[background-color,border-color,box-shadow,transform] duration-200">About the Studio</button>
    </div>
  </div>
</section>`,
    },
    footer: {
      name: "暖感页脚",
      description: "大地色页脚，陶土装饰圆点，橄榄绿与暖褐色联系方式网格",
      code: `<footer className="bg-[#E8DED1] border-t border-[#D4BFA5]/40 px-6 py-12">
  <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
    <div>
      <span className="font-serif text-lg font-medium text-[#2D2A24]">Clay & Olive</span>
      <p className="text-sm text-[#2D2A24] mt-2 leading-relaxed">Design studio for warm, grounded spaces.</p>
      <div className="flex items-center gap-2 mt-4">
        <span className="inline-block w-2 h-2 rounded-full bg-[#B55A3A]/50"></span>
        <span className="inline-block w-2 h-2 rounded-full bg-[#7A8B5E]/50"></span>
        <span className="inline-block w-2 h-2 rounded-full bg-[#D4BFA5]"></span>
      </div>
    </div>
    <div>
      <p className="text-[10px] uppercase tracking-[0.15em] text-[#56663F] mb-3">Studio</p>
      <p className="text-sm text-[#2D2A24] leading-loose">Carrer del Sol 14<br />Barcelona 08002<br />Spain</p>
    </div>
    <div>
      <p className="text-[10px] uppercase tracking-[0.15em] text-[#56663F] mb-3">Contact</p>
      <p className="text-sm text-[#2D2A24] leading-loose">hello@clayandolive.com<br />+34 93 123 45 67</p>
    </div>
  </div>
  <div className="mt-10 pt-6 border-t border-[#D4BFA5]/40 text-center text-xs text-[#2D2A24]">
    &copy; 2025 Clay & Olive · Crafted with intention
  </div>
</footer>`,
    },
  },

  examplePrompts: [
    {
      title: "建筑师作品集",
      titleEn: "Architect Portfolio",
      description: "生成暖陶有机风的建筑事务所作品集主页",
      descriptionEn: "Generate an architecture studio portfolio homepage in Warm Clay Organic style",
      prompt: `Create an architecture studio portfolio homepage using Warm Clay Organic style with a serif hero on a bg-[#F5F0EB] paper background, a project card grid with warm shadows, terracotta CTAs, olive project tags, and a sand-toned footer.`,
    },
    {
      title: "陶艺工作室着陆页",
      titleEn: "Ceramics Studio Landing Page",
      description: "生成暖陶有机风的陶艺工作室着陆页",
      descriptionEn: "Generate a ceramics studio landing page in Warm Clay Organic style",
      prompt: `Create a ceramics studio landing page using Warm Clay Organic style with a hero section, process story, product gallery, a workshop signup form with warm inputs, and organic dot dividers.`,
    },
    {
      title: "室内设计案例页",
      titleEn: "Interior Design Case Study",
      description: "生成暖陶有机风的室内设计项目案例页",
      descriptionEn: "Generate an interior design case study page in Warm Clay Organic style",
      prompt: `Create an interior design case study page using Warm Clay Organic style with rounded warm-bordered imagery, serif section headings, a material palette strip, and a terracotta contact CTA.`,
    },
  ],

  globalCss: `/* Warm Clay Organic Global Styles */

/* Signature warm shadow (claymorphism-lite) */
.warm-organic-card-shadow {
  box-shadow: 0 4px 20px -4px rgba(45, 42, 36, 0.10);
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}

.warm-organic-card-shadow:hover {
  box-shadow: 0 8px 30px -6px rgba(45, 42, 36, 0.15);
  transform: translateY(-2px);
}

/* Warm button shadow */
.warm-organic-button-shadow {
  box-shadow: 0 2px 12px -3px rgba(200, 106, 74, 0.3);
}

/* Organic decorative dot */
.warm-organic-dot {
  display: inline-block;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 9999px;
}

.warm-organic-dot--terracotta {
  background: #C86A4A;
}

.warm-organic-dot--olive {
  background: #7A8B5E;
}

.warm-organic-dot--clay {
  background: #D4BFA5;
}

/* Warm hairline divider */
.warm-organic-hairline {
  border: none;
  border-top: 1px solid #D4BFA5;
  opacity: 0.6;
}

/* Natural texture overlay (subtle paper grain) */
.warm-organic-texture {
  position: relative;
}

.warm-organic-texture::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0.03;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E");
  background-repeat: repeat;
  pointer-events: none;
}

/* Image treatment: rounded with warm undertone border */
.warm-organic-image {
  border-radius: 0.5rem;
  border: 1px solid rgba(212, 191, 165, 0.4);
}

/* Decorative organic divider */
.warm-organic-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.warm-organic-divider::before,
.warm-organic-divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: #D4BFA5;
  opacity: 0.5;
}

.warm-organic-divider-dot {
  display: inline-block;
  width: 0.375rem;
  height: 0.375rem;
  border-radius: 9999px;
  background: rgba(200, 106, 74, 0.4);
}

/* Warm Clay Organic Design Tokens */
:root {
  --warm-organic-paper: #F5F0EB;
  --warm-organic-sand: #E8DED1;
  --warm-organic-clay: #D4BFA5;
  --warm-organic-ink: #2D2A24;
  --warm-organic-terracotta: #C86A4A;
  --warm-organic-olive: #7A8B5E;
}

@keyframes warm-organic-fade-up {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

.warm-organic-animate-in {
  animation: warm-organic-fade-up 0.5s ease-out both;
}`,

  aiRules: `你是一位暖陶有机（大地色作品集）设计专家，专注于自然、手作感的视觉语言。所有生成的代码都必须严格遵循以下约束：

## 绝对规则

- 页面背景使用 bg-[#F5F0EB]（未漂白纸张）；卡片背景使用 bg-[#E8DED1]（沙色）或半透明的 bg-white/60
- 主文字使用 text-[#2D2A24]（深暖棕色）；绝不使用纯黑 #000000
- 主强调色使用 bg-[#B55A3A] / text-[#A04A2A]（陶土色），用于按钮、链接和 CTA
- 次强调色文字使用 text-[#56663F]；bg-[#7A8B5E] 仅作装饰，若作为文字背景则使用 bg-[#56663F] text-white
- 中性表面使用 bg-[#D4BFA5]（陶土色）作为细微背景，使用 border-[#D4BFA5] 作为细分隔线
- 圆角标准为 rounded-lg；不能大于 rounded-lg，也不能小于 rounded-md
- 使用暖棕色阴影 rgba(45,42,36,0.12)，不要使用冷灰；卡片阴影为 shadow-[0_4px_20px_-4px_rgba(45,42,36,0.10)]
- 标题排版使用 font-serif font-medium 或 font-sans font-light tracking-wide
- 正文排版使用 font-sans text-[#2D2A24] leading-relaxed
- 分隔线使用 border-[#D4BFA5]，透明度为 opacity-60；保持暖调，不要用冷灰
- 装饰元素使用小圆点（w-2 h-2 rounded-full），颜色选陶土色或橄榄绿

## 禁止事项

- 冷灰色（#999、#6B7280 等）——所有中性色都必须偏暖
- 锐利的直角（rounded-none）或过小的圆角（rounded-sm）
- 使用 #000 或冷灰的冷调阴影
- 高饱和霓虹色或冷蓝色（不使用青色和电光蓝）
- 玻璃拟态（backdrop-blur 与半透明白色的组合）
- 任何文字使用纯黑 #000000
- 渐变过渡到冷色调

## 布局与间距

- 区块内边距：py-16 md:py-24
- 容器最大宽度：max-w-5xl；正文内容可用 max-w-4xl
- 卡片间距：gap-6 md:gap-8
- 卡片内边距：p-5 md:p-6
- 居中正文栏：max-w-3xl mx-auto

## 响应式

- 手机端：单列布局，卡片内边距紧凑
- 平板端（768px+）：项目卡片使用双列网格
- 桌面端（1024px+）：加宽卡片、增强阴影并扩大留白

## 自检

生成代码后，逐项核对：
1. 使用的每种颜色是否都属于暖调自然配色（无冷灰、无霓虹色）？
2. 所有圆角是否为 rounded-lg 或 rounded-md（绝不使用 rounded-none 或 rounded-sm）？
3. 阴影是否使用暖棕色 rgba(45,42,36,*)，而非 #000 或冷灰？
4. 正文颜色是否为 #2D2A24，而非 #000000？
5. 装饰色是否来自陶土与橄榄色板，且文字、链接和按钮是否使用 #B55A3A、#A04A2A、#56663F 的 AA 组合，而非低对比的 #C86A4A 或 #7A8B5E 文本？
6. 所有中性色是否都偏暖（沙色、陶土色、纸张色）？`,

  aiRulesEn: `You are a Warm Clay Organic design expert building earthy, handcrafted portfolio interfaces. Every piece of generated code must obey these constraints:

## Absolute Rules

- Page background is bg-[#F5F0EB] (unbleached paper); cards and panels use bg-[#E8DED1] (sand) or translucent bg-white/60
- All text uses text-[#2D2A24] (deep warm brown) — pure black #000000 is never allowed
- Terracotta is the primary accent: bg-[#B55A3A] / text-[#A04A2A] on buttons, links, and CTAs
- Olive text uses text-[#56663F]. Use bg-[#7A8B5E] only decoratively; when it carries text, use bg-[#56663F] text-white instead
- Clay carries the neutrals: bg-[#D4BFA5] for subtle surfaces, border-[#D4BFA5] for hairline dividers
- Corner radius is rounded-lg as the standard — never larger than rounded-lg, never smaller than rounded-md
- Shadows are warm brown rgba(45,42,36,0.12), never cold gray; the card shadow is shadow-[0_4px_20px_-4px_rgba(45,42,36,0.10)]
- Headings use font-serif font-medium or font-sans font-light tracking-wide
- Body copy uses font-sans text-[#2D2A24] leading-relaxed
- Dividers use border-[#D4BFA5] at opacity-60 so they stay warm-toned, never cool gray
- Decorative accents are small circular dots (w-2 h-2 rounded-full) tinted terracotta or olive

## Forbidden

- Cool grays such as #999 or #6B7280 — every neutral must lean warm
- Sharp rounded-none corners or tiny rounded-sm radii
- Cold shadows built on #000 or cool gray
- Saturated neons or cool blues (no cyan, no electric blue)
- Glassmorphism (backdrop-blur plus translucent white)
- Pure black #000000 on any text
- Gradients drifting toward cool tones

## Layout & Spacing

- Sections: py-16 md:py-24
- Containers: max-w-5xl, or max-w-4xl for prose
- Card grids: gap-6 md:gap-8
- Card padding: p-5 md:p-6
- Centered prose column: max-w-3xl mx-auto

## Responsive

- Mobile: single column with compact card padding
- Tablet (768px+): two-column project card grids
- Desktop (1024px+): wider cards, richer shadows, more generous whitespace

## Self-Check

Verify after generating:
1. Every color belongs to the warm organic palette — no cool grays, no neons
2. Every corner is rounded-lg or rounded-md, never rounded-none or rounded-sm
3. Every shadow uses warm brown rgba(45,42,36,*), never #000 or cool gray
4. Body text is #2D2A24, not #000000
5. Decorative accents stay within the terracotta and olive palette, while text, links and buttons use the AA combinations of #B55A3A, #A04A2A and #56663F instead of low-contrast #C86A4A or #7A8B5E text
6. Every neutral leans warm (paper, sand, clay tones)`,
};

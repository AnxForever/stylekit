import type { DesignStyle } from "./types";

export const swissBauhausPixel: DesignStyle = {
  slug: "swiss-bauhaus-pixel",
  name: "瑞士包豪斯像素海报",
  nameEn: "Swiss-Bauhaus Pixel Poster",
  description:
    "将 0px 锐利瑞士架构网格、包豪斯原色与 6px 正交像素编织纹、9 行几何像素大字和 4px 硬边缘阴影融为一体的海报式设计系统，支持深浅双主题与全屏响应式重排。",
  descriptionEn:
    "A poster-driven design system fusing 0px Swiss architectural grids, Bauhaus primaries, 6px orthogonal pixel weaves, 9-row geometric pixel display type, and 4px hard-edge shadows with full Light/Dark parity and responsive layout reflow.",
  cover: "/styles/swiss-bauhaus-pixel.svg",
  styleType: "visual",
  tags: ["high-contrast", "geometric", "colorful", "responsive"],
  category: "modern",
  colors: {
    primary: "#0A0A0A",
    secondary: "#FAF9F5",
    accent: ["#2370E8", "#7CC4FA", "#F3ACF0", "#2BA676", "#F5B700"],
  },
  keywords: [
    "瑞士网格",
    "包豪斯",
    "像素海报",
    "正交编织纹",
    "硬阴影",
    "0px直角",
    "开发者主页",
    "双主题",
  ],
  keywordsEn: [
    "swiss grid",
    "bauhaus",
    "pixel poster",
    "orthogonal weave",
    "hard shadow",
    "zero radius",
    "developer portfolio",
    "dual theme",
  ],

  philosophy: `Swiss-Bauhaus Pixel Poster 源自 GitSkins 的旗舰海报语言，并从固定画幅扩展为完整的现代 Web UI 设计系统。

核心原则：
- 零圆角建筑网格：全站严格执行 0px 直角（rounded-none）与 1px 实线网格（浅色 #0A0A0A / 深色 #2E313D），不依赖模糊阴影区分层级。
- 正交像素编织纹理：使用 6px 网格上的四种正交编织图案（plus、cross、tartan、basket）为头部横幅与卡片顶带注入触觉质感，同时保持正文区纯白/纯墨高对比度。
- 几何像素识别符：以 9 行粗体像素字标、16×16 像素徽标和 4px 硬偏移阴影（shadow-[4px_4px_0_#0A0A0A]）建立极强视觉记忆点。
- Web 优化升级：相比固定 846px 海报画幅，引入响应式多栏折叠（桌面 4 栏指标条 -> 手机 2×2）、44px 最小触控热区、WCAG AA+ 次级文本灰阶（#52525B）以及 prefers-reduced-motion 降级。`,

  philosophyEn: `Swiss-Bauhaus Pixel Poster adapts GitSkins' flagship graphic poster grammar into a complete responsive web UI system.

Core principles:
- Zero-radius architectural grid: Enforce 0px corners (rounded-none) and crisp 1px rules (#0A0A0A light / #2E313D dark) instead of soft shadows or rounded pills.
- Orthogonal pixel weaves: Apply four 6px geometric weaves (plus, cross, tartan, basket) to hero fields and card header bands while keeping body panels solid for crisp readability.
- Pixel display emblems: Combine 9-row geometric pixel wordmarks, 16x16 emblems, and 4px hard-edge Bauhaus shadows (shadow-[4px_4px_0_#0A0A0A]) for unmistakable identity.
- Web system upgrades: Expand beyond fixed 846px canvases with responsive grid collapse (4-up metrics to 2x2 on mobile), 44px touch targets, accessible muted gray (#52525B), and prefers-reduced-motion support.`,

  doList: [
    "所有容器、按钮、徽章与输入框严格使用 rounded-none（0px 直角）",
    "浅色模式使用暖画廊纸 bg-[#FAF9F5] 搭配纯白卡片 bg-white 与墨黑边框 border-[#0A0A0A]",
    "深色模式切换至深石板墨 bg-[#101115] 搭配 bg-[#16181F] 面板与 border-[#2E313D]",
    "使用 6px 正交像素编织纹装饰卡片顶带或 Hero 右侧色块，正文区域保持纯色",
    "重点视觉框使用 4px 硬边缘包豪斯阴影 shadow-[4px_4px_0_#0A0A0A]",
    "元信息与标签使用 font-mono，并采用括弧索引格式如 (01)、(projects)",
    "所有交互元素保留 min-h-11 触控高度与 focus-visible:ring-2 键盘焦点环",
  ],

  doListEn: [
    "Keep all containers, buttons, badges, and inputs strictly rounded-none (0px corners)",
    "Use warm gallery paper bg-[#FAF9F5] with white cards bg-white and border-[#0A0A0A] in light mode",
    "Pair dark mode with slate ink bg-[#101115], surface bg-[#16181F], and border-[#2E313D]",
    "Restrict 6px orthogonal pixel weaves to hero fields and card header bands, keeping body areas solid",
    "Apply 4px hard-edge Bauhaus shadows shadow-[4px_4px_0_#0A0A0A] to featured frames",
    "Set metadata and index tags in font-mono with parenthetical markers such as (01) and (projects)",
    "Provide min-h-11 touch targets and focus-visible:ring-2 focus rings on all interactive controls",
  ],

  dontList: [
    "禁止使用 rounded-md、rounded-lg、rounded-full 等任何圆角类",
    "禁止使用模糊投影（如柔光扩散阴影）或毛玻璃效果（backdrop-blur）",
    "禁止使用柔和线性渐变（bg-gradient-*）替代纯色块与正交像素编织纹",
    "禁止在编织纹理之上直接放置大段小号正文",
    "禁止在无 prefers-reduced-motion 降级的情况下让像素光标或头像动画持续闪烁",
  ],

  dontListEn: [
    "Never use rounded-md, rounded-lg, rounded-full, or any curved radius utility",
    "Never use soft blurred drop elevation or backdrop-blur",
    "Never use smooth gradients (bg-gradient-*) in place of solid color fields and pixel weaves",
    "Never place dense small body copy directly over an active pixel weave texture",
    "Never run continuous cursor or blink animations without prefers-reduced-motion fallbacks",
  ],

  components: {
    button: {
      name: "像素方块按钮",
      nameEn: "Pixel Block Button",
      description: "0px 直角高对比命令按钮，左侧带 6px 像素色块指示点",
      descriptionEn: "0px square high-contrast action button with a 6px pixel indicator square",
      code: `<button className="inline-flex min-h-11 items-center gap-2.5 rounded-none border border-[#0A0A0A] bg-[#0A0A0A] px-4 py-2.5 font-mono text-xs font-bold text-[#FAF9F5] transition-colors duration-150 hover:bg-[#2370E8] hover:border-[#2370E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8] focus-visible:ring-offset-2">
  <span className="inline-block h-2 w-2 bg-[#7CC4FA]" aria-hidden="true" />
  <span>DEPLOY SPEC</span>
</button>`,
    },
    card: {
      name: "编织顶带项目卡",
      nameEn: "Weave-Band Project Card",
      description: "顶部带正交编织条与编号胶囊、右下带硬边缘阴影的项目展示卡",
      descriptionEn: "Architectural card topped with an orthogonal pixel weave band, index badge, and bottom spec strip",
      code: `<article className="rounded-none border border-[#0A0A0A] bg-white text-[#0A0A0A] shadow-[4px_4px_0_#0A0A0A]">
  <div className="flex items-center justify-between border-b border-[#0A0A0A] bg-[#7CC4FA] px-4 py-3">
    <span className="bg-[#0A0A0A] px-2 py-1 font-mono text-[11px] font-bold text-white">(01) Agent Ops</span>
    <span className="flex h-8 w-8 items-center justify-center bg-[#0A0A0A] font-mono text-xs font-bold text-[#7CC4FA]">PX</span>
  </div>
  <div className="p-4">
    <h3 className="text-lg font-bold tracking-tight">CloudLink Guardrail</h3>
    <p className="mt-1.5 text-sm text-[#52525B]">Local infrastructure switchboard with deterministic SSH and policy checks.</p>
    <div className="mt-4 border-t border-[#E4E4E7] pt-2.5 font-mono text-[11px] text-[#52525B]">Rust · TypeScript · MIT</div>
  </div>
</article>`,
    },
    input: {
      name: "网格检索输入栏",
      nameEn: "Grid Query Input",
      description: "0px 直角单线边框输入框，聚焦时切换亮钴蓝焦点环",
      descriptionEn: "Zero-radius crisp bordered input with cobalt focus outline",
      code: `<input type="text" placeholder="Filter skins or repository slug..." className="min-h-11 w-full rounded-none border border-[#0A0A0A] bg-white px-3.5 py-2.5 font-mono text-sm text-[#0A0A0A] placeholder:text-[#52525B] focus:border-[#2370E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8] focus-visible:ring-offset-1" />`,
    },
    nav: {
      name: "海报顶栏",
      nameEn: "Poster Topbar",
      description: "带 1px 实线分隔与双主题切换的瑞士网格导航条",
      descriptionEn: "Crisp 1px-ruled Swiss grid navigation bar with theme mode controls",
      code: `<header className="border-b border-[#0A0A0A] bg-[#FAF9F5] px-6 py-3">
  <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
    <div className="flex items-center gap-3">
      <span className="inline-block h-6 w-6 border border-[#0A0A0A] bg-[#2370E8]" aria-hidden="true" />
      <span className="font-mono text-sm font-bold tracking-tight text-[#0A0A0A]">SWISS-BAUHAUS-PIXEL</span>
    </div>
    <nav className="flex items-center gap-2 font-mono text-xs">
      <a href="#work" className="border border-[#0A0A0A] bg-white px-3 py-1.5 font-semibold text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white">(01) Grid</a>
      <a href="#tokens" className="border border-[#0A0A0A] bg-[#0A0A0A] px-3 py-1.5 font-semibold text-white">(02) Tokens</a>
    </nav>
  </div>
</header>`,
    },
    hero: {
      name: "包豪斯像素海报主视觉",
      nameEn: "Bauhaus Pixel Poster Hero",
      description: "左文右纹二分海报布局，底部配四栏像素指标条",
      descriptionEn: "Split graphic poster with pixel headline on the left, weave swatch field on the right, and a 4-column metric bar",
      code: `<section className="border border-[#0A0A0A] bg-white shadow-[4px_4px_0_#0A0A0A]">
  <div className="grid md:grid-cols-[1.5fr_1fr]">
    <div className="border-b border-[#0A0A0A] p-6 md:border-b-0 md:border-r">
      <p className="font-mono text-xs text-[#52525B]">(poster-01) · local-first systems</p>
      <h1 className="mt-3 font-mono text-4xl font-extrabold tracking-tight text-[#0A0A0A]">PIXEL-GRID</h1>
      <p className="mt-3 text-sm text-[#52525B]">Monumental geometric display type paired with 6px orthogonal weaves.</p>
    </div>
    <div className="flex items-center justify-center bg-[#7CC4FA] p-6">
      <div className="h-24 w-24 border-2 border-[#0A0A0A] bg-white shadow-[4px_4px_0_#0A0A0A]" />
    </div>
  </div>
  <div className="grid grid-cols-2 border-t border-[#0A0A0A] md:grid-cols-4">
    <div className="border-b border-r border-[#0A0A0A] p-3 md:border-b-0"><p className="font-mono text-xl font-bold">04</p><p className="font-mono text-[11px] text-[#52525B]">Weaves</p></div>
    <div className="border-b border-[#0A0A0A] p-3 md:border-b-0 md:border-r"><p className="font-mono text-xl font-bold">0px</p><p className="font-mono text-[11px] text-[#52525B]">Corner Radius</p></div>
    <div className="border-r border-[#0A0A0A] p-3"><p className="font-mono text-xl font-bold">28x28</p><p className="font-mono text-[11px] text-[#52525B]">Pixel Grid</p></div>
    <div className="p-3"><p className="font-mono text-xl font-bold">2</p><p className="font-mono text-[11px] text-[#52525B]">Color Modes</p></div>
  </div>
</section>`,
    },
    footer: {
      name: "网格页脚",
      nameEn: "Poster Footer",
      description: "双栏对齐页脚与等宽版本标识",
      descriptionEn: "Rule-framed footer with monospace spec metadata",
      code: `<footer className="border-t border-[#0A0A0A] bg-[#FAF9F5] px-6 py-6 font-mono text-xs text-[#52525B]">
  <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
    <span>SWISS-BAUHAUS-PIXEL · 0PX ARCHITECTURAL SYSTEM</span>
    <span>LIGHT #FAF9F5 / DARK #101115</span>
  </div>
</footer>`,
    },
  },

  globalCss: `/* Swiss-Bauhaus Pixel Poster: 6px orthogonal weave tokens & reduced-motion cursor */
:root {
  --sbp-paper: #FAF9F5;
  --sbp-ink: #0A0A0A;
  --sbp-muted: #52525B;
  --sbp-sky: #7CC4FA;
  --sbp-cobalt: #2370E8;
  --sbp-orchid: #F3ACF0;
  --sbp-emerald: #2BA676;
  --sbp-amber: #F5B700;
}
.sbp-weave-plus {
  background-color: #7CC4FA;
  background-image:
    linear-gradient(90deg, rgba(76, 164, 236, 0.55) 6px, transparent 6px),
    linear-gradient(rgba(76, 164, 236, 0.55) 6px, transparent 6px);
  background-size: 18px 18px;
}
@media (prefers-reduced-motion: reduce) {
  .sbp-cursor { animation: none !important; }
}`,

  aiRules: `你是瑞士包豪斯像素海报（Swiss-Bauhaus Pixel Poster）风格的 UI 实现助手。
- 所有容器、按钮、标签、表单均使用 0px 直角（rounded-none）与 1px 实线边框（浅色 border-[#0A0A0A]，深色 border-[#2E313D]）。
- 浅色主底色 bg-[#FAF9F5]，卡片纯白 bg-white，主文字 text-[#0A0A0A]，次级文字 text-[#52525B]；深色主底色 bg-[#101115]，卡片 bg-[#16181F]，主文字 text-[#F4F4F6]。
- 禁止使用圆角、柔光扩散投影、backdrop-blur 和线性渐变。
- 使用 6px 正交像素编织纹（Sky #7CC4FA、Cobalt #2370E8、Orchid #F3ACF0、Emerald #2BA676、Amber #F5B700）作为卡片顶带或局部装饰，文字区保持纯色。
- 主视觉框和重点卡片可加 4px 硬边缘阴影 shadow-[4px_4px_0_#0A0A0A]。
- 交互元素必须包含 min-h-11 触控目标与 focus-visible:ring-2 键盘焦点，动画需兼容 prefers-reduced-motion。`,

  aiRulesEn: `You implement the Swiss-Bauhaus Pixel Poster design system.
- Enforce 0px corners (rounded-none) and crisp 1px borders (border-[#0A0A0A] light, border-[#2E313D] dark) on every element.
- Light surface uses bg-[#FAF9F5], bg-white panels, text-[#0A0A0A], and text-[#52525B]; dark surface uses bg-[#101115], bg-[#16181F] panels, and text-[#F4F4F6].
- Never use rounded corners, soft blurred elevation, backdrop-blur, or linear gradients.
- Apply 6px orthogonal pixel weaves (Sky #7CC4FA, Cobalt #2370E8, Orchid #F3ACF0, Emerald #2BA676, Amber #F5B700) to header bands and hero swatches while keeping text areas solid.
- Apply 4px hard Bauhaus offset shadows shadow-[4px_4px_0_#0A0A0A] to featured frames.
- Keep min-h-11 touch targets, focus-visible:ring-2 keyboard focus outlines, and prefers-reduced-motion fallbacks.`,

  examplePrompts: [
    {
      title: "开发者个人主页与作品陈列",
      titleEn: "Developer Portfolio & Project Grid",
      description: "构建含像素字标、4 栏指标和正交编织项目卡的双主题开发者主页",
      descriptionEn: "Build a dual-theme developer portfolio with pixel wordmark, 4-column metrics, and weave-topped project cards",
      prompt: "使用瑞士包豪斯像素海报（Swiss-Bauhaus Pixel Poster）风格搭建开发者作品集页面：顶部为 1px 黑框导航条并支持浅色(#FAF9F5)/深色(#101115)切换；Hero 左侧展示大号等宽字标与简介，右侧为正交像素编织色块与 4px 硬阴影头像框，底部接 4 栏像素指标；项目区采用 2x2 编织顶带卡片（钴蓝/粉紫/翠绿/琥珀），全部 0px 直角与 1px 实线边框，手机端自动折叠为单列。",
      promptEn: "Create a developer portfolio in Swiss-Bauhaus Pixel Poster style: 1px-ruled topbar with Light (#FAF9F5) and Dark (#101115) toggle, split Hero with monospace display wordmark on the left, orthogonal weave swatch and 4px hard-shadow avatar frame on the right, 4-column metric bar underneath, and a 2x2 grid of weave-topped project cards (cobalt, orchid, emerald, amber) with 0px corners and responsive mobile collapse.",
    },
    {
      title: "CLI 与效率工具发布页",
      titleEn: "CLI & Toolmaker Landing Page",
      description: "突出命令行标签、版本指标与硬朗网格布局的工具官网",
      descriptionEn: "Sharp architectural landing page highlighting command tags, release metrics, and weave-accented feature blocks",
      prompt: "使用瑞士包豪斯像素海报风格设计一套开源工具发布页，包含版本徽标、一键复制安装命令框、4 个正交编织特性模块和双主题对比预览，所有交互按钮具备 44px 高度与焦点环。",
      promptEn: "Design an open-source toolmaker landing page using Swiss-Bauhaus Pixel Poster: release badge, copyable install bar, four weave-accented feature cards, and a Light/Dark preview toggle with 44px accessible controls.",
    },
  ],
};

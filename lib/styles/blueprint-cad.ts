import type { DesignStyle } from "./types";

export const blueprintCad: DesignStyle = {
  slug: "blueprint-cad",
  name: "工程蓝图 CAD 制图",
  nameEn: "Architectural Blueprint CAD",
  description:
    "区别于单一蓝底白线蓝图，融合建筑硫酸纸浅色（#F4F7FB）与经典普鲁士蓝深色（#0A1E38）双体系，配备 12px/48px 双精度坐标网格、45° 倒角标签、十字定位准星与标准 CAD 图签栏。",
  descriptionEn:
    "Expanding beyond monochrome cyanotype, this drafting system pairs Architectural Vellum Light (#F4F7FB) and Prussian Blueprint Dark (#0A1E38) with dual-precision 12px/48px coordinate grids, 45-degree chamfered tags, registration crosshairs, and CAD title blocks.",
  cover: "/styles/blueprint-cad.svg",
  styleType: "visual",
  tags: ["high-contrast", "geometric", "responsive"],
  category: "minimal",
  colors: {
    primary: "#0E2A4D",
    secondary: "#F4F7FB",
    accent: ["#1D5BB8", "#0284C7", "#0F766E", "#38BDF8"],
  },
  keywords: [
    "CAD制图",
    "工程蓝图",
    "硫酸纸",
    "普鲁士蓝",
    "倒角标签",
    "坐标网格",
    "等轴测图",
    "图签栏",
  ],
  keywordsEn: [
    "cad drafting",
    "architectural blueprint",
    "vellum paper",
    "prussian blue",
    "chamfered tag",
    "coordinate grid",
    "isometric schematic",
    "title block",
  ],

  philosophy: `Architectural Blueprint CAD 在传统工程蓝图之上，强化了建筑制图与系统架构图纸的专业语法，并与 StyleKit 现有的纯深蓝 Blueprint 形成明确分工：

核心特征：
- 硫酸纸与普鲁士蓝双介质：浅色模式采用高可读性建筑硫酸纸（#F4F7FB）配深普鲁士墨线（#0E2A4D）与工程钴蓝（#1D5BB8）；深色模式切换为经典普鲁士蓝（#0A1E38）配制图白线（#EAF4FF）与天青标注（#38BDF8）。
- 双精度坐标网格与定位基准：12px 细格与 48px 主格叠加，配合外框 + 8px 内嵌图框、四角十字定位准星（⊕）以及顶边分区标尺（A / B / C / D）。
- 45° 工程倒角标签：所有图纸编号（DWG-01..04）与快捷操作标签采用右上角 45° 倒角轮廓，保持锐利机械感与零圆角约束。
- 标准 CAD 图签与响应式优化：保留顶部修订栏（DWG NO. / REV / SCALE 1:1）与底部 4 栏图签表，并在 Web 端自动适应平板与移动端断点（4 栏 -> 2×2），全程零模糊效果，确保工程信息高对比可读。`,

  philosophyEn: `Architectural Blueprint CAD builds on technical drafting standards and differentiates cleanly from StyleKit's dark-only Blueprint style:

Core principles:
- Dual drafting media: Light mode renders on crisp architectural vellum (#F4F7FB) with Prussian ink (#0E2A4D) and cobalt accents (#1D5BB8); Dark mode shifts to Prussian blueprint navy (#0A1E38) with drafting white (#EAF4FF) and cyan dimensions (#38BDF8).
- Dual-precision coordinate grids: Layer 12px minor and 48px major rules inside nested inner/outer borders with corner registration crosshairs and zone markers (A / B / C / D).
- 45-degree chamfered tags: Drawing badges (DWG-01..04) and action controls use sharp chamfered corners while avoiding rounded pills and blur.
- Responsive CAD title blocks: Adapt the 4-cell engineering title block and schematic sidebars gracefully across desktop and mobile viewports with WCAG AA+ contrast.`,

  doList: [
    "浅色硫酸纸使用 bg-[#F4F7FB]、主墨色 text-[#0E2A4D] 与次级坐标灰蓝 text-[#355377]",
    "深色蓝图使用 bg-[#0A1E38]、制图白 text-[#EAF4FF] 与青色维度标注 text-[#38BDF8]",
    "背景叠加 12px 次级网格与 48px 主坐标网格，边框保持 0px 直角（rounded-none）",
    "图纸编号与主操作使用 45° 工程倒角轮廓（clip-path）与等宽字体 font-mono",
    "页面与卡片使用双层图框（外实线 + 内缩细线）与虚线辅助线（border-dashed）",
    "在 Hero 底部或详情卡设置 4 栏标准 CAD 图签栏（DWG NO. / REV / SCALE / STATUS）",
    "交互扫描动画与旋转准星必须支持 prefers-reduced-motion 降级",
  ],

  doListEn: [
    "Use vellum bg-[#F4F7FB], ink text-[#0E2A4D], and slate blue text-[#355377] for light drafting mode",
    "Use Prussian navy bg-[#0A1E38], drafting white text-[#EAF4FF], and cyan text-[#38BDF8] for dark mode",
    "Layer 12px minor and 48px major coordinate grids while keeping all containers rounded-none",
    "Style drawing badges and primary actions with 45-degree chamfered corners and font-mono labels",
    "Frame sheets with outer/inner hairline borders and dashed construction rules (border-dashed)",
    "Include a structured 4-cell CAD title block (DWG NO., REV, SCALE, STATUS) on hero sheets",
    "Guard orbital reticle and sweep animations with prefers-reduced-motion fallbacks",
  ],

  dontList: [
    "禁止使用圆润胶囊角（rounded-lg、rounded-xl、rounded-full）",
    "禁止使用玻璃模糊（backdrop-blur）或霓虹发光阴影",
    "禁止使用非工程制图色系（如粉色、高饱和霓虹紫或暖米复古黄）",
    "禁止在无边框与无坐标分区的自由浮动布局中散落卡片",
    "禁止在窄屏强行维持 4 栏图签导致文字挤压截断",
  ],

  dontListEn: [
    "Never use rounded-lg, rounded-xl, or rounded-full pills",
    "Never use backdrop-blur or glowing neon drop shadows",
    "Never introduce non-drafting hues such as neon pink or warm vintage beige",
    "Never float unframed cards without grid rules or structural margins",
    "Never lock the 4-cell CAD title block to 4 columns on narrow mobile screens",
  ],

  components: {
    button: {
      name: "CAD 倒角索引按钮",
      nameEn: "Chamfered CAD Button",
      description: "右上角 45° 倒角工程命令按钮，带等宽索引编号",
      descriptionEn: "45-degree chamfered drafting action button with monospace index prefix",
      code: `<button style={{ clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)" }} className="inline-flex min-h-11 items-center gap-2 rounded-none border border-[#0E2A4D] bg-[#0E2A4D] px-4 py-2.5 font-mono text-xs font-bold text-[#F4F7FB] transition-colors duration-150 hover:bg-[#1D5BB8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BB8] focus-visible:ring-offset-2">
  <span className="text-[#7CC4FA]">[01]</span>
  <span>INSPECT SCHEMATIC</span>
</button>`,
    },
    card: {
      name: "原理图纸卡片",
      nameEn: "Schematic Sheet Card",
      description: "双线图纸边框、左上角倒角 DWG 编号与技术线框图框",
      descriptionEn: "Dual-bordered drafting card with chamfered DWG tag, summary, and wireframe inset",
      code: `<article className="rounded-none border border-[#0E2A4D] bg-[#F4F7FB] p-1.5 text-[#0E2A4D]">
  <div className="border border-[#94B3D8] p-4">
    <div className="flex items-center justify-between border-b border-[#94B3D8] pb-2.5">
      <span style={{ clipPath: "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 0 100%)" }} className="bg-[#0E2A4D] px-2.5 py-1 font-mono text-[10px] font-bold text-[#F4F7FB]">DWG-01 · KERNEL</span>
      <span className="font-mono text-[11px] font-semibold text-[#1D5BB8]">SCALE 1:1</span>
    </div>
    <h3 className="mt-3 text-lg font-extrabold tracking-tight">CloudLink Switchboard</h3>
    <p className="mt-1.5 text-sm text-[#355377]">Deterministic SSH tunnel routing and policy audit layer for local agents.</p>
    <div className="mt-4 border-t border-dashed border-[#94B3D8] pt-2.5 font-mono text-[11px] text-[#355377]">BOM: RUST · TAURI · REACT · REV 0.6</div>
  </div>
</article>`,
    },
    input: {
      name: "图签参数输入栏",
      nameEn: "CAD Datum Input",
      description: "硫酸纸底色与蓝图线框输入栏，聚焦显示钴蓝准星环",
      descriptionEn: "Vellum drafting field with crisp hairline rule and cobalt keyboard focus outline",
      code: `<input type="text" placeholder="DWG-NO or subsystem identifier..." className="min-h-11 w-full rounded-none border border-[#0E2A4D] bg-[#F4F7FB] px-3.5 py-2.5 font-mono text-sm text-[#0E2A4D] placeholder:text-[#355377] focus:border-[#1D5BB8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BB8] focus-visible:ring-offset-1" />`,
    },
    nav: {
      name: "图幅修订顶栏",
      nameEn: "Drawing Revision Header",
      description: "带图纸编号、版本修订与图幅分区标记的顶部工具条",
      descriptionEn: "Technical revision strip showing drawing number, scale, and zone controls",
      code: `<header className="border-b border-[#0E2A4D] bg-[#F4F7FB] px-6 py-3 font-mono text-xs text-[#0E2A4D]">
  <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
    <div className="flex items-center gap-3">
      <span className="font-bold text-[#1D5BB8]">DWG NO. CAD-02</span>
      <span className="text-[#355377]">REV 2026.11 · SCALE 1:1</span>
    </div>
    <span className="border border-[#0F766E] px-2 py-0.5 font-semibold text-[#0F766E]">ORTHO READY</span>
  </div>
</header>`,
    },
    hero: {
      name: "工程图幅主图",
      nameEn: "Blueprint CAD Hero Sheet",
      description: "左侧标高标题与右侧方位准星靶环，底部接 4 栏图签栏",
      descriptionEn: "Drafting sheet hero with dimensioned elevation headline, isometric reticle, and 4-cell CAD title block",
      code: `<section className="border border-[#0E2A4D] bg-[#F4F7FB] p-2 text-[#0E2A4D]">
  <div className="border border-[#94B3D8]">
    <div className="grid md:grid-cols-[1.5fr_1fr]">
      <div className="border-b border-dashed border-[#94B3D8] p-6 md:border-b-0 md:border-r">
        <p className="font-mono text-[11px] font-bold tracking-widest text-[#1D5BB8]">SPECIFICATION // SYSTEM ARCHITECTURE</p>
        <h1 className="mt-3 font-mono text-4xl font-extrabold tracking-tight">BLUEPRINT CAD</h1>
        <p className="mt-2.5 text-sm text-[#355377]">Dual-precision millimeter grids, chamfered datum tags, and calibrated title blocks.</p>
      </div>
      <div className="flex items-center justify-center p-6">
        <div className="flex h-28 w-28 items-center justify-center border border-[#1D5BB8]">
          <div className="h-14 w-14 border border-[#0E2A4D]" />
        </div>
      </div>
    </div>
    <div className="grid grid-cols-2 border-t border-[#0E2A4D] font-mono text-xs md:grid-cols-4">
      <div className="border-b border-r border-[#94B3D8] p-3 md:border-b-0"><span className="block text-[10px] text-[#355377]">DRAWN BY</span><strong>CAD STUDIO</strong></div>
      <div className="border-b border-[#94B3D8] p-3 md:border-b-0 md:border-r"><span className="block text-[10px] text-[#355377]">GRID UNIT</span><strong>12 / 48 PX</strong></div>
      <div className="border-r border-[#94B3D8] p-3"><span className="block text-[10px] text-[#355377]">TOLERANCE</span><strong>0PX CHAMFER</strong></div>
      <div className="p-3"><span className="block text-[10px] text-[#355377]">MEDIA</span><strong>VELLUM / PRUSSIAN</strong></div>
    </div>
  </div>
</section>`,
    },
    footer: {
      name: "图签脚注栏",
      nameEn: "CAD Title Block Footer",
      description: "图幅比例与投影规范页脚",
      descriptionEn: "Monospace engineering colophon footer",
      code: `<footer className="border-t border-[#0E2A4D] bg-[#F4F7FB] px-6 py-5 font-mono text-xs text-[#355377]">
  <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
    <span>PROJ: ORTHOGRAPHIC · MILLIMETER COORDINATE GRID</span>
    <span>LIGHT #F4F7FB / DARK #0A1E38</span>
  </div>
</footer>`,
    },
  },

  globalCss: `/* Architectural Blueprint CAD: 12px/48px dual coordinate grid & chamfer helper */
:root {
  --cad-vellum: #F4F7FB;
  --cad-ink: #0E2A4D;
  --cad-cobalt: #1D5BB8;
  --cad-slate: #355377;
  --cad-rule: #94B3D8;
  --cad-prussian: #0A1E38;
  --cad-cyan: #38BDF8;
}
.cad-grid-vellum {
  background-color: #F4F7FB;
  background-image:
    linear-gradient(to right, #E3ECF6 1px, transparent 1px),
    linear-gradient(to bottom, #E3ECF6 1px, transparent 1px),
    linear-gradient(to right, #C6D8ED 1px, transparent 1px),
    linear-gradient(to bottom, #C6D8ED 1px, transparent 1px);
  background-size: 12px 12px, 12px 12px, 48px 48px, 48px 48px;
}
.cad-grid-prussian {
  background-color: #0A1E38;
  background-image:
    linear-gradient(to right, #112D52 1px, transparent 1px),
    linear-gradient(to bottom, #112D52 1px, transparent 1px),
    linear-gradient(to right, #1B4272 1px, transparent 1px),
    linear-gradient(to bottom, #1B4272 1px, transparent 1px);
  background-size: 12px 12px, 12px 12px, 48px 48px, 48px 48px;
}`,

  aiRules: `你是工程蓝图 CAD 制图（Architectural Blueprint CAD）风格的界面实现助手。
- 提供双介质支持：浅色硫酸纸（bg-[#F4F7FB]、主墨 text-[#0E2A4D]、次级 text-[#355377]、线框 border-[#94B3D8]）与深色普鲁士蓝（bg-[#0A1E38]、制图白 text-[#EAF4FF]、天青标注 text-[#38BDF8]）。
- 使用 12px 细线 + 48px 主线双精度网格背景；所有容器保持 0px 直角（rounded-none），编号牌与主按钮可使用右上角 45° 倒角。
- 禁止使用 rounded-lg/xl/full、backdrop-blur 与霓虹发光阴影。
- 使用等宽字体 font-mono 呈现图号（DWG-01）、比例尺（SCALE 1:1）、分区坐标（A/B/C/D）及 BOM 物料清单。
- 保证 44px 触控高度、focus-visible:ring-2 键盘焦点环以及 prefers-reduced-motion 动效降级。`,

  aiRulesEn: `You implement the Architectural Blueprint CAD design system.
- Support dual drafting media: Light Vellum (bg-[#F4F7FB], text-[#0E2A4D], muted text-[#355377], rule border-[#94B3D8]) and Dark Prussian Blueprint (bg-[#0A1E38], text-[#EAF4FF], cyan text-[#38BDF8]).
- Layer 12px minor and 48px major coordinate grids; keep containers rounded-none and use 45-degree top-right chamfers on drawing tags and action buttons.
- Never use rounded-lg/xl/full, backdrop-blur, or glowing neon shadows.
- Use font-mono for drawing numbers (DWG-01), scales (SCALE 1:1), zone labels (A/B/C/D), and BOM strips.
- Preserve min-h-11 touch targets, focus-visible:ring-2 outlines, and prefers-reduced-motion fallbacks.`,

  examplePrompts: [
    {
      title: "系统架构与硬件平台主页",
      titleEn: "Systems Engineering & Hardware Platform",
      description: "硫酸纸与普鲁士蓝切换的系统架构文档首页",
      descriptionEn: "Drafting-sheet homepage with vellum/blueprint mode switcher, isometric schematic cards, and CAD title blocks",
      prompt: "使用工程蓝图 CAD 制图（Architectural Blueprint CAD）风格打造系统架构文档网站：包含顶部修订条、12px/48px 坐标网格底纹、硫酸纸浅色与普鲁士蓝深色一键切换、45° 倒角导航标签、2x2 原理线框项目卡与底部 4 栏标准 CAD 图签栏。",
      promptEn: "Build a systems engineering site in Architectural Blueprint CAD style featuring a top revision strip, 12px/48px coordinate grid background, Light Vellum / Dark Prussian Blueprint switcher, 45-degree chamfered action tags, 2x2 schematic cards, and a responsive 4-cell CAD title block.",
    },
    {
      title: "工程仿真与监控控制台",
      titleEn: "Simulation & Telemetry Workbench",
      description: "高对比坐标图纸风格的工程参数面板",
      descriptionEn: "High-contrast drafting workbench for simulation parameters and module schematics",
      prompt: "用工程蓝图 CAD 风格构建参数校准面板，使用双层图框、虚线辅助线、等宽数值表格和 DWG-01..04 模块卡片，所有表单与按钮遵守无圆角与键盘焦点规范。",
      promptEn: "Create a calibration workbench in Architectural Blueprint CAD style using nested frame rules, dashed construction dividers, tabular monospace readouts, and DWG-01..04 cards with square corners and visible keyboard focus.",
    },
  ],
};

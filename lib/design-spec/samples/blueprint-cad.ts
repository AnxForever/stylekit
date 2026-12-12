import type { DesignSpec } from "../types";

export const blueprintCadSpec: DesignSpec = {
  slug: "blueprint-cad",
  name: "工程蓝图 CAD 制图",
  nameEn: "Architectural Blueprint CAD",
  sourceUrl: "https://gitskins.blessc.com/#blueprint-cad",
  cover: "/styles/blueprint-cad.svg",
  theme: "light",
  northStar: {
    zh: "建筑硫酸纸与普鲁士蓝图双介质，用 12px/48px 坐标网格、45° 倒角与 CAD 图签组织工程界面。",
    en: "Vellum tracing paper and Prussian blueprint navy paired with 12px/48px coordinate grids, 45-degree chamfers, and calibrated CAD title blocks.",
  },
  summary: {
    zh: "Architectural Blueprint CAD 将 GitSkins 的专业工程制图版式扩展为完整 Web UI 规范，并与现有深蓝单色 Blueprint 清晰区隔。浅色模式模拟建筑硫酸纸（#F4F7FB）配普鲁士墨（#0E2A4D），深色模式还原普鲁士蓝图（#0A1E38）配天青维度标注（#38BDF8）。界面特征包含双精度坐标底纹、外实内细双层图框、四角十字定位准星、右上角 45° 工程倒角标签及底部 4 栏标准 CAD 图签栏。",
    en: "Architectural Blueprint CAD adapts GitSkins' technical drafting language into a full responsive web design system, distinct from StyleKit's dark-only Blueprint style. Light mode renders on architectural vellum (#F4F7FB) with Prussian ink (#0E2A4D); Dark mode uses Prussian navy (#0A1E38) with cyan annotations (#38BDF8). Signature details include 12px/48px coordinate grids, nested frame borders, corner crosshairs, 45-degree chamfered tags, and a responsive 4-cell CAD title block.",
  },
  colors: [
    {
      name: "普鲁士墨",
      nameEn: "Prussian Ink",
      value: "#0e2a4d",
      group: "brand",
      role: {
        zh: "硫酸纸模式主边框、标题文字、45° 倒角标签底色与基准线。",
        en: "Vellum mode primary frame borders, headings, chamfered tags, and datum rules.",
      },
      token: "--cad-ink",
    },
    {
      name: "建筑硫酸纸",
      nameEn: "Vellum Tracing Paper",
      value: "#f4f7fb",
      group: "surface",
      role: {
        zh: "浅色工程图纸底色，配合 #e3ecf6 / #c6d8ed 坐标网格。",
        en: "Light drafting ground layered with #e3ecf6 / #c6d8ed coordinate rules.",
      },
      token: "--cad-vellum",
    },
    {
      name: "工程钴蓝",
      nameEn: "Engineering Cobalt",
      value: "#1d5bb8",
      group: "accent",
      role: {
        zh: "浅色模式维度标注、图号前缀与交互焦点色。",
        en: "Light mode dimension labels, drawing prefixes, and focus outlines.",
      },
      token: "--cad-cobalt",
    },
    {
      name: "普鲁士蓝图深底",
      nameEn: "Prussian Blueprint Navy",
      value: "#0a1e38",
      group: "surface",
      role: {
        zh: "深色蓝图模式底色，搭配 #112d52 / #1b4272 坐标网格。",
        en: "Dark blueprint mode canvas paired with #112d52 / #1b4272 drafting grids.",
      },
      token: "--cad-prussian",
    },
    {
      name: "天青标注",
      nameEn: "Cyan Dimension",
      value: "#38bdf8",
      group: "accent",
      role: {
        zh: "深色模式标注文本、扫描弧与高亮图签字段。",
        en: "Dark mode dimension callouts, orbital sweep, and highlighted title cells.",
      },
      token: "--cad-cyan",
    },
  ],
  fonts: [
    {
      family: "JetBrains Mono",
      substitute: "ui-monospace, SFMono-Regular, Consolas, monospace",
      weights: [400, 600, 700, 800],
      sizes: [10, 11, 12, 14, 21, 38],
      lineHeight: { display: 1.1, heading: 1.25, body: 1.5 },
      tracking: { display: "-0.02em", label: "0.08em" },
      role: {
        zh: "图号 DWG-01、比例尺、分区坐标、BOM 规格与图签数据单元格。",
        en: "Drawing numbers (DWG-01), scales, zone ticks, BOM strips, and title block cells.",
      },
      token: "--font-mono",
    },
    {
      family: "Inter Tight",
      substitute: "Inter, system-ui, sans-serif",
      weights: [400, 500, 600, 800],
      sizes: [12, 14, 16, 20],
      lineHeight: { display: 1.15, heading: 1.3, body: 1.55 },
      tracking: { display: "-0.02em", label: "0.02em" },
      role: {
        zh: "工程模块名称与双行架构摘要。",
        en: "Module headings and concise engineering summaries.",
      },
      token: "--font-sans",
    },
  ],
  typeScale: [
    { role: "display", font: "mono", weight: 800, size: 38, lineHeight: 1.1, tracking: "-0.02em", token: "--text-display" },
    { role: "heading", font: "sans", weight: 800, size: 22, lineHeight: 1.25, token: "--text-heading" },
    { role: "body", font: "sans", weight: 400, size: 15, lineHeight: 1.55, token: "--text-body" },
    { role: "datum", font: "mono", weight: 700, size: 11, lineHeight: 1.4, tracking: "0.08em", token: "--text-datum" },
  ],
  spacing: {
    base: 4,
    density: "compact",
    scale: [4, 8, 12, 16, 24, 32, 48],
    maxWidth: 1152,
    sectionGap: 36,
    cardPadding: 16,
    elementGap: 12,
  },
  radii: [
    { element: "cards", value: "0 (nested inset frame)" },
    { element: "buttons", value: "0 (45° top-right chamfer)" },
    { element: "inputs", value: "0" },
    { element: "badges", value: "0 (45° chamfer)" },
  ],
  surfaces: [
    { level: 0, name: "Vellum / Prussian Grid", value: "#f4f7fb", purpose: "12px/48px coordinate drafting sheet (Dark: #0a1e38)." },
    { level: 1, name: "Inset Schematic Frame", value: "#edf3fa", purpose: "Schematic diagram box and secondary sheet cell (Dark: #0e2747)." },
  ],
  elevation: [
    { name: "Flat Drafting Sheet", value: "none; hierarchy via outer/inner 1px borders and dashed rules" },
  ],
  components: [
    {
      name: "Chamfered CAD Button",
      role: { zh: "工程索引动作标签", en: "Chamfered schematic action button" },
      construction: {
        zh: "右上角 8px 45° 倒角，等宽索引 [01] 前缀，最小高度 44px，悬停切换工程钴蓝。",
        en: "8px 45-degree top-right chamfer, [01] monospace prefix, min-height 44px, cobalt hover transition.",
      },
      states: "default: #0e2a4d; hover: #1d5bb8; focus-visible: 2px #1d5bb8 ring",
    },
    {
      name: "Schematic Sheet Card",
      role: { zh: "带线框图与 BOM 栏的原理图卡", en: "Project schematic card with BOM footer" },
      construction: {
        zh: "外 1px 实线 + 6px 内缩浅蓝图框，顶部倒角 DWG-01 标签，右侧 76x64 线框示意图，底部虚线 BOM 栏。",
        en: "1px outer frame + 6px inset inner frame, chamfered DWG-01 badge, right wireframe diagram box, and dashed BOM strip.",
      },
    },
  ],
  imagery: {
    zh: "使用向量等轴测线框图、十字定位准星与 CSS 坐标网格，避免光栅写真图片与玻璃模糊。",
    en: "Use vector wireframe schematics, registration crosshairs, and CSS coordinate grids instead of photos or blur.",
  },
  layout: {
    zh: "桌面端顶部修订条 + 左右分栏图幅 + 底部 4 栏 CAD 图签；窄屏时准星区缩进下方，4 栏图签折叠为 2x2。",
    en: "Desktop pairs a top revision bar, split elevation/reticle hero, and 4-cell CAD title block; narrow viewports stack vertically and fold the title block to 2x2.",
  },
  dos: [
    { zh: "同时提供硫酸纸浅色与普鲁士蓝深色两种制图介质。", en: "Support both Vellum Light and Prussian Blueprint Dark drafting sheets." },
    { zh: "在图幅容器内保留外框、内缩框与虚线分区线。", en: "Use nested outer/inner borders and dashed partition lines inside drafting sheets." },
    { zh: "保持等轴测扫掠动画支持 prefers-reduced-motion。", en: "Guard the orbital reticle sweep with prefers-reduced-motion." },
  ],
  donts: [
    { zh: "不要使用 backdrop-blur 或柔和圆角卡片。", en: "Do not apply backdrop-blur or rounded corners." },
    { zh: "不要在窄屏强行维持 4 栏图签导致文本挤压。", en: "Never force 4 horizontal title block cells on mobile widths." },
  ],
  promptGuide: {
    quickColors: {
      ink: "#0e2a4d",
      vellum: "#f4f7fb",
      cobalt: "#1d5bb8",
      prussian: "#0a1e38",
      cyan: "#38bdf8",
      teal: "#0f766e",
    },
    prompts: [
      {
        zh: "使用工程蓝图 CAD 制图（Architectural Blueprint CAD）风格打造技术系统页面：包含 12px/48px 双精度坐标网格、硫酸纸(#f4f7fb)与普鲁士蓝(#0a1e38)切换、45° 倒角 DWG 标签、带线框原理图的项目卡与 4 栏 CAD 图签栏。",
        en: "Create a technical systems page in Architectural Blueprint CAD style with a 12px/48px coordinate grid, Light Vellum (#f4f7fb) / Dark Prussian (#0a1e38) toggle, 45-degree chamfered DWG tags, wireframe schematic cards, and a responsive 4-cell CAD title block.",
      },
    ],
  },
  similar: [
    { name: "Blueprint", slug: "blueprint", why: { zh: "同属工程制图领域，CAD 版增加了硫酸纸浅色、45° 倒角标签与标准图签栏。", en: "Shares drafting heritage while adding Vellum Light mode, 45° chamfered tags, and CAD title blocks." } },
    { name: "Sci-Fi HUD", slug: "sci-fi-hud", why: { zh: "都有靶环与倒角元素，CAD 版专注纸面工程制图而非暗色霓虹。", en: "Shares reticles and chamfers, focused on crisp drafting sheets instead of neon HUD glow." } },
  ],
  completeness: "full",
};

import type { DesignSpec } from "../types";

export const crtTerminalSpec: DesignSpec = {
  slug: "crt-terminal",
  name: "复古终端 TUI 仪表盘",
  nameEn: "Retro CRT Terminal TUI",
  sourceUrl: "https://gitskins.blessc.com/#crt-terminal",
  cover: "/styles/crt-terminal.svg",
  theme: "dark",
  northStar: {
    zh: "用真实的 tmux 分屏窗格、neofetch 键值档案与 ANSI 8 色标条组织开发者界面，并支持 Solarized 纸感浅色。",
    en: "Authentic tmux split panes, neofetch key-value telemetry, and ANSI 8-color bars paired with a crisp Solarized Paper Light alternative.",
  },
  summary: {
    zh: "Retro CRT Terminal TUI 将 GitSkins 的 tmux 分屏工作台升级为完整响应式 Web UI 系统，并与单深色命令行的 Developer Terminal 明确区分。深色模式以深磷光底色（#0A0F12）搭配翡翠绿（#34D399）、天青（#38BDF8）、琥珀（#FBBF24）与品红（#F472B6）；浅色模式则提供高可读 Solarized 纸感终端（#F7F5EE）。界面核心包含 TTY 窗口栏、左右分屏 neofetch 与像素徽记、8 色 ANSI 色标条、编号 [1]-[4] tmux 子面板以及静态超低不透明度 4px 扫描线。",
    en: "Retro CRT Terminal TUI adapts GitSkins' tmux split-pane workstation into a full responsive web system, complementing StyleKit's single-mode Developer Terminal. Dark mode pairs phosphor slate (#0A0F12) with emerald (#34D399), cyan (#38BDF8), amber (#FBBF24), and magenta (#F472B6); Light mode offers a legible Solarized Paper Terminal (#F7F5EE). Key anatomy includes TTY window chrome, split-pane neofetch telemetry, an 8-swatch ANSI bar, [1]-[4] numbered tmux project panes, and static 3.5% CRT scanlines.",
  },
  colors: [
    {
      name: "磷光深黑",
      nameEn: "Phosphor Slate",
      value: "#0a0f12",
      group: "surface",
      role: {
        zh: "深色终端主底色，搭配 #0e151a 子窗格与 #11181e TTY 标题栏。",
        en: "Dark terminal canvas paired with #0e151a panes and #11181e TTY chrome.",
      },
      token: "--crt-bg",
    },
    {
      name: "翡翠终端绿",
      nameEn: "Terminal Emerald",
      value: "#34d399",
      group: "brand",
      role: {
        zh: "主命令行按钮、[NORMAL] tmux 状态徽章、闪烁光标与正常退出标识。",
        en: "Primary CLI action buttons, [NORMAL] tmux pill, block cursor, and OK status cues.",
      },
      token: "--crt-emerald",
    },
    {
      name: "ANSI 青 / 琥珀 / 品红",
      nameEn: "ANSI Cyan / Amber / Magenta",
      value: "#38bdf8",
      group: "accent",
      role: {
        zh: "neofetch 键名、像素徽记、子面板左侧 4px 色条（配 #fbbf24 与 #f472b6）。",
        en: "neofetch keys, pixel sigils, and 4px left pane stripes (with #fbbf24 and #f472b6).",
      },
      token: "--crt-cyan",
    },
    {
      name: "Solarized 暖纸",
      nameEn: "Solarized Paper",
      value: "#f7f5ee",
      group: "surface",
      role: {
        zh: "浅色终端模式底色，配 #182026 墨色等宽字与 #0e7c5b 松石绿。",
        en: "Light Solarized terminal surface paired with #182026 ink and #0e7c5b pine emerald.",
      },
      token: "--crt-paper",
    },
  ],
  fonts: [
    {
      family: "JetBrains Mono",
      substitute: "ui-monospace, SFMono-Regular, Consolas, monospace",
      weights: [400, 500, 600, 700],
      sizes: [10, 11, 12, 14, 18, 28],
      lineHeight: { display: 1.15, heading: 1.3, body: 1.55 },
      tracking: { display: "-0.01em", label: "0.02em" },
      role: {
        zh: "全站唯一字体栈：命令提示符、neofetch 键值表、子面板编号与正文全部对齐。",
        en: "Sole typeface across the interface: prompts, neofetch tables, pane headers, and body text.",
      },
      token: "--font-mono",
    },
  ],
  typeScale: [
    { role: "pane-heading", font: "mono", weight: 700, size: 22, lineHeight: 1.25, token: "--text-pane-heading" },
    { role: "section", font: "mono", weight: 700, size: 15, lineHeight: 1.35, token: "--text-section" },
    { role: "body", font: "mono", weight: 400, size: 13, lineHeight: 1.55, token: "--text-body" },
    { role: "status", font: "mono", weight: 600, size: 11, lineHeight: 1.4, token: "--text-status" },
  ],
  spacing: {
    base: 4,
    density: "compact",
    scale: [4, 8, 12, 16, 20, 24, 32],
    maxWidth: 1152,
    sectionGap: 32,
    cardPadding: 16,
    elementGap: 10,
  },
  radii: [
    { element: "cards", value: "0" },
    { element: "buttons", value: "0" },
    { element: "inputs", value: "0" },
    { element: "badges", value: "0" },
  ],
  surfaces: [
    { level: 0, name: "Phosphor / Solarized", value: "#0a0f12", purpose: "Root terminal frame (Light: #f7f5ee)." },
    { level: 1, name: "tmux Sub-Pane", value: "#0e151a", purpose: "Project and telemetry panes (Light: #fcfbf7)." },
    { level: 2, name: "TTY Chrome Bar", value: "#11181e", purpose: "Window title and tmux status bar (Light: #eae5d8)." },
  ],
  elevation: [
    { name: "1px Pane Rule", value: "none; separated by 1px #22313d borders (Light: #c5bfaf)" },
  ],
  components: [
    {
      name: "CLI Command Button",
      role: { zh: "Shell 命令动作按钮", en: "Terminal command trigger" },
      construction: {
        zh: "0px 直角，$ 前缀，44px 高度，深色用翡翠绿底黑字，悬停切换天青。",
        en: "0px corners, $ prompt prefix, 44px min height, emerald fill with cyan hover.",
      },
      states: "default: #34d399; hover: #38bdf8; focus-visible: 2px #34d399 outline",
    },
    {
      name: "tmux Project Pane Card",
      role: { zh: "编号 tmux 项目子面板", en: "Numbered tmux project sub-pane" },
      construction: {
        zh: "顶部 28px 窗格栏配 4px 左侧彩色指示条与 [1] 文件名，内容区用 > 前缀描述与虚线 spec 栏。",
        en: "28px pane header with 4px accent stripe and [1] filename, > prefixed summary lines, and dashed spec strip.",
      },
    },
  ],
  imagery: {
    zh: "使用 crispEdges 像素徽记与 ANSI 8 色方块，不用摄影图或重型霓虹发光。",
    en: "Use crispEdges pixel monograms and ANSI 8-color blocks without photography or heavy neon glow.",
  },
  layout: {
    zh: "桌面端为左右分屏 tmux 工作台 + 2x2 编号窗格；窄屏自动垂直堆叠各窗格。",
    en: "Desktop arranges two-pane tmux split and 2x2 numbered panes; narrow viewports stack panes vertically.",
  },
  dos: [
    { zh: "全站保持等宽字体与严格列对齐。", en: "Keep monospace typography and aligned columns throughout." },
    { zh: "同时支持磷光深色与 Solarized 纸感浅色终端。", en: "Support both Phosphor Dark and Solarized Paper Light modes." },
    { zh: "扫描线保持静态 3.5% 低不透明度并允许关闭。", en: "Keep 4px scanlines static at 3.5% opacity with a clean toggle." },
  ],
  donts: [
    { zh: "不要添加圆角、模糊阴影或霓虹光晕。", en: "Never add rounded corners, soft shadows, or heavy neon bloom." },
    { zh: "不要让扫描线或光标动画造成视觉闪烁不适。", en: "Never animate scanlines or flicker content without reduced-motion guards." },
  ],
  promptGuide: {
    quickColors: {
      bg: "#0a0f12",
      pane: "#0e151a",
      emerald: "#34d399",
      cyan: "#38bdf8",
      amber: "#fbbf24",
      paper: "#f7f5ee",
    },
    prompts: [
      {
        zh: "使用复古终端 TUI 仪表盘（Retro CRT Terminal TUI）风格构建开发者控制台：TTY 窗口标题栏、Phosphor(#0a0f12)/Solarized(#f7f5ee) 双主题切换、tmux 左右分屏 Hero（像素徽记 + neofetch + ANSI 8 色条）、$ 命令行按钮以及 [1]-[4] 编号项目子面板。",
        en: "Build a developer console in Retro CRT Terminal TUI style featuring TTY window chrome, Phosphor (#0a0f12) / Solarized (#f7f5ee) mode switch, split tmux Hero (pixel monogram + neofetch + ANSI bar), $ command buttons, and [1]-[4] numbered tmux project panes.",
      },
    ],
  },
  similar: [
    { name: "Developer Terminal", slug: "developer-terminal", why: { zh: "同属终端美学，CRT TUI 增加了 Solarized 浅色、neofetch 分屏与 ANSI 8 色条。", en: "Shares terminal authenticity while adding Solarized Paper Light, neofetch split panes, and ANSI bars." } },
    { name: "Arcade CRT", slug: "arcade-crt", why: { zh: "都有扫描线元素，本风格聚焦真实生产力 tmux 工作台而非街机霓虹。", en: "Shares CRT scanline heritage, focused on real tmux productivity rather than arcade cabinets." } },
  ],
  completeness: "full",
};

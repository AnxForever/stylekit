import type { DesignStyle } from "./types";

export const crtTerminal: DesignStyle = {
  slug: "crt-terminal",
  name: "复古 CRT 终端 TUI",
  nameEn: "Retro CRT TUI",
  description:
    "跳出传统单色纯黑命令行风格，构建兼顾荧光绿深色（#0A0F12）与 Solarized 暖纸浅色（#F7F5EE）双主题的 tmux 分屏 TUI 工作台：融合像素徽记、neofetch 系统档案、ANSI 8 色标条、编号子面板与克制的 4px CRT 扫描线质感。",
  descriptionEn:
    "Moving beyond monochrome phosphor-green shells, this tmux split-pane TUI workbench pairs Phosphor Dark (#0A0F12) and Solarized Paper Light (#F7F5EE) with a neofetch profile, an 8-swatch ANSI color bar, numbered [1]-[4] panes, and restrained 4px CRT scanlines.",
  cover: "/styles/crt-terminal.svg",
  styleType: "visual",
  tags: ["dark-theme", "high-contrast", "retro", "responsive"],
  category: "modern",
  colors: {
    primary: "#34D399",
    secondary: "#0A0F12",
    accent: ["#38BDF8", "#FBBF24", "#F472B6", "#0E7C5B"],
  },
  keywords: [
    "tmux 分屏",
    "TUI 工作台",
    "neofetch",
    "ANSI 8 色标条",
    "Solarized 暖纸浅色",
    "CRT 扫描线",
    "命令行界面",
    "开发者终端",
  ],
  keywordsEn: [
    "tmux split-pane",
    "TUI workbench",
    "neofetch",
    "ANSI color bar",
    "Solarized paper light",
    "CRT scanlines",
    "CLI workstation",
    "terminal dashboard",
  ],

  philosophy: `Retro CRT Terminal TUI 以开发者日常使用的 tmux 分屏工作台为蓝本，与 StyleKit 现有的单色 Developer Terminal 形成互补：

核心特征：
- 深浅双主题终端：深色模式采用高对比磷光配色（底色 #0A0F12，搭配翡翠绿 #34D399、青色 #38BDF8、琥珀黄 #FBBF24 与品红 #F472B6）；浅色模式提供温润清晰的 Solarized 暖纸配色（底色 #F7F5EE，搭配松石绿 #0E7C5B 与钴蓝 #1D5FD6），适合日间长时间阅读。
- tmux 分屏与 neofetch 档案：顶部由 TTY 标题栏框定（三色方块标识、zsh 路径与 tmux 3.4 标签），主体采用左右双窗格（[pane 0: identity] 展示像素徽记，[pane 1: neofetch] 呈现系统键值信息与 ANSI 8 色标条），底部衔接 [NORMAL] 状态栏。
- 编号子面板卡片：内容卡片以 [1]..[4] 编号的 tmux 子面板标题栏搭配左侧 4px 色条，正文用 > 提示符引出摘要，底部以虚线分隔元信息栏。
- Web 可读性与无障碍优化：4px 水平扫描线严格控制在 3%-4% 不透明度（静止不闪烁，不干扰文字辨识），全站以等宽字体对齐排版；窄屏下双窗格自动转为上下堆叠，并对闪烁光标支持 prefers-reduced-motion 降级。`,

  philosophyEn: `Retro CRT Terminal TUI captures the feel of a daily-driver tmux split-pane workstation, complementing StyleKit's single-mode Developer Terminal:

Core principles:
- Dual terminal modes: Dark mode pairs deep phosphor slate (#0A0F12) with emerald (#34D399), cyan (#38BDF8), amber (#FBBF24), and magenta (#F472B6); Light mode switches to a crisp Solarized Paper palette (#F7F5EE) accented with pine emerald (#0E7C5B) and cobalt (#1D5FD6) for daytime legibility.
- Split tmux & neofetch architecture: Frame every view with a TTY chrome bar, a two-pane hero ([pane 0] pixel monogram and $ whoami cursor alongside [pane 1] neofetch key-value readout and an 8-swatch ANSI bar), and a bottom [NORMAL] tmux status strip.
- Numbered pane cards: Structure project and metric cards as [1]-[4] tmux sub-panes with a 4px left accent stripe, > prompt summary lines, and dashed spec footers.
- Web readability & accessibility: Keep horizontal 4px CRT scanlines barely perceptible (0.03-0.04 opacity, strictly static with zero flicker), stack split panes vertically on small screens, and respect prefers-reduced-motion for blinking cursors.`,

  doList: [
    "全站统一使用等宽字体 font-mono，确保键值信息与表格列严格对齐",
    "深色磷光模式使用 bg-[#0A0F12] 底色、bg-[#0E151A] 面板、border-[#22313D] 边框与 text-[#E6F1F5] 主文字",
    "浅色 Solarized 暖纸模式使用 bg-[#F7F5EE] 底色、bg-[#EAE5D8] 标题栏、border-[#C5BFAF] 边框与 text-[#182026] 主文字",
    "所有窗口、窗格与控件坚持 0px 直角（rounded-none），并以 1px 实线清晰分割窗格",
    "卡片顶部配备 tmux 面板标题栏，包含左侧 4px 彩色指示条、[1] 编号文件名与状态标识",
    "Hero 区域呈现 neofetch 系统键值面板、ANSI 8 色标条以及底部 tmux 状态栏",
    "为闪烁块状光标与 4px 扫描线叠加层提供手动开关或 prefers-reduced-motion 降级",
  ],

  doListEn: [
    "Use font-mono consistently across the interface so key-value tables and columns align cleanly",
    "Style Phosphor Dark mode with bg-[#0A0F12] canvas, bg-[#0E151A] panes, border-[#22313D] rules, and text-[#E6F1F5] primary copy",
    "Style Solarized Paper Light mode with bg-[#F7F5EE] canvas, bg-[#EAE5D8] chrome, border-[#C5BFAF] rules, and text-[#182026] primary copy",
    "Keep every window, pane, and control strictly square with rounded-none (0px corners) and crisp 1px pane dividers",
    "Crown project cards with a tmux pane header bar featuring a 4px accent stripe, [1] numbered filename, and status tag",
    "Anchor the hero with a neofetch key-value block, an 8-swatch ANSI color bar, and a bottom tmux status strip",
    "Provide a user toggle or prefers-reduced-motion fallback for the blinking block cursor and 4px scanline overlay",
  ],

  dontList: [
    "不要使用任何圆角样式（rounded-md、rounded-lg、rounded-full）",
    "不要使用柔和投影（shadow-md、shadow-lg、shadow-xl）或毛玻璃效果（backdrop-blur）",
    "不要叠加高不透明度或会闪烁的扫描线，以免降低正文对比度与可读性",
    "不要用彩色渐变背景替代利落的纯色终端面板",
    "不要在窄屏设备上强行维持左右双窗格，避免内容挤压或横向溢出",
  ],

  dontListEn: [
    "Never introduce rounded corners (rounded-md, rounded-lg, rounded-full)",
    "Never add soft blurred drop shadows (shadow-md, shadow-lg, shadow-xl) or backdrop-blur",
    "Never use heavy or flickering CRT scanlines that hurt text contrast and legibility",
    "Never replace flat terminal panes with colorful gradient backgrounds",
    "Never lock split panes side-by-side on narrow mobile viewports at the risk of horizontal overflow",
  ],

  components: {
    button: {
      name: "命令行快捷按钮",
      nameEn: "CLI Command Button",
      description: "以 $ 前缀开头的 0px 直角终端命令按钮",
      descriptionEn:
        "0px square terminal command action prefixed with a shell prompt marker",
      code: `<button className="inline-flex min-h-11 items-center gap-2 rounded-none border border-[#34D399] bg-[#34D399] px-4 py-2.5 font-mono text-sm font-bold text-[#0A0F12] transition-colors duration-150 hover:bg-[#38BDF8] hover:border-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0F12]">
  <span>$</span>
  <span>open workspace</span>
</button>`,
    },
    card: {
      name: "tmux 编号子面板",
      nameEn: "tmux Project Pane Card",
      description: "含顶部面板条、4px 左侧色标与虚线 spec 栏的 TUI 卡片",
      descriptionEn:
        "Numbered tmux sub-pane card with header bar, 4px accent stripe, and dashed footer",
      code: `<article className="rounded-none border border-[#22313D] bg-[#0E151A] font-mono text-[#E6F1F5]">
  <div className="flex items-center justify-between border-b border-[#22313D] bg-[#11181E]">
    <div className="flex items-center gap-2.5">
      <span className="inline-block h-7 w-1 bg-[#38BDF8]" aria-hidden="true" />
      <span className="text-xs font-bold">[1] cloudlink.rs</span>
    </div>
    <span className="pr-3 text-[11px] text-[#34D399]">v0.6.0</span>
  </div>
  <div className="p-4">
    <h3 className="text-base font-bold">CloudLink</h3>
    <p className="mt-2 text-sm leading-relaxed text-[#9CB3C2]">&gt; Local infra switchboard &amp; command guardrail for AI agents.</p>
    <div className="mt-4 border-t border-dashed border-[#22313D] pt-2.5 text-[11px] text-[#9CB3C2]">Rust · Tauri v2 · MIT</div>
  </div>
</article>`,
    },
    input: {
      name: "Shell 命令输入框",
      nameEn: "Shell Prompt Input",
      description: "带单线终端边框与翡翠绿焦点轮廓的命令输入栏",
      descriptionEn:
        "Single-rule terminal input with phosphor emerald keyboard focus ring",
      code: `<input type="text" placeholder="$ grep --style tmux-tui..." className="min-h-11 w-full rounded-none border border-[#22313D] bg-[#0E151A] px-3.5 py-2.5 font-mono text-sm text-[#E6F1F5] placeholder:text-[#9CB3C2] focus:border-[#34D399] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399] focus-visible:ring-offset-1 focus-visible:ring-offset-[#0A0F12]" />`,
    },
    nav: {
      name: "TTY 窗口标题栏",
      nameEn: "TTY Window Chrome Bar",
      description: "包含会话路径、tmux 版本与主题切换的顶部窗口条",
      descriptionEn:
        "TTY header bar displaying shell session path, tmux tag, and mode switch",
      code: `<header className="border-b border-[#22313D] bg-[#11181E] px-4 py-2.5 font-mono text-xs text-[#E6F1F5]">
  <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
    <div className="flex items-center gap-2">
      <span className="h-2.5 w-2.5 bg-[#F87171]" aria-hidden="true" />
      <span className="h-2.5 w-2.5 bg-[#FBBF24]" aria-hidden="true" />
      <span className="h-2.5 w-2.5 bg-[#34D399]" aria-hidden="true" />
      <span className="ml-2 text-[#9CB3C2]">dev@stylekit: ~/tui — zsh</span>
    </div>
    <span className="text-[#34D399]">tmux 3.4</span>
  </div>
</header>`,
    },
    hero: {
      name: "tmux 分屏主工作台",
      nameEn: "tmux Split-Pane Hero",
      description:
        "左栏像素徽记与 $ whoami，右栏 neofetch 系统面板与 ANSI 色条",
      descriptionEn:
        "Two-pane tmux workstation with pixel monogram, neofetch readout, ANSI bar, and [NORMAL] status strip",
      code: `<section className="border border-[#22313D] bg-[#0A0F12] font-mono text-[#E6F1F5]">
  <div className="flex items-center justify-between border-b border-[#22313D] bg-[#11181E] px-4 py-2 text-xs">
    <span className="text-[#9CB3C2]">[session 0: profile]</span>
    <span className="text-[#34D399]">UTF-8 · 256color</span>
  </div>
  <div className="grid md:grid-cols-[1fr_1.6fr]">
    <div className="border-b border-[#22313D] p-5 md:border-b-0 md:border-r">
      <p className="text-[11px] text-[#9CB3C2]">[pane 0: identity]</p>
      <div className="mt-4 h-20 w-24 border-2 border-[#38BDF8] bg-[#11181E]" />
      <p className="mt-4 text-sm"><span className="text-[#34D399]">$</span> whoami <span className="inline-block h-3.5 w-2 bg-[#34D399] align-middle" /></p>
    </div>
    <div className="p-5">
      <p className="text-[11px] text-[#9CB3C2]">[pane 1: neofetch]</p>
      <dl className="mt-3 space-y-1.5 text-xs">
        <div className="flex gap-4"><dt className="w-20 text-[#38BDF8]">role</dt><dd>Systems &amp; CLI Engineer</dd></div>
        <div className="flex gap-4"><dt className="w-20 text-[#38BDF8]">themes</dt><dd>Phosphor Dark / Solarized Paper</dd></div>
        <div className="flex gap-4"><dt className="w-20 text-[#38BDF8]">stack</dt><dd>Rust · TypeScript · Neovim</dd></div>
      </dl>
      <div className="mt-4 flex gap-1.5" aria-hidden="true">
        <span className="h-3 w-5 bg-[#34D399]" /><span className="h-3 w-5 bg-[#38BDF8]" /><span className="h-3 w-5 bg-[#FBBF24]" /><span className="h-3 w-5 bg-[#F472B6]" />
      </div>
    </div>
  </div>
  <div className="flex items-center justify-between border-t border-[#22313D] bg-[#11181E] px-4 py-1.5 text-[11px]">
    <span className="bg-[#34D399] px-2 py-0.5 font-bold text-[#0A0F12]">[NORMAL]</span>
    <span className="text-[#9CB3C2]">0:profile*  1:systems  2:telemetry</span>
  </div>
</section>`,
    },
    footer: {
      name: "tmux 底部状态栏",
      nameEn: "tmux Status Footer",
      description: "带 [NORMAL] 模式标识与窗口索引的状态栏",
      descriptionEn: "Bottom tmux status bar with mode pill and window list",
      code: `<footer className="border-t border-[#22313D] bg-[#11181E] px-4 py-2 font-mono text-xs text-[#9CB3C2]">
  <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
    <span className="bg-[#34D399] px-2 py-0.5 font-bold text-[#0A0F12]">[NORMAL]</span>
    <span>CRT-TERMINAL · PHOSPHOR #0A0F12 / SOLARIZED #F7F5EE</span>
  </div>
</footer>`,
    },
  },

  globalCss: `/* Retro CRT Terminal TUI: subtle 4px scanline overlay & reduced-motion cursor */
:root {
  --crt-bg: #0A0F12;
  --crt-pane: #0E151A;
  --crt-chrome: #11181E;
  --crt-border: #22313D;
  --crt-text: #E6F1F5;
  --crt-muted: #9CB3C2;
  --crt-emerald: #34D399;
  --crt-cyan: #38BDF8;
  --crt-amber: #FBBF24;
  --crt-magenta: #F472B6;
}
.crt-scanlines {
  background-image: repeating-linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.035) 0px,
    rgba(255, 255, 255, 0.035) 1px,
    transparent 1px,
    transparent 4px
  );
}
@media (prefers-reduced-motion: reduce) {
  .crt-cursor { animation: none !important; }
}`,

  aiRules: `你是复古终端 TUI 仪表盘（Retro CRT Terminal TUI）风格的界面实现助手。
- 全站统一使用 font-mono，保持 0px 直角（rounded-none）与 1px 窗格分割线。
- 支持双终端模式：深色磷光终端（bg-[#0A0F12]、面板 bg-[#0E151A]、边框 border-[#22313D]、主文字 text-[#E6F1F5]、次级 text-[#9CB3C2]、强调 #34D399/#38BDF8/#FBBF24/#F472B6）与浅色 Solarized 纸感终端（bg-[#F7F5EE]、面板 bg-[#FCFBF7]、边框 border-[#C5BFAF]、主文字 text-[#182026]、强调 #0E7C5B/#1D5FD6）。
- 使用 tmux 分屏窗格、neofetch 键值信息表、ANSI 8 色标条与 [NORMAL] 状态栏组织页面。
- 禁止圆角、模糊阴影、玻璃拟态与背景渐变；扫描线纹理保持极低不透明度且不闪烁。
- 所有交互元素保留 min-h-11 高度与 focus-visible:ring-2 焦点环，闪烁光标遵守 prefers-reduced-motion。`,

  aiRulesEn: `You implement the Retro CRT Terminal TUI design system.
- Use font-mono everywhere, strictly rounded-none (0px corners), and 1px pane dividers.
- Support both Phosphor Dark (bg-[#0A0F12], pane bg-[#0E151A], border-[#22313D], text-[#E6F1F5], muted text-[#9CB3C2], accents #34D399/#38BDF8/#FBBF24/#F472B6) and Solarized Paper Light (bg-[#F7F5EE], pane bg-[#FCFBF7], border-[#C5BFAF], text-[#182026], accents #0E7C5B/#1D5FD6).
- Organize views using tmux split panes, neofetch key-value panels, ANSI 8-swatch bars, and bottom [NORMAL] status strips.
- Never use rounded corners, blurred drop shadows, backdrop-blur, or gradients; keep 4px scanlines ultra-subtle and static.
- Maintain min-h-11 touch targets, focus-visible:ring-2 rings, and prefers-reduced-motion support.`,

  examplePrompts: [
    {
      title: "CLI 作者与 DevOps 仪表盘",
      titleEn: "CLI Author & DevOps Dashboard",
      description: "支持深色磷光与浅色 Solarized 切换的 tmux 分屏开发者工作台",
      descriptionEn:
        "Split-pane tmux developer dashboard with Phosphor Dark and Solarized Paper Light toggle",
      prompt:
        "用复古终端 TUI 仪表盘（Retro CRT Terminal TUI）风格制作开发者控制面板：顶部带 TTY 标题栏和 Phosphor/Solarized 模式切换；Hero 为 tmux 双栏分屏（左栏像素徽记与 $ whoami，右栏 neofetch 系统面板 + ANSI 8 色条）；下方接命令行快捷按钮和 [1]-[4] 编号项目子面板，全站等宽对齐、手机端垂直堆叠。",
      promptEn:
        "Build a developer dashboard in Retro CRT Terminal TUI style with TTY window chrome, Phosphor/Solarized switcher, two-pane tmux Hero (pixel monogram + neofetch + ANSI palette bar), CLI action buttons, and [1]-[4] numbered tmux project panes.",
    },
    {
      title: "服务监控与终端日志台",
      titleEn: "Service Telemetry & Log Console",
      description: "以 tmux 窗格和命令输出形式展示实时服务状态",
      descriptionEn:
        "Display service health and command logs inside crisp tmux panes",
      prompt:
        "使用复古终端 TUI 风格实现系统状态监控界面，包含 [0] OK / [1] ERR 状态标识、可筛选命令输入框、4px 可关闭扫描线层与键盘焦点提示。",
      promptEn:
        "Create a system telemetry console in Retro CRT Terminal TUI style featuring [0] OK / [1] ERR badges, filter command input, toggleable 4px scanline layer, and visible keyboard focus.",
    },
  ],
};

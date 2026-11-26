"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";

type TerminalTheme = "phosphor" | "solarized";

const ANSI_SWATCHES = [
  { name: "Canvas", phosphor: "#0A0F12", solarized: "#F7F5EE" },
  { name: "Pane", phosphor: "#0E151A", solarized: "#FCFBF7" },
  { name: "Emerald", phosphor: "#34D399", solarized: "#0E7C5B" },
  { name: "Cyan", phosphor: "#38BDF8", solarized: "#0274A6" },
  { name: "Amber", phosphor: "#FBBF24", solarized: "#B45309" },
  { name: "Magenta", phosphor: "#F472B6", solarized: "#A21CAF" },
  { name: "Crimson", phosphor: "#F87171", solarized: "#DC2626" },
  { name: "Text", phosphor: "#E6F1F5", solarized: "#182026" },
];

const TMUX_PANES = [
  {
    num: "1",
    file: "cloudlink.rs",
    version: "v0.6.0",
    title: "CloudLink",
    descZh: "本地基础设施开关板与 SSH/云端指令审批护栏。",
    descEn: "Local infra switchboard & command guardrail for AI coding agents.",
    spec: "Rust · Tauri v2 · React 19 · MIT",
    accentDark: "#38BDF8",
    accentLight: "#0274A6",
    group: "infra",
  },
  {
    num: "2",
    file: "openpet.ts",
    version: "v1.4.2",
    title: "OpenPet",
    descZh: "常驻桌面数字伙伴，支持 Markdown 记忆库与 MCP 工具集。",
    descEn: "Resident desktop AI companion with Obsidian memory & MCP packs.",
    spec: "TypeScript · Electron · Vue 3 · MCP",
    accentDark: "#F472B6",
    accentLight: "#A21CAF",
    group: "apps",
  },
  {
    num: "3",
    file: "gitskins.svg",
    version: "88 SVGs",
    title: "GitSkins",
    descZh: "深浅双主题开发者主页工作台，支持零配置一键复制提示词。",
    descEn: "Curated Light & Dark profile SVG studio built for AI coding agents.",
    spec: "TypeScript · React · SVG · MIT",
    accentDark: "#34D399",
    accentLight: "#0E7C5B",
    group: "apps",
  },
  {
    num: "4",
    file: "virtual.sim",
    version: "ngspice",
    title: "Virtual",
    descZh: "离线三维电路与电工仿真实验室，集成实时波形输出。",
    descEn: "Offline 3D electrical circuit lab driven by Three.js and ngspice.",
    spec: "Electron · Three.js · ngspice",
    accentDark: "#FBBF24",
    accentLight: "#B45309",
    group: "infra",
  },
];

/** 20x20 pixel portrait of subject 02, rendered in the active terminal palette. */
const AVATAR_ROWS = [
  ".....R........R.....",
  "......RR....RR......",
  "...KKKKRRKKRRKKKK...",
  "...PPPPPPPPPPPPPP...",
  "...PPPLLLPPLLPPPP...",
  "...PPPLPPPPPLPPPP...",
  ".KPPPPPPPPPPPPPPPPK.",
  ".KPPPPPPPPPPPPPPPPK.",
  ".KPPPPWWWWWWWWPPPPK.",
  ".KPPWWKKKWWKKKWWPPK.",
  ".KPPWWKWKWWKWKWWPPK.",
  ".KPPWWKKKWWKKKWWPPK.",
  ".KPPLLWWWWWWWWLLPPK.",
  ".KPPWWWWWKKWWWWWPPK.",
  ".KPPWWWWWWWWWWWWPPK.",
  ".KPPWWWWWWWWWWWWPPK.",
  ".KPPPKKKKKKKKKKPPPK.",
  "..KPRRRRRRRRRRRRPK..",
  "..PPDDDDDRRDDDDDPP..",
  "..KPDDDDDRRDDDDDPK..",
];

export default function CrtTerminalShowcase() {
  const { locale } = useI18n();
  const zh = locale === "zh";

  const [theme, setTheme] = useState<TerminalTheme>("phosphor");
  const [scanlines, setScanlines] = useState(true);
  const [paneTab, setPaneTab] = useState<"all" | "infra" | "apps">("all");
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [grepQuery, setGrepQuery] = useState("");
  const [shellMode, setShellMode] = useState<"zsh" | "bash">("zsh");
  const [cmdOutput, setCmdOutput] = useState<string | null>(null);
  const dark = theme === "phosphor";

  const avatarPalette: Record<string, string> = {
    K: dark ? "#0A0F12" : "#182026",
    P: dark ? "#F472B6" : "#BE185D",
    L: dark ? "#FBCFE8" : "#F472B6",
    R: dark ? "#FBBF24" : "#B45309",
    W: dark ? "#E6F1F5" : "#F7F5EE",
    D: dark ? "#0E151A" : "#EAE5D8",
  };

  const avatarRects = AVATAR_ROWS.flatMap((row, y) => {
    const rects: Array<{ x: number; y: number; width: number; fill: string }> = [];
    let x = 0;
    while (x < row.length) {
      const fill = avatarPalette[row[x]];
      let width = 1;
      while (x + width < row.length && row[x + width] === row[x]) width += 1;
      if (fill) rects.push({ x, y, width, fill });
      x += width;
    }
    return rects;
  });
  const rootBg = dark ? "bg-[#0A0F12] text-[#E6F1F5]" : "bg-[#F7F5EE] text-[#182026]";
  const paneBg = dark ? "bg-[#0E151A] border-[#22313D]" : "bg-[#FCFBF7] border-[#C5BFAF]";
  const chromeBg = dark ? "bg-[#11181E] border-[#22313D]" : "bg-[#EAE5D8] border-[#C5BFAF]";
  const borderCol = dark ? "border-[#22313D]" : "border-[#C5BFAF]";
  const mutedText = dark ? "text-[#9CB3C2]" : "text-[#44515C]";
  const emerald = dark ? "text-[#34D399]" : "text-[#0E7C5B]";
  const cyan = dark ? "text-[#38BDF8]" : "text-[#0274A6]";

  const scanlineStyle: CSSProperties = scanlines
    ? {
        backgroundImage: dark
          ? "repeating-linear-gradient(to bottom, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 4px)"
          : "repeating-linear-gradient(to bottom, rgba(0,0,0,0.025) 0px, rgba(0,0,0,0.025) 1px, transparent 1px, transparent 4px)",
      }
    : {};

  const filteredPanes = TMUX_PANES.filter((p) => {
    const tabOk = paneTab === "all" || p.group === paneTab;
    const q = grepQuery.trim().toLowerCase();
    const qOk =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.file.toLowerCase().includes(q) ||
      p.spec.toLowerCase().includes(q);
    return tabOk && qOk;
  });

  async function copyHex(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // Ignore clipboard failures
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1400);
  }

  return (
    <div className={`min-h-screen font-mono transition-colors duration-150 ${rootBg}`} style={scanlineStyle}>
      {/* 1. TTY Window Chrome Bar */}
      <header className={`sticky top-0 z-30 border-b ${chromeBg}`}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-8">
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 bg-[#F87171]" />
              <span className="h-2.5 w-2.5 bg-[#FBBF24]" />
              <span className="h-2.5 w-2.5 bg-[#34D399]" />
            </div>
            <Link
              href="/styles/crt-terminal"
              className={`inline-flex min-h-11 items-center border ${borderCol} px-3 py-1 font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399]`}
            >
              dev@stylekit: ~/crt-terminal — {shellMode}
            </Link>
            <span className={`hidden sm:inline ${mutedText}`}>tmux 3.4</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setScanlines(!scanlines)}
              className={`min-h-11 border ${borderCol} px-3 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399]`}
            >
              {scanlines ? "SCANLINE: ON" : "SCANLINE: OFF"}
            </button>
            <div className={`inline-flex border ${borderCol}`} role="group" aria-label={zh ? "终端配色切换" : "Terminal theme"}>
              <button
                type="button"
                onClick={() => setTheme("phosphor")}
                className={`min-h-11 px-3 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399] ${
                  dark ? "bg-[#34D399] text-[#0A0F12]" : mutedText
                }`}
              >
                PHOSPHOR
              </button>
              <button
                type="button"
                onClick={() => setTheme("solarized")}
                className={`min-h-11 border-l ${borderCol} px-3 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7C5B] ${
                  !dark ? "bg-[#0E7C5B] text-[#F7F5EE]" : mutedText
                }`}
              >
                SOLARIZED
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-8 sm:py-10">
        {/* 2. Split tmux Hero */}
        <section className={`border ${paneBg}`}>
          <div className={`flex flex-wrap items-center justify-between gap-2 border-b ${chromeBg} px-4 py-2 text-xs`}>
            <span className={mutedText}>[session 0: workstation]</span>
            <span className={emerald}>UTF-8 · 256color · {theme.toUpperCase()}</span>
          </div>

          <div className="grid md:grid-cols-[1fr_1.65fr]">
            {/* Pane 0: Identity */}
            <div className={`border-b ${borderCol} p-6 md:border-b-0 md:border-r`}>
              <p className={`text-[11px] ${mutedText}`}>[pane 0: identity]</p>
              <div className="mt-4 flex items-center gap-4">
                <svg width="96" height="96" viewBox="0 0 20 20" shapeRendering="crispEdges" role="img" aria-label="Pixel portrait of subject 02">
                  <rect width="20" height="20" fill={dark ? "#0E151A" : "#EAE5D8"} />
                  {avatarRects.map((rect) => (
                    <rect
                      key={`${rect.x}-${rect.y}`}
                      x={rect.x}
                      y={rect.y}
                      width={rect.width}
                      height={1}
                      fill={rect.fill}
                    />
                  ))}
                </svg>
                <div>
                  <h1 className="text-2xl font-extrabold tracking-tight">CRT-TUI</h1>
                  <p className={`mt-1 text-xs ${mutedText}`}>tmux split-pane system</p>
                </div>
              </div>
              <p className="mt-5 text-sm">
                <span className={emerald}>$</span> whoami{" "}
                <span className={`inline-block h-4 w-2 align-middle ${dark ? "bg-[#34D399]" : "bg-[#0E7C5B]"} animate-pulse motion-reduce:animate-none`} />
              </p>
              <p className={`mt-2 text-xs leading-relaxed ${mutedText}`}>
                {zh
                  ? "支持深色磷光终端（#0A0F12）与浅色 Solarized 纸感终端（#F7F5EE），手机端自动堆叠窗格。"
                  : "Supports Phosphor Dark (#0A0F12) and Solarized Paper Light (#F7F5EE) with responsive pane stacking."}
              </p>
            </div>

            {/* Pane 1: neofetch */}
            <div className="p-6">
              <p className={`text-[11px] ${mutedText}`}>[pane 1: neofetch]</p>
              <dl className="mt-3 space-y-1.5 text-xs">
                <div className="flex gap-4"><dt className={`w-24 font-bold ${cyan}`}>role</dt><dd>CLI Author &amp; Systems Engineer</dd></div>
                <div className="flex gap-4"><dt className={`w-24 font-bold ${cyan}`}>shell</dt><dd>{shellMode} · tmux 3.4 · neovim</dd></div>
                <div className="flex gap-4"><dt className={`w-24 font-bold ${cyan}`}>themes</dt><dd>Phosphor Dark / Solarized Paper</dd></div>
                <div className="flex gap-4"><dt className={`w-24 font-bold ${cyan}`}>scanline</dt><dd>4px horizontal · 3.5% static</dd></div>
                <div className="flex gap-4"><dt className={`w-24 font-bold ${cyan}`}>corners</dt><dd>0px crisp cell boundary</dd></div>
              </dl>

              <div className="mt-5">
                <p className={`mb-2 text-[10px] ${mutedText}`}>ANSI 8-COLOR BAR</p>
                <div className="flex flex-wrap gap-1.5">
                  {ANSI_SWATCHES.map((s) => {
                    const hex = dark ? s.phosphor : s.solarized;
                    return (
                      <button
                        key={s.name}
                        type="button"
                        onClick={() => copyHex(hex)}
                        title={`Copy ${hex}`}
                        className={`h-6 w-9 border ${borderCol} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399]`}
                        style={{ backgroundColor: hex }}
                        aria-label={`Copy ${s.name} ${hex}`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className={`flex flex-wrap items-center justify-between gap-2 border-t ${chromeBg} px-4 py-1.5 text-[11px]`}>
            <span className={dark ? "bg-[#34D399] px-2 py-0.5 font-bold text-[#0A0F12]" : "bg-[#0E7C5B] px-2 py-0.5 font-bold text-[#F7F5EE]"}>
              [NORMAL]
            </span>
            <span className={mutedText}>0:profile*  1:systems  2:telemetry  3:logs</span>
          </div>
        </section>

        {/* 3. Color Palette */}
        <section className="space-y-3">
          <h2 className={`border-b ${borderCol} pb-2 text-sm font-bold`}>
            <span className={cyan}>~/palette</span> <span className={emerald}>$</span> ls --colors ({theme})
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {ANSI_SWATCHES.map((s) => {
              const hex = dark ? s.phosphor : s.solarized;
              return (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => copyHex(hex)}
                  className={`border ${paneBg} text-left hover:border-[#34D399] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399]`}
                >
                  <span className={`block h-10 w-full border-b ${borderCol}`} style={{ backgroundColor: hex }} />
                  <span className="block p-2 text-[11px]">
                    <strong className="block">{copiedHex === hex ? "COPIED" : hex}</strong>
                    <span className={mutedText}>{s.name}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. Typography */}
        <section className={`border ${paneBg} p-5`}>
          <p className={`text-xs ${mutedText}`}>[pane 2: monospace typography]</p>
          <div className="mt-3 grid gap-4 md:grid-cols-3">
            <div className={`border ${borderCol} p-3.5`}>
              <span className={`text-[10px] ${cyan}`}>H1 // MONO 800</span>
              <p className="mt-1.5 text-2xl font-extrabold">TMUX SESSION</p>
            </div>
            <div className={`border ${borderCol} p-3.5`}>
              <span className={`text-[10px] ${cyan}`}>PROMPT // MONO 700</span>
              <p className="mt-1.5 text-sm font-bold"><span className={emerald}>$</span> gh repo list --json</p>
            </div>
            <div className={`border ${borderCol} p-3.5`}>
              <span className={`text-[10px] ${cyan}`}>TABULAR // NUMS</span>
              <p className="mt-1.5 text-sm tabular-nums">PID 4096 · 0.04ms · EXIT 0</p>
            </div>
          </div>
        </section>

        {/* 5. CLI Command Buttons */}
        <section className={`border ${paneBg} p-5`}>
          <h2 className="text-sm font-bold"><span className={emerald}>$</span> {zh ? "命令行快捷按钮" : "CLI ACTION BUTTONS"}</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setCmdOutput("attached session 0: workstation [OK]")}
              className="min-h-11 border border-[#34D399] bg-[#34D399] px-4 py-2 text-xs font-bold text-[#0A0F12] hover:bg-[#38BDF8] hover:border-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399]"
            >
              $ tmux attach
            </button>
            <button
              type="button"
              onClick={() => setCmdOutput("gh api user -> authenticated [exit 0]")}
              className="min-h-11 border border-[#38BDF8] bg-[#38BDF8] px-4 py-2 text-xs font-bold text-[#0A0F12] hover:bg-[#34D399] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              $ gh auth status
            </button>
            <button
              type="button"
              onClick={() => setCmdOutput("running diagnostics... 4 panes healthy")}
              className={`min-h-11 border ${borderCol} px-4 py-2 text-xs font-bold hover:border-[#34D399] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399]`}
            >
              $ make check
            </button>
            <button
              type="button"
              className="min-h-11 border border-[#F472B6] px-4 py-2 text-xs font-bold text-[#F472B6] hover:bg-[#F472B6]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
            >
              $ kill -9 stale
            </button>
            <button
              type="button"
              disabled
              className={`min-h-11 cursor-not-allowed border ${borderCol} px-4 py-2 text-xs opacity-50`}
            >
              $ sudo locked
            </button>
          </div>
          {cmdOutput && (
            <p className={`mt-3 border-l-2 border-[#34D399] pl-3 text-xs ${emerald}`}>
              stdout: {cmdOutput}
            </p>
          )}
        </section>

        {/* 6 & 8. tmux Project Panes & Tabs */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-bold">
              <span className={cyan}>~/flagship</span> <span className={emerald}>$</span> ls -la --panes
            </h2>
            <div className={`inline-flex border ${borderCol}`} role="tablist">
              {(["all", "infra", "apps"] as const).map((tab, idx) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={paneTab === tab}
                  onClick={() => setPaneTab(tab)}
                  className={`min-h-11 px-3.5 text-xs font-bold uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399] ${
                    idx > 0 ? `border-l ${borderCol}` : ""
                  } ${paneTab === tab ? (dark ? "bg-[#34D399] text-[#0A0F12]" : "bg-[#0E7C5B] text-[#F7F5EE]") : paneBg}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredPanes.map((pane) => {
              const stripe = dark ? pane.accentDark : pane.accentLight;
              return (
                <article key={pane.num} className={`border ${paneBg}`}>
                  <div className={`flex items-center justify-between border-b ${chromeBg} pr-3`}>
                    <div className="flex items-center gap-2.5">
                      <span className="inline-block h-8 w-1" style={{ backgroundColor: stripe }} aria-hidden="true" />
                      <span className="text-xs font-bold">[{pane.num}] {pane.file}</span>
                    </div>
                    <span className="text-[11px]" style={{ color: stripe }}>{pane.version}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-base font-bold">{pane.title}</h3>
                    <p className={`mt-2 text-xs leading-relaxed ${mutedText}`}>
                      &gt; {zh ? pane.descZh : pane.descEn}
                    </p>
                    <div className={`mt-4 border-t border-dashed ${borderCol} pt-2.5 text-[11px] ${mutedText}`}>
                      {pane.spec}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 7. Form Controls (Zero native select) */}
        <section className={`border ${paneBg} p-5`}>
          <h2 className="text-sm font-bold"><span className={emerald}>$</span> configure-tty --interactive</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="crt-grep" className="block text-xs font-bold">
                {zh ? "窗格命令过滤" : "GREP PANES"}
              </label>
              <input
                id="crt-grep"
                type="text"
                value={grepQuery}
                onChange={(e) => setGrepQuery(e.target.value)}
                placeholder="$ grep cloudlink / rust / svg..."
                className={`mt-1.5 min-h-11 w-full rounded-none border ${borderCol} ${dark ? "bg-[#0A0F12] text-[#E6F1F5]" : "bg-[#F7F5EE] text-[#182026]"} px-3.5 py-2.5 text-sm focus:border-[#34D399] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399]`}
              />
            </div>

            <div>
              <span className="block text-xs font-bold">
                {zh ? "默认 Shell（分段切换）" : "SHELL BINARY"}
              </span>
              <div className={`mt-1.5 grid grid-cols-2 border ${borderCol}`}>
                {(["zsh", "bash"] as const).map((sh, idx) => (
                  <button
                    key={sh}
                    type="button"
                    onClick={() => setShellMode(sh)}
                    className={`min-h-11 text-xs font-bold uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399] ${
                      idx > 0 ? `border-l ${borderCol}` : ""
                    } ${shellMode === sh ? (dark ? "bg-[#38BDF8] text-[#0A0F12]" : "bg-[#0274A6] text-white") : ""}`}
                  >
                    /bin/{sh}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="crt-rc" className="block text-xs font-bold">.tmux.conf SNIPPET</label>
              <textarea
                id="crt-rc"
                rows={2}
                defaultValue="set -g status-style bg=#11181E,fg=#E6F1F5; setw -g mode-keys vi"
                className={`mt-1.5 w-full rounded-none border ${borderCol} ${dark ? "bg-[#0A0F12] text-[#E6F1F5]" : "bg-[#F7F5EE] text-[#182026]"} p-3 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399]`}
              />
            </div>
          </div>
        </section>

        {/* 9 & 10. Exit Badges & Resource Gauges */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className={`border ${paneBg} p-5`}>
            <h2 className="text-xs font-bold uppercase">EXIT STATUS BADGES</h2>
            <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold">
              <span className="bg-[#34D399] px-2.5 py-1 text-[#0A0F12]">[0] OK</span>
              <span className="border border-[#38BDF8] px-2.5 py-1 text-[#38BDF8]">[INFO] SYNCED</span>
              <span className="border border-[#FBBF24] px-2.5 py-1 text-[#FBBF24]">[WARN] TTY</span>
              <span className="border border-[#F472B6] px-2.5 py-1 text-[#F472B6]">[1] ERR</span>
            </div>
          </div>

          <div className={`border ${paneBg} p-5`}>
            <h2 className="text-xs font-bold uppercase">TMUX RESOURCE METERS</h2>
            <div className="mt-3 space-y-3 text-xs">
              <div>
                <div className="flex justify-between"><span>XML VALIDATION</span><span>100%</span></div>
                <div className={`mt-1 h-2.5 w-full border ${borderCol}`}>
                  <div className="h-full w-full bg-[#34D399]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between"><span>LIGHT / DARK PARITY</span><span>100%</span></div>
                <div className={`mt-1 h-2.5 w-full border ${borderCol}`}>
                  <div className="h-full w-full bg-[#38BDF8]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. Alerts */}
        <section className="grid gap-3 md:grid-cols-2">
          {[
            { tag: "0 OK", color: "border-l-[#34D399]", zhText: "Solarized 纸感浅色与磷光深色共用结构契约。", enText: "Solarized Light and Phosphor Dark share identical pane tokens." },
            { tag: "INFO", color: "border-l-[#38BDF8]", zhText: "扫描线固定在 3.5% 不透明度，可随时切换开关。", enText: "4px scanlines stay static at 3.5% opacity and are toggleable." },
            { tag: "WARN", color: "border-l-[#FBBF24]", zhText: "避免在窄屏左右分屏挤压等宽表格。", enText: "Stack split panes vertically on narrow mobile viewports." },
            { tag: "1 ERR", color: "border-l-[#F472B6]", zhText: "检测到圆角或毛玻璃：已违背 TUI 单元格原则。", enText: "Error: rounded corners and backdrop-blur break TUI grid cells." },
          ].map((a) => (
            <div key={a.tag} className={`border ${paneBg} border-l-4 ${a.color} p-3.5 text-xs`}>
              <span className="font-bold">[{a.tag}]</span>{" "}
              <span className={mutedText}>{zh ? a.zhText : a.enText}</span>
            </div>
          ))}
        </section>

        {/* 12. Process Table */}
        <section className={`border ${paneBg} overflow-x-auto`}>
          <div className={`border-b ${chromeBg} px-4 py-2.5 text-xs font-bold`}>
            ps aux --tui-modules
          </div>
          <table className="w-full text-left text-xs">
            <thead>
              <tr className={`border-b ${borderCol}`}>
                <th className="px-4 py-2.5">PANE</th>
                <th className="px-4 py-2.5">TARGET</th>
                <th className="px-4 py-2.5">STATE</th>
                <th className="px-4 py-2.5">COLOR</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${dark ? "divide-[#22313D]" : "divide-[#DDD8CA]"}`}>
              {TMUX_PANES.map((p) => (
                <tr key={p.num}>
                  <td className="px-4 py-2.5 font-bold">[{p.num}]</td>
                  <td className="px-4 py-2.5">{p.file}</td>
                  <td className={`px-4 py-2.5 ${emerald}`}>RUNNING</td>
                  <td className="px-4 py-2.5">{dark ? p.accentDark : p.accentLight}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* 13 & 14. ASCII Rule & Callout */}
        <p className={`overflow-hidden whitespace-nowrap text-xs ${mutedText}`} aria-hidden="true">
          ────────────────────────────────────────────────────────────────────────────────────
        </p>
        <blockquote className={`border ${paneBg} border-l-4 border-l-[#34D399] p-5 text-xs leading-relaxed`}>
          <p>
            {zh
              ? "“真正的终端工作台不靠霓虹闪烁证明极客感，而是靠分屏秩序、ANSI 语义色与等宽对齐。”"
              : "\"An authentic TUI workstation proves itself through split-pane order, ANSI color semantics, and tabular alignment.\""}
          </p>
        </blockquote>

        {/* 15. Do / Don't */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className={`border ${paneBg} p-5 text-xs`}>
            <h2 className={`font-bold ${emerald}`}>[0] DO // {zh ? "终端准则" : "TUI PATTERNS"}</h2>
            <ul className={`mt-2.5 space-y-1.5 ${mutedText}`}>
              <li>• {zh ? "全站使用 font-mono 与 0px 直角窗格" : "Use font-mono and 0px pane boundaries"}</li>
              <li>• {zh ? "提供深色磷光与浅色 Solarized 双模式" : "Provide Phosphor Dark and Solarized Paper Light"}</li>
            </ul>
          </div>
          <div className={`border ${paneBg} p-5 text-xs`}>
            <h2 className="font-bold text-[#F472B6]">[1] DON&apos;T // {zh ? "禁止事项" : "FORBIDDEN"}</h2>
            <ul className={`mt-2.5 space-y-1.5 ${mutedText}`}>
              <li>• {zh ? "禁止圆角、模糊阴影或高不透明度闪烁扫描线" : "No rounded corners, blur, or flickering scanlines"}</li>
              <li>• {zh ? "禁止用渐变色替代纯色终端面板" : "No gradients over terminal panes"}</li>
            </ul>
          </div>
        </section>
      </main>

      {/* 16. tmux Status Footer */}
      <footer className={`border-t ${chromeBg} px-4 py-3 text-xs ${mutedText} sm:px-8`}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <span className={dark ? "bg-[#34D399] px-2 py-0.5 font-bold text-[#0A0F12]" : "bg-[#0E7C5B] px-2 py-0.5 font-bold text-[#F7F5EE]"}>
            [NORMAL] STYLEKIT // CRT-TERMINAL
          </span>
          <Link href="/styles/crt-terminal" className="font-bold underline underline-offset-4">
            {zh ? "返回风格文档" : "Back to Style Docs"}
          </Link>
        </div>
      </footer>
    </div>
  );
}

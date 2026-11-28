"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";

type ThemeMode = "light" | "dark";
type WeaveId = "plus" | "cross" | "tartan" | "basket";

const SWATCHES = [
  { id: "paper", label: "Gallery Paper", labelZh: "暖画廊纸", light: "#FAF9F5", dark: "#101115" },
  { id: "ink", label: "Obsidian Ink", labelZh: "墨黑主线", light: "#0A0A0A", dark: "#F4F4F6" },
  { id: "sky", label: "Hydro Sky", labelZh: "晴空编织蓝", light: "#7CC4FA", dark: "#14243A" },
  { id: "cobalt", label: "Bauhaus Cobalt", labelZh: "包豪斯钴蓝", light: "#2370E8", dark: "#1D4ED8" },
  { id: "orchid", label: "Sodium Orchid", labelZh: "兰紫编织", light: "#F3ACF0", dark: "#D88AD4" },
  { id: "emerald", label: "Signal Emerald", labelZh: "翠绿原色", light: "#2BA676", dark: "#1E825C" },
  { id: "amber", label: "Signal Amber", labelZh: "琥珀原色", light: "#F5B700", dark: "#D99B00" },
];

const WEAVE_CARDS: Array<{
  num: string;
  id: string;
  category: string;
  title: string;
  descZh: string;
  descEn: string;
  weave: WeaveId;
  accentLight: string;
  accentDark: string;
  stack: string;
}> = [
  {
    num: "01",
    id: "cloudlink",
    category: "Agent Guardrail",
    title: "CloudLink",
    descZh: "本地基础设施开关板与指令护栏，统一管理 SSH 与云端 Skill 审批。",
    descEn: "Local infrastructure switchboard & command guardrail with unified SSH approvals.",
    weave: "cross",
    accentLight: "#2370E8",
    accentDark: "#1D4ED8",
    stack: "Rust · Tauri v2 · React 19 · MIT",
  },
  {
    num: "02",
    id: "openpet",
    category: "Desktop Companion",
    title: "OpenPet",
    descZh: "常驻桌面的 AI 像素伙伴，支持实时情绪状态、Markdown 记忆库与 MCP 工具。",
    descEn: "Resident desktop AI companion with live states, Markdown memory, and MCP packs.",
    weave: "plus",
    accentLight: "#F3ACF0",
    accentDark: "#8B3D88",
    stack: "TypeScript · Electron · Vue 3 · MCP",
  },
  {
    num: "03",
    id: "gitskins",
    category: "Profile Studio",
    title: "GitSkins",
    descZh: "深浅双主题开发者主页海报系统，支持一键复制零配置 Agent 规范。",
    descEn: "Curated Light & Dark poster theme system for coding agents and web showcases.",
    weave: "tartan",
    accentLight: "#2BA676",
    accentDark: "#1E825C",
    stack: "TypeScript · React · SVG · MIT",
  },
  {
    num: "04",
    id: "virtual",
    category: "3D Circuit Lab",
    title: "Virtual",
    descZh: "离线三维电工电子实验室，集成真实仿真引擎与响应式示波面板。",
    descEn: "Offline 3D electrical circuit simulator powered by Electron, Three.js, and ngspice.",
    weave: "basket",
    accentLight: "#F5B700",
    accentDark: "#B45309",
    stack: "TypeScript · Three.js · ngspice",
  },
];

const MATRIX_ROWS = [
  { token: "Corner Radius", spec: "0px (rounded-none)", usageZh: "全部容器 / 按钮 / 输入框 / 徽标", usageEn: "All frames / buttons / inputs / pills", status: "ENFORCED" },
  { token: "Grid Rule", spec: "1px solid #0A0A0A", usageZh: "浅色画廊分割线（深色 #2E313D）", usageEn: "Light rules (#2E313D in dark mode)", status: "ENFORCED" },
  { token: "Weave Grid", spec: "6px orthogonal step", usageZh: "仅限 Hero 右侧与卡片 54px 顶带", usageEn: "Hero swatch & 54px card header only", status: "LOCKED" },
  { token: "Hard Shadow", spec: "4px 4px 0 #0A0A0A", usageZh: "主视觉头像框与重点海报卡片", usageEn: "Portrait frame & featured cards", status: "ACTIVE" },
];

function weaveStyle(weave: WeaveId, bg: string): CSSProperties {
  const line = "rgba(255,255,255,0.28)";
  if (weave === "cross") {
    return {
      backgroundColor: bg,
      backgroundImage: `linear-gradient(90deg, ${line} 6px, transparent 6px), linear-gradient(${line} 6px, transparent 6px)`,
      backgroundSize: "12px 12px",
    };
  }
  if (weave === "plus") {
    return {
      backgroundColor: bg,
      backgroundImage: `linear-gradient(90deg, ${line} 6px, transparent 6px), linear-gradient(${line} 6px, transparent 6px)`,
      backgroundSize: "18px 18px",
    };
  }
  if (weave === "tartan") {
    return {
      backgroundColor: bg,
      backgroundImage: `repeating-linear-gradient(90deg, transparent 0 6px, ${line} 6px 12px), repeating-linear-gradient(0deg, transparent 0 6px, rgba(10,10,10,0.16) 6px 12px)`,
    };
  }
  return {
    backgroundColor: bg,
    backgroundImage: `repeating-conic-gradient(${line} 0% 25%, transparent 0% 50%)`,
    backgroundSize: "12px 12px",
  };
}

const AVATAR_PALETTE: Record<string, string> = {
  K: "#0A0A0A",
  P: "#F3ACF0",
  L: "#FBD8E6",
  R: "#D2263A",
  W: "#FAF9F5",
  D: "#FFFFFF",
};

/** 20x20 pixel portrait of subject 02: pink hair, red horns, red eyes, white pilot suit. */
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

const AVATAR_RECTS = AVATAR_ROWS.flatMap((row, y) => {
  const rects: Array<{ x: number; y: number; width: number; fill: string }> = [];
  let x = 0;
  while (x < row.length) {
    const fill = AVATAR_PALETTE[row[x]];
    let width = 1;
    while (x + width < row.length && row[x + width] === row[x]) width += 1;
    if (fill) rects.push({ x, y, width, fill });
    x += width;
  }
  return rects;
});

export default function SwissBauhausPixelShowcase() {
  const { locale } = useI18n();
  const zh = locale === "zh";

  const [mode, setMode] = useState<ThemeMode>("light");
  const [activeTab, setActiveTab] = useState<"all" | "tools" | "systems">("all");
  const [selectedWeave, setSelectedWeave] = useState<WeaveId>("plus");
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [density, setDensity] = useState<"compact" | "standard">("standard");
  const [strictGrid, setStrictGrid] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const dark = mode === "dark";
  const pageBg = dark ? "bg-[#101115] text-[#F4F4F6]" : "bg-[#FAF9F5] text-[#0A0A0A]";
  const panelBg = dark ? "bg-[#16181F] border-[#2E313D]" : "bg-white border-[#0A0A0A]";
  const ruleColor = dark ? "border-[#2E313D]" : "border-[#0A0A0A]";
  const mutedText = dark ? "text-[#A1A1AA]" : "text-[#52525B]";
  const hardShadow = dark ? "shadow-[4px_4px_0_#2E313D]" : "shadow-[4px_4px_0_#0A0A0A]";

  const filteredCards = WEAVE_CARDS.filter((item) => {
    const matchTab =
      activeTab === "all" ||
      (activeTab === "tools" && (item.id === "gitskins" || item.id === "virtual")) ||
      (activeTab === "systems" && (item.id === "cloudlink" || item.id === "openpet"));
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.stack.toLowerCase().includes(q);
    return matchTab && matchQuery;
  });

  async function handleCopyHex(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1400);
  }

  return (
    <div className={`min-h-screen transition-colors duration-150 ${pageBg}`}>
      {/* 1. Navigation Header */}
      <header className={`sticky top-0 z-30 border-b ${ruleColor} ${dark ? "bg-[#101115]/95" : "bg-[#FAF9F5]/95"} backdrop-blur-none`}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/styles/swiss-bauhaus-pixel"
              className={`inline-flex min-h-11 items-center gap-2.5 border px-3 py-1.5 font-mono text-xs font-bold ${panelBg} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8]`}
            >
              <span className="h-3 w-3 bg-[#2370E8]" aria-hidden="true" />
              <span>SWISS-BAUHAUS-PIXEL</span>
            </Link>
            <span className={`hidden font-mono text-xs sm:inline ${mutedText}`}>
              {zh ? "(01) 平面海报设计系统" : "(01) GRAPHIC POSTER SYSTEM"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className={`inline-flex border ${ruleColor}`} role="group" aria-label={zh ? "主题色切换" : "Theme mode"}>
              <button
                type="button"
                onClick={() => setMode("light")}
                className={`min-h-11 px-3 font-mono text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8] ${
                  !dark ? "bg-[#0A0A0A] text-[#FAF9F5]" : "bg-[#16181F] text-[#A1A1AA] hover:text-white"
                }`}
              >
                LIGHT #FAF9F5
              </button>
              <button
                type="button"
                onClick={() => setMode("dark")}
                className={`min-h-11 border-l ${ruleColor} px-3 font-mono text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8] ${
                  dark ? "bg-[#2370E8] text-white" : "bg-white text-[#52525B] hover:text-[#0A0A0A]"
                }`}
              >
                DARK #101115
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-8 sm:py-12">
        {/* 2. Hero Section */}
        <section className={`border ${panelBg} ${hardShadow}`}>
          <div className={`flex flex-wrap items-center justify-between gap-2 border-b ${ruleColor} px-5 py-2.5 font-mono text-xs`}>
            <span className="font-bold">POSTER SPECIMEN · 0PX GRID</span>
            <span className={mutedText}>prefers-color-scheme: {mode}</span>
          </div>

          <div className="grid md:grid-cols-[1.45fr_1fr]">
            <div className={`border-b ${ruleColor} p-6 sm:p-8 md:border-b-0 md:border-r`}>
              <p className={`font-mono text-xs font-semibold ${mutedText}`}>
                {zh ? "(poster-01) · 9 行像素大字 × 6px 正交编织" : "(poster-01) · pixel wordmark x 6px orthogonal weave"}
              </p>
              <h1 className="mt-3 font-mono text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
                PIXEL-POSTER
              </h1>
              <p className={`mt-4 max-w-xl text-sm leading-relaxed sm:text-base ${mutedText}`}>
                {zh
                  ? "从固定 846px GitHub 海报扩展至全站响应式设计语言：严格 0px 直角、4 种正交像素编织纹、28×28 像素头像框与深浅双主题高对比可读性。"
                  : "Expanded from an 846px profile poster into a full responsive web system: strict 0px geometry, 4 orthogonal pixel weaves, 28x28 pixel portrait frame, and Light/Dark parity."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#cards"
                  className={`inline-flex min-h-11 items-center gap-2 border px-4 py-2.5 font-mono text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8] ${
                    dark
                      ? "border-[#2370E8] bg-[#2370E8] text-white hover:bg-[#7CC4FA] hover:text-[#0A0A0A]"
                      : "border-[#0A0A0A] bg-[#0A0A0A] text-[#FAF9F5] hover:bg-[#2370E8] hover:border-[#2370E8]"
                  }`}
                >
                  <span className="h-2 w-2 bg-[#7CC4FA]" aria-hidden="true" />
                  <span>{zh ? "浏览编织组件" : "EXPLORE WEAVE UI"}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedWeave(selectedWeave === "plus" ? "tartan" : "plus")}
                  className={`inline-flex min-h-11 items-center border px-4 py-2.5 font-mono text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8] ${panelBg} hover:border-[#2370E8]`}
                >
                  {zh ? `切换编织纹: ${selectedWeave}` : `CYCLE WEAVE: ${selectedWeave.toUpperCase()}`}
                </button>
              </div>
            </div>

            <div
              className="flex flex-col items-center justify-center gap-4 p-8"
              style={weaveStyle(selectedWeave, dark ? "#14243A" : "#7CC4FA")}
            >
              <div className={`border-2 ${ruleColor} ${dark ? "bg-[#16181F]" : "bg-white"} p-3 ${hardShadow}`}>
                <svg width="128" height="128" viewBox="0 0 20 20" shapeRendering="crispEdges" role="img" aria-label="Pixel portrait of subject 02">
                  <rect width="20" height="20" fill={dark ? "#101115" : "#FAF9F5"} />
                  {AVATAR_RECTS.map((rect) => (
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
              </div>
              <span className="border border-[#0A0A0A] bg-[#0A0A0A] px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                PIXEL PORTRAIT · SUBJECT 02
              </span>
            </div>
          </div>

          <div className={`grid grid-cols-2 border-t ${ruleColor} md:grid-cols-4`}>
            {[
              { val: "04", labelZh: "正交编织纹", labelEn: "Pixel Weaves" },
              { val: "0px", labelZh: "全局圆角约束", labelEn: "Corner Radius" },
              { val: "4px", labelZh: "硬边缘偏移阴影", labelEn: "Hard Shadow" },
              { val: "AA+", labelZh: "双主题对比度", labelEn: "Dual Contrast" },
            ].map((m, idx) => (
              <div
                key={m.val}
                className={`p-4 ${idx < 3 ? `border-b md:border-b-0 md:border-r ${ruleColor}` : ""} ${idx % 2 === 0 ? `border-r ${ruleColor}` : ""}`}
              >
                <p className="font-mono text-2xl font-extrabold">{m.val}</p>
                <p className={`mt-1 font-mono text-xs ${mutedText}`}>{zh ? m.labelZh : m.labelEn}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Color Palette Display */}
        <section className="space-y-4">
          <div className={`flex flex-wrap items-baseline justify-between gap-2 border-b ${ruleColor} pb-2.5`}>
            <h2 className="font-mono text-lg font-extrabold tracking-tight">
              (01) {zh ? "色彩与编织色板（点击复制 Hex）" : "Color & Weave Palette (Click to Copy)"}
            </h2>
            <span className={`font-mono text-xs ${mutedText}`}>{mode.toUpperCase()} TOKENS</span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {SWATCHES.map((swatch) => {
              const hex = dark ? swatch.dark : swatch.light;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  onClick={() => handleCopyHex(hex)}
                  className={`flex flex-col border ${panelBg} text-left transition-colors hover:border-[#2370E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8]`}
                >
                  <span className={`h-14 w-full border-b ${ruleColor}`} style={{ backgroundColor: hex }} />
                  <span className="p-2.5">
                    <span className="block font-mono text-xs font-bold">
                      {copiedHex === hex ? "COPIED" : hex}
                    </span>
                    <span className={`mt-0.5 block text-[11px] ${mutedText}`}>
                      {zh ? swatch.labelZh : swatch.label}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. Typography Showcase */}
        <section className={`border ${panelBg} p-6`}>
          <p className={`font-mono text-xs font-bold ${mutedText}`}>(02) {zh ? "字体层级体系" : "TYPOGRAPHIC SCALE"}</p>
          <div className="mt-4 grid gap-6 md:grid-cols-3">
            <div className={`border-b pb-4 md:border-b-0 md:border-r md:pb-0 md:pr-6 ${ruleColor}`}>
              <p className={`font-mono text-[11px] ${mutedText}`}>DISPLAY · MONO 800</p>
              <p className="mt-2 font-mono text-3xl font-extrabold tracking-tight">0PX GRID</p>
              <p className={`mt-2 text-xs ${mutedText}`}>JetBrains Mono / crisp geometric caps</p>
            </div>
            <div className={`border-b pb-4 md:border-b-0 md:border-r md:pb-0 md:pr-6 ${ruleColor}`}>
              <p className={`font-mono text-[11px] ${mutedText}`}>HEADLINE · SANS 700</p>
              <p className="mt-2 font-sans text-2xl font-bold tracking-tight">
                {zh ? "正交像素编织海报" : "Orthogonal Pixel Poster"}
              </p>
              <p className={`mt-2 text-xs ${mutedText}`}>Inter Tight + Noto Sans CJK SC</p>
            </div>
            <div>
              <p className={`font-mono text-[11px] ${mutedText}`}>METADATA · TABULAR</p>
              <p className="mt-2 font-mono text-sm font-semibold tabular-nums">
                (01) RUST · TAURI · 28x28 · #2370E8
              </p>
              <p className={`mt-2 text-xs ${mutedText}`}>Parenthetical index prefixes &amp; specs</p>
            </div>
          </div>
        </section>

        {/* 5. Buttons (4+ Variants) */}
        <section className="space-y-4">
          <h2 className={`border-b ${ruleColor} pb-2.5 font-mono text-lg font-extrabold`}>
            (03) {zh ? "按钮与状态变体" : "Button Variants & States"}
          </h2>
          <div className={`flex flex-wrap items-center gap-3 border ${panelBg} p-5`}>
            <button
              type="button"
              className={`min-h-11 border px-4 py-2.5 font-mono text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8] ${
                dark
                  ? "border-[#F4F4F6] bg-[#F4F4F6] text-[#101115] hover:bg-[#7CC4FA]"
                  : "border-[#0A0A0A] bg-[#0A0A0A] text-[#FAF9F5] hover:bg-[#2370E8] hover:border-[#2370E8]"
              }`}
            >
              [PRIMARY] DEPLOY SPEC
            </button>
            <button
              type="button"
              className="min-h-11 border border-[#0A0A0A] bg-[#2370E8] px-4 py-2.5 font-mono text-xs font-bold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8]"
            >
              [COBALT] BUILD SVG
            </button>
            <button
              type="button"
              className={`min-h-11 border px-4 py-2.5 font-mono text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8] ${panelBg} hover:border-[#2370E8]`}
            >
              [OUTLINE] VIEW TOKENS
            </button>
            <button
              type="button"
              className="min-h-11 border border-[#0A0A0A] bg-[#F5B700] px-4 py-2.5 font-mono text-xs font-bold text-[#0A0A0A] transition-colors hover:bg-[#7CC4FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8]"
            >
              [AMBER] EXPORT JSON
            </button>
            <button
              type="button"
              disabled
              className={`min-h-11 cursor-not-allowed border px-4 py-2.5 font-mono text-xs font-bold opacity-50 ${panelBg}`}
            >
              [DISABLED] LOCKED
            </button>
          </div>
        </section>

        {/* 6 & 8. Tabs + Filter + Weave Cards */}
        <section id="cards" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-mono text-lg font-extrabold">
              (04) {zh ? "正交编织项目卡与 Tab 筛选" : "Weave-Band Cards & Tabs"}
            </h2>
            <div className={`inline-flex border ${ruleColor}`} role="tablist" aria-label="Project filter">
              {[
                { id: "all", label: zh ? "全部 (4)" : "ALL (4)" },
                { id: "systems", label: zh ? "基础设施" : "SYSTEMS" },
                { id: "tools", label: zh ? "效率工具" : "TOOLS" },
              ].map((t, index) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  onClick={() => setActiveTab(t.id as "all" | "tools" | "systems")}
                  className={`min-h-11 px-3.5 font-mono text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8] ${
                    index > 0 ? `border-l ${ruleColor}` : ""
                  } ${
                    activeTab === t.id
                      ? dark
                        ? "bg-[#2370E8] text-white"
                        : "bg-[#0A0A0A] text-[#FAF9F5]"
                      : panelBg
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {filteredCards.map((card) => (
              <article key={card.id} className={`border ${panelBg} ${hardShadow}`}>
                <div
                  className={`flex items-center justify-between border-b ${ruleColor} px-4 py-3`}
                  style={weaveStyle(card.weave, dark ? card.accentDark : card.accentLight)}
                >
                  <span className="bg-[#0A0A0A] px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                    ({card.num}) {card.category}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center bg-[#0A0A0A] font-mono text-[11px] font-bold text-[#7CC4FA]">
                    {card.weave.slice(0, 2).toUpperCase()}
                  </span>
                </div>
                <div className={density === "compact" ? "p-4" : "p-5"}>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-lg font-extrabold tracking-tight">{card.title}</h3>
                    <span className={`font-mono text-xs ${mutedText}`}>weave: {card.weave}</span>
                  </div>
                  <p className={`mt-2 text-sm leading-relaxed ${mutedText}`}>
                    {zh ? card.descZh : card.descEn}
                  </p>
                  <div className={`mt-4 border-t ${dark ? "border-[#2E313D]" : "border-[#E4E4E7]"} pt-2.5 font-mono text-[11px] ${mutedText}`}>
                    {card.stack}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 7. Form Elements (Zero native <select>) */}
        <section className={`border ${panelBg} p-6`}>
          <h2 className="font-mono text-lg font-extrabold">
            (05) {zh ? "表单控件与密度分段切换" : "Form Controls & Segmented Selector"}
          </h2>
          <form
            className="mt-4 grid gap-4 md:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div>
              <label htmlFor="sbp-query" className="block font-mono text-xs font-bold">
                {zh ? "仓库关键词检索" : "REPOSITORY FILTER"}
              </label>
              <input
                id="sbp-query"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={zh ? "输入 CloudLink / Rust / SVG..." : "Type CloudLink / Rust / SVG..."}
                className={`mt-1.5 min-h-11 w-full rounded-none border px-3.5 py-2.5 font-mono text-sm focus:border-[#2370E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8] ${
                  dark ? "border-[#2E313D] bg-[#101115] text-white placeholder:text-[#A1A1AA]" : "border-[#0A0A0A] bg-[#FAF9F5] text-[#0A0A0A] placeholder:text-[#52525B]"
                }`}
              />
            </div>

            <div>
              <span className="block font-mono text-xs font-bold">
                {zh ? "栅格密度（无原生 Select）" : "GRID DENSITY (SEGMENTED)"}
              </span>
              <div className={`mt-1.5 grid grid-cols-2 border ${ruleColor}`} role="group">
                {(["standard", "compact"] as const).map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setDensity(opt)}
                    className={`min-h-11 font-mono text-xs font-bold uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8] ${
                      idx > 0 ? `border-l ${ruleColor}` : ""
                    } ${
                      density === opt
                        ? dark
                          ? "bg-[#2370E8] text-white"
                          : "bg-[#0A0A0A] text-white"
                        : panelBg
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="sbp-notes" className="block font-mono text-xs font-bold">
                {zh ? "规范补充说明" : "POSTER SPECIFICATION NOTES"}
              </label>
              <textarea
                id="sbp-notes"
                rows={3}
                defaultValue="Maintain strict 0px architectural rules, 6px orthogonal weaves, and dual-mode contrast."
                className={`mt-1.5 w-full rounded-none border p-3.5 font-mono text-xs leading-relaxed focus:border-[#2370E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8] ${
                  dark ? "border-[#2E313D] bg-[#101115] text-white" : "border-[#0A0A0A] bg-[#FAF9F5] text-[#0A0A0A]"
                }`}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 md:col-span-2">
              <button
                type="button"
                role="switch"
                aria-checked={strictGrid}
                onClick={() => setStrictGrid(!strictGrid)}
                className="inline-flex min-h-11 items-center gap-3 font-mono text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8]"
              >
                <span className={`flex h-5 w-10 items-center border ${ruleColor} p-0.5 ${strictGrid ? "justify-end bg-[#2BA676]" : "justify-start"}`}>
                  <span className="h-3.5 w-3.5 bg-[#0A0A0A]" />
                </span>
                <span>{zh ? "强制 0px 网格校验" : "Enforce 0px Grid Contract"}</span>
              </button>

              <button
                type="submit"
                className="min-h-11 border border-[#0A0A0A] bg-[#2370E8] px-5 py-2.5 font-mono text-xs font-bold text-white hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2370E8]"
              >
                {submitted ? (zh ? "已应用参数" : "APPLIED") : (zh ? "应用网格配置" : "APPLY GRID CONFIG")}
              </button>
            </div>
          </form>
        </section>

        {/* 9 & 10. Badges & Progress Indicators */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className={`border ${panelBg} p-5`}>
            <h2 className="font-mono text-sm font-extrabold uppercase">
              (06) {zh ? "像素徽章与标签" : "Badges & Pixel Tags"}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs font-bold">
              <span className="bg-[#0A0A0A] px-2.5 py-1 text-white">(01) CORE</span>
              <span className="border border-[#0A0A0A] bg-[#7CC4FA] px-2.5 py-1 text-[#0A0A0A]">WEAVE: PLUS</span>
              <span className="border border-[#0A0A0A] bg-[#F3ACF0] px-2.5 py-1 text-[#0A0A0A]">WEAVE: ORCHID</span>
              <span className="border border-[#0A0A0A] bg-[#2BA676] px-2.5 py-1 text-white">XML VALID</span>
              <span className="border border-[#0A0A0A] bg-[#F5B700] px-2.5 py-1 text-[#0A0A0A]">DUAL THEME</span>
            </div>
          </div>

          <div className={`border ${panelBg} p-5`}>
            <h2 className="font-mono text-sm font-extrabold uppercase">
              (07) {zh ? "等宽进度条" : "Segmented Progress Bars"}
            </h2>
            <div className="mt-4 space-y-3 font-mono text-xs">
              <div>
                <div className="flex justify-between"><span>SVG XML Parity</span><span>100%</span></div>
                <div className={`mt-1 h-3 w-full border ${ruleColor}`}>
                  <div className="h-full w-full bg-[#2BA676]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between"><span>Responsive Breakpoints</span><span>88%</span></div>
                <div className={`mt-1 h-3 w-full border ${ruleColor}`}>
                  <div className="h-full w-[88%] bg-[#2370E8]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. Alerts (Info, Success, Warning, Error) */}
        <section className="space-y-3">
          <h2 className="font-mono text-lg font-extrabold">(08) {zh ? "语义提示条" : "System Alerts"}</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {[
              { code: "INFO", color: "border-l-[#2370E8]", textZh: "所有 SVG 卡片均可通过 6px CSS 正交纹理无缝替代。", textEn: "All SVG weave bands translate directly to 6px CSS orthogonal patterns." },
              { code: "PASS", color: "border-l-[#2BA676]", textZh: "浅色与深色文本对比度已满足 WCAG AA+ 标准。", textEn: "Light and Dark surface text pairs pass WCAG AA+ contrast checks." },
              { code: "WARN", color: "border-l-[#F5B700]", textZh: "编织纹理上禁止放置低于 14px 的长段落正文。", textEn: "Avoid placing long prose under 14px directly over pixel weaves." },
              { code: "ERR", color: "border-l-[#DC2626]", textZh: "检测到圆角类 rounded-lg：请替换为 rounded-none。", textEn: "Violation: rounded-lg detected — replace with rounded-none." },
            ].map((alert) => (
              <div key={alert.code} className={`border ${panelBg} border-l-4 ${alert.color} p-4 font-mono text-xs`}>
                <span className="font-extrabold">[{alert.code}]</span>{" "}
                <span className={mutedText}>{zh ? alert.textZh : alert.textEn}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 12. Data Table */}
        <section className={`border ${panelBg} overflow-x-auto`}>
          <div className={`border-b ${ruleColor} px-5 py-3 font-mono text-sm font-extrabold`}>
            (09) {zh ? "规范约束矩阵" : "Specification Contract Matrix"}
          </div>
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className={`border-b ${ruleColor} ${dark ? "bg-[#101115]" : "bg-[#FAF9F5]"}`}>
                <th className="px-4 py-3">TOKEN</th>
                <th className="px-4 py-3">VALUE</th>
                <th className="px-4 py-3">{zh ? "用途" : "SCOPE"}</th>
                <th className="px-4 py-3">STATE</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${dark ? "divide-[#2E313D]" : "divide-[#E4E4E7]"}`}>
              {MATRIX_ROWS.map((row) => (
                <tr key={row.token}>
                  <td className="px-4 py-3 font-bold">{row.token}</td>
                  <td className="px-4 py-3">{row.spec}</td>
                  <td className={`px-4 py-3 ${mutedText}`}>{zh ? row.usageZh : row.usageEn}</td>
                  <td className="px-4 py-3 font-bold text-[#2BA676]">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* 13 & 14. Blockquote & Divider */}
        <div className={`border-t-2 border-dashed ${ruleColor}`} />
        <blockquote className={`border ${panelBg} border-l-4 border-l-[#2370E8] p-6 ${hardShadow}`}>
          <p className="font-mono text-base font-bold">
            {zh
              ? "“0px 直角网格建立秩序，6px 正交像素编织赋予手工温度，硬偏移阴影定格包豪斯张力。”"
              : "\"0px architectural grids establish order; 6px orthogonal weaves add craft; hard offset shadows lock in Bauhaus tension.\""}
          </p>
          <footer className={`mt-2 font-mono text-xs ${mutedText}`}>
            — SWISS-BAUHAUS PIXEL SPEC · ADAPTED FROM GITSKINS
          </footer>
        </blockquote>

        {/* 15. Do / Don't Rules Summary */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className={`border ${panelBg} p-5`}>
            <h2 className="font-mono text-sm font-extrabold text-[#2BA676]">DO // {zh ? "推荐做法" : "REQUIRED PATTERNS"}</h2>
            <ul className={`mt-3 space-y-2 text-xs leading-relaxed ${mutedText}`}>
              <li>• {zh ? "全站保持 rounded-none 与 1px 网格边框" : "Keep rounded-none and 1px architectural rules everywhere"}</li>
              <li>• {zh ? "仅在 Hero 色块和卡片顶带使用 6px 正交编织" : "Confine 6px orthogonal weaves to hero swatches and card bands"}</li>
              <li>• {zh ? "保留 Light #FAF9F5 与 Dark #101115 双主题" : "Provide Light #FAF9F5 and Dark #101115 parity"}</li>
            </ul>
          </div>
          <div className={`border ${panelBg} p-5`}>
            <h2 className="font-mono text-sm font-extrabold text-[#DC2626]">DON&apos;T // {zh ? "禁止事项" : "FORBIDDEN"}</h2>
            <ul className={`mt-3 space-y-2 text-xs leading-relaxed ${mutedText}`}>
              <li>• {zh ? "禁止 rounded-md/lg/full 与胶囊按钮" : "No rounded-md, rounded-lg, or pill radii"}</li>
              <li>• {zh ? "禁止模糊阴影 shadow-lg 与 backdrop-blur" : "No blurred shadows or glassmorphic blur"}</li>
              <li>• {zh ? "禁止线性渐变替代正交像素编织纹" : "No smooth gradients in place of orthogonal weaves"}</li>
            </ul>
          </div>
        </section>
      </main>

      {/* 16. Footer */}
      <footer className={`border-t ${ruleColor} px-4 py-6 font-mono text-xs ${mutedText} sm:px-8`}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <span>STYLEKIT // SWISS-BAUHAUS-PIXEL SHOWCASE</span>
          <Link href="/styles/swiss-bauhaus-pixel" className="font-bold underline underline-offset-4">
            {zh ? "返回风格文档" : "Back to Style Docs"}
          </Link>
        </div>
      </footer>
    </div>
  );
}

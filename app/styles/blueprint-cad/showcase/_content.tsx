"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";

type MediaMode = "vellum" | "prussian";

const CAD_SWATCHES = [
  { id: "canvas", name: "Sheet Ground", nameZh: "图纸底色", vellum: "#F4F7FB", prussian: "#0A1E38" },
  { id: "ink", name: "Drafting Ink", nameZh: "制图主墨", vellum: "#0E2A4D", prussian: "#EAF4FF" },
  { id: "accent", name: "Dimension Blue", nameZh: "标注主蓝", vellum: "#1D5BB8", prussian: "#38BDF8" },
  { id: "grid", name: "Major Grid", nameZh: "主坐标格", vellum: "#C6D8ED", prussian: "#1B4272" },
  { id: "status", name: "Datum Teal", nameZh: "基准青绿", vellum: "#0F766E", prussian: "#2DD4BF" },
];

const SCHEMATIC_SHEETS = [
  {
    dwg: "DWG-01",
    tag: "AGENT GUARDRAIL",
    title: "CloudLink",
    descZh: "本地基础设施开关板与 SSH/云端指令审批护栏。",
    descEn: "Local infra switchboard & deterministic SSH/cloud policy guardrail.",
    bom: "RUST · TAURI V2 · REACT 19 · REV 0.6",
    zone: "ZONE A-B",
    kind: "kernel",
  },
  {
    dwg: "DWG-02",
    tag: "DESKTOP COMPANION",
    title: "OpenPet",
    descZh: "常驻桌面数字伴侣，支持本地 Obsidian 记忆库与 MCP 工具。",
    descEn: "Resident desktop companion with local memory graphs & MCP packs.",
    bom: "TYPESCRIPT · ELECTRON · VUE 3 · MCP",
    zone: "ZONE B-C",
    kind: "companion",
  },
  {
    dwg: "DWG-03",
    tag: "PROFILE STUDIO",
    title: "GitSkins",
    descZh: "双介质工程图纸与像素海报组件库，面向 AI 编程代理。",
    descEn: "Dual-media drafting & poster design system built for coding agents.",
    bom: "TYPESCRIPT · NEXT 16 · SVG · MIT",
    zone: "ZONE C-D",
    kind: "studio",
  },
  {
    dwg: "DWG-04",
    tag: "3D CIRCUIT LAB",
    title: "Virtual",
    descZh: "离线三维电工电子仿真工作台，内置实时 ngspice 求解器。",
    descEn: "Offline 3D electrical circuit simulator powered by Three.js & ngspice.",
    bom: "THREE.JS · NGSPICE · ELECTRON",
    zone: "ZONE D-A",
    kind: "circuit",
  },
];

const CHAMFER_STYLE: CSSProperties = {
  clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)",
};
const PORTRAIT_PALETTE: Record<string, string> = {
  K: "#4A1226",
  P: "#F49AC1",
  L: "#FBD8E6",
  R: "#D2263A",
  W: "#FBEDE7",
  D: "#FFFFFF",
};

/** 20x20 pixel portrait of subject 02: pink hair, red horns, red eyes, white pilot suit. */
const PORTRAIT_ROWS = [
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

const PORTRAIT_RECTS = PORTRAIT_ROWS.flatMap((row, y) => {
  const rects: Array<{ x: number; y: number; width: number; fill: string }> = [];
  let x = 0;
  while (x < row.length) {
    const fill = PORTRAIT_PALETTE[row[x]];
    let width = 1;
    while (x + width < row.length && row[x + width] === row[x]) width += 1;
    if (fill) rects.push({ x, y, width, fill });
    x += width;
  }
  return rects;
});


export default function BlueprintCadShowcase() {
  const { locale } = useI18n();
  const zh = locale === "zh";

  const [media, setMedia] = useState<MediaMode>("vellum");
  const [activeZone, setActiveZone] = useState<"ALL" | "ZONE A-B" | "ZONE C-D">("ALL");
  const [orbitActive, setOrbitActive] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);
  const [dwgFilter, setDwgFilter] = useState("");
  const [projection, setProjection] = useState<"ORTHO" | "ISO">("ORTHO");
  const [savedNotice, setSavedNotice] = useState(false);

  const prussian = media === "prussian";

  const gridBackground: CSSProperties = prussian
    ? {
        backgroundColor: "#0A1E38",
        backgroundImage:
          "linear-gradient(to right, #112D52 1px, transparent 1px), linear-gradient(to bottom, #112D52 1px, transparent 1px), linear-gradient(to right, #1B4272 1px, transparent 1px), linear-gradient(to bottom, #1B4272 1px, transparent 1px)",
        backgroundSize: "12px 12px, 12px 12px, 48px 48px, 48px 48px",
      }
    : {
        backgroundColor: "#F4F7FB",
        backgroundImage:
          "linear-gradient(to right, #E3ECF6 1px, transparent 1px), linear-gradient(to bottom, #E3ECF6 1px, transparent 1px), linear-gradient(to right, #C6D8ED 1px, transparent 1px), linear-gradient(to bottom, #C6D8ED 1px, transparent 1px)",
        backgroundSize: "12px 12px, 12px 12px, 48px 48px, 48px 48px",
      };

  const outerRule = prussian ? "border-[#5EA8F0]" : "border-[#0E2A4D]";
  const innerRule = prussian ? "border-[#28558A]" : "border-[#94B3D8]";
  const sheetBg = prussian ? "bg-[#0A1E38]/95 text-[#EAF4FF]" : "bg-[#F4F7FB]/95 text-[#0E2A4D]";
  const insetBg = prussian ? "bg-[#0E2747]" : "bg-[#EDF3FA]";
  const mutedText = prussian ? "text-[#9DC2EA]" : "text-[#355377]";
  const accentText = prussian ? "text-[#38BDF8]" : "text-[#1D5BB8]";

  const visibleSheets = SCHEMATIC_SHEETS.filter((s) => {
    const zoneMatch =
      activeZone === "ALL" ||
      (activeZone === "ZONE A-B" && (s.zone === "ZONE A-B" || s.zone === "ZONE B-C")) ||
      (activeZone === "ZONE C-D" && (s.zone === "ZONE C-D" || s.zone === "ZONE D-A"));
    const q = dwgFilter.trim().toLowerCase();
    const queryMatch =
      !q ||
      s.dwg.toLowerCase().includes(q) ||
      s.title.toLowerCase().includes(q) ||
      s.bom.toLowerCase().includes(q);
    return zoneMatch && queryMatch;
  });

  async function copyHex(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // Ignore clipboard permission errors
    }
    setCopied(hex);
    window.setTimeout(() => setCopied(null), 1400);
  }

  return (
    <div className="min-h-screen transition-colors duration-150" style={gridBackground}>
      {/* 1. Revision Header Bar */}
      <header className={`sticky top-0 z-30 border-b ${outerRule} ${prussian ? "bg-[#0A1E38]/95 text-[#EAF4FF]" : "bg-[#F4F7FB]/95 text-[#0E2A4D]"}`}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <div className="flex items-center gap-3 font-mono text-xs">
            <Link
              href="/styles/blueprint-cad"
              className={`inline-flex min-h-11 items-center gap-2 border ${outerRule} px-3 py-1.5 font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BB8]`}
            >
              <span className={accentText}>DWG NO.</span>
              <span>CAD-02</span>
            </Link>
            <span className={`hidden sm:inline ${mutedText}`}>REV 2026.11 · SCALE 1:1 · PROJ: {projection}</span>
          </div>

          <div className={`inline-flex border ${outerRule}`} role="group" aria-label={zh ? "图纸介质切换" : "Drafting sheet media"}>
            <button
              type="button"
              onClick={() => setMedia("vellum")}
              className={`min-h-11 px-3 font-mono text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BB8] ${
                !prussian ? "bg-[#0E2A4D] text-[#F4F7FB]" : "text-[#9DC2EA] hover:text-white"
              }`}
            >
              VELLUM LIGHT
            </button>
            <button
              type="button"
              onClick={() => setMedia("prussian")}
              className={`min-h-11 border-l ${outerRule} px-3 font-mono text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                prussian ? "bg-[#38BDF8] text-[#07162A]" : "text-[#355377] hover:text-[#0E2A4D]"
              }`}
            >
              PRUSSIAN DARK
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-8 sm:py-12">
        {/* 2. Hero Drafting Sheet */}
        <section className={`border ${outerRule} ${sheetBg} p-2`}>
          <div className={`border ${innerRule}`}>
            <div className={`flex flex-wrap items-center justify-between gap-2 border-b ${innerRule} px-4 py-2 font-mono text-[11px] ${mutedText}`}>
              <span>ZONE: A · B · C · D</span>
              <span>TOLERANCE: 0PX CHAMFER</span>
              <span className={prussian ? "text-[#2DD4BF]" : "text-[#0F766E]"}>STATUS: VERIFIED</span>
            </div>

            <div className="grid md:grid-cols-[1.5fr_1fr]">
              <div className={`border-b border-dashed ${innerRule} p-6 sm:p-8 md:border-b-0 md:border-r`}>
                <p className={`font-mono text-xs font-bold tracking-widest ${accentText}`}>
                  SPECIFICATION // ARCHITECTURAL DRAFTING
                </p>
                <h1 className="mt-3 font-mono text-4xl font-extrabold leading-[0.95] tracking-tight text-balance sm:text-6xl">
                  BLUEPRINT CAD
                </h1>
                <p className={`mt-4 max-w-xl text-sm leading-relaxed sm:text-base ${mutedText}`}>
                  {zh
                    ? "建筑硫酸纸（#F4F7FB）与普鲁士蓝图（#0A1E38）双介质制图系统，通过 12px/48px 坐标网格、45° 倒角标签与标准 CAD 图签栏精确组织工程界面。"
                    : "Dual-media drafting system pairing Architectural Vellum (#F4F7FB) and Prussian Blueprint (#0A1E38) with 12px/48px coordinate grids, 45-degree chamfered tags, and calibrated CAD title blocks."}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="#schematics"
                    style={CHAMFER_STYLE}
                    className={`inline-flex min-h-11 items-center gap-2 px-4 py-2.5 font-mono text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BB8] ${
                      prussian ? "bg-[#38BDF8] text-[#07162A] hover:bg-[#60A5FA]" : "bg-[#0E2A4D] text-[#F4F7FB] hover:bg-[#1D5BB8]"
                    }`}
                  >
                    <span>[01]</span>
                    <span>{zh ? "查看原理图纸" : "INSPECT SCHEMATICS"}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setOrbitActive(!orbitActive)}
                    className={`min-h-11 border ${outerRule} px-4 py-2.5 font-mono text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BB8]`}
                  >
                    {orbitActive ? (zh ? "暂停准星扫掠" : "PAUSE RETICLE") : (zh ? "启动准星扫掠" : "RESUME RETICLE")}
                  </button>
                </div>
              </div>

              <div className={`flex flex-col items-center justify-center p-6 ${insetBg}`}>
                <svg
                  viewBox="0 0 240 210"
                  className={`h-auto w-full max-w-[260px] ${prussian ? "text-[#9CC7F5]" : "text-[#3E6FA8]"}`}
                  role="img"
                  aria-label="Pixel portrait of subject 02 framed by drafting dimension rails"
                >
                  <g stroke="currentColor" strokeWidth="0.9">
                    <line x1="40" y1="14" x2="200" y2="14" />
                    <line x1="40" y1="9" x2="40" y2="19" />
                    <line x1="200" y1="9" x2="200" y2="19" />
                    <line x1="14" y1="40" x2="14" y2="180" />
                    <line x1="9" y1="40" x2="19" y2="40" />
                    <line x1="9" y1="180" x2="19" y2="180" />
                  </g>
                  <text x="120" y="8" textAnchor="middle" fontSize="8" letterSpacing="0.12em" fill="currentColor" className="font-mono">
                    SHEET 846 PX
                  </text>
                  <text x="8" y="110" textAnchor="middle" fontSize="8" letterSpacing="0.12em" fill="currentColor" transform="rotate(-90 8 110)" className="font-mono">
                    HEIGHT 512
                  </text>
                  <circle
                    cx="120"
                    cy="110"
                    r="86"
                    fill="none"
                    stroke={prussian ? "#28558A" : "#94B3D8"}
                    strokeWidth="0.9"
                    strokeDasharray="2 6"
                    className={orbitActive ? "animate-spin motion-reduce:animate-none" : ""}
                    style={{ transformOrigin: "120px 110px", animationDuration: "48s" }}
                  />
                  <g transform="translate(60 50) scale(6)">
                    <rect width="20" height="20" fill={prussian ? "#0A1E38" : "#F4F7FB"} />
                    {PORTRAIT_RECTS.map((rect) => (
                      <rect
                        key={`${rect.x}-${rect.y}`}
                        x={rect.x}
                        y={rect.y}
                        width={rect.width}
                        height={1}
                        fill={rect.fill}
                      />
                    ))}
                  </g>
                  <rect
                    x="60"
                    y="50"
                    width="120"
                    height="120"
                    fill="none"
                    stroke={prussian ? "#EAF4FF" : "#0E2A4D"}
                    strokeWidth="1.4"
                  />
                  <g stroke={prussian ? "#38BDF8" : "#1D5BB8"} strokeWidth="0.9">
                    <line x1="90" y1="50" x2="64" y2="36" />
                    <line x1="64" y1="36" x2="50" y2="36" />
                  </g>
                  <text x="48" y="33" textAnchor="end" fontSize="8" letterSpacing="0.1em" fill="currentColor" className="font-mono">
                    HORN 02
                  </text>
                </svg>
                <p className={`mt-1 font-mono text-[11px] font-bold ${accentText}`}>
                  {zh ? "正立面 · 02 号对象" : "FRONT ELEVATION · SUBJECT 02"}
                </p>
              </div>
            </div>

            {/* 4-cell CAD Title Block */}
            <div className={`grid grid-cols-2 border-t ${outerRule} font-mono text-xs md:grid-cols-4`}>
              {[
                { k: "DRAWN BY", v: "CAD STUDIO" },
                { k: "GRID UNIT", v: "12 / 48 PX" },
                { k: "CHAMFER", v: "45 DEGREE" },
                { k: "MEDIA", v: prussian ? "PRUSSIAN NAVY" : "VELLUM SHEET" },
              ].map((cell, i) => (
                <div key={cell.k} className={`p-3.5 ${i < 3 ? `border-b md:border-b-0 md:border-r ${innerRule}` : ""} ${i % 2 === 0 ? `border-r ${innerRule}` : ""}`}>
                  <span className={`block text-[10px] ${mutedText}`}>{cell.k}</span>
                  <strong className="mt-1 block font-bold">{cell.v}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Color Palette */}
        <section className={`border ${outerRule} ${sheetBg} p-5`}>
          <h2 className="font-mono text-sm font-extrabold uppercase tracking-wider">
            SEC. 01 // {zh ? "双介质制图色阶（点击复制）" : "DUAL-MEDIA DRAFTING PALETTE"}
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {CAD_SWATCHES.map((s) => {
              const hex = prussian ? s.prussian : s.vellum;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => copyHex(hex)}
                  className={`border ${innerRule} ${insetBg} text-left transition-colors hover:border-[#1D5BB8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BB8]`}
                >
                  <span className={`block h-12 w-full border-b ${innerRule}`} style={{ backgroundColor: hex }} />
                  <span className="block p-2.5 font-mono text-xs">
                    <strong className="block">{copied === hex ? "COPIED" : hex}</strong>
                    <span className={`text-[11px] ${mutedText}`}>{zh ? s.nameZh : s.name}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. Typography */}
        <section className={`border ${outerRule} ${sheetBg} p-5`}>
          <h2 className="font-mono text-sm font-extrabold uppercase tracking-wider">
            SEC. 02 // {zh ? "制图字体与标注层级" : "DRAFTING TYPOGRAPHY"}
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className={`border ${innerRule} p-4`}>
              <p className={`font-mono text-[10px] ${accentText}`}>TITLE // MONO 800</p>
              <p className="mt-2 font-mono text-2xl font-extrabold">DWG-GH-01</p>
            </div>
            <div className={`border ${innerRule} p-4`}>
              <p className={`font-mono text-[10px] ${accentText}`}>MODULE // SANS 800</p>
              <p className="mt-2 font-sans text-xl font-extrabold">
                {zh ? "系统架构原理图纸" : "Systems Architecture Sheet"}
              </p>
            </div>
            <div className={`border ${innerRule} p-4`}>
              <p className={`font-mono text-[10px] ${accentText}`}>BOM // TABULAR MONO</p>
              <p className="mt-2 font-mono text-xs tabular-nums">12.00mm · SCALE 1:1 · ISO-A4</p>
            </div>
          </div>
        </section>

        {/* 5. Buttons */}
        <section className={`border ${outerRule} ${sheetBg} p-5`}>
          <h2 className="font-mono text-sm font-extrabold uppercase tracking-wider">
            SEC. 03 // {zh ? "45° 倒角命令按钮" : "CHAMFERED CAD BUTTONS"}
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" style={CHAMFER_STYLE} className="min-h-11 bg-[#0E2A4D] px-4 py-2.5 font-mono text-xs font-bold text-[#F4F7FB] hover:bg-[#1D5BB8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BB8]">
              [01] PRIMARY DWG
            </button>
            <button type="button" style={CHAMFER_STYLE} className="min-h-11 bg-[#1D5BB8] px-4 py-2.5 font-mono text-xs font-bold text-white hover:bg-[#0284C7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BB8]">
              [02] COBALT TAG
            </button>
            <button type="button" className={`min-h-11 border ${outerRule} px-4 py-2.5 font-mono text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BB8]`}>
              [03] ORTHO OUTLINE
            </button>
            <button type="button" className="min-h-11 border border-[#0F766E] bg-[#0F766E] px-4 py-2.5 font-mono text-xs font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]">
              [04] VERIFIED PASS
            </button>
            <button type="button" disabled className={`min-h-11 cursor-not-allowed border ${innerRule} px-4 py-2.5 font-mono text-xs opacity-50`}>
              [05] LOCKED
            </button>
          </div>
        </section>

        {/* 6 & 8. Schematic Cards & Zone Tabs */}
        <section id="schematics" className="space-y-4">
          <div className={`flex flex-wrap items-center justify-between gap-3 border ${outerRule} ${sheetBg} px-4 py-3`}>
            <h2 className="font-mono text-sm font-extrabold uppercase">
              SEC. A-A // {zh ? "原理图纸卡片" : "PROJECT SCHEMATIC SHEETS"}
            </h2>
            <div className={`inline-flex border ${outerRule}`} role="tablist">
              {(["ALL", "ZONE A-B", "ZONE C-D"] as const).map((z, idx) => (
                <button
                  key={z}
                  type="button"
                  role="tab"
                  aria-selected={activeZone === z}
                  onClick={() => setActiveZone(z)}
                  className={`min-h-11 px-3 font-mono text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BB8] ${
                    idx > 0 ? `border-l ${outerRule}` : ""
                  } ${activeZone === z ? (prussian ? "bg-[#38BDF8] text-[#07162A]" : "bg-[#0E2A4D] text-[#F4F7FB]") : ""}`}
                >
                  {z}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {visibleSheets.map((item) => (
              <article key={item.dwg} className={`border ${outerRule} ${sheetBg} p-1.5`}>
                <div className={`border ${innerRule} p-4`}>
                  <div className={`flex items-center justify-between border-b ${innerRule} pb-2.5`}>
                    <span
                      style={CHAMFER_STYLE}
                      className={`px-2.5 py-1 font-mono text-[10px] font-bold ${
                        prussian ? "bg-[#38BDF8] text-[#07162A]" : "bg-[#0E2A4D] text-[#F4F7FB]"
                      }`}
                    >
                      {item.dwg} · {item.tag}
                    </span>
                    <span className={`font-mono text-[11px] font-semibold ${accentText}`}>{item.zone}</span>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-extrabold tracking-tight">{item.title}</h3>
                      <p className={`mt-1.5 text-sm leading-relaxed ${mutedText}`}>
                        {zh ? item.descZh : item.descEn}
                      </p>
                    </div>
                    <div className={`flex h-16 w-20 shrink-0 items-center justify-center border ${innerRule} ${insetBg}`}>
                      <svg width="48" height="40" viewBox="0 0 48 40" aria-hidden="true">
                        <rect x="4" y="6" width="18" height="18" fill="none" stroke={prussian ? "#EAF4FF" : "#0E2A4D"} strokeWidth="1.4" />
                        <circle cx="32" cy="24" r="10" fill="none" stroke={prussian ? "#38BDF8" : "#1D5BB8"} strokeWidth="1.4" />
                        <line x1="2" y1="36" x2="46" y2="36" stroke={prussian ? "#28558A" : "#94B3D8"} strokeDasharray="2 2" />
                      </svg>
                    </div>
                  </div>
                  <div className={`mt-4 border-t border-dashed ${innerRule} pt-2.5 font-mono text-[11px] ${mutedText}`}>
                    BOM: {item.bom}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 7. Form Controls (No native select) */}
        <section className={`border ${outerRule} ${sheetBg} p-5`}>
          <h2 className="font-mono text-sm font-extrabold uppercase">
            SEC. 04 // {zh ? "参数输入与投影模式选择" : "DATUM INPUT & PROJECTION SWITCH"}
          </h2>
          <form
            className="mt-4 grid gap-4 md:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              setSavedNotice(true);
            }}
          >
            <div>
              <label htmlFor="cad-filter" className="block font-mono text-xs font-bold">
                {zh ? "按图号或 BOM 检索" : "FILTER BY DWG OR BOM"}
              </label>
              <input
                id="cad-filter"
                type="text"
                value={dwgFilter}
                onChange={(e) => setDwgFilter(e.target.value)}
                placeholder="DWG-01, Rust, Three.js..."
                className={`mt-1.5 min-h-11 w-full rounded-none border ${outerRule} ${insetBg} px-3.5 py-2.5 font-mono text-sm focus:border-[#1D5BB8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BB8]`}
              />
            </div>

            <div>
              <span className="block font-mono text-xs font-bold">
                {zh ? "投影模式（分段按钮）" : "PROJECTION MODE"}
              </span>
              <div className={`mt-1.5 grid grid-cols-2 border ${outerRule}`}>
                {(["ORTHO", "ISO"] as const).map((p, idx) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setProjection(p)}
                    className={`min-h-11 font-mono text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BB8] ${
                      idx > 0 ? `border-l ${outerRule}` : ""
                    } ${projection === p ? (prussian ? "bg-[#38BDF8] text-[#07162A]" : "bg-[#0E2A4D] text-[#F4F7FB]") : ""}`}
                  >
                    PROJ: {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="cad-notes" className="block font-mono text-xs font-bold">
                {zh ? "工程修订备注" : "REVISION ANNOTATION"}
              </label>
              <textarea
                id="cad-notes"
                rows={2}
                defaultValue="Verify 12px/48px coordinate alignment and >= 4.5:1 label contrast across both drafting sheets."
                className={`mt-1.5 w-full rounded-none border ${outerRule} ${insetBg} p-3 font-mono text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BB8]`}
              />
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button type="submit" style={CHAMFER_STYLE} className="min-h-11 bg-[#1D5BB8] px-5 py-2.5 font-mono text-xs font-bold text-white hover:bg-[#0284C7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5BB8]">
                {savedNotice ? (zh ? "修订已记录" : "REVISION LOGGED") : (zh ? "提交修订单" : "COMMIT REVISION")}
              </button>
            </div>
          </form>
        </section>

        {/* 9 & 10. Badges & Progress */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className={`border ${outerRule} ${sheetBg} p-5`}>
            <h2 className="font-mono text-sm font-extrabold uppercase">SEC. 05 // CAD TAGS</h2>
            <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs font-bold">
              <span style={CHAMFER_STYLE} className="bg-[#0E2A4D] px-3 py-1 text-[#F4F7FB]">DWG-01</span>
              <span style={CHAMFER_STYLE} className="bg-[#1D5BB8] px-3 py-1 text-white">SCALE 1:1</span>
              <span className={`border ${outerRule} px-2.5 py-1`}>ORTHO</span>
              <span className="border border-[#0F766E] px-2.5 py-1 text-[#0F766E]">TOLERANCE 0PX</span>
            </div>
          </div>

          <div className={`border ${outerRule} ${sheetBg} p-5`}>
            <h2 className="font-mono text-sm font-extrabold uppercase">SEC. 06 // CALIBRATION</h2>
            <div className="mt-3 space-y-3 font-mono text-xs">
              <div>
                <div className="flex justify-between"><span>AXIS ALIGNMENT</span><span>100%</span></div>
                <div className={`mt-1 h-2.5 w-full border ${innerRule}`}>
                  <div className="h-full w-full bg-[#1D5BB8]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between"><span>MEDIA CONTRAST</span><span>94%</span></div>
                <div className={`mt-1 h-2.5 w-full border ${innerRule}`}>
                  <div className="h-full w-[94%] bg-[#0F766E]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. Alerts */}
        <section className="grid gap-3 md:grid-cols-2">
          {[
            { code: "NOTE 01", zhText: "硫酸纸与普鲁士蓝图共用同一套坐标比例。", enText: "Vellum and Prussian media share identical coordinate proportions." },
            { code: "PASS", zhText: "所有线框图右侧保留 16px 安全边距防止文本重叠。", enText: "16px clearance separates wireframe insets from summary text." },
            { code: "WARN", zhText: "窄屏设备自动将 4 栏 CAD 图签折叠为 2x2。", enText: "Narrow viewports automatically fold 4-cell title blocks into 2x2." },
            { code: "FAULT", zhText: "检测到 backdrop-blur：工程图纸不允许虚化背景。", enText: "Fault: backdrop-blur is prohibited on CAD drafting sheets." },
          ].map((a) => (
            <div key={a.code} className={`border ${outerRule} ${sheetBg} p-3.5 font-mono text-xs`}>
              <span className={`font-extrabold ${accentText}`}>[{a.code}]</span>{" "}
              <span className={mutedText}>{zh ? a.zhText : a.enText}</span>
            </div>
          ))}
        </section>

        {/* 12. Specification Table */}
        <section className={`border ${outerRule} ${sheetBg} overflow-x-auto`}>
          <div className={`border-b ${innerRule} px-4 py-3 font-mono text-xs font-extrabold uppercase`}>
            SEC. 07 // {zh ? "制图参数规格表" : "DRAFTING SPECIFICATION TABLE"}
          </div>
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className={`border-b ${innerRule} ${insetBg}`}>
                <th className="px-4 py-2.5">PARAMETER</th>
                <th className="px-4 py-2.5">VELLUM LIGHT</th>
                <th className="px-4 py-2.5">PRUSSIAN DARK</th>
                <th className="px-4 py-2.5">RULE</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${prussian ? "divide-[#28558A]" : "divide-[#D4E1F0]"}`}>
              <tr><td className="px-4 py-2.5 font-bold">Canvas</td><td className="px-4 py-2.5">#F4F7FB</td><td className="px-4 py-2.5">#0A1E38</td><td className="px-4 py-2.5">12/48px Grid</td></tr>
              <tr><td className="px-4 py-2.5 font-bold">Primary Ink</td><td className="px-4 py-2.5">#0E2A4D</td><td className="px-4 py-2.5">#EAF4FF</td><td className="px-4 py-2.5">AA+ Contrast</td></tr>
              <tr><td className="px-4 py-2.5 font-bold">Tag Chamfer</td><td className="px-4 py-2.5">8px 45°</td><td className="px-4 py-2.5">8px 45°</td><td className="px-4 py-2.5">Zero Radius</td></tr>
            </tbody>
          </table>
        </section>

        {/* 13 & 14. Divider & Blockquote */}
        <div className={`border-t border-dashed ${innerRule}`} />
        <blockquote className={`border ${outerRule} ${sheetBg} p-5 font-mono text-sm`}>
          <p>
            {zh
              ? "“每一条标注线都对应真实尺寸，每一张图纸都能在硫酸纸与普鲁士蓝之间无缝转换。”"
              : "\"Every dimension line carries measurable truth; every drafting sheet transfers seamlessly between vellum and Prussian blue.\""}
          </p>
        </blockquote>

        {/* 15. Do / Don't */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className={`border ${outerRule} ${sheetBg} p-5 font-mono text-xs`}>
            <h2 className="font-extrabold text-[#0F766E]">DO // {zh ? "制图规范" : "DRAFTING RULES"}</h2>
            <ul className={`mt-2.5 space-y-1.5 ${mutedText}`}>
              <li>• {zh ? "使用 12px/48px 双精度坐标网格" : "Layer 12px minor and 48px major grids"}</li>
              <li>• {zh ? "使用外实内细双层图框与 45° 倒角标签" : "Use nested frame borders and 45-degree chamfered tags"}</li>
            </ul>
          </div>
          <div className={`border ${outerRule} ${sheetBg} p-5 font-mono text-xs`}>
            <h2 className="font-extrabold text-[#DC2626]">DON&apos;T // {zh ? "禁止项" : "PROHIBITED"}</h2>
            <ul className={`mt-2.5 space-y-1.5 ${mutedText}`}>
              <li>• {zh ? "禁止使用毛玻璃 backdrop-blur 与圆角胶囊" : "No backdrop-blur or rounded-full pills"}</li>
              <li>• {zh ? "禁止引入粉紫渐变或霓虹光晕" : "No neon bloom or pink gradients"}</li>
            </ul>
          </div>
        </section>
      </main>

      {/* 16. Footer */}
      <footer className={`border-t ${outerRule} ${sheetBg} px-4 py-5 font-mono text-xs ${mutedText} sm:px-8`}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <span>STYLEKIT // ARCHITECTURAL BLUEPRINT CAD</span>
          <Link href="/styles/blueprint-cad" className="font-bold underline underline-offset-4">
            {zh ? "返回风格文档" : "Back to Style Docs"}
          </Link>
        </div>
      </footer>
    </div>
  );
}

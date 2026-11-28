"use client";

import { useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";

type PressMode = "archival" | "obsidian";

const PRINT_INKS = [
  { id: "paper", name: "Archival Paper", nameZh: "典藏暖宣纸", light: "#F7F3EA", dark: "#131210" },
  { id: "ink", name: "Press Ink", nameZh: "刊印墨黑", light: "#141311", dark: "#F0EBE1" },
  { id: "vermilion", name: "Vermilion Stamp", nameZh: "朱红印墨", light: "#C93B2B", dark: "#E45847" },
  { id: "cobalt", name: "Prussian Cobalt", nameZh: "群青印刷蓝", light: "#1F4E79", dark: "#6EA8E5" },
  { id: "forest", name: "Folio Forest", nameZh: "森绿墨条", light: "#2D6A4F", dark: "#52B788" },
  { id: "ochre", name: "Archival Ochre", nameZh: "赭石金墨", light: "#B07D2B", dark: "#E3B25B" },
];

const PLATES = [
  {
    roman: "I",
    plate: "PLATE I",
    category: "AGENT GUARDRAIL",
    title: "CloudLink",
    descZh: "本地基础设施开关板与指令护栏，为编程 Agent 提供确定性 SSH 与云端审批。",
    descEn: "Local infrastructure switchboard & command guardrail for AI coding agents.",
    colophon: "RUST · TAURI V2 · REACT 19 · MIT",
    inkLight: "#C93B2B",
    inkDark: "#E45847",
    folio: "systems",
  },
  {
    roman: "II",
    plate: "PLATE II",
    category: "DESKTOP COMPANION",
    title: "OpenPet",
    descZh: "常驻桌面数字伙伴，整合实时情绪反馈、本地 Obsidian 记忆与 MCP 工具。",
    descEn: "Resident desktop companion pairing live expressions with Markdown memory & MCP.",
    colophon: "TYPESCRIPT · ELECTRON · VUE 3 · MCP",
    inkLight: "#1F4E79",
    inkDark: "#6EA8E5",
    folio: "companions",
  },
  {
    roman: "III",
    plate: "PLATE III",
    category: "PROFILE STUDIO",
    title: "GitSkins",
    descZh: "面向开源维护者的深浅双主题出版级模板库，一键生成规范化界面。",
    descEn: "Archival and press-ready dual-theme UI systems built for open-source maintainers.",
    colophon: "TYPESCRIPT · NEXT 16 · SVG · MIT",
    inkLight: "#2D6A4F",
    inkDark: "#52B788",
    folio: "systems",
  },
  {
    roman: "IV",
    plate: "PLATE IV",
    category: "3D CIRCUIT LAB",
    title: "Virtual",
    descZh: "离线三维电工电子实验台，基于 Three.js 与真实 ngspice 电路仿真内核。",
    descEn: "Offline 3D electrical laboratory driven by Electron, Three.js, and ngspice.",
    colophon: "THREE.JS · NGSPICE · ELECTRON",
    inkLight: "#B07D2B",
    inkDark: "#E3B25B",
    folio: "companions",
  },
];

const COLOPHON_LEDGER = [
  { k: "EDITION", v: "VOL. IV · NO. 12 · 2026" },
  { k: "MEDIA", v: "ARCHIVAL #F7F3EA / OBSIDIAN #131210" },
  { k: "TYPEFACE", v: "GEORGIA SERIF + JETBRAINS MONO" },
  { k: "MASTHEAD", v: "2.5PX HEAVY + 1PX HAIRLINE" },
  { k: "PLATES", v: "I — IV (3PX INK TOP BAR)" },
  { k: "LICENSE", v: "OPEN-SOURCE MONOGRAPH SPEC" },
];

export default function EditorialZineShowcase() {
  const { locale } = useI18n();
  const zh = locale === "zh";

  const [press, setPress] = useState<PressMode>("archival");
  const [folioFilter, setFolioFilter] = useState<"all" | "systems" | "companions">("all");
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [editionFormat, setEditionFormat] = useState<"broadsheet" | "monograph">("broadsheet");
  const [savedIssue, setSavedIssue] = useState(false);

  const obsidian = press === "obsidian";
  const pageClass = obsidian ? "bg-[#131210] text-[#F0EBE1]" : "bg-[#F7F3EA] text-[#141311]";
  const cardClass = obsidian ? "bg-[#191714] border-[#33302B]" : "bg-[#FBF8F1] border-[#D9D1C1]";
  const strongRule = obsidian ? "border-[#4A453D]" : "border-[#141311]";
  const softRule = obsidian ? "border-[#33302B]" : "border-[#D9D1C1]";
  const mutedText = obsidian ? "text-[#C2BBB0]" : "text-[#59544B]";
  const vermilion = obsidian ? "text-[#E45847]" : "text-[#C93B2B]";

  const visiblePlates = PLATES.filter((p) => {
    const tabOk = folioFilter === "all" || p.folio === folioFilter;
    const q = searchTerm.trim().toLowerCase();
    const queryOk =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.plate.toLowerCase().includes(q) ||
      p.colophon.toLowerCase().includes(q);
    return tabOk && queryOk;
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
    <div className={`min-h-screen transition-colors duration-150 ${pageClass}`}>
      {/* 1. Double-Rule Masthead Header */}
      <header className={`sticky top-0 z-30 border-b ${strongRule} ${obsidian ? "bg-[#131210]/95" : "bg-[#F7F3EA]/95"}`}>
        <div className="mx-auto max-w-6xl px-4 py-3 sm:px-8">
          <div className={`border-t-2 ${strongRule} pt-1`}>
            <div className={`flex flex-wrap items-center justify-between gap-3 border-t ${strongRule} pt-2`}>
              <div className="flex items-center gap-3 font-mono text-xs">
                <Link
                  href="/styles/editorial-zine"
                  className={`inline-flex min-h-11 items-center gap-2 border ${strongRule} px-3 py-1 font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B2B]`}
                >
                  <span className={`font-serif italic ${vermilion}`}>I.</span>
                  <span>EDITORIAL ZINE</span>
                </Link>
                <span className={`hidden sm:inline tracking-widest ${mutedText}`}>
                  VOL. IV · NO. 12 · {editionFormat.toUpperCase()}
                </span>
              </div>

              <div className={`inline-flex border ${strongRule}`} role="group" aria-label={zh ? "纸面印刷切换" : "Press theme"}>
                <button
                  type="button"
                  onClick={() => setPress("archival")}
                  className={`min-h-11 px-3 font-mono text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B2B] ${
                    !obsidian ? "bg-[#141311] text-[#F7F3EA]" : "text-[#C2BBB0] hover:text-white"
                  }`}
                >
                  ARCHIVAL #F7F3EA
                </button>
                <button
                  type="button"
                  onClick={() => setPress("obsidian")}
                  className={`min-h-11 border-l ${strongRule} px-3 font-mono text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E45847] ${
                    obsidian ? "bg-[#E45847] text-[#131210]" : "text-[#59544B] hover:text-[#141311]"
                  }`}
                >
                  OBSIDIAN #131210
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-8 sm:py-12">
        {/* 2. Broadsheet Hero */}
        <section className={`border ${cardClass} p-6 sm:p-8`}>
          <div className={`border-t-2 ${strongRule} pt-1`}>
            <div className={`flex flex-wrap items-center justify-between gap-2 border-b border-t ${strongRule} py-2 font-mono text-[11px] tracking-widest`}>
              <span className={mutedText}>VOL. IV · NO. 12</span>
              <span className="font-bold">OPEN-SOURCE MONOGRAPH</span>
              <span className={mutedText}>EDITION 2026</span>
            </div>
          </div>

          <div className="mt-7 grid gap-8 md:grid-cols-[1.5fr_1fr]">
            <div>
              <p className={`font-mono text-[11px] font-bold tracking-widest ${vermilion}`}>
                {zh ? "独立出版 · 瑞士报刊杂志版式" : "INDEPENDENT PRESS · SWISS BROADSHEET"}
              </p>
              <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-balance sm:text-6xl">
                Editorial Zine<span className={vermilion}>.</span>
              </h1>
              <p className={`mt-4 font-serif text-base italic leading-relaxed sm:text-lg ${mutedText}`}>
                {zh
                  ? "以双发丝线报刊刊头、朱红罗马序号、四色印刷墨条与出版索引栏，为开源专论与技术长文建立克制而典雅的阅读秩序。"
                  : "Double-rule broadsheet mastheads, vermilion Roman folios, four print-ink plate bars, and structured colophon ledgers crafted for technical monographs."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#plates"
                  className={`inline-flex min-h-11 items-center gap-2 border px-4 py-2.5 font-mono text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B2B] ${
                    obsidian
                      ? "border-[#E45847] bg-[#E45847] text-[#131210] hover:bg-[#F0EBE1]"
                      : "border-[#141311] bg-[#141311] text-[#F7F3EA] hover:bg-[#C93B2B] hover:border-[#C93B2B]"
                  }`}
                >
                  <span className="font-serif italic">I.</span>
                  <span>{zh ? "浏览专题图版" : "INSPECT PLATES I–IV"}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setEditionFormat(editionFormat === "broadsheet" ? "monograph" : "broadsheet")}
                  className={`min-h-11 border ${strongRule} px-4 py-2.5 font-mono text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B2B]`}
                >
                  {zh ? `切换版式: ${editionFormat}` : `FORMAT: ${editionFormat.toUpperCase()}`}
                </button>
              </div>
            </div>

            <div className={`border-t ${softRule} pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0`}>
              <p className={`font-mono text-[10px] font-bold tracking-widest ${vermilion}`}>
                COLOPHON &amp; FOLIO
              </p>
              <dl className={`mt-3 divide-y ${obsidian ? "divide-[#33302B]" : "divide-[#D9D1C1]"} border-y ${strongRule} font-mono text-xs`}>
                {COLOPHON_LEDGER.map((row) => (
                  <div key={row.k} className="flex items-baseline justify-between gap-3 py-2">
                    <dt className={`text-[10px] ${mutedText}`}>{row.k}</dt>
                    <dd className="text-right font-semibold">{row.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* 3. Print Ink Palette */}
        <section className="space-y-4">
          <div className={`flex flex-wrap items-baseline justify-between gap-2 border-b ${strongRule} pb-2`}>
            <h2 className="font-serif text-2xl font-bold">
              {zh ? "印刷纸面与四色墨水（点击复制）" : "Print Stock & Editorial Inks"}
            </h2>
            <span className={`font-mono text-xs ${mutedText}`}>{press.toUpperCase()}</span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {PRINT_INKS.map((ink) => {
              const hex = obsidian ? ink.dark : ink.light;
              return (
                <button
                  key={ink.id}
                  type="button"
                  onClick={() => copyHex(hex)}
                  className={`border ${cardClass} text-left transition-colors hover:border-[#C93B2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B2B]`}
                >
                  <span className={`block h-12 w-full border-b ${softRule}`} style={{ backgroundColor: hex }} />
                  <span className="block p-3 font-mono text-xs">
                    <strong className="block">{copiedHex === hex ? "COPIED" : hex}</strong>
                    <span className={`text-[11px] ${mutedText}`}>{zh ? ink.nameZh : ink.name}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. Typography Showcase */}
        <section className={`border ${cardClass} p-6`}>
          <p className={`font-mono text-[11px] font-bold tracking-widest ${vermilion}`}>
            SECTION I // {zh ? "衬线与等宽排印体系" : "SERIF & MONOSPACE PAIRING"}
          </p>
          <div className="mt-4 grid gap-6 md:grid-cols-3">
            <div className={`border-b pb-4 md:border-b-0 md:border-r md:pb-0 md:pr-6 ${softRule}`}>
              <p className={`font-mono text-[10px] ${mutedText}`}>NAMEPLATE · SERIF 700</p>
              <p className="mt-2 font-serif text-3xl font-bold tracking-tight">
                Monograph<span className={vermilion}>.</span>
              </p>
            </div>
            <div className={`border-b pb-4 md:border-b-0 md:border-r md:pb-0 md:pr-6 ${softRule}`}>
              <p className={`font-mono text-[10px] ${mutedText}`}>ITALIC DECK · SERIF</p>
              <p className={`mt-2 font-serif text-base italic ${mutedText}`}>
                {zh ? "以印刷细线分割卷期与导语节奏。" : "Quiet typographic poise on archival stock."}
              </p>
            </div>
            <div>
              <p className={`font-mono text-[10px] ${mutedText}`}>COLOPHON · MONO 700</p>
              <p className="mt-2 font-mono text-xs tracking-wider">PLATE I — IV · VOL. IV · NO. 12</p>
            </div>
          </div>
        </section>

        {/* 5. Buttons */}
        <section className={`border ${cardClass} p-6`}>
          <h2 className="font-serif text-xl font-bold">
            {zh ? "罗马数字书目按钮" : "Roman-Numeral Folio Buttons"}
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className="min-h-11 border border-[#141311] bg-[#141311] px-4 py-2.5 font-mono text-xs font-semibold text-[#F7F3EA] hover:bg-[#C93B2B] hover:border-[#C93B2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B2B]">
              <span className="mr-1.5 font-serif italic text-[#E45847]">I.</span>PRIMARY FOLIO
            </button>
            <button type="button" className="min-h-11 border border-[#C93B2B] bg-[#C93B2B] px-4 py-2.5 font-mono text-xs font-semibold text-[#F7F3EA] hover:bg-[#A62E20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B2B]">
              <span className="mr-1.5 font-serif italic">II.</span>VERMILION STAMP
            </button>
            <button type="button" className={`min-h-11 border ${strongRule} px-4 py-2.5 font-mono text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B2B]`}>
              <span className={`mr-1.5 font-serif italic ${vermilion}`}>III.</span>ARCHIVAL RULE
            </button>
            <button type="button" className="min-h-11 border border-[#1F4E79] bg-[#1F4E79] px-4 py-2.5 font-mono text-xs font-semibold text-[#F7F3EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4E79]">
              <span className="mr-1.5 font-serif italic">IV.</span>COBALT ARCHIVE
            </button>
            <button type="button" disabled className={`min-h-11 cursor-not-allowed border ${softRule} px-4 py-2.5 font-mono text-xs opacity-50`}>
              V. OUT OF PRINT
            </button>
          </div>
        </section>

        {/* 6 & 8. Monograph Plates & Tabs */}
        <section id="plates" className="space-y-5">
          <div className={`border-t-2 ${strongRule} pt-1`}>
            <div className={`flex flex-wrap items-center justify-between gap-3 border-t ${softRule} pt-3`}>
              <div>
                <span className={`font-mono text-xs font-bold tracking-widest ${vermilion}`}>SECTION II.</span>
                <h2 className="font-serif text-2xl font-bold">
                  {zh ? "杂志专题图版（PLATE I – IV）" : "Selected Works & Plates"}
                </h2>
              </div>
              <div className={`inline-flex border ${strongRule}`} role="tablist">
                {[
                  { id: "all", label: zh ? "全部图版" : "ALL PLATES" },
                  { id: "systems", label: zh ? "系统专论" : "SYSTEMS" },
                  { id: "companions", label: zh ? "桌面实验" : "LABS" },
                ].map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={folioFilter === t.id}
                    onClick={() => setFolioFilter(t.id as "all" | "systems" | "companions")}
                    className={`min-h-11 px-3.5 font-mono text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B2B] ${
                      idx > 0 ? `border-l ${strongRule}` : ""
                    } ${folioFilter === t.id ? (obsidian ? "bg-[#E45847] text-[#131210]" : "bg-[#141311] text-[#F7F3EA]") : ""}`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {visiblePlates.map((plate) => {
              const barColor = obsidian ? plate.inkDark : plate.inkLight;
              return (
                <article
                  key={plate.plate}
                  className={`border ${cardClass} p-5`}
                  style={{ borderTopWidth: "3px", borderTopColor: barColor }}
                >
                  <div className={`flex items-center justify-between border-b ${softRule} pb-2.5 font-mono text-[10px] tracking-widest`}>
                    <span className="font-bold" style={{ color: barColor }}>{plate.plate}</span>
                    <span className={mutedText}>/ {plate.category}</span>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-2xl font-bold tracking-tight">{plate.title}</h3>
                    <span className={`font-serif text-xs italic ${mutedText}`}>folio {plate.roman.toLowerCase()}</span>
                  </div>
                  <p className={`mt-2 text-sm leading-relaxed ${mutedText}`}>
                    {zh ? plate.descZh : plate.descEn}
                  </p>
                  <div className={`mt-5 flex items-center justify-between border-t ${softRule} pt-3 font-mono text-[11px] ${mutedText}`}>
                    <span className="flex items-center gap-2">
                      <span className="inline-block h-1.5 w-1.5" style={{ backgroundColor: barColor }} aria-hidden="true" />
                      {plate.colophon}
                    </span>
                    <span className="font-serif font-bold">FOLIO {plate.roman}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 7. Form Elements (Zero native <select>) */}
        <section className={`border ${cardClass} p-6`}>
          <h2 className="font-serif text-xl font-bold">
            {zh ? "归档检索与刊物编排" : "Archive Search & Issue Settings"}
          </h2>
          <form
            className="mt-4 grid gap-4 md:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              setSavedIssue(true);
            }}
          >
            <div>
              <label htmlFor="ez-search" className="block font-mono text-xs font-bold">
                {zh ? "检索图版或技术栈" : "SEARCH PLATES OR STACK"}
              </label>
              <input
                id="ez-search"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="PLATE I, CloudLink, Rust..."
                className={`mt-1.5 min-h-11 w-full rounded-none border ${strongRule} ${obsidian ? "bg-[#131210] text-[#F0EBE1]" : "bg-white text-[#141311]"} px-3.5 py-2.5 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B2B]`}
              />
            </div>

            <div>
              <span className="block font-mono text-xs font-bold">
                {zh ? "版式类型（分段控件）" : "PUBLICATION FORMAT"}
              </span>
              <div className={`mt-1.5 grid grid-cols-2 border ${strongRule}`}>
                {(["broadsheet", "monograph"] as const).map((fmt, idx) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setEditionFormat(fmt)}
                    className={`min-h-11 font-mono text-xs font-bold uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B2B] ${
                      idx > 0 ? `border-l ${strongRule}` : ""
                    } ${editionFormat === fmt ? (obsidian ? "bg-[#E45847] text-[#131210]" : "bg-[#141311] text-[#F7F3EA]") : ""}`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="ez-abstract" className="block font-mono text-xs font-bold">
                {zh ? "卷首导语摘要" : "MONOGRAPH ABSTRACT"}
              </label>
              <textarea
                id="ez-abstract"
                rows={2}
                defaultValue="Maintain double-rule mastheads, 3px print-ink rules, and high-contrast archival paper stock."
                className={`mt-1.5 w-full rounded-none border ${strongRule} ${obsidian ? "bg-[#131210] text-[#F0EBE1]" : "bg-white text-[#141311]"} p-3 font-serif text-sm italic focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B2B]`}
              />
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button type="submit" className="min-h-11 border border-[#141311] bg-[#141311] px-5 py-2.5 font-mono text-xs font-bold text-[#F7F3EA] hover:bg-[#C93B2B] hover:border-[#C93B2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B2B]">
                {savedIssue ? (zh ? "版面已归档" : "EDITION SAVED") : (zh ? "保存版面设置" : "SAVE EDITION")}
              </button>
            </div>
          </form>
        </section>

        {/* 9 & 10. Badges & Progress */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className={`border ${cardClass} p-5`}>
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest">FOLIO TAGS</h2>
            <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs font-bold">
              <span className="border border-[#C93B2B] px-2.5 py-1 text-[#C93B2B]">PLATE I</span>
              <span className="border border-[#1F4E79] px-2.5 py-1 text-[#1F4E79]">PLATE II</span>
              <span className="border border-[#2D6A4F] px-2.5 py-1 text-[#2D6A4F]">PLATE III</span>
              <span className="border border-[#B07D2B] px-2.5 py-1 text-[#B07D2B]">PLATE IV</span>
            </div>
          </div>

          <div className={`border ${cardClass} p-5`}>
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest">PRESS COMPLETION</h2>
            <div className="mt-3 space-y-3 font-mono text-xs">
              <div>
                <div className="flex justify-between"><span>COLOPHON COVERAGE</span><span>100%</span></div>
                <div className={`mt-1 h-2.5 w-full border ${strongRule}`}>
                  <div className="h-full w-full bg-[#C93B2B]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between"><span>BILINGUAL TYPESETTING</span><span>96%</span></div>
                <div className={`mt-1 h-2.5 w-full border ${strongRule}`}>
                  <div className="h-full w-[96%] bg-[#1F4E79]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. Alerts */}
        <section className="grid gap-3 md:grid-cols-2">
          {[
            { tag: "DISPATCH", border: "border-l-[#1F4E79]", zhText: "双细线刊头与卷期号保证长文档视觉锚点。", enText: "Double-rule mastheads anchor long-form monographs." },
            { tag: "IMPRIMATUR", border: "border-l-[#2D6A4F]", zhText: "暖宣纸与黑曜石印刷模式均通过高对比验证。", enText: "Both Archival and Obsidian modes pass AA+ contrast." },
            { tag: "ERRATUM", border: "border-l-[#B07D2B]", zhText: "印刷色墨条仅作 3px 顶边点缀，避免整卡涂色。", enText: "Keep print-ink accents to 3px top rules instead of full fills." },
            { tag: "REJECT", border: "border-l-[#C93B2B]", zhText: "禁止使用阴影卡片或圆角胶囊标签。", enText: "Rejected: blurred drop shadows or pill radii." },
          ].map((a) => (
            <div key={a.tag} className={`border ${cardClass} border-l-4 ${a.border} p-4 font-mono text-xs`}>
              <span className="font-bold">[{a.tag}]</span>{" "}
              <span className={mutedText}>{zh ? a.zhText : a.enText}</span>
            </div>
          ))}
        </section>

        {/* 12. Ledger Table */}
        <section className={`border ${cardClass} overflow-x-auto`}>
          <div className={`border-b ${strongRule} px-5 py-3 font-mono text-xs font-bold tracking-widest`}>
            INDEX LEDGER // {zh ? "四色印刷图版规范表" : "MONOGRAPH INK INDEX"}
          </div>
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className={`border-b ${softRule}`}>
                <th className="px-4 py-2.5">PLATE</th>
                <th className="px-4 py-2.5">LIGHT INK</th>
                <th className="px-4 py-2.5">DARK INK</th>
                <th className="px-4 py-2.5">SUBJECT</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${obsidian ? "divide-[#33302B]" : "divide-[#D9D1C1]"}`}>
              {PLATES.map((p) => (
                <tr key={p.plate}>
                  <td className="px-4 py-2.5 font-bold">{p.plate}</td>
                  <td className="px-4 py-2.5">{p.inkLight}</td>
                  <td className="px-4 py-2.5">{p.inkDark}</td>
                  <td className={`px-4 py-2.5 ${mutedText}`}>{p.title}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* 13 & 14. Divider & Blockquote */}
        <div className={`border-t-2 ${strongRule} pt-1`}>
          <div className={`border-t ${softRule}`} />
        </div>
        <blockquote className={`border ${cardClass} border-l-4 border-l-[#C93B2B] p-6`}>
          <p className="font-serif text-lg italic leading-relaxed">
            {zh
              ? "“克制的双细线刊头、精准的罗马数字索引与温暖的宣纸质感，让开源项目介绍像独立出版专论一样经久耐读。”"
              : "\"Restrained double rules, Roman folio indices, and archival paper stock turn technical docs into a timeless monograph.\""}
          </p>
        </blockquote>

        {/* 15. Do / Don't */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className={`border ${cardClass} p-5 text-xs`}>
            <h2 className="font-mono font-bold text-[#2D6A4F]">DO // {zh ? "版式准则" : "EDITORIAL DO"}</h2>
            <ul className={`mt-2.5 space-y-1.5 ${mutedText}`}>
              <li>• {zh ? "使用衬线标题搭配等宽出版索引栏" : "Pair serif headlines with monospace colophon tables"}</li>
              <li>• {zh ? "图版顶边保留 3px 印刷墨条" : "Apply 3px print-ink top rules to monograph plates"}</li>
            </ul>
          </div>
          <div className={`border ${cardClass} p-5 text-xs`}>
            <h2 className="font-mono font-bold text-[#C93B2B]">DON&apos;T // {zh ? "禁止事项" : "EDITORIAL DON'T"}</h2>
            <ul className={`mt-2.5 space-y-1.5 ${mutedText}`}>
              <li>• {zh ? "禁止圆角、毛玻璃或柔和阴影" : "No rounded corners, blur, or drop shadows"}</li>
              <li>• {zh ? "禁止无衬线全站覆盖衬线刊头" : "Never replace the serif nameplate with plain sans-serif"}</li>
            </ul>
          </div>
        </section>
      </main>

      {/* 16. Footer */}
      <footer className={`border-t ${strongRule} px-4 py-6 font-mono text-xs ${mutedText} sm:px-8`}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <span>STYLEKIT // EDITORIAL BROADSHEET ZINE · VOL. IV</span>
          <Link href="/styles/editorial-zine" className="font-bold underline underline-offset-4">
            {zh ? "返回风格文档" : "Back to Style Docs"}
          </Link>
        </div>
      </footer>
    </div>
  );
}

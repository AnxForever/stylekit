"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bookmark, Check, Heart, Search, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

interface PaletteCard {
  id: string;
  tag: string;
  tagZh: string;
  title: string;
  titleZh: string;
  summary: string;
  summaryZh: string;
  surface: string;
  chipBg: string;
  chipText: string;
  rating: string;
  saves: number;
  category: "community" | "wellness" | "journal";
}

const PALETTE_SWATCHES = [
  { name: "Warm Cream", zh: "暖奶油底", hex: "#fff8f0", role: "Canvas", roleZh: "主背景", darkText: true },
  { name: "Deep Plum", zh: "深梅子紫", hex: "#66508f", role: "Primary CTA", roleZh: "主操作", darkText: false },
  { name: "Lilac Mist", zh: "淡薰衣草", hex: "#d9c7ff", role: "Soft Group", roleZh: "分组底色", darkText: true },
  { name: "Fresh Mint", zh: "薄荷浅绿", hex: "#cbefdf", role: "Positive Surface", roleZh: "正向卡片", darkText: true },
  { name: "Butter Glow", zh: "奶油鹅黄", hex: "#ffe49a", role: "Rating & Highlight", roleZh: "评分高亮", darkText: true },
  { name: "Soft Coral", zh: "温柔珊瑚", hex: "#ffb5a7", role: "Warm Accent", roleZh: "情绪点缀", darkText: true },
] as const;

const DISCOVERY_CARDS: PaletteCard[] = [
  {
    id: "morning-ritual",
    tag: "Community",
    tagZh: "社区",
    title: "Morning Tea Notes",
    titleZh: "晨间茶记卡片",
    summary: "Soft mint surface paired with deep plum ink keeps reading effortless on morning commutes.",
    summaryZh: "薄荷底色配深梅子文字，让通勤阅读保持轻松清晰的对比度。",
    surface: "#cbefdf",
    chipBg: "#ffe49a",
    chipText: "#4a3b12",
    rating: "4.9",
    saves: 142,
    category: "community",
  },
  {
    id: "mood-journal",
    tag: "Journal",
    tagZh: "手账",
    title: "Evening Wind-Down",
    titleZh: "睡前情绪记录",
    summary: "Lilac grouping separates daily reflection prompts without introducing heavy box borders.",
    summaryZh: "淡紫分组自然区分每日复盘提示，无需厚重边框。",
    surface: "#d9c7ff",
    chipBg: "#fff8f0",
    chipText: "#332d3d",
    rating: "4.8",
    saves: 98,
    category: "journal",
  },
  {
    id: "habit-circle",
    tag: "Wellness",
    tagZh: "生活",
    title: "Gentle Stretch Check-in",
    titleZh: "轻量拉伸打卡",
    summary: "Thumb-reachable coral action pills make one-handed mobile check-ins feel inviting.",
    summaryZh: "拇指可达的珊瑚反馈胶囊，让单手打卡自然顺畅。",
    surface: "#ffb5a7",
    chipBg: "#fff8f0",
    chipText: "#332d3d",
    rating: "4.9",
    saves: 176,
    category: "wellness",
  },
];

const DO_ITEMS = [
  { zh: "暖奶油底色 #fff8f0 托住内容，粉彩只做分组与状态提示", en: "Keep #fff8f0 warm cream as the base canvas; reserve pastels for grouping and state" },
  { zh: "正文与标题使用深梅子 #332d3d / 炭灰，确保 WCAG AA 可读性", en: "Pair pastel surfaces with deep plum #332d3d ink for crisp legibility" },
  { zh: "卡片与按钮使用 rounded-2xl 到 rounded-3xl，保持舒适触控热区", en: "Use rounded-2xl to rounded-3xl surfaces with generous touch targets" },
  { zh: "收藏、评分和快捷操作贴近决策位置，并保留稳定底部导航", en: "Place save, rating, and quick reactions near the content decision point" },
];

const DONT_ITEMS = [
  { zh: "不要把浅灰、浅白文字放在浅粉彩背景上", en: "Never set pale text over pastel mint, lilac, or butter backgrounds" },
  { zh: "不要全屏铺满高饱和荧光色或大面积玻璃模糊", en: "Avoid neon gradients or heavy glassmorphism across the full screen" },
  { zh: "不要在手机端塞入密集的多列桌面表格", en: "Do not force dense desktop tables into mobile-first single-column feeds" },
  { zh: "不要把核心使用按钮藏在长页面最底部", en: "Do not bury the primary action at the bottom of a long detail scroll" },
];

export default function PastelUiShowcase() {
  const { locale } = useI18n();
  const zh = locale === "zh";

  const [category, setCategory] = useState<"all" | "community" | "wellness" | "journal">("all");
  const [savedIds, setSavedIds] = useState<string[]>(["morning-ritual"]);
  const [likedIds, setLikedIds] = useState<string[]>(["habit-circle"]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeNavTab, setActiveNavTab] = useState<"discover" | "saved" | "profile">("discover");
  const [noteInput, setNoteInput] = useState("");
  const [noteStatus, setNoteStatus] = useState<"idle" | "error" | "saved">("idle");
  const [selectedTone, setSelectedTone] = useState<"lilac" | "mint" | "butter" | "coral">("mint");

  const filteredCards = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return DISCOVERY_CARDS.filter((card) => {
      if (category !== "all" && card.category !== category) return false;
      if (!query) return true;
      return `${card.title} ${card.titleZh} ${card.summary} ${card.summaryZh}`.toLowerCase().includes(query);
    });
  }, [category, searchQuery]);

  function toggleSaved(id: string) {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  function toggleLiked(id: string) {
    setLikedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  function handleNoteSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!noteInput.trim()) {
      setNoteStatus("error");
      return;
    }
    setNoteStatus("saved");
    setNoteInput("");
  }

  const toneSurface = {
    lilac: { bg: "#d9c7ff", label: zh ? "薰衣草分组" : "Lilac Group" },
    mint: { bg: "#cbefdf", label: zh ? "薄荷正向卡" : "Mint Positive" },
    butter: { bg: "#ffe49a", label: zh ? "鹅黄高亮卡" : "Butter Highlight" },
    coral: { bg: "#ffb5a7", label: zh ? "珊瑚情绪卡" : "Coral Accent" },
  }[selectedTone];

  return (
    <div className="min-h-screen bg-[#fff8f0] text-[#332d3d]">
      {/* 1. Navigation */}
      <header className="sticky top-0 z-20 border-b border-[#66508f]/12 bg-[#fff8f0]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/styles/pastel-ui"
            className="inline-flex items-center gap-2 rounded-full border border-[#66508f]/15 bg-white px-4 py-2 text-sm font-medium text-[#332d3d] hover:border-[#66508f]/40 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 text-[#66508f]" />
            <span>{zh ? "返回风格页" : "Back to style"}</span>
          </Link>
          <span className="text-sm font-semibold tracking-wide text-[#66508f]">
            Pastel App UI
          </span>
          <Link
            href="/styles"
            className="rounded-full bg-[#66508f] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#57437c] transition-colors"
          >
            {zh ? "全部风格" : "All Styles"}
          </Link>
        </div>
      </header>

      {/* 2. Hero + Mobile Frame Preview */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#d9c7ff]/55 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#4e3b73]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{zh ? "移动端优先粉彩应用规范" : "Mobile-First Pastel App System"}</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-balance text-[#332d3d] md:text-6xl">
            {zh ? "温柔粉彩，清晰可读的手机社区体验" : "Gentle pastels, built for legible mobile rhythm."}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5b5364] md:text-lg">
            {zh
              ? "以暖奶油色 #fff8f0 托住长列表与卡片，用薄荷绿、淡紫、鹅黄和珊瑚色表达情绪与状态，同时用深梅子文字守住阅读对比度。"
              : "Warm cream anchors the feed while lilac, mint, butter, and coral express mood and status — anchored by deep plum ink for effortless contrast."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#interactive-feed"
              className="rounded-2xl bg-[#66508f] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#66508f]/20 hover:-translate-y-0.5 active:scale-[0.98] transition-all"
            >
              {zh ? "体验交互卡片" : "Explore Interactive Feed"}
            </a>
            <a
              href="#palette-tokens"
              className="rounded-2xl border border-[#66508f]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#332d3d] hover:bg-[#cbefdf]/50 transition-colors"
            >
              {zh ? "查看色彩系统" : "View Color Tokens"}
            </a>
          </div>
        </div>

        {/* Interactive Phone Shell */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[330px] rounded-[36px] border border-[#66508f]/15 bg-white p-5 shadow-[0_24px_60px_rgba(102,80,143,0.12)]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#66508f]">
                {zh ? "今日灵感" : "Daily Pick"}
              </span>
              <span className="rounded-full bg-[#ffe49a] px-2.5 py-0.5 text-xs font-semibold text-[#4a3b12]">
                4.9 / 5
              </span>
            </div>

            <div className="rounded-3xl p-4 transition-colors duration-200" style={{ backgroundColor: toneSurface.bg }}>
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-[#332d3d]">
                  {toneSurface.label}
                </span>
                <span className="text-xs font-medium text-[#332d3d]/75">
                  {savedIds.length} {zh ? "已收藏" : "saved"}
                </span>
              </div>
              <h2 className="text-lg font-semibold text-[#332d3d]">
                {zh ? "柔软卡片与触控反馈" : "Soft card hierarchy"}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#332d3d]/80">
                {zh ? "点击下方色板实时预览不同情绪表面。" : "Tap a swatch below to preview mood surfaces."}
              </p>
              <div className="mt-4 flex gap-2">
                {(["mint", "lilac", "butter", "coral"] as const).map((tone) => (
                  <button
                    key={tone}
                    type="button"
                    onClick={() => setSelectedTone(tone)}
                    aria-label={tone}
                    className={`h-7 flex-1 rounded-full border transition-transform ${
                      selectedTone === tone ? "scale-105 border-[#332d3d] ring-2 ring-[#66508f]/30" : "border-white/70"
                    }`}
                    style={{
                      backgroundColor:
                        tone === "mint" ? "#cbefdf" : tone === "lilac" ? "#d9c7ff" : tone === "butter" ? "#ffe49a" : "#ffb5a7",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Bottom Navigation Bar */}
            <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-[#fff8f0] p-1.5 border border-[#66508f]/10">
              {(
                [
                  { id: "discover", label: zh ? "发现" : "Discover" },
                  { id: "saved", label: zh ? "收藏" : "Saved" },
                  { id: "profile", label: zh ? "我的" : "Profile" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveNavTab(tab.id)}
                  className={`rounded-xl py-2 text-xs font-semibold transition-all ${
                    activeNavTab === tab.id
                      ? "bg-[#66508f] text-white shadow-sm"
                      : "text-[#5b5364] hover:text-[#332d3d]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Color Palette */}
      <section id="palette-tokens" className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#66508f]">
              {zh ? "01 · 色彩角色" : "01 · Color System"}
            </p>
            <h2 className="mt-1 text-2xl font-bold md:text-3xl">
              {zh ? "暖底托住粉彩，深色守住对比" : "Warm ground, expressive pastels, plum ink"}
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {PALETTE_SWATCHES.map((swatch) => (
            <div
              key={swatch.hex}
              className="overflow-hidden rounded-3xl border border-[#66508f]/12 bg-white shadow-sm"
            >
              <div
                className="flex h-24 items-end p-3"
                style={{ backgroundColor: swatch.hex }}
              >
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-medium ${
                    swatch.darkText ? "bg-white/80 text-[#332d3d]" : "bg-black/20 text-white"
                  }`}
                >
                  {swatch.hex}
                </span>
              </div>
              <div className="p-3.5">
                <p className="text-sm font-semibold text-[#332d3d]">{zh ? swatch.zh : swatch.name}</p>
                <p className="mt-0.5 text-xs text-[#5b5364]">{zh ? swatch.roleZh : swatch.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Interactive Discovery Feed + Cards */}
      <section id="interactive-feed" className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#66508f]">
              {zh ? "02 · 交互信息流与卡片" : "02 · Interactive Feed & Cards"}
            </p>
            <h2 className="mt-1 text-2xl font-bold md:text-3xl">
              {zh ? "按情绪分组，触手可及的收藏反馈" : "Mood-tinted cards with immediate feedback"}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: zh ? "全部" : "All" },
                { id: "community", label: zh ? "社区" : "Community" },
                { id: "journal", label: zh ? "手账" : "Journal" },
                { id: "wellness", label: zh ? "生活" : "Wellness" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  category === item.id
                    ? "bg-[#66508f] text-white shadow-sm"
                    : "border border-[#66508f]/15 bg-white text-[#5b5364] hover:border-[#66508f]/40"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6 max-w-md">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#66508f]/65" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={zh ? "筛选卡片关键词..." : "Filter cards by keyword..."}
              className="w-full rounded-2xl border border-[#66508f]/20 bg-white py-3 pl-11 pr-4 text-sm text-[#332d3d] placeholder:text-[#5b5364]/60 focus:border-[#66508f] focus:outline-none focus:ring-4 focus:ring-[#ffb5a7]/35"
            />
          </label>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {filteredCards.map((card) => {
            const isSaved = savedIds.includes(card.id);
            const isLiked = likedIds.includes(card.id);
            return (
              <article
                key={card.id}
                className="flex flex-col justify-between rounded-3xl border border-[#66508f]/12 p-6 shadow-sm transition-transform duration-200 hover:-translate-y-1"
                style={{ backgroundColor: card.surface }}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className="rounded-full px-3 py-1 text-xs font-semibold"
                      style={{ backgroundColor: card.chipBg, color: card.chipText }}
                    >
                      {zh ? card.tagZh : card.tag}
                    </span>
                    <span className="rounded-full bg-white/80 px-2.5 py-1 text-xs font-semibold text-[#332d3d]">
                      {card.rating}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-[#332d3d]">{zh ? card.titleZh : card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#332d3d]/80">
                    {zh ? card.summaryZh : card.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#332d3d]/10 pt-4">
                  <button
                    type="button"
                    onClick={() => toggleLiked(card.id)}
                    aria-pressed={isLiked}
                    className={`inline-flex items-center gap-1.5 rounded-2xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                      isLiked ? "bg-[#66508f] text-white" : "bg-white/85 text-[#332d3d] hover:bg-white"
                    }`}
                  >
                    <Heart className="h-3.5 w-3.5" fill={isLiked ? "currentColor" : "none"} />
                    <span>{card.saves + (isLiked ? 1 : 0)}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSaved(card.id)}
                    aria-pressed={isSaved}
                    className={`inline-flex items-center gap-1.5 rounded-2xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                      isSaved ? "bg-[#332d3d] text-white" : "bg-white/85 text-[#332d3d] hover:bg-white"
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" fill={isSaved ? "currentColor" : "none"} />
                    <span>{isSaved ? (zh ? "已收藏" : "Saved") : zh ? "收藏" : "Save"}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. Buttons, Typography & Form States */}
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-12 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#66508f]/12 bg-white p-7 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#66508f]">
            {zh ? "03 · 按钮与排版层级" : "03 · Buttons & Type Scale"}
          </p>
          <h2 className="mt-1 text-xl font-bold text-[#332d3d]">
            {zh ? "主次分明的拇指热区控件" : "Clear hierarchy for thumb-zone controls"}
          </h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              className="rounded-2xl bg-[#66508f] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#66508f]/20 hover:-translate-y-0.5 active:scale-[0.98] transition-all"
            >
              {zh ? "主操作 CTA" : "Primary CTA"}
            </button>
            <button
              type="button"
              className="rounded-2xl bg-[#cbefdf] px-5 py-3 text-sm font-semibold text-[#264b3b] hover:bg-[#bae5d2] transition-colors"
            >
              {zh ? "柔和辅助" : "Soft Mint"}
            </button>
            <button
              type="button"
              className="rounded-2xl bg-[#ffe49a] px-5 py-3 text-sm font-semibold text-[#4a3b12] hover:bg-[#f8d97f] transition-colors"
            >
              {zh ? "评分高亮" : "Butter Pill"}
            </button>
            <button
              type="button"
              disabled
              className="cursor-not-allowed rounded-2xl bg-[#66508f]/15 px-5 py-3 text-sm font-semibold text-[#5b5364]/60"
            >
              {zh ? "禁用状态" : "Disabled"}
            </button>
          </div>
          <div className="mt-6 space-y-2 border-t border-[#66508f]/10 pt-5">
            <p className="text-2xl font-bold text-[#332d3d]">Heading / 24px Bold Plum Ink</p>
            <p className="text-sm leading-relaxed text-[#5b5364]">
              {zh
                ? "正文维持 14–16px 与 1.65 行高，确保在暖奶油底与粉彩卡片上同样易读。"
                : "Body text stays 14-16px with 1.65 line-height so warm cream and pastel cards remain effortless to scan."}
            </p>
          </div>
        </div>

        <form onSubmit={handleNoteSubmit} className="rounded-3xl border border-[#66508f]/12 bg-white p-7 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#66508f]">
            {zh ? "04 · 表单与状态提示" : "04 · Form & State Feedback"}
          </p>
          <h2 className="mt-1 text-xl font-bold text-[#332d3d]">
            {zh ? "即时提交快捷灵感" : "Submit a quick community note"}
          </h2>
          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="pastel-note" className="mb-1.5 block text-xs font-semibold text-[#332d3d]">
                {zh ? "配色灵感标题" : "Palette Note"}
              </label>
              <input
                id="pastel-note"
                type="text"
                value={noteInput}
                onChange={(event) => {
                  setNoteInput(event.target.value);
                  if (noteStatus !== "idle") setNoteStatus("idle");
                }}
                placeholder={zh ? "例如：抹茶奶油晨间卡片" : "e.g., Matcha cream morning card"}
                className="w-full rounded-2xl border border-[#66508f]/20 bg-[#fff8f0] px-4 py-3 text-sm text-[#332d3d] placeholder:text-[#5b5364]/60 focus:border-[#66508f] focus:outline-none focus:ring-4 focus:ring-[#ffb5a7]/35"
              />
            </div>

            {noteStatus === "error" && (
              <div className="rounded-2xl border border-[#c95b49]/30 bg-[#ffb5a7]/35 px-4 py-3 text-xs font-medium text-[#6e2418]">
                {zh ? "请先输入一条简短标题再保存。" : "Enter a short title before saving."}
              </div>
            )}
            {noteStatus === "saved" && (
              <div className="flex items-center gap-2 rounded-2xl border border-[#2d7a57]/25 bg-[#cbefdf] px-4 py-3 text-xs font-medium text-[#1f513a]">
                <Check className="h-4 w-4" />
                <span>{zh ? "已保存到你的粉彩灵感集合。" : "Saved to your pastel collection."}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-2xl bg-[#66508f] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#66508f]/20 hover:bg-[#57437c] transition-colors"
            >
              {zh ? "保存灵感" : "Save Note"}
            </button>
          </div>
        </form>
      </section>

      {/* 6. Do & Don't */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#66508f]/12 bg-[#cbefdf]/55 p-7">
            <h3 className="text-lg font-bold text-[#1f4f39]">
              {zh ? "推荐做法（Do）" : "Do"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#264b3b]">
              {DO_ITEMS.map((item) => (
                <li key={item.en} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#2d7a57]" />
                  <span>{zh ? item.zh : item.en}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-[#66508f]/12 bg-[#ffb5a7]/40 p-7">
            <h3 className="text-lg font-bold text-[#6e2418]">
              {zh ? "避免做法（Don't）" : "Don't"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#5c2117]">
              {DONT_ITEMS.map((item) => (
                <li key={item.en} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#b44332]" />
                  <span>{zh ? item.zh : item.en}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Footer */}
      <footer className="border-t border-[#66508f]/12 py-10 px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-xs text-[#5b5364]">
          <span>Pastel App UI Showcase · StyleKit</span>
          <Link href="/styles/pastel-ui" className="font-semibold text-[#66508f] hover:underline">
            {zh ? "阅读完整设计规范 →" : "Read full style spec ->"}
          </Link>
        </div>
      </footer>
    </div>
  );
}

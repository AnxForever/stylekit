"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bookmark, BookOpen, Check, MessageSquare, Search } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

interface StoryEntry {
  id: string;
  issue: string;
  readTime: string;
  section: "essays" | "craft" | "notes";
  title: string;
  titleZh: string;
  excerpt: string;
  excerptZh: string;
  note: string;
  noteZh: string;
  accentBg: string;
}

const PALETTE = [
  { name: "Ink", zh: "墨黑文字", hex: "#24211f", role: "Headlines & Body", roleZh: "标题与正文", lightText: true },
  { name: "Warm Paper", zh: "暖纸张底", hex: "#fffdf8", role: "Reading Canvas", roleZh: "阅读纸面", lightText: false },
  { name: "Coral Action", zh: "珊瑚行动色", hex: "#e97b61", role: "Single Accent CTA", roleZh: "唯一行动色", lightText: true },
  { name: "Sage Wash", zh: "鼠尾草灰绿", hex: "#c5d8c1", role: "Editorial Tag", roleZh: "分类辅色", lightText: false },
  { name: "Sand Tone", zh: "暖沙辅助", hex: "#e9d7a9", role: "Feature Block", roleZh: "专题区块", lightText: false },
  { name: "Muted Lilac", zh: "烟紫旁注", hex: "#d7c4e8", role: "Annotation Accent", roleZh: "旁注点缀", lightText: false },
] as const;

const STORIES: StoryEntry[] = [
  {
    id: "quiet-palette",
    issue: "FIELD NOTE 01",
    readTime: "06 min",
    section: "essays",
    title: "The quiet authority of warm paper",
    titleZh: "暖纸张色在手机阅读中的克制力量",
    excerpt: "Replacing stark #ffffff with #fffdf8 softens glare while keeping hairline ink dividers sharp.",
    excerptZh: "用 #fffdf8 替代刺眼纯白能减轻屏幕眩光，同时让 1px 墨线分隔依然利落。",
    note: "Pair 18px serif headlines with 15px+ sans-serif body at 1.75 leading.",
    noteZh: "衬线大标题配 15px 以上无衬线正文与 1.75 行高，长文不疲劳。",
    accentBg: "#e9d7a9",
  },
  {
    id: "coral-restraint",
    issue: "CRAFT 02",
    readTime: "04 min",
    section: "craft",
    title: "One coral action color per screen",
    titleZh: "一屏只保留一个珊瑚色焦点",
    excerpt: "When every tag and badge competes for attention, editorial pacing collapses into dashboard noise.",
    excerptZh: "如果每个标签都抢色，杂志的阅读节奏就会退化成普通列表页。",
    note: "Reserve #e97b61 strictly for primary reading actions and section kickers.",
    noteZh: "把 #e97b61 严格留给主行动按钮与章节眉标。",
    accentBg: "#c5d8c1",
  },
  {
    id: "marginalia-flow",
    issue: "NOTES 03",
    readTime: "05 min",
    section: "notes",
    title: "Comments as quiet marginalia",
    titleZh: "让评论与作者信息像页边注一样自然",
    excerpt: "Expanding inline notes preserves reading scroll position instead of kicking readers into nested modals.",
    excerptZh: "在正文旁侧就地展开评论与注释，不打断原本的阅读位置。",
    note: "Keep bottom navigation calm and thumb-anchored across every story.",
    noteZh: "底部导航保持稳定克制，随时回到目录与收藏。",
    accentBg: "#d7c4e8",
  },
];

const ISSUE_INDEX = [
  { no: "No. 14", topic: "Pocket Typography", topicZh: "袖珍排版与字距", pages: "24 pp", status: "Featured", statusZh: "主打" },
  { no: "No. 13", topic: "Paper & Hairlines", topicZh: "纸面与细线分隔", pages: "18 pp", status: "Archive", statusZh: "归档" },
  { no: "No. 12", topic: "Single-Accent Rule", topicZh: "单一行动色原则", pages: "20 pp", status: "Archive", statusZh: "归档" },
];

export default function MobileEditorialShowcase() {
  const { locale } = useI18n();
  const zh = locale === "zh";

  const [section, setSection] = useState<"all" | "essays" | "craft" | "notes">("all");
  const [expandedId, setExpandedId] = useState<string>("quiet-palette");
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(["quiet-palette"]);
  const [query, setQuery] = useState("");
  const [readerSize, setReaderSize] = useState<"compact" | "comfortable">("comfortable");
  const [emailInput, setEmailInput] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const visibleStories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STORIES.filter((story) => {
      if (section !== "all" && story.section !== section) return false;
      if (!q) return true;
      return `${story.title} ${story.titleZh} ${story.excerpt} ${story.excerptZh}`.toLowerCase().includes(q);
    });
  }, [section, query]);

  function toggleBookmark(id: string) {
    setBookmarkedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  function handleSubscribe(event: React.FormEvent) {
    event.preventDefault();
    if (!emailInput.trim()) return;
    setSubscribed(true);
    setEmailInput("");
  }

  return (
    <div className="min-h-screen bg-[#fffdf8] text-[#24211f]">
      {/* 1. Editorial Top Masthead */}
      <header className="sticky top-0 z-20 border-b border-[#24211f]/12 bg-[#fffdf8]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link
            href="/styles/mobile-editorial"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#24211f]/75 hover:text-[#e97b61] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{zh ? "返回风格页" : "Back to style"}</span>
          </Link>
          <span className="font-serif text-lg font-semibold tracking-tight">Mobile Editorial</span>
          <Link
            href="/styles"
            className="rounded-full bg-[#e97b61] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#d9644e] transition-colors"
          >
            {zh ? "全部风格" : "All Styles"}
          </Link>
        </div>
      </header>

      {/* 2. Hero Spread */}
      <section className="mx-auto max-w-5xl border-b border-[#24211f]/15 px-6 py-16 lg:py-20">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#d9644e]">
              {zh ? "ISSUE NO. 14 · 袖珍杂志系统" : "ISSUE NO. 14 · POCKET MAGAZINE SYSTEM"}
            </p>
            <h1 className="font-serif text-4xl font-bold leading-[1.1] tracking-tight text-balance md:text-6xl">
              {zh ? "把杂志排版的呼吸感，带进手机屏幕。" : "Editorial calm, paced for the phone screen."}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-[#24211f]/70">
              {zh
                ? "用有性格的衬线标题、暖纸张底色 #fffdf8、细线分隔与单一珊瑚色 #e97b61，在单列阅读流里建立清晰的叙事节奏。"
                : "Distinctive serif headlines, warm #fffdf8 paper, hairline rules, and a single coral action tone turn mobile screens into unhurried reading spreads."}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#story-stream"
                className="rounded-full bg-[#e97b61] px-6 py-3 text-sm font-medium text-white hover:bg-[#d9644e] active:scale-[0.98] transition-all"
              >
                {zh ? "阅读本期内容" : "Read This Issue"}
              </a>
              <span className="text-xs font-mono uppercase tracking-wider text-[#24211f]/55">
                {bookmarkedIds.length} {zh ? "篇已加入书签" : "bookmarked"}
              </span>
            </div>
          </div>

          {/* Mini Pocket Cover Card */}
          <div className="lg:col-span-4">
            <div className="border border-[#24211f]/15 bg-[#fffdf8] p-5 shadow-[0_14px_34px_rgba(36,33,31,0.06)]">
              <div className="flex items-center justify-between border-b border-[#24211f]/15 pb-3 text-[11px] font-mono text-[#24211f]/60">
                <span>POCKET READER</span>
                <span>06 MIN</span>
              </div>
              <div className="mt-4 grid grid-cols-5 gap-2.5">
                <div className="col-span-3 rounded bg-[#e9d7a9]/55 p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#24211f]/70">
                    {zh ? "字号偏好" : "Reader Scale"}
                  </p>
                  <p className="mt-2 font-serif text-lg font-semibold leading-snug">
                    {zh ? "沉静阅读" : "Quiet Type"}
                  </p>
                </div>
                <div className="col-span-2 rounded bg-[#c5d8c1]/70 p-3 flex flex-col justify-between">
                  <BookOpen className="h-4 w-4 text-[#24211f]" />
                  <span className="text-[11px] font-medium text-[#24211f]/80">15px+</span>
                </div>
              </div>
              <div className="mt-4 flex gap-2 border-t border-[#24211f]/15 pt-3">
                {(["comfortable", "compact"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setReaderSize(mode)}
                    className={`flex-1 rounded-full py-1.5 text-xs font-medium transition-colors ${
                      readerSize === mode
                        ? "bg-[#24211f] text-[#fffdf8]"
                        : "border border-[#24211f]/20 text-[#24211f]/75 hover:border-[#24211f]"
                    }`}
                  >
                    {mode === "comfortable" ? (zh ? "舒展行距" : "Comfortable") : zh ? "紧凑目录" : "Compact"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Palette */}
      <section className="mx-auto max-w-5xl border-b border-[#24211f]/15 px-6 py-14">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d9644e]">
          {zh ? "01 · 纸墨与辅色" : "01 · Paper, Ink & Accents"}
        </p>
        <h2 className="mt-2 font-serif text-2xl font-semibold md:text-3xl">
          {zh ? "克制配色让文字成为唯一主角" : "Restrained palette keeps typography in command"}
        </h2>
        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {PALETTE.map((item) => (
            <div key={item.hex} className="border border-[#24211f]/12 bg-white">
              <div
                className="flex h-20 items-end p-2.5"
                style={{ backgroundColor: item.hex }}
              >
                <span
                  className={`font-mono text-[11px] ${
                    item.lightText ? "text-[#fffdf8]" : "text-[#24211f]"
                  }`}
                >
                  {item.hex}
                </span>
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold">{zh ? item.zh : item.name}</p>
                <p className="mt-0.5 text-xs text-[#24211f]/60">{zh ? item.roleZh : item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Interactive Story Stream */}
      <section id="story-stream" className="mx-auto max-w-5xl border-b border-[#24211f]/15 px-6 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#24211f]/15">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d9644e]">
              {zh ? "02 · 单列阅读流与旁注" : "02 · Single-Column Story Flow"}
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold md:text-3xl">
              {zh ? "就地展开旁注，保留阅读位置" : "Inline marginalia without breaking scroll"}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: zh ? "全部" : "All" },
                { id: "essays", label: zh ? "随笔" : "Essays" },
                { id: "craft", label: zh ? "工艺" : "Craft" },
                { id: "notes", label: zh ? "旁注" : "Notes" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSection(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  section === tab.id
                    ? "bg-[#e97b61] text-white"
                    : "border border-[#24211f]/20 text-[#24211f]/75 hover:border-[#24211f]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="py-5">
          <label className="relative block max-w-sm">
            <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#24211f]/45" />
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={zh ? "检索归档文章..." : "Search the archive..."}
              className="w-full border-b border-[#24211f]/25 bg-transparent py-2.5 pl-7 pr-2 text-sm text-[#24211f] placeholder:text-[#24211f]/45 focus:border-[#e97b61] focus:outline-none"
            />
          </label>
        </div>

        <div className="divide-y divide-[#24211f]/15">
          {visibleStories.map((story) => {
            const isExpanded = expandedId === story.id;
            const isBookmarked = bookmarkedIds.includes(story.id);
            return (
              <article
                key={story.id}
                className={readerSize === "comfortable" ? "py-7" : "py-4"}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d9644e]">
                    {story.issue} · {story.readTime}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(story.id)}
                    aria-pressed={isBookmarked}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      isBookmarked
                        ? "bg-[#24211f] text-[#fffdf8]"
                        : "border border-[#24211f]/20 text-[#24211f]/75 hover:border-[#24211f]"
                    }`}
                  >
                    <Bookmark className="h-3 w-3" fill={isBookmarked ? "currentColor" : "none"} />
                    <span>{isBookmarked ? (zh ? "已收藏" : "Saved") : zh ? "收藏" : "Save"}</span>
                  </button>
                </div>

                <h3 className="font-serif text-2xl font-semibold leading-snug">
                  {zh ? story.titleZh : story.title}
                </h3>
                <p
                  className={`mt-2 max-w-2xl text-[#24211f]/70 ${
                    readerSize === "comfortable" ? "text-base leading-7" : "text-sm leading-6"
                  }`}
                >
                  {zh ? story.excerptZh : story.excerpt}
                </p>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? "" : story.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#d9644e] underline underline-offset-4 hover:text-[#24211f]"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>
                      {isExpanded
                        ? zh ? "收起编辑旁注" : "Hide marginalia"
                        : zh ? "展开编辑旁注" : "Read marginalia"}
                    </span>
                  </button>

                  {isExpanded && (
                    <div
                      className="mt-3 max-w-xl rounded-lg border-l-2 border-[#24211f] p-4 text-sm text-[#24211f]"
                      style={{ backgroundColor: `${story.accentBg}55` }}
                    >
                      {zh ? story.noteZh : story.note}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. Issue Index Table & Subscription Input */}
      <section className="mx-auto grid max-w-5xl gap-10 border-b border-[#24211f]/15 px-6 py-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d9644e]">
            {zh ? "03 · 期数目录索引" : "03 · Issue Archive Index"}
          </p>
          <div className="mt-4 overflow-x-auto border-y border-[#24211f]/20">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#24211f]/15 text-xs uppercase tracking-wider text-[#24211f]/55">
                  <th className="py-3 pr-4">Issue</th>
                  <th className="py-3 pr-4">{zh ? "专题" : "Topic"}</th>
                  <th className="py-3 pr-4">{zh ? "篇幅" : "Length"}</th>
                  <th className="py-3 text-right">{zh ? "状态" : "Status"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#24211f]/10">
                {ISSUE_INDEX.map((row) => (
                  <tr key={row.no}>
                    <td className="py-3 pr-4 font-mono text-xs">{row.no}</td>
                    <td className="py-3 pr-4 font-serif font-medium">{zh ? row.topicZh : row.topic}</td>
                    <td className="py-3 pr-4 font-mono text-xs text-[#24211f]/65">{row.pages}</td>
                    <td className="py-3 text-right">
                      <span className="rounded-full bg-[#c5d8c1]/65 px-2.5 py-0.5 text-xs font-medium">
                        {zh ? row.statusZh : row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <form onSubmit={handleSubscribe} className="lg:col-span-5 flex flex-col justify-between border border-[#24211f]/12 bg-white p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d9644e]">
              {zh ? "04 · 订阅通讯" : "04 · Reader Dispatch"}
            </p>
            <h3 className="mt-2 font-serif text-xl font-semibold">
              {zh ? "每两周寄出一期编辑手记" : "Receive bi-weekly editorial notes"}
            </h3>
            <input
              type="email"
              value={emailInput}
              onChange={(event) => {
                setEmailInput(event.target.value);
                if (subscribed) setSubscribed(false);
              }}
              placeholder={zh ? "reader@example.com" : "reader@example.com"}
              className="mt-5 w-full border-b border-[#24211f]/30 bg-transparent py-3 text-sm text-[#24211f] placeholder:text-[#24211f]/40 focus:border-[#e97b61] focus:outline-none"
            />
            {subscribed && (
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#2e6b3f]">
                <Check className="h-3.5 w-3.5" />
                <span>{zh ? "已加入下一期读者清单。" : "Added to the next issue dispatch."}</span>
              </p>
            )}
          </div>
          <button
            type="submit"
            className="mt-6 rounded-full bg-[#e97b61] px-5 py-3 text-sm font-medium text-white hover:bg-[#d9644e] transition-colors"
          >
            {zh ? "订阅下期" : "Subscribe"}
          </button>
        </form>
      </section>

      {/* 6. Footer */}
      <footer className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-10 text-xs text-[#24211f]/60">
        <span>Mobile Editorial Showcase · StyleKit</span>
        <Link href="/styles/mobile-editorial" className="font-semibold text-[#d9644e] hover:underline">
          {zh ? "查看完整风格规范 →" : "Read full style spec ->"}
        </Link>
      </footer>
    </div>
  );
}

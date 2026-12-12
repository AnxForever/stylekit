"use client";

import {
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import Link from "next/link";
import { ChevronRight, Command, Search, X } from "lucide-react";
import { TemplateBackButton } from "@/components/templates/template-back-button";

import {
  BLOG_SITE,
  LAB_ITEMS,
  NAV_ITEMS,
  POST_ITEMS,
  type LabItem,
  type PageKey,
  type PostItem,
} from "../_data";

const ACCENT_VARIABLES = {
  "--accent-pink": "#ff007d",
  "--accent-green": "#ccff00",
  "--accent-blue": "#00d9ff",
  "--accent-yellow": "#ffd400",
  "--accent-orange": "#ff9800",
  "--accent-violet": "#9b5cff",
} as CSSProperties;

// ─── Mobile Menu Overlay ─────────────────────────────────────────────────────

function MobileMenuOverlay({
  open,
  onClose,
  active,
}: {
  open: boolean;
  onClose: () => void;
  active: PageKey;
}) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] flex flex-col">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative z-10 m-4 border-4 border-black bg-white shadow-[8px_8px_0_#000]">
        <div className="flex items-center justify-between border-b-4 border-black px-5 py-4">
          <span className="text-xs font-black tracking-[0.18em] uppercase">Navigation</span>
          <button
            onClick={onClose}
            className="border-2 border-black bg-black p-1.5 text-white hover:bg-zinc-800"
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex flex-col divide-y-2 divide-black">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={onClose}
              aria-current={active === item.page ? "page" : undefined}
              className={`flex items-center justify-between px-5 py-5 text-2xl font-black uppercase tracking-[-0.02em] transition-colors ${item.tone} ${
                active === item.page ? "bg-[var(--accent-yellow)]" : ""
              }`}
            >
              <span>{item.label}</span>
              <ChevronRight className="h-5 w-5" />
            </Link>
          ))}
        </nav>

        <div className="border-t-4 border-black px-5 py-4">
          <p className="text-[10px] font-black tracking-[0.18em] text-zinc-400 uppercase">
            DESIGNED + BUILT BY ANX
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── CMD+K Palette ───────────────────────────────────────────────────────────

type PaletteResult =
  | { kind: "lab"; item: LabItem }
  | { kind: "post"; item: PostItem };

function CmdKPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  const results = useMemo<PaletteResult[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [
        ...LAB_ITEMS.map((item): PaletteResult => ({ kind: "lab", item })),
        ...POST_ITEMS.map((item): PaletteResult => ({ kind: "post", item })),
      ];
    }
    const labs: PaletteResult[] = LAB_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
    ).map((item) => ({ kind: "lab", item }));
    const posts: PaletteResult[] = POST_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    ).map((item) => ({ kind: "post", item }));
    return [...labs, ...posts];
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center px-4 pt-24">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-xl border-4 border-black bg-white shadow-[8px_8px_0_#000]">
        {/* Search bar */}
        <div className="flex items-center gap-3 border-b-4 border-black px-4 py-3">
          <Search className="h-5 w-5 shrink-0 text-zinc-400" />
          <input
            autoFocus
            type="text"
            placeholder="Search lab projects + posts..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm font-bold tracking-wide outline-none placeholder:text-zinc-400"
          />
          <button
            onClick={onClose}
            className="border-2 border-black bg-black p-1 text-white hover:bg-zinc-800"
            aria-label="Close palette"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-80 divide-y-2 divide-zinc-100 overflow-y-auto">
          {results.length === 0 && (
            <div className="px-4 py-8 text-center text-sm font-black tracking-[0.12em] text-zinc-400 uppercase">
              No results found
            </div>
          )}
          {results.map((result, idx) => {
            if (result.kind === "lab") {
              return (
                <Link
                  key={`lab-${result.item.index}-${idx}`}
                  href={`/templates/anx-blog/lab/${result.item.slug}`}
                  onClick={onClose}
                  className="flex w-full items-center gap-4 px-4 py-3.5 text-left transition-colors hover:bg-[var(--accent-yellow)]"
                >
                  <span className="shrink-0 border-2 border-black bg-[var(--accent-violet)] px-2 py-0.5 text-[9px] font-black tracking-[0.16em] text-white">
                    LAB
                  </span>
                  <span className="flex-1 text-sm font-black tracking-[-0.01em]">
                    {result.item.title}
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-zinc-400" />
                </Link>
              );
            }
            return (
              <Link
                key={`post-${result.item.index}-${idx}`}
                href={`/templates/anx-blog/blog/${result.item.slug}`}
                onClick={onClose}
                className="flex w-full items-center gap-4 px-4 py-3.5 text-left transition-colors hover:bg-[var(--accent-blue)]/30"
              >
                <span className="shrink-0 border-2 border-black bg-[var(--accent-blue)] px-2 py-0.5 text-[9px] font-black tracking-[0.16em] text-black">
                  POST
                </span>
                <span className="flex-1 text-sm font-black tracking-[-0.01em]">
                  {result.item.title}
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-zinc-400" />
              </Link>
            );
          })}
        </div>

        {/* Footer hint */}
        <div className="border-t-4 border-black bg-zinc-50 px-4 py-2.5">
          <p className="text-[10px] font-black tracking-[0.16em] text-zinc-400 uppercase">
            Press ESC to close
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Chrome ──────────────────────────────────────────────────────────────────

export function TemplateChrome({
  active,
  children,
}: {
  active: PageKey;
  children: ReactNode;
}) {
  const [chaos, setChaos] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cmdKOpen, setCmdKOpen] = useState(false);

  // Global CMD+K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCmdKOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  return (
    <div className="min-h-screen bg-white text-black" style={ACCENT_VARIABLES}>
      <a
        href="#template-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[300] focus:border-2 focus:border-black focus:bg-[var(--accent-yellow)] focus:px-3 focus:py-2 focus:text-[10px] focus:font-black focus:tracking-[0.14em]"
      >
        SKIP TO CONTENT
      </a>

      {/* Chaos toggle */}
      <button
        onClick={() => setChaos((prev) => !prev)}
        className="fixed right-3 top-3 z-[80] border-2 border-black bg-black px-3 py-2 text-[10px] font-black tracking-widest text-white shadow-[3px_3px_0_#fff] transition-all hover:-translate-y-[1px] hover:translate-x-[1px]"
      >
        {chaos ? "DISABLE CHAOS" : "ENABLE CHAOS"}
      </button>

      {/* Overlays */}
      <MobileMenuOverlay
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        active={active}
      />
      <CmdKPalette
        key={String(cmdKOpen)}
        open={cmdKOpen}
        onClose={() => setCmdKOpen(false)}
      />

      <main
        id="template-content"
        tabIndex={-1}
        className={`relative overflow-hidden transition-transform duration-200 ${
          chaos ? "rotate-[0.35deg] scale-[1.002]" : ""
        }`}
      >
        {/* ── Nav ──────────────────────────────────────────────────────────── */}
        <nav className="fixed left-2 right-2 top-2 z-50 border-4 border-black bg-white px-3 py-3 shadow-[4px_4px_0_#000] md:left-4 md:right-4 md:top-4 md:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <Link
              href="/templates/anx-blog"
              prefetch={false}
              className="-rotate-1 border-2 border-black bg-black px-2 py-1 text-lg font-black tracking-tight text-white md:text-2xl"
            >
              {BLOG_SITE.brand}
            </Link>

            <div className="hidden items-center gap-3 md:flex">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active === item.page ? "page" : undefined}
                  className={`border-2 border-black px-4 py-2 text-xs font-black tracking-[0.14em] shadow-[4px_4px_0_#000] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none ${
                    active === item.page
                      ? "bg-[var(--accent-yellow)]"
                      : "bg-white"
                  } ${item.tone}`}
                >
                  {item.label}
                </Link>
              ))}
              <button
                onClick={() => setCmdKOpen(true)}
                className="ml-1 inline-flex items-center gap-2 border-2 border-black bg-zinc-100 px-3 py-2 text-xs font-bold shadow-[2px_2px_0_#000] transition-colors hover:bg-black hover:text-white"
              >
                <Command className="h-4 w-4" />
                <span>CMD+K</span>
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(true)}
              className="border-2 border-black bg-[var(--accent-yellow)] px-3 py-2 text-xs font-black tracking-[0.14em] shadow-[2px_2px_0_#000] md:hidden"
            >
              MENU
            </button>
          </div>
        </nav>

        {children}
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer className="border-t-4 border-black bg-black px-4 py-8 text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <p className="text-[10px] font-black tracking-[0.18em] text-white/40 uppercase">
            DESIGNED + BUILT BY {BLOG_SITE.name} / 2026
          </p>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-2 text-[10px] font-black tracking-[0.15em]"
          >
            <Link
              href="/templates/anx-blog/blog"
              className="border-2 border-white/30 px-3 py-1.5 transition-colors hover:border-[var(--accent-blue)] hover:bg-[var(--accent-blue)] hover:text-black"
            >
              BLOG
            </Link>
            <Link
              href="/templates/anx-blog/about"
              className="border-2 border-white/30 px-3 py-1.5 transition-colors hover:border-[var(--accent-green)] hover:bg-[var(--accent-green)] hover:text-black"
            >
              ABOUT
            </Link>
            <a
              href={`mailto:${BLOG_SITE.email}`}
              className="border-2 border-white/30 px-3 py-1.5 transition-colors hover:border-[var(--accent-yellow)] hover:bg-[var(--accent-yellow)] hover:text-black"
            >
              EMAIL
            </a>
            <a
              href={BLOG_SITE.github}
              className="border-2 border-white/30 px-3 py-1.5 transition-colors hover:border-[var(--accent-pink)] hover:bg-[var(--accent-pink)] hover:text-white"
            >
              GITHUB
            </a>
          </nav>
          <p className="text-[10px] font-black tracking-[0.16em] text-white/40 uppercase">
            {BLOG_SITE.role}
          </p>
        </div>
      </footer>

      <TemplateBackButton variant="brutal" />
    </div>
  );
}

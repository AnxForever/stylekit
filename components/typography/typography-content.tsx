"use client";

import { useState, useMemo, useEffect, useRef, type CSSProperties } from "react";
import { useI18n } from "@/lib/i18n/context";
import {
  fontPairings,
  getTypographyCategories,
  fontStack,
  generateFontCSS,
  generateTailwindTheme,
  type FontPairing,
  type TypographyCategory,
} from "@/lib/typography";
import { loadFontFaces, warmFonts } from "@/lib/typography/font-loader";
import { specimenPalette } from "@/lib/typography/specimen";
import { AddToKitButton } from "@/components/kit/add-to-kit-button";
import { ClipboardFeedback } from "@/components/ui/clipboard-feedback";
import { useClipboard } from "@/lib/hooks/use-clipboard";

type CSSVars = CSSProperties & Record<`--${string}`, string>;

// One control for the whole wall instead of a slider on all 41 cards: comparing
// pairings means seeing them at the same size, and 41 range inputs were both
// noise and DOM weight.
// `sheetPx` is a fixed height, not a minimum: a specimen sheet that grows when
// its webfont swaps in shoves the rest of the wall down, which is most of what
// made the page feel unsettled while loading. Each value clears the tallest
// specimen at that scale.
const PREVIEW_SIZES = [
  { id: "s", label: "S", scale: 0.85, sheetPx: 372 },
  { id: "m", label: "M", scale: 1, sheetPx: 406 },
  { id: "l", label: "L", scale: 1.2, sheetPx: 452 },
] as const;

type PreviewSizeId = (typeof PREVIEW_SIZES)[number]["id"];

export function TypographyContent() {
  const { t, locale } = useI18n();
  const [selectedCategory, setSelectedCategory] = useState<TypographyCategory | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const clipboard = useClipboard();
  const [previewSize, setPreviewSize] = useState<PreviewSizeId>("m");

  const categories = useMemo(() => getTypographyCategories(), []);

  const size = PREVIEW_SIZES.find((s) => s.id === previewSize) ?? PREVIEW_SIZES[1];

  const filteredPairings = useMemo(() => {
    let result = fontPairings;

    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.nameZh.includes(query) ||
          p.tags.some((tag) => tag.toLowerCase().includes(query)) ||
          p.mood.some((m) => m.toLowerCase().includes(query)),
      );
    }

    return result;
  }, [selectedCategory, searchQuery]);
  const clipboardResultVisible = filteredPairings.some((pairing) =>
    clipboard.result?.id.startsWith(`${pairing.id}-`),
  );

  // One pass for the whole catalogue, in the order the wall renders it. Doing
  // this per card as it scrolled into view meant ~40 <head> mutations, each one
  // a full-document style recalculation.
  useEffect(() => {
    loadFontFaces(fontPairings.flatMap((p) => [p.heading, p.body]));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-12 md:py-20" data-cursor-aura="off">
      {/* Header */}
      <div className="mb-12 border-b border-border pb-10 md:pb-12">
        <p className="text-xs uppercase tracking-[0.16em] text-muted mb-3">
          {t("typography.subtitle")}
        </p>
        <h1 className="text-4xl md:text-6xl leading-[0.98] tracking-[-0.03em] mb-5 max-w-[12ch]">
          {t("typography.title")}
        </h1>
        <p className="text-muted text-base md:text-lg leading-relaxed max-w-[65ch]">
          {t("typography.description")}
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 space-y-4">
        <div className="relative max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("typography.searchPlaceholder")}
            className="w-full px-4 py-3 border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
              aria-label="Clear search"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-2 text-sm border transition-colors ${
                selectedCategory === "all"
                  ? "bg-foreground text-background border-foreground"
                  : "bg-background text-muted border-border hover:border-foreground hover:text-foreground"
              }`}
            >
              {t("typography.filterAll")} ({fontPairings.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.category}
                onClick={() => setSelectedCategory(cat.category)}
                className={`px-4 py-2 text-sm border transition-colors ${
                  selectedCategory === cat.category
                    ? "bg-foreground text-background border-foreground"
                    : "bg-background text-muted border-border hover:border-foreground hover:text-foreground"
                }`}
              >
                {locale === "zh" ? cat.labelZh : cat.labelEn} ({cat.count})
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 ms-auto">
            <span className="text-xs text-muted whitespace-nowrap">
              {t("typography.previewSize")}
            </span>
            <div className="flex border border-border" role="group">
              {PREVIEW_SIZES.map((size) => (
                <button
                  key={size.id}
                  onClick={() => setPreviewSize(size.id)}
                  aria-pressed={previewSize === size.id}
                  className={`w-9 py-2 text-xs transition-colors ${
                    previewSize === size.id
                      ? "bg-foreground text-background"
                      : "bg-background text-muted hover:text-foreground"
                  }`}
                >
                  {size.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p className="text-sm text-muted mb-6">
        {t("typography.showing")} {filteredPairings.length} {t("typography.pairings")}
      </p>

      {!clipboardResultVisible && clipboard.result && (
        <ClipboardFeedback result={clipboard.result} locale={locale} />
      )}

      {filteredPairings.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted">{t("typography.noResults")}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {/* Two columns only from xl: with the resources sidebar taking 224px,
              a two-up grid at lg leaves each specimen about 300px wide, which
              wraps the family names and forces every sheet taller. Each sheet is
              its own coloured tile now, so they sit apart on the page ground
              rather than sharing hairline borders. */}
          {filteredPairings.map((pairing) => {
            const result = clipboard.result?.id.startsWith(`${pairing.id}-`)
              ? clipboard.result
              : null;
            return (
              <div key={pairing.id} className="min-w-0">
                <TypographyCard
                  pairing={pairing}
                  cssCopied={clipboard.isCopied(`${pairing.id}-css`)}
                  tailwindCopied={clipboard.isCopied(`${pairing.id}-tailwind`)}
                  onCopy={clipboard.copy}
                  locale={locale}
                  scale={size.scale}
                  sheetPx={size.sheetPx}
                />
                <ClipboardFeedback result={result} locale={locale} className="mt-2 mb-0" />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface TypographyCardProps {
  pairing: FontPairing;
  cssCopied: boolean;
  tailwindCopied: boolean;
  onCopy: (text: string, id: string) => Promise<boolean>;
  locale: "zh" | "en";
  scale: number;
  sheetPx: number;
}

const CATEGORY_LABEL: Record<TypographyCategory, string> = {
  classic: "Classic",
  modern: "Modern",
  playful: "Playful",
  editorial: "Editorial",
  technical: "Technical",
  elegant: "Elegant",
  display: "Display",
  handwritten: "Handwritten",
};

// Character set shown in the heading face — reveals the letterform details
// (x-height, terminals, how 0/O and g/a are drawn) that make a typeface itself.
const CHARSET = "Aa Gg Qq Rg 0123 &?";

// Personality-matched preview copy per category, so each specimen reads like the
// kind of product the pairing is for — not the same "quick brown fox" everywhere.
const PREVIEW_BY_CATEGORY: Record<string, { heading: string; body: string }> = {
  classic: {
    heading: "Timeless by Design",
    body: "Considered typography that endures. Every letterform carries tradition while remaining comfortable for long-form reading.",
  },
  modern: {
    heading: "Built for Tomorrow",
    body: "Clean lines and confident spacing shape interfaces that feel effortless, fast, and unmistakably current.",
  },
  playful: {
    heading: "Hello, Sunshine!",
    body: "Bright, friendly type for products that keep the experience light without becoming childish.",
  },
  editorial: {
    heading: "The Morning Edition",
    body: "Long-form reading deserves rhythm and contrast. A serif headline sets the tone; the body face carries the story.",
  },
  technical: {
    heading: "System Architecture",
    body: "Monospace precision meets readable prose for documentation, dashboards, and dependable technical interfaces.",
  },
  elegant: {
    heading: "Maison & Atelier",
    body: "Refined contrast and graceful proportion lend a quiet luxury to fashion, beauty, and premium editorial work.",
  },
  display: {
    heading: "Make a Statement",
    body: "Oversized type commands the page. Reserve it for the short phrase you want remembered.",
  },
  handwritten: {
    heading: "With Love",
    body: "A personal, human touch for invitations, quotes, and brands that want to feel handmade.",
  },
};

// Pulls a specimen's font files down while it is still a screen away. This only
// fetches — it never touches the DOM — so a fast scroll costs no style
// recalculation, and the sheet paints in its real faces rather than swapping.
function usePairingFont(pairing: FontPairing) {
  const specimenRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = specimenRef.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      warmFonts([pairing.heading, pairing.body]);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        warmFonts([pairing.heading, pairing.body]);
        observer.disconnect();
      },
      { rootMargin: "900px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [pairing]);

  return specimenRef;
}

function TypographyCard({ pairing, cssCopied, tailwindCopied, onCopy, locale, scale, sheetPx }: TypographyCardProps) {
  const specimenRef = usePairingFont(pairing);

  const headingFamily = fontStack(pairing.heading);
  const bodyFamily = fontStack(pairing.body);
  const isDisplay = pairing.category === "display" || pairing.category === "handwritten";
  const preview = PREVIEW_BY_CATEGORY[pairing.category] ?? PREVIEW_BY_CATEGORY.modern;
  const palette = specimenPalette(pairing);
  const name = locale === "zh" ? pairing.nameZh : pairing.name;

  // The sheet colours travel as custom properties so the dark-theme pair can be
  // swapped by a `.dark` rule in CSS — an inline style cannot carry a variant.
  const sheetVars: CSSVars = {
    "--specimen-paper": palette.paper,
    "--specimen-ink": palette.ink,
    "--specimen-paper-dark": palette.paperDark,
    "--specimen-ink-dark": palette.inkDark,
  };

  // One card = one specimen sheet. Everything lives on the coloured stock so the
  // wall reads as a book of samples, not a black-on-white spreadsheet. The
  // family names and the maker's stamp sit at the foot of the sheet; the copy
  // actions stay out of the way and slide up on hover or keyboard focus.
  return (
    <article
      ref={specimenRef}
      className="specimen-card specimen-sheet group relative flex flex-col overflow-hidden"
      style={{ ...sheetVars, fontSize: `${16 * scale}px`, height: `${sheetPx}px` }}
    >
      <div className="flex items-center justify-between gap-4 px-6 pt-6 md:px-8 md:pt-7">
        <span
          className="text-[0.7rem] uppercase tracking-[0.14em] specimen-ink-muted"
          style={{ fontFamily: bodyFamily }}
        >
          {CATEGORY_LABEL[pairing.category]}
        </span>
        <span className="text-[0.7rem] specimen-ink-muted tracking-wide">
          {pairing.heading.family.split(",")[0]} <span className="opacity-40">×</span>{" "}
          {pairing.body.family.split(",")[0]}
        </span>
      </div>

      <div className="flex-1 min-h-0 flex flex-col justify-center px-6 md:px-8">
        {isDisplay ? (
          <>
            <div
              className="mb-4 break-words"
              style={{
                fontFamily: headingFamily,
                fontWeight: pairing.heading.weight,
                fontSize: "clamp(2rem, 19cqw, 5.1em)",
                lineHeight: 0.92,
                letterSpacing: "-0.035em",
              }}
            >
              {pairing.previewWord ?? preview.heading}
            </div>
            <div
              className="specimen-ink-soft break-words"
              style={{
                fontFamily: headingFamily,
                fontWeight: pairing.heading.weight,
                fontSize: "min(1.2em, 6cqw)",
                lineHeight: 1.2,
              }}
            >
              {CHARSET}
            </div>
          </>
        ) : (
          <>
            <div
              className="mb-4 pb-4 border-b specimen-ink-rule specimen-ink-soft break-words"
              style={{
                fontFamily: headingFamily,
                fontWeight: pairing.heading.weight,
                fontSize: "min(1.45em, 7cqw)",
                lineHeight: 1.15,
              }}
            >
              {CHARSET}
            </div>
            <h3
              className="mb-3 break-words"
              style={{
                fontFamily: headingFamily,
                fontWeight: pairing.heading.weight,
                fontSize: "min(2.1em, 10cqw)",
                lineHeight: 1.02,
                letterSpacing: "-0.025em",
              }}
            >
              {preview.heading}
            </h3>
            <p
              className="leading-relaxed specimen-ink-muted"
              style={{ fontFamily: bodyFamily, fontWeight: pairing.body.weight, fontSize: "0.9em" }}
            >
              {preview.body}
            </p>
          </>
        )}
      </div>

      {/* Foot of the sheet: the pairing's name, printed in its own body face.
          Slides out of the way on hover to make room for the actions. */}
      <div className="relative px-6 pb-6 md:px-8 md:pb-7 pt-4">
        <div className="border-t specimen-ink-rule pt-4">
          <div className="transition-opacity duration-200 group-hover:opacity-0 group-focus-within:opacity-0">
            <h4
              className="text-[0.95em] leading-tight truncate"
              style={{ fontFamily: bodyFamily, fontWeight: 600 }}
            >
              {name}
            </h4>
            <p className="text-[0.72em] specimen-ink-muted mt-0.5">
              {pairing.license}
            </p>
          </div>

          {/* Actions overlay the name row on hover/focus so the resting sheet
              stays quiet. Positioned over the same band, not adding height. */}
          <div className="absolute inset-x-6 md:inset-x-8 bottom-6 md:bottom-7 flex items-center gap-2 opacity-0 translate-y-1 transition-[opacity,translate] duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
            <button
              onClick={() => void onCopy(generateFontCSS(pairing), `${pairing.id}-css`)}
              className="specimen-action px-3 py-1.5 text-xs font-medium"
            >
              {cssCopied ? (locale === "zh" ? "已复制" : "Copied") : "Copy CSS"}
            </button>
            <button
              onClick={() => void onCopy(generateTailwindTheme(pairing), `${pairing.id}-tailwind`)}
              className="specimen-action px-3 py-1.5 text-xs font-medium"
            >
              {tailwindCopied ? (locale === "zh" ? "已复制" : "Copied") : "Tailwind"}
            </button>
            <AddToKitButton
              type="font-pairing"
              slug={pairing.id}
              size="sm"
              className="specimen-action ms-auto grid h-7 w-7 place-items-center rounded-none"
            />
            <a
              href={pairing.sourceUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${name} on Google Fonts`}
              className="specimen-action grid h-7 w-7 place-items-center"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 17L17 7M17 7H8M17 7v9" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

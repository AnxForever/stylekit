"use client";

import { useMemo } from "react";
import { ArrowRight, TrendingUp } from "lucide-react";
import { CatalogAnalytics } from "@/components/analytics/catalog-analytics";
import { RevealOnScroll } from "@/components/home/reveal-on-scroll";
import { LocalizedLink } from "@/components/i18n/localized-link";
import type { TrendingStyleItem } from "@/lib/home/discovery";
import { useI18n } from "@/lib/i18n/context";
import { useTrendingStyles } from "@/lib/swr";
import { TrendingStylesSkeleton } from "./_skeletons";

const limit = 8;

// The published homepage samples the catalog at regular intervals when
// analytics are unavailable. Only live results have totals and progress bars.
function fallbackStyles(styles: TrendingStyleItem[]) {
  const step = Math.max(1, Math.floor(styles.length / limit));
  return styles.filter((_, index) => index % step === 0).slice(0, limit)
    .map((style) => ({ style, total: null }));
}

export function TrendingStyles({ styles }: { styles: TrendingStyleItem[] }) {
  const { t, locale } = useI18n();
  const { data, isLoading } = useTrendingStyles(limit);
  const bySlug = useMemo(() => new Map(styles.map((style) => [style.slug, style])), [styles]);
  if (isLoading) return <TrendingStylesSkeleton />;

  const ranked = (data?.top ?? []).flatMap(({ slug, total }) => {
    const style = bySlug.get(slug);
    return style && total > 0 ? [{ style, total }] : [];
  });
  const items = ranked.length ? ranked : fallbackStyles(styles);
  if (!items.length) return null;

  const maxCount = ranked[0]?.total ?? 1;
  const zh = locale === "zh";

  return (
    <section id="home-trending" className="border-b border-border scroll-mt-24" aria-labelledby="home-trending-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-10 sm:py-12 md:py-16">
        <div className="flex items-end justify-between mb-6 sm:mb-8">
          <RevealOnScroll variant="soft" className="space-y-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-muted" aria-hidden />
              <p className="text-[11px] tracking-[0.16em] uppercase text-muted">{t("analytics.trending.label")}</p>
            </div>
            <h2 id="home-trending-title" className="text-[1.6rem] sm:text-2xl md:text-3xl leading-tight tracking-tight">
              {t("analytics.trending.title")}
            </h2>
          </RevealOnScroll>
          <LocalizedLink
            href="/styles"
            className="text-sm text-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-colors flex items-center gap-1"
          >
            {t("home.viewAll")} <ArrowRight className="w-3 h-3" aria-hidden />
          </LocalizedLink>
        </div>
        <CatalogAnalytics
          surface="home"
          contextKey="home-trending"
          className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 scrollbar-hide md:mx-0 md:grid md:grid-cols-3 lg:grid-cols-4 md:gap-4 md:overflow-visible md:px-0 md:pb-0 [content-visibility:auto] [contain-intrinsic-size:1px_560px]"
        >
          {items.map(({ style, total }, index) => (
            <RevealOnScroll key={style.slug} variant="upSubtle" delayMs={80 + index * 35} disableDelayOnMobile>
              <LocalizedLink
                href={`/styles/${style.slug}`}
                data-catalog-style-slug={style.slug}
                data-catalog-style-rank={index + 1}
                className="group block min-w-[14.5rem] border border-border p-3 sm:p-4 md:min-w-0 motion-safe:transition-[border-color,transform,box-shadow] motion-safe:duration-200 hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-safe:hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-muted tabular-nums">#{index + 1}</span>
                  <h3 className="text-sm font-medium group-hover:text-accent group-focus-visible:text-accent transition-colors truncate">
                    {zh ? style.name : style.nameEn || style.name}
                  </h3>
                </div>
                <div className="h-1 flex mb-3">
                  <div className="flex-1" style={{ backgroundColor: style.colors.primary }} />
                  <div className="flex-1" style={{ backgroundColor: style.colors.secondary }} />
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span>{zh ? style.nameEn : style.name}</span>
                    {total !== null && <span className="tabular-nums">{total}</span>}
                  </div>
                  {total !== null && (
                    <div className="h-1.5 bg-zinc-100 dark:bg-zinc-800">
                      <div
                        className="h-full bg-foreground/60 motion-safe:transition-[width] motion-safe:duration-500"
                        style={{ width: `${Math.max((total / maxCount) * 100, 8)}%` }}
                      />
                    </div>
                  )}
                </div>
                <span className="inline-block mt-3 text-[10px] px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-muted uppercase tracking-wider">
                  {style.category}
                </span>
              </LocalizedLink>
            </RevealOnScroll>
          ))}
        </CatalogAnalytics>
      </div>
    </section>
  );
}

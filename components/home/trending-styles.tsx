"use client";

import { ArrowRight } from "lucide-react";
import { CatalogAnalytics } from "@/components/analytics/catalog-analytics";
import { HomeStyleCard } from "@/components/home/home-style-card";
import { LocalizedLink } from "@/components/i18n/localized-link";
import type { PreviewItem } from "@/lib/home/discovery";
import { useI18n } from "@/lib/i18n/context";
import type { StyleMeta } from "@/lib/styles/meta";
import { useTrendingStyles } from "@/lib/swr";
import featuredStyles from "./featured-styles.module.css";

interface TrendingStylesProps {
  styles: PreviewItem[];
  featured: StyleMeta[];
}

export function TrendingStyles({ styles, featured }: TrendingStylesProps) {
  const { t, locale } = useI18n();
  const { data } = useTrendingStyles(8);
  const bySlug = new Map(styles.map((style) => [style.slug, style]));
  const popular = (data?.top ?? []).flatMap(({ slug, total }) => {
    const style = bySlug.get(slug);
    return style && total > 0 ? [{ style, total }] : [];
  });
  const zh = locale === "zh";

  return (
    <section id="home-trending" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-8 sm:px-6 sm:py-12 md:px-12">
      <div className="mb-5 flex items-center justify-between gap-4 sm:mb-7">
        <h2 className="text-2xl leading-tight sm:text-3xl">
          {zh ? "精选风格" : "Featured styles"}
        </h2>
        <LocalizedLink href="/styles" className="inline-flex min-h-11 items-center gap-1.5 text-sm hover:underline hover:underline-offset-4">
          {t("home.viewAll")} <ArrowRight size={15} aria-hidden />
        </LocalizedLink>
      </div>
      <CatalogAnalytics surface="home" contextKey="home-featured" className={featuredStyles.grid}>
        {featured.map((style, index) => (
          <HomeStyleCard key={style.slug} style={style} analyticsRank={index + 1} />
        ))}
      </CatalogAnalytics>
      {popular.length > 0 && (
        <div className="mt-9 border-t border-border pt-6">
          <h2 className="mb-3 text-xl">{t("analytics.trending.title")}</h2>
          <ol className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
            {popular.map(({ style, total }, index) => (
              <li key={style.slug}>
                <LocalizedLink
                  href={`/styles/${style.slug}`}
                  className="flex min-h-12 items-center gap-3 border-b border-border text-sm hover:underline"
                >
                  <span className="text-xs tabular-nums text-muted">{index + 1}</span>
                  <span className="truncate">{zh ? style.name : style.nameEn}</span>
                  <span className="ml-auto text-xs tabular-nums text-muted">{total}</span>
                </LocalizedLink>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}

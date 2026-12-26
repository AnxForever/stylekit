"use client";

import { useState, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { CatalogAnalytics } from "@/components/analytics/catalog-analytics";
import { HomeStyleCard } from "@/components/home/home-style-card";
import { LocalizedLink } from "@/components/i18n/localized-link";
import type { HomeDiscovery, PreviewItem } from "@/lib/home/discovery";
import { useI18n } from "@/lib/i18n/context";
import { useTrendingStyles } from "@/lib/swr";
import { cn } from "@/lib/utils";
import featuredStyles from "./featured-styles.module.css";
import { navigateChoices } from "./navigate-choices";

interface TrendingStylesProps {
  styles: PreviewItem[];
  featured: HomeDiscovery["featured"];
}

const previewModes = [
  { id: "pages", zh: "页面", en: "Pages" },
  { id: "components", zh: "组件", en: "Components" },
] as const;

export function TrendingStyles({ styles, featured }: TrendingStylesProps) {
  const { t, locale } = useI18n();
  const [mode, setMode] = useState<(typeof previewModes)[number]["id"]>("pages");
  const { data } = useTrendingStyles(8);
  const bySlug = new Map(styles.map((style) => [style.slug, style]));
  const popular = (data?.top ?? []).flatMap(({ slug, total }) => {
    const style = bySlug.get(slug);
    return style && total > 0 ? [{ style, total }] : [];
  });
  const zh = locale === "zh";

  return (
    <section id="home-trending" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-8 sm:px-6 sm:py-12 md:px-12">
      <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mb-7">
        <h2 className="text-2xl leading-tight sm:text-3xl">
          {zh ? "精选风格" : "Featured styles"}
        </h2>
        <div
          role="group"
          aria-label={zh ? "风格预览方式" : "Style preview mode"}
          onKeyDown={navigateChoices}
          className="order-last flex w-full gap-1 rounded-lg bg-foreground/5 p-1 sm:order-none sm:w-auto"
        >
          {previewModes.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={mode === option.id}
              onClick={() => setMode(option.id)}
              className="min-h-11 flex-1 cursor-pointer rounded-md px-3 text-sm font-medium text-foreground/70 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground aria-pressed:bg-foreground aria-pressed:text-background motion-safe:transition-colors sm:min-h-9"
            >
              {option[locale]}
            </button>
          ))}
        </div>
        <LocalizedLink href="/styles" className="ml-auto inline-flex min-h-11 items-center gap-1.5 text-sm hover:underline hover:underline-offset-4">
          {t("home.viewAll")} <ArrowRight size={15} aria-hidden />
        </LocalizedLink>
      </div>
      <CatalogAnalytics
        surface="home"
        contextKey="home-featured"
        className={cn(featuredStyles.grid, mode === "pages" && featuredStyles.pages)}
      >
        {featured.map((style, index) => (
          <div
            key={style.slug}
            style={{ "--page-cover": `url("/templates/covers/${style.templateId}.webp")` } as CSSProperties}
          >
            <HomeStyleCard style={style} analyticsRank={index + 1} />
          </div>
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

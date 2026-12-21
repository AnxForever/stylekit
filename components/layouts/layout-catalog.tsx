"use client";

import { ArrowUpRight } from "lucide-react";
import { FilterRow, LibraryHeading, LibrarySearch } from "@/components/catalog/library-controls";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { AddToKitButton } from "@/components/kit/add-to-kit-button";
import { LayoutMode } from "@/components/layouts/layout-mode";
import { LayoutWireframe } from "@/components/layouts/layout-wireframe";
import { StyleCoverPreview } from "@/components/style-preview/style-cover-preview";
import { useLibraryQuery } from "@/lib/hooks/use-library-query";
import { useI18n } from "@/lib/i18n/context";
import type { StyleMeta } from "@/lib/styles/meta";
import { getScenarioLabel, getStyleScenarios, STYLE_SCENARIOS } from "@/lib/styles/scenarios";

type LayoutItem = Pick<StyleMeta, "slug" | "name" | "nameEn" | "description" | "descriptionEn" | "keywords">;

export function LayoutCatalog({ layouts }: { layouts: LayoutItem[] }) {
  const { locale, t } = useI18n();
  const zh = locale === "zh";
  const [params, update] = useLibraryQuery();
  const styled = params.get("view") === "example";
  const search = params.get("q") ?? "";
  const query = search.trim().toLowerCase();
  const scenarios = STYLE_SCENARIOS.filter((key) =>
    layouts.some((layout) => getStyleScenarios(layout).includes(key))
  );
  const scenario = scenarios.find((key) => key === params.get("scenario")) ?? "all";
  const visible = layouts.filter((layout) => {
    const useCases = getStyleScenarios(layout);
    if (scenario !== "all" && !useCases.includes(scenario)) return false;
    if (!query) return true;
    return [
      layout.name, layout.nameEn, layout.slug, layout.description, layout.descriptionEn, ...layout.keywords,
      ...useCases.flatMap((key) => [getScenarioLabel(key, "zh"), getScenarioLabel(key, "en")]),
    ].join(" ").toLowerCase().includes(query);
  });

  return (
    <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 md:px-12">
      <LibraryHeading
        title={zh ? "页面布局" : "Page layouts"}
        description={zh
          ? "用线框比较导航、内容分区和阅读顺序，切换到实例看页面效果。"
          : "Compare navigation and reading order in wireframes. Switch to examples to see how each page looks."}
      />
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
        <div className="min-w-[min(100%,13rem)] flex-1">
          <LibrarySearch id="layouts-search" value={search} onChange={(q) => update({ q })}
            placeholder={zh ? "搜索布局或使用场景" : "Search layouts or use cases"} />
        </div>
        <LayoutMode styled={styled} onChange={(example) => update({ view: example ? "example" : null })} />
      </div>
      <div className="mt-3">
        <FilterRow
          label={zh ? "按场景筛选" : "Filter by use case"}
          options={[
            { key: "all" as const, label: zh ? "全部" : "All" },
            ...scenarios.map((key) => ({ key, label: getScenarioLabel(key, locale) })),
          ]}
          selected={scenario}
          onSelect={(key) => update({ scenario: key === "all" || key === scenario ? null : key })}
        />
      </div>
      <div className="mb-5 mt-2 flex items-center gap-4 border-b border-border pb-3 text-sm">
        <p className="flex min-h-10 items-center text-foreground/70" aria-live="polite" aria-atomic="true">
          {zh ? `${visible.length} 种布局` : `${visible.length} ${visible.length === 1 ? "layout" : "layouts"}`}
        </p>
        {(query || scenario !== "all") && (
          <button type="button" className="min-h-10 underline underline-offset-4" onClick={() => update({ scenario: null, q: null })}>
            {t("styles.resetFilters")}
          </button>
        )}
      </div>
      {visible.length === 0 && <p className="py-16 text-center text-muted">{t("common.noResults")}</p>}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 lg:grid-cols-3">
        {visible.map((layout) => {
          const name = zh ? layout.name : layout.nameEn;
          return (
            <article key={layout.slug} className="group relative min-w-0 border border-border bg-background transition-colors hover:border-foreground/50">
              <LocalizedLink
                href={`/styles/${layout.slug}`}
                aria-label={name}
                className="block h-full focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <div className="flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-border bg-foreground/[0.02]">
                  {styled ? (
                    <StyleCoverPreview styleSlug={layout.slug} interactive={false} />
                  ) : (
                    <LayoutWireframe slug={layout.slug} className="px-2 pt-4 sm:p-5" />
                  )}
                </div>
                <div className="p-3 sm:p-4">
                  <div className="flex items-center justify-between gap-1">
                    <h2 className="text-base leading-snug sm:text-lg">{name}</h2>
                    <ArrowUpRight size={16} className="hidden text-muted group-hover:text-foreground sm:block" aria-hidden />
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-foreground/70">
                    {zh ? layout.description : layout.descriptionEn}
                  </p>
                  <p className="mt-3 text-xs leading-5 text-muted">
                    {getStyleScenarios(layout, 2).map((key) => getScenarioLabel(key, locale)).join(zh ? "、" : ", ")}
                  </p>
                </div>
              </LocalizedLink>
              <AddToKitButton type="layout" slug={layout.slug} className="absolute right-1 top-1 bg-background/90 sm:right-2 sm:top-2" />
            </article>
          );
        })}
      </div>
    </section>
  );
}

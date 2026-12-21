"use client";

import { useState, useDeferredValue, useMemo, useRef, useEffect } from "react";
import { FilterRow, LibraryHeading, LibrarySearch } from "@/components/catalog/library-controls";
import { Button } from "@/components/ui/button";
import { useLibraryQuery } from "@/lib/hooks/use-library-query";
import { useI18n } from "@/lib/i18n/context";
import { useFavorites } from "@/lib/favorites/context";
import { StyleCard } from "@/components/home/style-card";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Heart, Loader2, SlidersHorizontal } from "lucide-react";
import type { StyleMeta, StyleTag } from "@/lib/styles/meta";
import {
  getScenarioLabel,
  STYLE_SCENARIOS,
} from "@/lib/styles/scenarios";
import { useStyleStats } from "@/lib/swr";
import { observeCatalogImpressions } from "@/lib/analytics/catalog-impressions";
import { STYLE_CATEGORIES, STYLE_TAGS } from "@/lib/styles/meta-types";
import {
  clearStyleCatalogReturnUrl,
  STYLE_CATALOG_RETURN_URL_KEY,
} from "@/lib/navigation/smart-back";
import {
  DEFAULT_TYPE_FILTER,
  parseStylesSearchParams,
  type CategoryFilter,
  type TypeFilter,
} from "@/lib/styles/catalog-query";
import { isStatsDrivenSort } from "@/lib/styles/catalog-sort";
import { selectCatalogStyles } from "@/lib/styles/catalog-filter";

const INITIAL_VISIBLE_STYLE_COUNT = 24;
const VISIBLE_STYLE_COUNT_STEP = 24;

interface StylesContentProps {
  allStyles: StyleMeta[];
}

export function StylesContent({ allStyles }: StylesContentProps) {
  const { t, locale } = useI18n();
  const { favorites } = useFavorites();
  const zh = locale === "zh";
  const [params, replaceFilters] = useLibraryQuery();
  const { type: activeType, category: activeCategory, tags: activeTags, showFavorites, sort: sortBy, query: searchQuery, scenario: activeScenario } =
    useMemo(() => parseStylesSearchParams(params), [params]);
  const isVisualBaseline = params.get("visual-baseline") === "1";
  const [filtersOpen, setFiltersOpen] = useState(false);

  function update(changes: Record<string, string | null>) {
    clearStyleCatalogReturnUrl();
    replaceFilters(changes);
  }

  function resetFilters() {
    update({ type: null, category: null, tags: null, fav: null, sort: null, q: null, scenario: null });
  }

  // The server already provides the immutable curated catalog. Re-fetching
  // `/api/styles` on mount duplicated the full metadata payload and delayed
  // the first filter interaction; keep the RSC payload as the single source.
  const catalogStyles: StyleMeta[] = allStyles;
  const catalogGridRef = useRef<HTMLDivElement>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const hasMountedVisibleCountRef = useRef(false);

  const [visibleStyleCount, setVisibleStyleCount] = useState(INITIAL_VISIBLE_STYLE_COUNT);
  const activeTagsKey = activeTags.join(",");
  const deferredActiveType = useDeferredValue(activeType);
  const deferredActiveCategory = useDeferredValue(activeCategory);
  const deferredShowFavorites = useDeferredValue(showFavorites);
  const deferredSortBy = useDeferredValue(sortBy);
  // Popularity signals are only fetched once a sort actually needs them, so the
  // default catalog view still costs exactly one request.
  const needsStyleStats = isStatsDrivenSort(sortBy) || isStatsDrivenSort(deferredSortBy);
  const { data: styleStatsData, isLoading: isLoadingStyleStats } =
    useStyleStats(needsStyleStats);
  const styleStats = styleStatsData?.stats;
  // When a signal is unavailable the sort silently degrades to popularity, so
  // say so instead of showing an order the numbers do not support.
  const isSortSignalDegraded = useMemo(() => {
    const degraded = styleStatsData?.degraded ?? [];
    if (deferredSortBy === "favorites") return degraded.includes("favorites");
    if (deferredSortBy === "rating") return degraded.includes("ratings");
    return false;
  }, [deferredSortBy, styleStatsData]);
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const deferredActiveScenario = useDeferredValue(activeScenario);
  const trimmedSearchQuery = searchQuery.trim();
  const trimmedDeferredSearchQuery = deferredSearchQuery.trim().toLowerCase();
  const deferredActiveTagsKey = useDeferredValue(activeTagsKey);
  const deferredActiveTags = useMemo(
    () => (
      deferredActiveTagsKey.length > 0
        ? (deferredActiveTagsKey.split(",") as StyleTag[])
        : []
    ),
    [deferredActiveTagsKey]
  );
  // 页面加载时恢复滚动位置
  // 重要：在 state 状态确定后才恢复滚动，避免state改变时被打断
  useEffect(() => {
    const savedScroll = sessionStorage.getItem("styles-scroll-position");
    if (savedScroll) {
      // 只恢复到离开时的可见数量（而非全量 143+），返回渲染量减半以上
      const savedCount = parseInt(
        sessionStorage.getItem("styles-visible-count") ?? "",
        10
      );
      setVisibleStyleCount(
        Number.isFinite(savedCount) && savedCount >= INITIAL_VISIBLE_STYLE_COUNT
          ? savedCount
          : Number.MAX_SAFE_INTEGER
      );
      const y = parseInt(savedScroll, 10);
      // 等列表高度真正容得下目标位置再滚动（最多约 30 帧），
      // 替代固定 150ms 延迟——慢设备上定时器常在布局就位前触发导致落点错位
      let attempts = 0;
      const tryScroll = () => {
        attempts += 1;
        const maxY =
          document.documentElement.scrollHeight - window.innerHeight;
        if (maxY >= y || attempts > 30) {
          window.scrollTo({ top: y, behavior: "instant" });
          return;
        }
        requestAnimationFrame(tryScroll);
      };
      requestAnimationFrame(tryScroll);
      // 恢复后清除，避免刷新页面也滚动
      sessionStorage.removeItem("styles-scroll-position");
    }
  }, []);

  // 记录当前可见数量，供返回恢复时精确还原（点击卡片时 scrollY 由 StyleCard 写入）
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    sessionStorage.setItem(
      "styles-visible-count",
      String(Math.min(visibleStyleCount, catalogStyles.length))
    );
  }, [visibleStyleCount, catalogStyles.length]);

  // Preserve the catalog state when a showcase links back without a query.
  useEffect(() => {
    const saved = sessionStorage.getItem(STYLE_CATALOG_RETURN_URL_KEY);
    if (!saved || window.location.search) return;
    try {
      const url = new URL(saved, window.location.origin);
      if (url.origin === window.location.origin && url.search) {
        clearStyleCatalogReturnUrl();
        replaceFilters(Object.fromEntries(url.searchParams));
      }
    } catch {
      // A stale return URL must not prevent browsing the catalog.
    }
  }, [replaceFilters]);

  const typeFilters = [
    { key: "all", label: t("styles.typeAll") },
    { key: "visual", label: t("styles.typeVisual") },
    { key: "layout", label: t("styles.typeLayout") },
  ] as const satisfies readonly { key: TypeFilter; label: string }[];

  const categoryLabels: Record<CategoryFilter, string> = useMemo(
    () => ({
      all: locale === "zh" ? "全部分类" : "All categories",
      modern: locale === "zh" ? "现代" : "Modern",
      retro: locale === "zh" ? "复古" : "Retro",
      minimal: locale === "zh" ? "极简" : "Minimal",
      expressive: locale === "zh" ? "表现力" : "Expressive",
    }),
    [locale]
  );

  const availableTags = STYLE_TAGS;
  const tagLabels: Record<StyleTag, string> = useMemo(
    () => ({
      retro: t("styles.tagRetro"),
      "high-contrast": t("styles.tagHighContrast"),
      responsive: t("styles.tagResponsive"),
      "brand-inspired": t("styles.tagBrandInspired"),
      "dark-theme": t("styles.tagDarkTheme"),
      colorful: t("styles.tagColorful"),
      "hand-drawn": t("styles.tagHandDrawn"),
      glassmorphic: t("styles.tagGlassmorphic"),
      gradient: t("styles.tagGradient"),
      geometric: t("styles.tagGeometric"),
      "game-ui": t("styles.tagGameUI"),
      "anime-aesthetic": t("styles.tagAnimeAesthetic"),
      "texture-heavy": t("styles.tagTextureHeavy"),
    }),
    [t]
  );
  const advancedFilters = [
    activeType !== DEFAULT_TYPE_FILTER && typeFilters.find((item) => item.key === activeType)?.label,
    activeCategory !== "all" && categoryLabels[activeCategory],
    ...activeTags.map((tag) => tagLabels[tag]),
  ].filter(Boolean);

  function toggleTag(tag: StyleTag) {
    const tags = activeTags.includes(tag)
      ? activeTags.filter((value) => value !== tag)
      : [...activeTags, tag];
    update({ tags: tags.join(",") });
  }

  const filteredStyles = useMemo(() => selectCatalogStyles({
    styles: catalogStyles,
    query: trimmedDeferredSearchQuery,
    type: deferredActiveType,
    category: deferredActiveCategory,
    tags: deferredActiveTags,
    showFavorites: deferredShowFavorites,
    favorites,
    scenario: deferredActiveScenario,
    sort: deferredSortBy,
    stats: styleStats,
  }), [
    catalogStyles,
    deferredActiveCategory,
    deferredActiveTags,
    deferredActiveScenario,
    deferredActiveType,
    deferredShowFavorites,
    deferredSortBy,
    favorites,
    styleStats,
    trimmedDeferredSearchQuery,
  ]);
  const visibleStyles = useMemo(
    () => (isVisualBaseline ? filteredStyles : filteredStyles.slice(0, visibleStyleCount)),
    [filteredStyles, visibleStyleCount, isVisualBaseline]
  );
  const hasMoreStyles = visibleStyles.length < filteredStyles.length;


  useEffect(() => {
    if (!hasMoreStyles || isVisualBaseline) return;
    const sentinel = loadMoreRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setVisibleStyleCount((current) =>
          Math.min(current + VISIBLE_STYLE_COUNT_STEP, filteredStyles.length)
        );
      },
      {
        rootMargin: "0px 0px 600px 0px",
      }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [
    hasMoreStyles,
    filteredStyles.length,
    visibleStyleCount,
    isVisualBaseline,
  ]);

  const hasActiveFilters =
    activeScenario !== "all" ||
    activeCategory !== "all" ||
    activeType !== DEFAULT_TYPE_FILTER ||
    activeTags.length > 0 ||
    showFavorites ||
    sortBy !== "recommended" ||
    trimmedSearchQuery.length > 0;
  const isFiltering =
    (needsStyleStats && isLoadingStyleStats) ||
    activeScenario !== deferredActiveScenario ||
    activeCategory !== deferredActiveCategory ||
    searchQuery !== deferredSearchQuery ||
    activeType !== deferredActiveType ||
    showFavorites !== deferredShowFavorites ||
    sortBy !== deferredSortBy ||
    activeTagsKey !== deferredActiveTagsKey;

  const deferredFilterCount = [
    deferredActiveScenario !== "all",
    deferredActiveCategory !== "all",
    deferredActiveType !== DEFAULT_TYPE_FILTER,
    deferredActiveTags.length > 0,
    deferredShowFavorites,
  ].filter(Boolean).length;
  const catalogImpressionContextKey = [
    deferredActiveScenario,
    deferredActiveCategory,
    deferredActiveType,
    deferredActiveTags.join(","),
    deferredShowFavorites ? "favorites" : "all",
    deferredSortBy,
    trimmedDeferredSearchQuery,
  ].join(":");

  useEffect(() => {
    if (!hasMountedVisibleCountRef.current) {
      hasMountedVisibleCountRef.current = true;
      return;
    }

    setVisibleStyleCount(INITIAL_VISIBLE_STYLE_COUNT);
  }, [catalogImpressionContextKey]);

  useEffect(() => {
    const grid = catalogGridRef.current;
    if (!grid || isFiltering || filteredStyles.length === 0) {
      return;
    }

    return observeCatalogImpressions(
      grid,
      {
        contextKey: catalogImpressionContextKey,
        sort: deferredSortBy,
        filterCount: deferredFilterCount,
        queryPresent: trimmedDeferredSearchQuery.length > 0,
      },
    );
  }, [
    catalogImpressionContextKey,
    deferredFilterCount,
    deferredSortBy,
    filteredStyles.length,
    visibleStyles,
    isFiltering,
    trimmedDeferredSearchQuery,
  ]);

  return (
    <>
      <section>
        <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 md:px-12">
          <LibraryHeading title={t("styles.title")} description={t("styles.description")} />

          <div className="flex items-center gap-2 sm:gap-3">
            <LibrarySearch
              id="styles-search"
              value={searchQuery}
              onChange={(q) => update({ q })}
              placeholder={zh ? "搜索风格、配色或场景" : "Search styles, colors or use cases"}
            />
            <Button
              type="button"
              variant={filtersOpen ? "secondary" : "outline"}
              onClick={() => setFiltersOpen(!filtersOpen)}
              aria-expanded={filtersOpen}
              aria-controls="style-filters"
              className="h-11 gap-2 rounded-md px-3"
            >
              <SlidersHorizontal size={16} aria-hidden />
              {zh ? "筛选" : "Filters"}
              {advancedFilters.length > 0 && <span>{advancedFilters.length}</span>}
            </Button>
            <Button
              type="button"
              variant={showFavorites ? "secondary" : "outline"}
              aria-pressed={showFavorites}
              aria-label={t("styles.favorites")}
              onClick={() => update({ fav: showFavorites ? null : "1" })}
              className="ml-auto h-11 gap-2 rounded-md px-3"
            >
              <Heart size={16} aria-hidden className={showFavorites ? "fill-current" : undefined} />
              <span className="hidden sm:inline">{t("styles.favorites")} ({favorites.length})</span>
            </Button>
          </div>

          <div className="mt-3">
            <FilterRow
              label={zh ? "按场景筛选" : "Filter by use case"}
              options={[
                { key: "all" as const, label: zh ? "全部" : "All" },
                ...STYLE_SCENARIOS.map((key) => ({ key, label: getScenarioLabel(key, locale) })),
              ]}
              selected={activeScenario}
              onSelect={(scenario) => update({ scenario: scenario === "all" || scenario === activeScenario ? null : scenario })}
            />
          </div>

          <div id="style-filters" hidden={!filtersOpen} className="mt-3 space-y-3 rounded-lg border border-border bg-background p-4">
            <div className="grid gap-2 sm:grid-cols-[5rem_minmax(0,1fr)] sm:items-center">
              <span className="text-sm text-muted">{t("styles.type")}</span>
              <FilterRow
                label={t("styles.type")}
                options={typeFilters}
                selected={activeType}
                onSelect={(type) => update({ type: type === DEFAULT_TYPE_FILTER ? null : type })}
              />
            </div>
            <div className="grid gap-2 sm:grid-cols-[5rem_minmax(0,1fr)] sm:items-center">
              <span className="text-sm text-muted">{zh ? "分类" : "Category"}</span>
              <FilterRow
                label={zh ? "分类" : "Category"}
                options={["all" as const, ...STYLE_CATEGORIES].map((key) => ({ key, label: categoryLabels[key] }))}
                selected={activeCategory}
                onSelect={(category) => update({ category: category === "all" ? null : category })}
              />
            </div>
            <div className="grid gap-2 sm:grid-cols-[5rem_minmax(0,1fr)]">
              <span className="pt-1.5 text-sm text-muted">{t("styles.tags")}</span>
              <div role="group" aria-label={t("styles.tags")} className="flex flex-wrap gap-1.5">
                {availableTags.map((tag) => (
                  <Button
                    key={tag}
                    type="button"
                    variant={activeTags.includes(tag) ? "secondary" : "outline"}
                    onClick={() => toggleTag(tag)}
                    aria-pressed={activeTags.includes(tag)}
                    className="h-9 rounded-md px-3"
                  >
                    {tagLabels[tag]}
                  </Button>
                ))}
                {activeTags.length > 0 && (
                  <Button type="button" variant="ghost" onClick={() => update({ tags: null })}>
                    {t("styles.clearTags")}
                  </Button>
                )}
              </div>
            </div>
          </div>
          {!filtersOpen && advancedFilters.length > 0 && (
            <p className="mt-3 text-sm text-foreground/70">{advancedFilters.join(zh ? "、" : ", ")}</p>
          )}
          <div className="mb-5 mt-2 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="text-sm tabular-nums text-foreground/70" aria-live="polite" aria-atomic="true">
                {visibleStyles.length < filteredStyles.length
                  ? zh
                    ? `已显示 ${visibleStyles.length} / ${filteredStyles.length} 个结果`
                    : `Showing ${visibleStyles.length} of ${filteredStyles.length} results`
                  : `${filteredStyles.length} ${t("styles.results")}`}
              </p>
              {isFiltering && <Loader2 className="size-4 motion-safe:animate-spin" aria-hidden />}
              {isSortSignalDegraded && <span className="text-xs text-muted">{t("styles.sortSignalUnavailable")}</span>}
              {hasActiveFilters && (
                <button type="button" className="min-h-10 text-sm underline underline-offset-4" onClick={resetFilters}>
                  {t("styles.resetFilters")}
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="styles-sort" className="sr-only text-sm text-muted sm:not-sr-only">{t("styles.sort")}</label>
              <Select value={sortBy} onValueChange={(value) => update({ sort: value === "recommended" ? null : value })}>
                <SelectTrigger id="styles-sort" className="w-auto min-w-24 gap-2 px-3 sm:min-w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent align="end">
                  <SelectItem value="recommended">{t("styles.sortRecommended")}</SelectItem>
                  <SelectItem value="latest">{t("styles.sortLatest")}</SelectItem>
                  <SelectItem value="popular">{t("styles.sortPopular")}</SelectItem>
                  <SelectItem value="favorites">{t("styles.sortMostFavorited")}</SelectItem>
                  <SelectItem value="rating">{t("styles.sortTopRated")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

            <div
              id="styles-catalog-grid"
              ref={catalogGridRef}
              className={`grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 transition-opacity ${
                isFiltering ? "opacity-70" : ""
              }`}
            >
              {filteredStyles.length === 0 ? (
                <div className="col-span-full py-12 text-center text-muted">
                  {showFavorites && favorites.length === 0 ? (
                    <span className="inline-flex items-center gap-1">
                      {t("styles.noFavorites")} <Heart className="w-4 h-4" />
                    </span>
                  ) : (
                    t("common.noResults")
                  )}
                </div>
              ) : (
                visibleStyles.map((style: StyleMeta, index: number) => (
                  <div
                    key={style.slug}
                    data-catalog-style-slug={style.slug}
                    data-catalog-style-rank={index + 1}
                    className="[content-visibility:auto] [contain-intrinsic-size:1px_540px]"
                  >
                    <StyleCard style={style} variant="compact" />
                  </div>
                ))
              )}
            </div>
            {hasMoreStyles ? (
              <div ref={loadMoreRef} aria-hidden="true" className="h-px" />
            ) : null}
          {!hasMoreStyles &&
          filteredStyles.length > INITIAL_VISIBLE_STYLE_COUNT &&
          !isVisualBaseline ? (
            <p className="mt-6 text-center text-xs text-muted">
              {locale === "zh"
                ? `已显示全部 ${filteredStyles.length} 种风格`
                : `All ${filteredStyles.length} styles loaded`}
            </p>
          ) : null}
        </div>
      </section>

      {/* The guide used to sit between the page header and the grid, so a
          reader who clicked "styles" landed on three paragraphs before seeing
          a single style. It reads as an epilogue to the catalog now. */}
      <section className="border-t border-border" aria-labelledby="style-library-guide">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 md:grid-cols-[1.4fr_1fr] md:px-12 md:py-10">
          <div>
            <h2 id="style-library-guide" className="text-xl md:text-2xl">
              {locale === "zh" ? "如何选择网页设计风格" : "How to choose a web design style"}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              {locale === "zh"
                ? "先看用户要完成的任务。需要对照数据时，优先比较列对齐和数字层级；展示作品时，先看图片比例和留白。选好方向后，下载 design.md，把配色、排版和组件规则交给 AI。"
                : "Start with the task. For a dashboard, compare column alignment and number hierarchy. For a portfolio, compare image proportions and whitespace. Download design.md to give your agent the chosen palette, type and component rules."}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
              <LocalizedLink href="/styles/swiss-style" className="text-foreground underline underline-offset-4 hover:no-underline">
                {locale === "zh" ? "瑞士国际主义风格" : "Swiss International Style"}
              </LocalizedLink>
              {locale === "zh" ? "用网格组织密集信息；" : " uses grids to organize dense information. "}
              <LocalizedLink href="/styles/editorial" className="text-foreground underline underline-offset-4 hover:no-underline">
                {locale === "zh" ? "编辑杂志风" : "Editorial design"}
              </LocalizedLink>
              {locale === "zh" ? "用字号和留白引导阅读；" : " guides reading with type and space. "}
              <LocalizedLink href="/styles/glassmorphism" className="text-foreground underline underline-offset-4 hover:no-underline">
                {locale === "zh" ? "玻璃拟态" : "Glassmorphism"}
              </LocalizedLink>
              {locale === "zh" ? "用半透明面板区分前后层次，选用时要检查背景变化后的文字对比度。" : " separates layers with translucent panels. Check text contrast against changing backgrounds."}
            </p>
          </div>
          <nav aria-label={locale === "zh" ? "设计资源导航" : "Design resource navigation"} className="grid gap-2 text-sm">
            <LocalizedLink href="/collections" className="border border-border px-4 py-3 transition-colors hover:border-foreground">
              {locale === "zh" ? "按主题浏览风格合集 →" : "Browse style collections by theme →"}
            </LocalizedLink>
            <LocalizedLink href="/ui-prompts" className="border border-border px-4 py-3 transition-colors hover:border-foreground">
              {locale === "zh" ? "使用 UI 与前端提示词 →" : "Use UI and frontend prompts →"}
            </LocalizedLink>
            <LocalizedLink href="/templates" className="border border-border px-4 py-3 transition-colors hover:border-foreground">
              {locale === "zh" ? "查看 Next.js 页面模板 →" : "Explore Next.js page templates →"}
            </LocalizedLink>
          </nav>
        </div>
      </section>

    </>
  );
}

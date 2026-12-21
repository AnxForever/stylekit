"use client";

import { useDeferredValue, useMemo, useRef, useState } from "react";
import { ArrowUpRight, SlidersHorizontal } from "lucide-react";
import { AnimationCard, AnimationCardPreviewStyles } from "@/components/animations/animation-card";
import { AnimationShowcase } from "@/components/animations/animation-showcase";
import { FilterRow, LibraryHeading, LibrarySearch } from "@/components/catalog/library-controls";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import type { AnimationCategory, AnimationMeta, AnimationTrigger } from "@/lib/animations/types";
import { useLibraryQuery } from "@/lib/hooks/use-library-query";
import { useI18n } from "@/lib/i18n/context";
import { localizeHref } from "@/lib/i18n/routing";
import type { TranslationKey } from "@/lib/i18n/translations";

type CategoryFilter = AnimationCategory | "all";
type TriggerFilter = AnimationTrigger | "all";
type DifficultyFilter = AnimationMeta["difficulty"] | "all";

interface AnimationsContentProps {
  allAnimations: AnimationMeta[];
  interactionCount: number;
}

const categoryKeys: { key: CategoryFilter; i18nKey: TranslationKey }[] = [
  { key: "all", i18nKey: "animations.filterAll" },
  { key: "entrance", i18nKey: "animations.categoryEntrance" },
  { key: "exit", i18nKey: "animations.categoryExit" },
  { key: "hover", i18nKey: "animations.categoryHover" },
  { key: "pointer", i18nKey: "animations.categoryPointer" },
  { key: "scroll", i18nKey: "animations.categoryScroll" },
  { key: "text", i18nKey: "animations.categoryText" },
  { key: "loading", i18nKey: "animations.categoryLoading" },
  { key: "background", i18nKey: "animations.categoryBackground" },
  { key: "transition", i18nKey: "animations.categoryTransition" },
  { key: "micro-interaction", i18nKey: "animations.categoryMicroInteraction" },
];

const triggerKeys: { key: TriggerFilter; i18nKey: TranslationKey }[] = [
  { key: "all", i18nKey: "animations.filterAll" },
  { key: "on-mount", i18nKey: "animations.triggerOnMount" },
  { key: "on-scroll", i18nKey: "animations.triggerOnScroll" },
  { key: "on-hover", i18nKey: "animations.triggerOnHover" },
  { key: "on-click", i18nKey: "animations.triggerOnClick" },
  { key: "continuous", i18nKey: "animations.triggerContinuous" },
  { key: "manual", i18nKey: "animations.triggerManual" },
];

const difficultyKeys: { key: DifficultyFilter; i18nKey: TranslationKey }[] = [
  { key: "all", i18nKey: "animations.filterAll" },
  { key: "beginner", i18nKey: "animations.difficultyBeginner" },
  { key: "intermediate", i18nKey: "animations.difficultyIntermediate" },
  { key: "advanced", i18nKey: "animations.difficultyAdvanced" },
];

const defaultFilters = { category: null, trigger: null, difficulty: null, source: null, q: null };

export function AnimationsContent({ allAnimations, interactionCount }: AnimationsContentProps) {
  const { t, locale } = useI18n();
  const zh = locale === "zh";
  const [params, update] = useLibraryQuery();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const guideButton = useRef<HTMLButtonElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const sources = useMemo(() => Array.from(new Set(
    allAnimations.map((item) => item.attribution?.source ?? "StyleKit")
  )).sort(), [allAnimations]);

  const category = categoryKeys.find(({ key }) => key === params.get("category"))?.key ?? "all";
  const trigger = triggerKeys.find(({ key }) => key === params.get("trigger"))?.key ?? "all";
  const difficulty = difficultyKeys.find(({ key }) => key === params.get("difficulty"))?.key ?? "all";
  const source = sources.find((name) => name === params.get("source")) ?? "all";
  const search = params.get("q") ?? "";
  const query = useDeferredValue(search.trim().toLowerCase());
  const secondary = [
    trigger !== "all" && triggerKeys.find(({ key }) => key === trigger)?.i18nKey,
    difficulty !== "all" && difficultyKeys.find(({ key }) => key === difficulty)?.i18nKey,
  ].flatMap((key) => key ? [t(key)] : []);
  if (source !== "all") secondary.push(source);

  const filtered = useMemo(() => allAnimations.filter((item) => {
    if (category !== "all" && item.category !== category) return false;
    if (trigger !== "all" && item.trigger !== trigger) return false;
    if (difficulty !== "all" && item.difficulty !== difficulty) return false;
    if (source !== "all" && (item.attribution?.source ?? "StyleKit") !== source) return false;
    if (!query) return true;
    return [
      item.name, item.nameEn, item.slug, item.description, item.category, ...item.keywords, ...item.tags,
    ].join(" ").toLowerCase().includes(query);
  }), [allAnimations, category, trigger, difficulty, source, query]);

  const grouped = category === "all" && !secondary.length && !query;
  const sections = grouped
    ? categoryKeys.filter(({ key }) => key !== "all").map(({ key, i18nKey }) => ({
        key, label: t(i18nKey), items: filtered.filter((item) => item.category === key),
      }))
    : [{ key: "results", label: "", items: filtered }];

  function selectCategory(key: CategoryFilter, fromGuide = false) {
    update({ ...(fromGuide ? defaultFilters : {}), category: key === "all" ? null : key });
    setShowGuide(false);
    if (fromGuide) guideButton.current?.focus({ preventScroll: true });
    if (fromGuide || (results.current?.getBoundingClientRect().top ?? 0) < 0) {
      requestAnimationFrame(() => results.current?.scrollIntoView({ block: "start" }));
    }
  }

  return (
    <>
      <AnimationCardPreviewStyles />
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 md:px-12">
        <Breadcrumb items={[
          { label: zh ? "首页" : "Home", href: localizeHref("/", locale) },
          { label: t("nav.animations") },
        ]} />
        <LibraryHeading title={t("animations.title")} description={t("animations.description")}>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              ref={guideButton}
              variant={showGuide ? "secondary" : "outline"}
              className="rounded-md"
              aria-expanded={showGuide}
              onClick={() => setShowGuide(!showGuide)}
            >
              {zh ? "按用途选动效" : "Browse by use case"}
            </Button>
            <LocalizedLink href="/animations/interactions" className="inline-flex min-h-10 items-center gap-1 text-sm hover:underline">
              {zh ? `体验 ${interactionCount} 种交互` : `Try ${interactionCount} interactions`}
              <ArrowUpRight size={15} aria-hidden />
            </LocalizedLink>
          </div>
        </LibraryHeading>
      </div>
      {showGuide && (
        <AnimationShowcase
          allAnimations={allAnimations}
          onSelectCategory={(key) => selectCategory(key, true)}
          onBrowseAll={() => selectCategory("all", true)}
        />
      )}

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 md:px-12">
        <div className="flex items-center gap-2 sm:gap-3">
          <LibrarySearch id="animations-search" value={search} onChange={(q) => update({ q })} placeholder={t("animations.searchPlaceholder")} />
          <Button
            type="button"
            variant={filtersOpen ? "secondary" : "outline"}
            onClick={() => setFiltersOpen(!filtersOpen)}
            aria-expanded={filtersOpen}
            aria-controls="motion-filters"
            className="h-11 gap-2 rounded-md px-3"
          >
            <SlidersHorizontal size={16} aria-hidden />
            {zh ? "筛选" : "Filters"}
            {secondary.length > 0 && <span>{secondary.length}</span>}
          </Button>
          {sources.includes("UI Moments") && (
            <button
              type="button"
              className="ml-auto hidden min-h-11 items-center gap-1.5 text-sm underline-offset-4 hover:underline sm:inline-flex"
              onClick={() => update({ ...defaultFilters, source: "UI Moments" })}
            >
              {zh ? "UI Moments 加载动效" : "UI Moments loaders"}
            </button>
          )}
        </div>
        <div className="sticky top-0 z-30 mt-3 bg-background">
          <FilterRow
            label={t("animations.category")}
            options={categoryKeys.map(({ key, i18nKey }) => ({ key, label: t(i18nKey) }))}
            selected={category}
            onSelect={(key) => selectCategory(key)}
          />
        </div>
        <div id="motion-filters" hidden={!filtersOpen} className="mt-3 space-y-3 rounded-lg border border-border bg-background p-4">
          {[
            { name: "trigger", title: t("animations.trigger"), selected: trigger, options: triggerKeys.map(({ key, i18nKey }) => ({ key, label: t(i18nKey) })) },
            { name: "difficulty", title: t("animations.difficulty"), selected: difficulty, options: difficultyKeys.map(({ key, i18nKey }) => ({ key, label: t(i18nKey) })) },
            { name: "source", title: zh ? "来源" : "Source", selected: source, options: ["all", ...sources].map((key) => ({ key, label: key === "all" ? t("animations.filterAll") : key })) },
          ].map((filter) => (
            <div key={filter.name} className="grid gap-2 sm:grid-cols-[6rem_minmax(0,1fr)] sm:items-center">
              <span className="text-sm text-muted">{filter.title}</span>
              <FilterRow
                label={filter.title}
                options={filter.options}
                selected={filter.selected}
                onSelect={(value) => update({ [filter.name]: value === "all" ? null : value })}
              />
            </div>
          ))}
        </div>
        <div ref={results} id="animations-results-top" className="mb-5 mt-2 flex min-h-14 scroll-mt-14 flex-wrap items-center gap-4 border-b border-border pb-3 text-sm">
          <span aria-live="polite" aria-atomic="true" className="tabular-nums text-foreground/70">
            {filtered.length} {t("animations.results")}
          </span>
          {!filtersOpen && secondary.length > 0 && <span className="text-foreground/70">{secondary.join(zh ? "、" : ", ")}</span>}
          {!grouped && (
            <button type="button" className="min-h-10 underline underline-offset-4" onClick={() => update(defaultFilters)}>
              {t("styles.resetFilters")}
            </button>
          )}
        </div>
        {filtered.length === 0 && <p className="py-16 text-center text-muted">{t("animations.noResults")}</p>}
        <div className="space-y-10">
          {sections.map(({ key, label, items }) => items.length > 0 && (
            <section key={key} id={grouped ? `category-${key}` : undefined} className="scroll-mt-16">
              {label && (
                <div className="mb-4 flex items-baseline gap-2">
                  <h2 className="text-xl">{label}</h2>
                  <span className="text-sm tabular-nums text-muted">{items.length}</span>
                </div>
              )}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
                {items.map((animation) => (
                  <div key={animation.slug} className="[content-visibility:auto] [contain-intrinsic-size:1px_340px]">
                    <AnimationCard animation={animation} />
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}

import type { CatalogStats, CatalogSortOption } from "./catalog-sort";
import { sortCatalogStyles } from "./catalog-sort";
import type { CategoryFilter, TypeFilter } from "./catalog-query";
import type { StyleMeta, StyleTag } from "./meta-types";
import { getScenarioLabel, getStyleScenarios, type StyleScenario } from "./scenarios";
import {
  colorIntentMatches,
  expandQueryTerms,
  hasTerm,
} from "@/lib/search/synonyms";

export interface CatalogFilterInput {
  styles: readonly StyleMeta[];
  query: string;
  type: TypeFilter;
  category: CategoryFilter;
  tags: readonly StyleTag[];
  showFavorites: boolean;
  favorites: readonly string[];
  scenario: StyleScenario | "all";
  sort: CatalogSortOption;
  stats?: CatalogStats;
}

function dedupeStyles(styles: readonly StyleMeta[]): StyleMeta[] {
  const seen = new Set<string>();
  return styles.filter((style) => {
    if (seen.has(style.slug)) return false;
    seen.add(style.slug);
    return true;
  });
}

function matchesSearch(
  style: StyleMeta,
  query: string,
  expandedTerms: readonly string[],
): boolean {
  if (!query) return true;

  const scenarios = getStyleScenarios(style);
  const searchableText = [
    style.slug,
    style.name,
    style.nameEn,
    style.description,
    style.descriptionEn,
    ...scenarios.flatMap((scenario) => [
      getScenarioLabel(scenario, "zh"),
      getScenarioLabel(scenario, "en"),
    ]),
    style.styleType,
    style.category,
    ...style.tags,
    ...style.keywords,
  ]
    .join(" ")
    .toLowerCase();

  if (expandedTerms.some((term) => term.length > 1 && hasTerm(searchableText, term))) {
    return true;
  }

  const palette = [
    style.colors.primary,
    style.colors.secondary,
    ...style.colors.accent,
  ].filter((color): color is string => typeof color === "string");

  return colorIntentMatches(query, palette);
}

export function selectCatalogStyles({
  styles,
  query,
  type,
  category,
  tags,
  showFavorites,
  favorites,
  scenario,
  sort,
  stats,
}: CatalogFilterInput): StyleMeta[] {
  const normalizedQuery = query.trim().toLowerCase();
  const expandedTerms = expandQueryTerms(normalizedQuery);
  const favoriteSet = new Set(favorites);

  const filtered = dedupeStyles(styles)
    .filter((style) => !showFavorites || favoriteSet.has(style.slug))
    .filter((style) => type === "all" || style.styleType === type)
    .filter((style) => category === "all" || style.category === category)
    .filter(
      (style) =>
        tags.length === 0 || tags.some((tag) => style.tags.includes(tag)),
    )
    .filter(
      (style) =>
        scenario === "all" || getStyleScenarios(style).includes(scenario),
    )
    .filter((style) => matchesSearch(style, normalizedQuery, expandedTerms));

  return sortCatalogStyles(filtered, sort, stats);
}

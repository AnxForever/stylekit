import { getAllAnimationsMeta } from "@/lib/animations/meta";
import type { Locale } from "@/lib/i18n/translations";
import { getAllStylesMeta } from "@/lib/styles/meta";

export interface SearchResult {
  id: string;
  type: "style" | "layout" | "animation" | "tool" | "page";
  title: string;
  description: string;
  href: string;
  keywords: string[];
}

// Only the lazy command palette imports both registries. The public style
// search endpoint and its ranking remain specific to the style catalog.
export function getCatalogSearchItems(locale: Locale): SearchResult[] {
  const zh = locale === "zh";
  return [
    ...getAllStylesMeta().map((style): SearchResult => ({
      id: `${style.styleType}:${style.slug}`,
      type: style.styleType === "layout" ? "layout" : "style",
      title: zh ? style.name : style.nameEn || style.name,
      description: zh ? style.nameEn : style.name,
      href: `/styles/${style.slug}`,
      keywords: [style.slug, style.name, style.nameEn, ...style.keywords],
    })),
    ...getAllAnimationsMeta().map((animation): SearchResult => ({
      id: `animation:${animation.slug}`,
      type: "animation",
      title: zh ? animation.name : animation.nameEn,
      description: zh ? animation.nameEn : animation.name,
      href: `/animations/${animation.slug}`,
      keywords: [
        animation.slug,
        animation.name,
        animation.nameEn,
        animation.category,
        ...animation.keywords,
        ...animation.tags,
      ],
    })),
  ];
}

function score(item: SearchResult, query: string) {
  const title = item.title.toLowerCase();
  const primaryName = item.keywords[1]?.toLowerCase();
  if (primaryName === query) return 8;
  // The secondary line on a catalog result is its name in the other locale.
  // An exact name in either language wins over another item's matching tag.
  if (title === query || item.description.toLowerCase() === query) return 5;
  const keywords = item.keywords.map((keyword) => keyword.toLowerCase());
  if (keywords.includes(query)) return 4;
  if (title.includes(query)) return 3;
  if (keywords.some((keyword) => keyword.includes(query))) return 2;
  return item.description.toLowerCase().includes(query) ? 1 : 0;
}

// Insertion order puts the group with the best match first, so Enter opens
// an exact layout or motion match even when a tool mentions the same word.
export function groupSearchResults(items: SearchResult[], input: string) {
  const query = input.trim().toLowerCase();
  const matches = query
    ? items
        .map((item) => ({ item, score: score(item, query) }))
        .filter((match) => match.score > 0)
        .sort((left, right) => right.score - left.score)
        .map((match) => match.item)
    : items.filter((item) => item.type === "tool" || item.type === "page");

  const groups = new Map<SearchResult["type"], SearchResult[]>();
  for (const item of matches) {
    const group = groups.get(item.type);
    if (group) group.push(item);
    else groups.set(item.type, [item]);
  }
  return Array.from(groups, ([type, items]) => ({ type, items }));
}

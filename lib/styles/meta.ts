/**
 * Lightweight style metadata module.
 *
 * This public entrypoint intentionally exposes only metadata, not component
 * templates, CSS, or AI rules.
 */

import { stylesMeta } from "./meta-registry";
import type { StyleMeta } from "./meta-types";

export type { StyleCategory, StyleType, StyleTag, StyleMeta } from "./meta-types";
export { STYLE_TAGS, STYLE_CATEGORIES, STYLE_TYPES } from "./meta-types";
export { stylesMeta } from "./meta-registry";

const metadataBySlug = new Map(stylesMeta.map((style) => [style.slug, style]));

export function getAllStylesMeta(): StyleMeta[] {
  return stylesMeta;
}

/** Pass only the gallery order and labels from the server layout to the pager. */
export function getShowcaseSequence() {
  return stylesMeta.map(({ slug, nameEn }) => [slug, nameEn] as const);
}

export function getStyleMetaBySlug(slug: string): StyleMeta | undefined {
  return metadataBySlug.get(slug);
}

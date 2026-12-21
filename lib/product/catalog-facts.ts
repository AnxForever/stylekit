import { stylesMeta } from "@/lib/styles/meta-registry";

/**
 * Public catalog facts must come from the catalog itself so marketing copy,
 * structured data, and machine-readable discovery files cannot drift.
 */
export const CURATED_STYLE_COUNT = stylesMeta.length;
export const VISUAL_STYLE_COUNT = stylesMeta.filter((style) => style.styleType === "visual").length;
export const LAYOUT_PATTERN_COUNT = stylesMeta.filter((style) => style.styleType === "layout").length;

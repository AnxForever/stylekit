import type { LocaleCopy } from "@/lib/i18n/locale-copy";

/** Terms supplement the catalog slug and both display names, not a second asset registry. */
export type MethodGuide = LocaleCopy<string> & {
  terms: string[];
  /** Original methods have no downloadable asset. */
  standalone?: boolean;
};

export type MethodGuides = Record<string, MethodGuide>;

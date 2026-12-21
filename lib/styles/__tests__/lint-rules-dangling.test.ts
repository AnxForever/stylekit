import { describe, expect, it } from "vitest";

import { styleLintRules } from "@/lib/styles/lint-rules";
import { styleTokensRegistry } from "@/lib/styles/tokens-registry";

/**
 * A reason key only surfaces when its class is matched. Keys that no class or
 * pattern can produce are dead data: agents read the reason but nothing ever
 * fires it, and the ban it describes silently does not exist.
 */
const slugs = [...new Set([...Object.keys(styleTokensRegistry), ...Object.keys(styleLintRules)])].sort();

function ruleSources(slug: string) {
  const tokens = styleTokensRegistry[slug];
  const curated = styleLintRules[slug];
  const sources: Array<{ name: string; classes: string[]; patterns: RegExp[]; reasons: Record<string, string>; invalid: string[] }> = [];

  if (tokens) {
    const invalid: string[] = [];
    const patterns = tokens.forbidden.patterns.flatMap((source) => {
      try {
        return [new RegExp(source)];
      } catch {
        invalid.push(source);
        return [];
      }
    });
    sources.push({ name: "tokens", classes: tokens.forbidden.classes, patterns, reasons: tokens.forbidden.reasons, invalid });
  }

  if (curated) {
    sources.push({
      name: "curated",
      classes: curated.forbidden.classes,
      patterns: curated.forbidden.patterns.map((pattern) => new RegExp(pattern.source, pattern.flags.replace(/g/g, ""))),
      reasons: curated.forbidden.reasons,
      invalid: [],
    });
  }

  return sources;
}

describe("forbidden reasons always point at a live rule", () => {
  it.each(slugs)("%s has no dangling reason", (slug) => {
    for (const source of ruleSources(slug)) {
      expect(source.invalid, `${slug}/${source.name}: forbidden patterns must compile`).toEqual([]);

      for (const key of Object.keys(source.reasons)) {
        if (key.includes(" ")) continue;
        const live =
          source.classes.includes(key) || source.patterns.some((pattern) => pattern.test(key));
        expect(
          live,
          `${slug}/${source.name}: reason "${key}" never fires — add it to classes/patterns or delete the reason`,
        ).toBe(true);
      }
    }
  });
});

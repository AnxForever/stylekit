import { describe, expect, it } from "vitest";

import { styleLintRules } from "@/lib/styles/lint-rules";
import { lintStyleCode } from "@/lib/styles/style-linter";
import { styleTokensRegistry } from "@/lib/styles/tokens-registry";

/**
 * Styles that deliberately ban nothing: their guidance is required-class
 * contracts plus prose, not exclusions. An entry here must stay rule-free —
 * the check below fails as soon as the style declares a rule.
 */
const NO_FORBIDDEN_BY_DESIGN: Record<string, string> = {
  "pastel-ui": "Only pins required classes; no class is banned.",
  "mobile-editorial": "Only pins required classes; no class is banned.",
  "soft-utility": "Only pins required classes; no class is banned.",
  "quantized-line-field": "Only pins required classes; no class is banned.",
};

const slugs = [...new Set([...Object.keys(styleTokensRegistry), ...Object.keys(styleLintRules)])].sort();

function declaredRules(slug: string) {
  const tokens = styleTokensRegistry[slug];
  const curated = styleLintRules[slug];
  return {
    classes: [...(tokens?.forbidden.classes ?? []), ...(curated?.forbidden.classes ?? [])].filter(
      (cls) => cls.length > 0 && !/\s/.test(cls),
    ),
    patterns: [
      ...(tokens?.forbidden.patterns ?? []),
      ...(curated?.forbidden.patterns.map((pattern) => pattern.source) ?? []),
    ],
  };
}

describe("declared forbidden rules are enforceable", () => {
  it("covers every registered style", () => {
    expect(slugs.length).toBeGreaterThan(0);
  });

  it("allowlist names only rule-free styles", () => {
    for (const slug of Object.keys(NO_FORBIDDEN_BY_DESIGN)) {
      expect(slugs, `${slug} is allowlisted but not registered`).toContain(slug);
      const { classes, patterns } = declaredRules(slug);
      expect(
        classes.length + patterns.length,
        `${slug} declares rules now; remove it from NO_FORBIDDEN_BY_DESIGN`,
      ).toBe(0);
    }
  });

  it.each(slugs)("%s catches a class it declares forbidden", (slug) => {
    if (NO_FORBIDDEN_BY_DESIGN[slug]) return;
    const { classes, patterns } = declaredRules(slug);
    expect(
      classes.length + patterns.length,
      `${slug} declares no forbidden rule and is not allowlisted`,
    ).toBeGreaterThan(0);
    expect(classes.length, `${slug} declares only regex patterns; add one concrete forbidden class`).toBeGreaterThan(0);

    const caught = classes.filter(
      (cls) => lintStyleCode(slug, `<div className="${cls}" />`).violations.length > 0,
    );
    expect(
      caught.length,
      `${slug} declares forbidden classes (${classes.slice(0, 3).join(", ")}) but the linter catches none of them`,
    ).toBeGreaterThan(0);
  });
});

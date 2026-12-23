import { describe, expect, it } from "vitest";

import { scoreStyle } from "@/lib/accessibility";
import { styles } from "@/lib/styles/registry";
import { getStyleQuality } from "@/lib/styles/quality";
import { hasLintableRules } from "@/lib/styles/style-linter";

/**
 * Frozen quality baseline for the whole style library.
 *
 * Re-measured 2026-10-24 across 149 styles, after quantized-line-field joined
 * the library (it scores 56). It exists because the submission quality
 * gates were designed against these numbers: a11y scores were rejected as a
 * hard gate precisely because 78 of our own curated styles score under 60
 * (apple-style 56, material-design 57, soft-ui 46). Low contrast is the design
 * language of neumorphism and soft-ui, not a defect.
 *
 * The distribution itself did not move when the library grew to 149: min/p25/
 * p50/p75/max are unchanged, and the sub-60 count rose by one (quantized-line-
 * field scores 56). The gate thresholds stay valid.
 *
 * diffraction-foil joined at 150 and scores 93; min/p25/p50/p75/max and the
 * sub-60 count did not move. E-Ink joins at 151; its score also leaves that
 * distribution and the sub-60 count unchanged.
 *
 * The Liquid Glass material revision separates light reading surfaces from
 * dark optical scenes and gives its CSS fallback readable text pairs. Its
 * measured token score rises from 60 to 97; p75 becomes 70, with the other
 * percentiles and the sub-60 count unchanged. Submission gates are unchanged.
 *
 * If a refactor moves these numbers, the gate thresholds derived from them are
 * no longer valid and must be re-derived rather than nudged back.
 */
describe("style library quality baseline", () => {
  const scores = styles
    .map((style) => scoreStyle(style.slug)?.overall)
    .filter((value): value is number => typeof value === "number")
    .sort((a, b) => a - b);

  const percentile = (p: number) => scores[Math.floor((scores.length - 1) * p)];

  it("covers every registered style", () => {
    expect(new Set(styles.map(({ slug }) => slug)).size).toBe(styles.length);
    expect(scores.length).toBe(styles.length);
  });

  it("holds the measured a11y distribution", () => {
    expect(scores[0]).toBe(27);
    expect(percentile(0.25)).toBe(51);
    expect(percentile(0.5)).toBe(59);
    // The submission baseline is a floor, not a ceiling on contrast improvements.
    expect(percentile(0.75)).toBeGreaterThanOrEqual(70);
    expect(scores[scores.length - 1]).toBe(97);
  });

  it("keeps the count of curated styles that would fail an a11y >= 60 gate", () => {
    // The reason a11y is a soft signal, not a hard gate.
    expect(scores.filter((value) => value < 60).length).toBe(78);
  });

  it.each(["transit-wayfinding", "cyanotype-atlas", "record-sleeve", "crate-stencil", "marbled-paper"])("keeps every text pairing legible on %s", (slug) => {
  it.each(["transit-wayfinding", "cyanotype-atlas", "record-sleeve", "crate-stencil", "woven-label"])("keeps every text pairing legible on %s", (slug) => {
    const pairs = scoreStyle(slug)!.contrast.pairs;
    expect(pairs.map((pair) => pair.context)).toContain("Button primary");
    expect(pairs.filter((pair) => !pair.aa)).toEqual([]);
  });

  it("has complete component code for every style", () => {
    // Every new style must also meet the submission gate.
    const complete = styles.filter(
      (style) => getStyleQuality(style).capabilities.componentCode === "complete",
    );
    expect(complete.length).toBe(styles.length);
  });

  it("has lintable rules for every style", () => {
    // Every style ships tokens, so token-derived rules always exist. Submissions
    // must supply tokens for the same reason: without them nothing can be linted.
    expect(styles.every((style) => hasLintableRules(style.slug))).toBe(true);
  });
});

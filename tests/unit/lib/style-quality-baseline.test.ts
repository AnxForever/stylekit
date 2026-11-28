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
 * Re-measured 2026-11 across 155 styles after the library-wide contrast pass:
 * accent backgrounds became pale tints and muted text moved up a step, so text
 * set on an accent now clears AA. This is the first change that moved the whole
 * distribution rather than one style at a time. min 27 -> 60, p25 51 -> 72,
 * p50 59 -> 87, p75 70 -> 91, max stays 97, and the sub-60 count falls from 78
 * to 0. The soft-gate rationale in the paragraph above is now historical: no
 * curated style trips an a11y >= 60 gate, and this baseline is what keeps it
 * that way. Re-derive the submission thresholds before loosening any value here.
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
    expect(styles.length).toBe(155);
    expect(scores.length).toBe(styles.length);
  });

  it("holds the measured a11y distribution", () => {
    expect(scores[0]).toBe(60);
    expect(percentile(0.25)).toBe(72);
    expect(percentile(0.5)).toBe(87);
    expect(percentile(0.75)).toBe(91);
    expect(scores[scores.length - 1]).toBe(97);
  });

  it("keeps the count of curated styles that would fail an a11y >= 60 gate", () => {
    // Was 78 before the 2026-11 contrast pass, which is why a11y started as a
    // soft signal. Nothing in the curated library trips the gate today, and
    // this is the assertion that keeps it true for new work.
    expect(scores.filter((value) => value < 60).length).toBe(0);
  });

  it("has complete component code for every style", () => {
    // This one IS a hard gate for submissions: the curated library meets it.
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

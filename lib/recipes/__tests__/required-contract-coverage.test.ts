import { describe, expect, it } from "vitest";

import exemptions from "@/tests/fixtures/required-contract-exemptions.json";
import { getStyleRecipes, getStylesWithRecipes } from "@/lib/recipes";
import { getStyleTokens } from "@/lib/styles/tokens-registry";

/**
 * Every recipe either carries a required-class contract or is listed here with
 * the universal classes that make a contract impossible: components whose only
 * shared classes are layout utilities. The list is the review record, so a new
 * component without a contract fails instead of shipping silently.
 */
const recorded = exemptions as Array<{ slug: string; recipe: string; reason: string; universalSample: string[] }>;

const contractless = (() => {
  const entries: Array<{ slug: string; recipe: string }> = [];
  for (const slug of getStylesWithRecipes()) {
    const recipes = getStyleRecipes(slug);
    const tokens = getStyleTokens(slug);
    if (!recipes || !tokens) continue;
    for (const recipe of Object.values(recipes.recipes)) {
      if ((tokens.required[recipe.id] ?? []).length === 0) entries.push({ slug, recipe: recipe.id });
    }
  }
  return entries.sort((a, b) => `${a.slug}/${a.recipe}`.localeCompare(`${b.slug}/${b.recipe}`));
})();

describe("required contract coverage", () => {
  it("every contractless recipe is recorded with its evidence", () => {
    const key = (entry: { slug: string; recipe: string }) => `${entry.slug}/${entry.recipe}`;
    expect(contractless.map(key)).toEqual(recorded.map(key).sort((a, b) => a.localeCompare(b)));
  });

  it("recorded exemptions explain why no class could be required", () => {
    for (const entry of recorded) {
      expect(entry.reason.length, `${entry.slug}/${entry.recipe} needs a reason`).toBeGreaterThan(0);
      expect(entry.universalSample.length, `${entry.slug}/${entry.recipe} needs the universal classes`).toBeGreaterThan(0);
    }
  });

  it("contracts are non-empty wherever declared", () => {
    for (const slug of getStylesWithRecipes()) {
      const tokens = getStyleTokens(slug);
      if (!tokens) continue;
      for (const [component, classes] of Object.entries(tokens.required)) {
        expect(classes.length, `${slug}/${component} declares an empty contract`).toBeGreaterThan(0);
      }
    }
  });
});

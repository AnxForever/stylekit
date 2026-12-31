import { describe, expect, it } from "vitest";
import { getAllAnimations } from "@/lib/animations";
import { animationsMeta } from "@/lib/animations/meta";
import { getAllStylesMeta } from "@/lib/styles/meta";

const EXISTING_OPEN_SOURCE_ANIMATIONS = [
  "border-beam",
  "handwriting-reveal",
  "hand-drawn-annotation",
] as const;

describe("animation catalog integrity", () => {
  it("keeps full and lightweight registries unique and in sync", () => {
    const fullSlugs = getAllAnimations().map((animation) => animation.slug);
    const metaSlugs = animationsMeta.map((animation) => animation.slug);

    expect(new Set(fullSlugs).size).toBe(fullSlugs.length);
    expect(new Set(metaSlugs).size).toBe(metaSlugs.length);
    expect([...metaSlugs].sort()).toEqual([...fullSlugs].sort());
  });

  it("resolves every related animation and recommended style", () => {
    const animationSlugs = new Set(getAllAnimations().map((animation) => animation.slug));
    const styleSlugs = new Set(getAllStylesMeta().map((style) => style.slug));
    const missing: string[] = [];

    for (const animation of getAllAnimations()) {
      for (const slug of animation.relatedAnimations ?? []) {
        if (!animationSlugs.has(slug)) missing.push(`${animation.slug} -> animation:${slug}`);
      }
      for (const slug of animation.recommendedStyles ?? []) {
        if (!styleSlugs.has(slug)) missing.push(`${animation.slug} -> style:${slug}`);
      }
    }

    expect(missing).toEqual([]);
  });

  it("publishes upstream attribution in full and list metadata", () => {
    const full = new Map(getAllAnimations().map((animation) => [animation.slug, animation]));
    const meta = new Map(animationsMeta.map((animation) => [animation.slug, animation]));

    for (const slug of EXISTING_OPEN_SOURCE_ANIMATIONS) {
      const attribution = full.get(slug)?.attribution;
      expect(attribution, `${slug} full attribution`).toMatchObject({ license: "MIT" });
      expect(attribution?.url, `${slug} source`).toMatch(/^https:\/\/github\.com\//);
      expect(meta.get(slug)?.attribution, `${slug} list attribution`).toEqual(attribution);
    }

    for (const animation of getAllAnimations().filter((item) => item.attribution?.source === "UI Moments")) {
      expect(meta.get(animation.slug)?.attribution).toEqual(animation.attribution);
    }
  });

  it("keeps searchable list metadata aligned with the full definition", () => {
    const full = new Map(getAllAnimations().map((animation) => [animation.slug, animation]));

    for (const item of animationsMeta) {
      const animation = full.get(item.slug);
      expect(animation, item.slug).toBeDefined();
      expect(item.name).toBe(animation?.name);
      expect(item.nameEn).toBe(animation?.nameEn);
      expect(item.category).toBe(animation?.category);
      expect(item.trigger).toBe(animation?.trigger);
      expect(item.difficulty).toBe(animation?.difficulty);
    }
  });
});

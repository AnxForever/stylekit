import { describe, expect, it } from "vitest";
import { getAnimationMetaBySlug } from "@/lib/animations/meta";
import { MOTION_PACKS, getMotionPackById } from "@/lib/animations/packs";

describe("motion packs", () => {
  it("offers an explicit no-motion option and ordered intensity levels", () => {
    expect(MOTION_PACKS.map((pack) => pack.id)).toEqual([
      "none",
      "restrained",
      "editorial",
      "expressive",
    ]);
    expect(getMotionPackById("none")?.animations).toEqual([]);
  });

  it("references only published animation slugs", () => {
    for (const pack of MOTION_PACKS) {
      for (const slug of pack.animations) {
        expect(getAnimationMetaBySlug(slug), `${pack.id}:${slug}`).toBeDefined();
      }
    }
  });

  it("keeps every pack bounded to a small, memorable set", () => {
    for (const pack of MOTION_PACKS) {
      expect(pack.animations.length).toBeLessThanOrEqual(4);
    }
  });
});

import { describe, expect, it } from "vitest";
import {
  getTextRollCharacters,
  getTextRollDelay,
} from "@/lib/animations/text-roll";
import { getNextLoopIndex } from "@/lib/animations/text-loop";
import { getScrollProgress } from "@/lib/animations/scroll-progress";
import {
  getNextTabIndex,
  getTransitionDirection,
} from "@/lib/animations/transition-panel";

describe("Motion Primitives animation helpers", () => {
  describe("text roll", () => {
    it("keeps every character and reserves visible space for whitespace", () => {
      expect(getTextRollCharacters("A B")).toEqual(["A", "\u00A0", "B"]);
      expect(getTextRollCharacters("StyleKit")).toHaveLength(8);
    });

    it("does not split a Unicode code point into surrogate halves", () => {
      expect(getTextRollCharacters("A\u{10400}B")).toEqual([
        "A",
        "\u{10400}",
        "B",
      ]);
    });

    it("bounds the stagger so the complete roll stays within 230ms", () => {
      expect(getTextRollDelay(0, 30)).toBe(0);
      expect(getTextRollDelay(29, 30)).toBe(50);
      expect(180 + getTextRollDelay(29, 30)).toBe(230);
      expect(getTextRollDelay(0, 0)).toBe(0);
    });
  });

  describe("text loop", () => {
    it("advances and wraps without producing an out-of-range index", () => {
      expect(getNextLoopIndex(0, 4)).toBe(1);
      expect(getNextLoopIndex(3, 4)).toBe(0);
    });

    it("stays at the only valid index for single and empty collections", () => {
      expect(getNextLoopIndex(0, 1)).toBe(0);
      expect(getNextLoopIndex(0, 0)).toBe(0);
    });

    it("advances from the visible fallback after the collection shrinks", () => {
      expect(getNextLoopIndex(3, 2)).toBe(1);
      expect(getNextLoopIndex(-1, 2)).toBe(1);
    });
  });

  describe("scroll progress", () => {
    it("returns zero when the container has no scrollable distance", () => {
      expect(getScrollProgress(0, 100, 100)).toBe(0);
      expect(getScrollProgress(20, 80, 100)).toBe(0);
    });

    it("maps the scroll midpoint and clamps overscroll to the track", () => {
      expect(getScrollProgress(100, 300, 100)).toBe(0.5);
      expect(getScrollProgress(-20, 300, 100)).toBe(0);
      expect(getScrollProgress(250, 300, 100)).toBe(1);
    });
  });

  describe("transition panel", () => {
    it("derives motion direction from the selected tab", () => {
      expect(getTransitionDirection(0, 2)).toBe(1);
      expect(getTransitionDirection(2, 0)).toBe(-1);
    });

    it("supports wrapping arrow keys, Home, End, and unrelated keys", () => {
      expect(getNextTabIndex(2, "ArrowRight", 3)).toBe(0);
      expect(getNextTabIndex(0, "ArrowLeft", 3)).toBe(2);
      expect(getNextTabIndex(2, "Home", 3)).toBe(0);
      expect(getNextTabIndex(0, "End", 3)).toBe(2);
      expect(getNextTabIndex(1, "Enter", 3)).toBeNull();
      expect(getNextTabIndex(0, "ArrowRight", 0)).toBeNull();
    });
  });
});

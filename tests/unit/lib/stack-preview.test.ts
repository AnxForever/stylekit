import { describe, expect, it } from "vitest";
import { styles } from "@/lib/styles/registry";
import { getStackPreviewTokens } from "@/lib/styles/stack-preview";

const visualStyles = styles.filter((style) => style.styleType === "visual");

describe("stack preview tokens", () => {
  it("gives every visual style usable classes and readable accent ink", () => {
    for (const style of visualStyles) {
      const tokens = getStackPreviewTokens(style);
      expect(tokens.surface, style.slug).toBeTruthy();
      expect(tokens.surfaceAlt, style.slug).toBeTruthy();
      expect(tokens.surfaceInk, style.slug).toBeTruthy();
      expect(tokens.ink, style.slug).toBeTruthy();
      expect(tokens.border, style.slug).toBeTruthy();
      expect(tokens.radius, style.slug).toBeTruthy();
      expect(tokens.heading, style.slug).toBeTruthy();
      expect(tokens.button, style.slug).toBeTruthy();
      expect(tokens.primaryHex, style.slug).toBe(style.colors.primary);
      expect(["#111111", "#ffffff"], style.slug).toContain(tokens.accentInk);
    }
  });
});

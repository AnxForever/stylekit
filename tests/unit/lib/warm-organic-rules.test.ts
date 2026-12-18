import { describe, expect, it } from "vitest";
import { contrastRatio, meetsAA } from "@/lib/accessibility/wcag";
import { warmOrganic } from "@/lib/styles/warm-organic";

describe("Warm Clay Organic rules", () => {
  it.each([
    ["#B55A3A", "#FFFFFF"],
    ["#A04A2A", "#F5F0EB"],
    ["#56663F", "#F5F0EB"],
    ["#56663F", "#FFFFFF"],
  ])("keeps text color %s on %s at WCAG AA", (foreground, background) => {
    expect(meetsAA(contrastRatio(foreground, background))).toBe(true);
  });

  it("keeps bilingual agent guidance aligned with the accessible accent pairs", () => {
    const guidance = [
      ...warmOrganic.dontList,
      ...(warmOrganic.dontListEn ?? []),
      warmOrganic.aiRules,
      warmOrganic.aiRulesEn ?? "",
    ].join("\n");

    expect(guidance).toContain("#B55A3A");
    expect(guidance).toContain("#A04A2A");
    expect(guidance).toContain("#56663F");
    expect(guidance).not.toContain("唯二的强调色");
    expect(guidance).not.toContain("are the only accent colors");
    expect(guidance).not.toContain("are the only accents present");
  });
});

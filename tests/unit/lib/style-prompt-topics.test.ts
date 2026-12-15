import { describe, expect, it } from "vitest";
import { getPromptTopicsForStyle } from "@/lib/prompts/style-topics";
import { styles } from "@/lib/styles";

describe("getPromptTopicsForStyle", () => {
  it("connects glassmorphism to its direct prompt guide and implementation guide", () => {
    const style = styles.find((candidate) => candidate.slug === "glassmorphism")!;
    const topics = getPromptTopicsForStyle(style);
    expect(topics.map((topic) => topic.slug)).toEqual([
      "glassmorphism",
      "landing-page",
      "tailwind-ui",
    ]);
    expect(topics[0].href).toBe("/prompts/glassmorphism");
    expect(topics[2].href).toBe("/tailwind-ui-prompts");
  });

  it("maps dashboard layouts to the dashboard prompt collection", () => {
    const style = styles.find((candidate) => candidate.slug === "dashboard-layout")!;
    const topics = getPromptTopicsForStyle(style);
    expect(topics[0].slug).toBe("dashboard-design");
    expect(topics[0].href).toBe("/dashboard-prompts");
  });

  it("uses dark-theme and retro tags as real prompt matches", () => {
    const dark = styles.find((candidate) => candidate.slug === "dark-mode")!;
    const retro = styles.find((candidate) => candidate.slug === "retro-vintage")!;
    expect(getPromptTopicsForStyle(dark).map((topic) => topic.slug)).toContain("dark-mode");
    expect(getPromptTopicsForStyle(retro).map((topic) => topic.slug)).toContain("retro-vintage");
  });

  it("never returns duplicate or nonexistent prompt topics", () => {
    for (const style of styles) {
      const topics = getPromptTopicsForStyle(style);
      expect(topics.length).toBeGreaterThanOrEqual(1);
      expect(new Set(topics.map((topic) => topic.slug)).size).toBe(topics.length);
      expect(topics.some((topic) => topic.slug === "tailwind-ui")).toBe(true);
    }
  });
});

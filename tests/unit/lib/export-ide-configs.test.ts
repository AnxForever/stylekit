import { describe, it, expect, vi } from "vitest";
import { getStyleBySlug } from "@/lib/styles";
import { generateSkillPack } from "@/lib/export/skill-pack";
import { generateExample, getRecipe } from "@/lib/recipes";
import {
  generateIdeConfig,
  generateCursorRules,
  generateClaudeRules,
  generateWindsurfRules,
  generateGenericRules,
  getIdeConfigFilename,
  getIdeConfigMimeType,
  type IdeConfigFormat,
} from "@/lib/export/ide-configs";

const VALID_SLUG = "neo-brutalist";
const INVALID_SLUG = "nonexistent-style-zzzzz";
const ZH_ONLY_SLUG = "neo-brutalist-zh-only";

// Every catalog style ships English copy, so the Chinese fallback is exercised
// through a copy of a real style with its English fields removed.
vi.mock("@/lib/styles", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/styles")>();
  return {
    ...actual,
    getStyleBySlug: (slug: string) => {
      if (slug !== "neo-brutalist-zh-only") return actual.getStyleBySlug(slug);
      const style = actual.getStyleBySlug("neo-brutalist");
      if (!style) return undefined;
      return {
        ...style,
        slug,
        descriptionEn: undefined,
        philosophyEn: undefined,
        doListEn: undefined,
        dontListEn: undefined,
        aiRulesEn: undefined,
      };
    },
  };
});

const ALL_FORMATS: IdeConfigFormat[] = [
  "cursorrules",
  "claude-rules",
  "windsurf-rules",
  "generic",
];

// ---------------------------------------------------------------------------
// generateIdeConfig (unified entry point)
// ---------------------------------------------------------------------------

describe("generateIdeConfig", () => {
  const formats: IdeConfigFormat[] = [
    "cursorrules",
    "claude-rules",
    "windsurf-rules",
    "generic",
  ];

  for (const format of formats) {
    it(`generates non-null output for valid slug with format: ${format}`, () => {
      const result = generateIdeConfig(VALID_SLUG, format);
      expect(result).not.toBeNull();
      expect(typeof result).toBe("string");
      expect(result!.length).toBeGreaterThan(0);
    });
  }

  for (const format of formats) {
    it(`returns null for invalid slug with format: ${format}`, () => {
      const result = generateIdeConfig(INVALID_SLUG, format);
      expect(result).toBeNull();
    });
  }
});

// ---------------------------------------------------------------------------
// Individual format generators
// ---------------------------------------------------------------------------

describe("generateCursorRules", () => {
  it("exports the rendered variant without conflicting base colors in IDE rules and skills", () => {
    const slug = "japanese-fresh";
    const primary = generateExample(getRecipe(slug, "button")!, "primary").className;
    expect(primary).toContain("bg-[#64b5f6]/90");
    expect(primary).not.toContain("bg-transparent");
    for (const output of [
      generateCursorRules(slug),
      generateSkillPack({ style: getStyleBySlug(slug)! }),
    ]) {
      expect(output).toContain(`- Primary: \`${primary}\``);
    }
  });

  it("includes style name and slug in output", () => {
    const result = generateCursorRules(VALID_SLUG)!;
    expect(result).toContain("neo-brutalist");
    expect(result).toContain("StyleKit");
  });

  it("includes Do's and Don'ts sections", () => {
    const result = generateCursorRules(VALID_SLUG)!;
    expect(result).toContain("Do's");
    expect(result).toContain("Don'ts");
  });

  it("includes AI Rules section", () => {
    const result = generateCursorRules(VALID_SLUG)!;
    expect(result).toContain("AI Rules");
  });

  it("includes Color Palette section", () => {
    const result = generateCursorRules(VALID_SLUG)!;
    expect(result).toContain("Color Palette");
  });

  it("returns null for invalid slug", () => {
    expect(generateCursorRules(INVALID_SLUG)).toBeNull();
  });
});

describe("generateClaudeRules", () => {
  it("includes philosophy section", () => {
    const result = generateClaudeRules(VALID_SLUG)!;
    expect(result).toContain("Philosophy");
  });

  it("includes Rules section with Do and Don't", () => {
    const result = generateClaudeRules(VALID_SLUG)!;
    expect(result).toContain("## Rules");
    expect(result).toContain("### Do");
    expect(result).toContain("### Don't");
  });

  it("returns null for invalid slug", () => {
    expect(generateClaudeRules(INVALID_SLUG)).toBeNull();
  });
});

describe("generateWindsurfRules", () => {
  it("includes Windsurf header", () => {
    const result = generateWindsurfRules(VALID_SLUG)!;
    expect(result).toContain("Windsurf Rules");
  });

  it("includes Core Rules section", () => {
    const result = generateWindsurfRules(VALID_SLUG)!;
    expect(result).toContain("Core Rules");
  });

  it("returns null for invalid slug", () => {
    expect(generateWindsurfRules(INVALID_SLUG)).toBeNull();
  });
});

describe("generateGenericRules", () => {
  it("includes Design Style header", () => {
    const result = generateGenericRules(VALID_SLUG)!;
    expect(result).toContain("Design Style");
  });

  it("includes AI Generation Rules", () => {
    const result = generateGenericRules(VALID_SLUG)!;
    expect(result).toContain("AI Generation Rules");
  });

  it("returns null for invalid slug", () => {
    expect(generateGenericRules(INVALID_SLUG)).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// Body copy language follows the English headings
// ---------------------------------------------------------------------------

describe("IDE rule body copy", () => {
  const style = getStyleBySlug(VALID_SLUG)!;

  for (const format of ALL_FORMATS) {
    it(`${format} uses the English fields when a style has them`, () => {
      expect(style.philosophyEn).toBeTruthy();
      expect(style.doListEn?.length).toBeGreaterThan(0);
      expect(style.dontListEn?.length).toBeGreaterThan(0);
      expect(style.aiRulesEn).toBeTruthy();

      const result = generateIdeConfig(VALID_SLUG, format)!;
      expect(result).toContain(style.philosophyEn!.split("\n\n")[0]);
      expect(result).toContain(`- ${style.doListEn![0]}`);
      expect(result).toContain(`- ${style.dontListEn![0]}`);
      expect(result).toContain(style.aiRulesEn!);
      expect(result).not.toContain(style.philosophy.split("\n\n")[0]);
      expect(result).not.toContain(`- ${style.doList[0]}`);
    });

    it(`${format} falls back to Chinese when English fields are missing`, () => {
      const result = generateIdeConfig(ZH_ONLY_SLUG, format)!;
      expect(result).toContain(style.philosophy.split("\n\n")[0]);
      expect(result).toContain(`- ${style.doList[0]}`);
      expect(result).toContain(`- ${style.dontList[0]}`);
      expect(result).toContain(style.aiRules);
    });
  }

  it("uses the English description in Claude and generic rules", () => {
    expect(style.descriptionEn).toBeTruthy();
    expect(generateClaudeRules(VALID_SLUG)).toContain(`> ${style.descriptionEn}`);
    expect(generateGenericRules(VALID_SLUG)).toContain(style.descriptionEn!);
  });
});

// ---------------------------------------------------------------------------
// Multiple valid slugs
// ---------------------------------------------------------------------------

describe("generateIdeConfig with different styles", () => {
  const slugs = ["neo-brutalist", "glassmorphism", "minimalist-flat"];

  for (const slug of slugs) {
    it(`works for style: ${slug}`, () => {
      const result = generateIdeConfig(slug, "generic");
      expect(result).not.toBeNull();
      expect(result!.length).toBeGreaterThan(100);
    });
  }
});

// ---------------------------------------------------------------------------
// getIdeConfigFilename
// ---------------------------------------------------------------------------

describe("getIdeConfigFilename", () => {
  it("returns .cursorrules for cursorrules format", () => {
    expect(getIdeConfigFilename(VALID_SLUG, "cursorrules")).toBe(
      ".cursorrules"
    );
  });

  it("returns slug.md for claude-rules format", () => {
    expect(getIdeConfigFilename(VALID_SLUG, "claude-rules")).toBe(
      `${VALID_SLUG}.md`
    );
  });

  it("returns .windsurf-rules for windsurf-rules format", () => {
    expect(getIdeConfigFilename(VALID_SLUG, "windsurf-rules")).toBe(
      ".windsurf-rules"
    );
  });

  it("returns slug-rules.md for generic format", () => {
    expect(getIdeConfigFilename(VALID_SLUG, "generic")).toBe(
      `${VALID_SLUG}-rules.md`
    );
  });
});

// ---------------------------------------------------------------------------
// getIdeConfigMimeType
// ---------------------------------------------------------------------------

describe("getIdeConfigMimeType", () => {
  it("returns text/plain for cursorrules", () => {
    expect(getIdeConfigMimeType("cursorrules")).toBe("text/plain");
  });

  it("returns text/markdown for claude-rules", () => {
    expect(getIdeConfigMimeType("claude-rules")).toBe("text/markdown");
  });

  it("returns text/markdown for windsurf-rules", () => {
    expect(getIdeConfigMimeType("windsurf-rules")).toBe("text/markdown");
  });

  it("returns text/markdown for generic", () => {
    expect(getIdeConfigMimeType("generic")).toBe("text/markdown");
  });
});

import { describe, it, expect } from "vitest";
import { styles } from "@/lib/styles";
import { stylesMeta } from "@/lib/styles/meta";
import { rawStyles } from "@/lib/styles/registry";
import reviewed from "@/tests/fixtures/style-metadata-differences.json";
import { auditMetadata } from "@/tools/scripts/style-metadata";

describe("styles registry consistency", () => {
  it("styles and stylesMeta contain the same slugs (prevents drift)", () => {
    const metaSlugs = stylesMeta.map((s) => s.slug);
    const styleSlugs = styles.map((s) => s.slug);

    expect(new Set(metaSlugs).size).toBe(metaSlugs.length);
    expect(new Set(styleSlugs).size).toBe(styleSlugs.length);

    const metaSet = new Set(metaSlugs);
    const styleSet = new Set(styleSlugs);

    const onlyMeta = metaSlugs.filter((slug) => !styleSet.has(slug));
    const onlyStyles = styleSlugs.filter((slug) => !metaSet.has(slug));

    expect(onlyMeta).toEqual([]);
    expect(onlyStyles).toEqual([]);
  });

  it("checks every shared field before and after rule normalization", () => {
    expect(auditMetadata(rawStyles, stylesMeta, styles, reviewed).issues).toEqual([]);
  });

  it("publishes the same classification, compatibility and cover on all catalog surfaces", () => {
    const bySlug = new Map(stylesMeta.map((style) => [style.slug, style]));
    for (const { slug, name, nameEn, category, styleType, cover, tags, compatibleWith } of styles) {
      const entry = bySlug.get(slug);
      expect(entry, slug).toMatchObject({ name, nameEn, category, styleType, cover, tags });
      expect(entry?.compatibleWith, slug).toEqual(compatibleWith);
    }
    expect(styles.find((style) => style.slug === "apple-style")?.tags).toContain("brand-inspired");
    expect(bySlug.get("horizontal-gallery")?.compatibleWith).toContain("editorial");
  });

  it("reports edits on either side of a reviewed difference and rejects stale approvals", () => {
    const detail = rawStyles.find((style) => style.slug === "corporate-clean")!;
    const meta = stylesMeta.find((style) => style.slug === detail.slug)!;
    const project = (style: typeof detail) => ({ ...style, tags: meta.tags });
    const { differences } = auditMetadata([detail], [meta], [project(detail)], {});
    expect(differences[detail.slug].fields).toContain("colors");
    const edited = { ...detail, colors: { ...detail.colors, accent: ["#123456"] } };
    expect(auditMetadata([edited], [meta], [project(edited)], differences).issues).not.toEqual([]);
    expect(auditMetadata([detail], [{ ...meta, keywords: ["changed"] }], [project(detail)], differences).issues).not.toEqual([]);
    const aligned = { ...detail, ...meta };
    expect(auditMetadata([aligned], [meta], [aligned], differences).issues).not.toEqual([]);
    expect(auditMetadata([aligned], [meta], [aligned], {}).issues).toEqual([]);
  });

  it("never exempts an identity mismatch or an authored tag missing from the gallery", () => {
    const meta = stylesMeta[0];
    const bad = { ...rawStyles.find((style) => style.slug === meta.slug)!, ...meta, name: "Wrong", tags: ["retro" as const] };
    const report = auditMetadata([bad], [meta], [bad], {});
    expect(report.differences).toEqual({});
    expect(report.issues.map((issue) => issue.field)).toEqual(expect.arrayContaining(["name", "tags"]));
  });
});


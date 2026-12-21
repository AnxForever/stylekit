import { describe, expect, it } from "vitest";
import { selectCatalogStyles } from "@/lib/styles/catalog-filter";
import type { StyleMeta } from "@/lib/styles/meta-types";

function style(overrides: Partial<StyleMeta> & Pick<StyleMeta, "slug">): StyleMeta {
  return {
    name: overrides.slug,
    nameEn: overrides.slug,
    description: "",
    descriptionEn: "",
    cover: "",
    category: "modern",
    styleType: "visual",
    tags: [],
    keywords: [],
    colors: {
      primary: "#ffffff",
      secondary: "#f5f5f5",
      accent: [],
    },
    ...overrides,
  };
}

describe("selectCatalogStyles", () => {
  it("applies catalog filters and removes duplicate slugs", () => {
    const styles = [
      style({
        slug: "corporate-clean",
        category: "minimal",
        tags: ["responsive"],
      }),
      style({
        slug: "glassmorphism",
        category: "modern",
        tags: ["glassmorphic"],
      }),
      style({
        slug: "glassmorphism",
        category: "modern",
        tags: ["glassmorphic"],
      }),
      style({
        slug: "dashboard-layout",
        styleType: "layout",
        category: "modern",
        tags: ["responsive"],
      }),
    ];

    const result = selectCatalogStyles({
      styles,
      query: "",
      type: "visual",
      category: "modern",
      tags: ["glassmorphic"],
      showFavorites: true,
      favorites: ["glassmorphism"],
      scenario: "all",
      sort: "recommended",
    });

    expect(result.map((entry) => entry.slug)).toEqual(["glassmorphism"]);
  });

  it("matches bilingual search synonyms", () => {
    const result = selectCatalogStyles({
      styles: [
        style({
          slug: "corporate-clean",
          description: "专业的企业级界面",
        }),
        style({ slug: "bauhaus", description: "几何构成" }),
      ],
      query: "professional",
      type: "all",
      category: "all",
      tags: [],
      showFavorites: false,
      favorites: [],
      scenario: "all",
      sort: "recommended",
    });

    expect(result.map((entry) => entry.slug)).toEqual(["corporate-clean"]);
  });

  it("matches a requested palette colour even when the query is absent from copy", () => {
    const result = selectCatalogStyles({
      styles: [
        style({
          slug: "glassmorphism",
          colors: {
            primary: "#2563eb",
            secondary: "#dbeafe",
            accent: [],
          },
        }),
        style({
          slug: "bauhaus",
          colors: {
            primary: "#dc2626",
            secondary: "#fef2f2",
            accent: [],
          },
        }),
      ],
      query: "blue",
      type: "all",
      category: "all",
      tags: [],
      showFavorites: false,
      favorites: [],
      scenario: "all",
      sort: "recommended",
    });

    expect(result.map((entry) => entry.slug)).toEqual(["glassmorphism"]);
  });

  it("keeps scenario filtering ahead of sorting", () => {
    const result = selectCatalogStyles({
      styles: [
        style({ slug: "corporate-clean" }),
        style({ slug: "glassmorphism" }),
        style({ slug: "bauhaus" }),
      ],
      query: "",
      type: "visual",
      category: "all",
      tags: [],
      showFavorites: false,
      favorites: [],
      scenario: "saas",
      sort: "latest",
    });

    expect(result.map((entry) => entry.slug)).toEqual([
      "glassmorphism",
      "corporate-clean",
    ]);
  });
});

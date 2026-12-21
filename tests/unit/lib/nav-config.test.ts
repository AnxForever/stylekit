import { describe, expect, it } from "vitest";
import { catalogNav, getActiveCatalog, libraries, resourceGroups } from "@/lib/nav-config";
import { getAllStylesMeta } from "@/lib/styles/meta";

describe("catalog navigation", () => {
  it("exposes three libraries directly, followed by full templates", () => {
    expect(libraries.map(({ href }) => href)).toEqual(["/styles", "/animations", "/layouts"]);
    expect(catalogNav.map(({ labelKey }) => labelKey)).toEqual([
      "nav.styles", "nav.animations", "nav.layouts", "nav.templates",
    ]);
  });

  it("keeps every secondary destination in a single group without duplicating a catalog", () => {
    const links = resourceGroups.flatMap(({ items }) => items.map(({ href }) => href));
    expect(links).toEqual([
      "/animations/interactions", "/animations/vocabulary", "/mouse-interactions",
      "/resources", "/component-patterns", "/mobile",
      "/recipes", "/learn", "/guides", "/developers", "/changelog",
    ]);
    const all = [...catalogNav.map(({ href }) => href), ...links];
    expect(new Set(all).size).toBe(all.length);
    expect(all.every((href) => href.startsWith("/"))).toBe(true);
  });

  it("distinguishes all layout details from visual styles without changing URLs", () => {
    for (const item of getAllStylesMeta()) {
      const expected = item.styleType === "layout" ? "/layouts" : "/styles";
      expect(getActiveCatalog(`/zh/styles/${item.slug}`), item.slug).toBe(expected);
      expect(getActiveCatalog(`/en/styles/${item.slug}/showcase`), item.slug).toBe(expected);
    }
    expect(getActiveCatalog("/en/animations/interactions")).toBe("/animations");
    expect(getActiveCatalog("/zh/layouts")).toBe("/layouts");
    expect(getActiveCatalog("/templates/minimal")).toBe("/templates");
    expect(getActiveCatalog("/styles-other")).toBeUndefined();
  });
});

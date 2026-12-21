import { stripLocaleFromPathname } from "@/lib/i18n/routing";
import type { TranslationKey } from "@/lib/i18n/translations";
import { LAYOUT_STRUCTURE_BY_SLUG } from "@/lib/styles/layout-preview";

interface NavLink {
  href: string;
  labelKey: TranslationKey;
}

// These three libraries share the same order in discovery and mobile navigation.
export const libraries = [
  { href: "/styles", labelKey: "nav.styles" },
  { href: "/animations", labelKey: "nav.animations" },
  { href: "/layouts", labelKey: "nav.layouts" },
] as const satisfies readonly NavLink[];

export type LibraryPath = (typeof libraries)[number]["href"];

export const catalogNav = [
  ...libraries,
  { href: "/templates", labelKey: "nav.templates" },
] as const satisfies readonly NavLink[];

export const resourceGroups = [
  {
    groupLabelKey: "nav.interactions",
    items: [
      { href: "/animations/interactions", labelKey: "nav.interactionAtlas" },
      { href: "/animations/vocabulary", labelKey: "nav.vocabulary" },
      { href: "/mouse-interactions", labelKey: "nav.mouseInteractions" },
    ],
  },
  {
    groupLabelKey: "nav.resourcesComponents",
    items: [
      { href: "/resources", labelKey: "nav.resourceLibrary" },
      { href: "/component-patterns", labelKey: "nav.componentPatterns" },
      { href: "/mobile", labelKey: "nav.mobileDesign" },
    ],
  },
  {
    groupLabelKey: "nav.resourcesBrowse",
    items: [
      { href: "/recipes", labelKey: "nav.recipes" },
      { href: "/learn", labelKey: "nav.learn" },
      { href: "/guides", labelKey: "nav.guides" },
    ],
  },
  {
    groupLabelKey: "nav.more",
    items: [
      { href: "/developers", labelKey: "nav.developers" },
      { href: "/changelog", labelKey: "nav.changelog" },
    ],
  },
] as const satisfies readonly { groupLabelKey: TranslationKey; items: readonly NavLink[] }[];

// Layouts have their own index but still use /styles/[slug] for the detail page.
// Use the lightweight structural registry instead of loading every style in the header.
export function getActiveCatalog(pathname: string) {
  const path = stripLocaleFromPathname(pathname);
  const [, section, slug] = path.split("/");
  if (section === "styles" && slug && Object.hasOwn(LAYOUT_STRUCTURE_BY_SLUG, slug)) {
    return "/layouts";
  }

  return catalogNav.find(({ href }) => path === href || path.startsWith(`${href}/`))?.href;
}

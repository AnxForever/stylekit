import { stripLocaleFromPathname } from "@/lib/i18n/routing";

const MOBILE_BOTTOM_NAV_EXCLUDED_PATHS = [
  "/admin",
  "/experiments",
  "/validation",
  "/workspace",
] as const;

// These demos have their own edge-to-edge navigation or message composer.
// Leave the template catalog and other pages in the normal site shell.
const ISOLATED_DEMOS = new Set(["brutal-landing", "chat-messaging", "technical-profile", "yohaku-blog"]);

export function isIsolatedTemplateDemo(pathname: string): boolean {
  const [, root, slug] = stripLocaleFromPathname(pathname).split("/");
  return root === "templates" && ISOLATED_DEMOS.has(slug);
}

/** Keep bottom-tab visibility and mobile-menu de-duplication in sync. */
export function isMobileBottomNavVisible(pathname: string): boolean {
  const routePath = stripLocaleFromPathname(pathname || "/");
  if (isIsolatedTemplateDemo(routePath)) return false;

  return !MOBILE_BOTTOM_NAV_EXCLUDED_PATHS.some(
    (prefix) => routePath === prefix || routePath.startsWith(`${prefix}/`)
  );
}

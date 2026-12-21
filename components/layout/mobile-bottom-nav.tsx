"use client";

import { usePathname } from "next/navigation";
import { Home, LayoutTemplate, Palette, PlayCircle, Search } from "lucide-react";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { useI18n } from "@/lib/i18n/context";
import { stripLocaleFromPathname } from "@/lib/i18n/routing";
import { isMobileBottomNavVisible } from "@/lib/mobile-navigation";
import { getActiveCatalog, libraries } from "@/lib/nav-config";
import { openCommandPalette } from "@/lib/search/open-command-palette";
import { cn } from "@/lib/utils";

const icons = {
  "/": Home,
  "/styles": Palette,
  "/animations": PlayCircle,
  "/layouts": LayoutTemplate,
};

const touchTarget =
  "relative flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 text-xs text-foreground/70 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { locale, t } = useI18n();
  if (!isMobileBottomNavVisible(pathname)) return null;

  const current = stripLocaleFromPathname(pathname) === "/" ? "/" : getActiveCatalog(pathname);
  const tabs = [
    { href: "/" as const, label: locale === "zh" ? "首页" : "Home" },
    ...libraries.map(({ href, labelKey }) => ({
      href,
      label: href === "/animations" && locale === "en" ? "Motion" : t(labelKey),
    })),
  ];

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] md:hidden"
      aria-label={locale === "zh" ? "移动导航" : "Mobile navigation"}
    >
      {tabs.map(({ href, label }) => {
        const Icon = icons[href];
        return (
          <LocalizedLink
            key={href}
            href={href}
            aria-current={current === href ? "page" : undefined}
            className={cn(
              touchTarget,
              current === href && "font-semibold text-foreground before:absolute before:top-0 before:h-0.5 before:w-7 before:bg-accent"
            )}
          >
            <Icon size={19} strokeWidth={current === href ? 2 : 1.6} aria-hidden />
            <span>{label}</span>
          </LocalizedLink>
        );
      })}
      <button type="button" onClick={() => openCommandPalette("mobile_tabs")} className={touchTarget}>
        <Search size={19} strokeWidth={1.6} aria-hidden />
        <span>{t("nav.search")}</span>
      </button>
    </nav>
  );
}

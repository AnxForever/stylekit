"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { ArrowUpRight, ChevronDown, Menu, Moon, Search, Sun, X } from "lucide-react";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { LanguageSwitcher } from "@/components/language-switcher";
import { CommunityNotificationLink } from "@/components/community/notification-link";
import { UserMenu, MobileUserMenu } from "@/components/layout/user-menu";
import { ShortcutHint } from "@/components/ui/shortcut-hint";
import { GitHubStarButton } from "@/components/github-star-button";
import { KitNavButton } from "@/components/kit/kit-nav-button";
import { StyleKitLogo } from "@/components/brand/stylekit-logo";
import { useI18n } from "@/lib/i18n/context";
import { catalogNav, getActiveCatalog, resourceGroups } from "@/lib/nav-config";
import { isChangelogPath, markLatestChangelogSeen } from "@/lib/changelog/read-state";
import { trackEvent } from "@/lib/analytics/events";
import { setThemeAnimated } from "@/lib/theme/transition";
import { openCommandPalette } from "@/lib/search/open-command-palette";
import { cn } from "@/lib/utils";

const navLink =
  "inline-flex min-h-10 shrink-0 items-center gap-1 whitespace-nowrap text-sm text-foreground/70 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

function Resources({ mobile = false, close }: { mobile?: boolean; close: () => void }) {
  const { t } = useI18n();

  return (
    <div className={mobile ? "grid grid-cols-2 gap-4" : "grid grid-cols-4 gap-5"}>
      {resourceGroups.map((group) => (
        <div key={group.groupLabelKey} className="min-w-0">
          <p className="mb-2 text-xs font-medium text-muted">{t(group.groupLabelKey)}</p>
          {group.items.map((item) => (
            <LocalizedLink
              key={item.href}
              href={item.href}
              onClick={close}
              className="-mx-2 flex min-h-10 items-center rounded px-2 py-2 text-sm leading-snug hover:bg-foreground/5 focus-visible:outline-2"
            >
              {t(item.labelKey)}
            </LocalizedLink>
          ))}
          {group.groupLabelKey === "nav.more" && (
            <a
              href="https://anxforever.cn"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent("cta_click", {
                  label: "open_personal_blog",
                  location: mobile ? "mobile_menu" : "header",
                });
                close();
              }}
              className={navLink}
            >
              {t("nav.blog")}
              <ArrowUpRight aria-hidden size={14} />
            </a>
          )}
        </div>
      ))}
    </div>
  );
}

function ResourcesDropdown() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  return (
    <div
      ref={wrapper}
      className="relative"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={() => {
        if (!wrapper.current?.contains(document.activeElement)) setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        className={navLink}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={(event) => {
          // A mouse hover already exposed the links. A tap or Enter toggles them.
          if (event.detail && window.matchMedia("(hover: hover)").matches) setOpen(true);
          else setOpen(!open);
        }}
      >
        {t("nav.resources")}
        <ChevronDown className={cn("size-3.5", open && "rotate-180")} aria-hidden />
      </button>
      {open && (
        <div id={panelId} className="absolute left-1/2 top-full z-50 w-[43rem] -translate-x-1/2 pt-2">
          <div className="border border-border bg-background p-6 shadow-surface-lg">
            <Resources close={() => setOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const { t, locale } = useI18n();
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuId = useId();
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const current = getActiveCatalog(pathname);
  const zh = locale === "zh";
  const dark = mounted && resolvedTheme === "dark";
  const ThemeIcon = dark ? Sun : Moon;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Theme preference is only available after hydration.
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isChangelogPath(pathname)) markLatestChangelogSeen();
  }, [pathname]);

  const themeButton = (
    <button
      type="button"
      onClick={() => setThemeAnimated(dark ? "light" : "dark", setTheme)}
      className={cn("grid size-10 place-items-center text-foreground/70 hover:text-foreground", !mounted && "invisible")}
      aria-label={dark ? t("theme.switchToLight") : t("theme.switchToDark")}
    >
      <ThemeIcon size={18} strokeWidth={1.6} aria-hidden />
    </button>
  );

  const catalogLinks = catalogNav.map(({ href, labelKey }) => (
    <LocalizedLink
      key={href}
      href={href}
      aria-current={current === href ? "page" : undefined}
      onClick={() => setIsMenuOpen(false)}
      className={cn(
        navLink,
        "relative justify-center",
        current === href && "text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-accent"
      )}
    >
      {t(labelKey)}
    </LocalizedLink>
  ));

  return (
    <header
      className="border-b border-border bg-background"
      data-cursor-aura="off"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isMenuOpen) {
          setIsMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        <div className="flex h-16 items-center gap-3 lg:h-[4.5rem] lg:gap-7 xl:gap-12">
          <LocalizedLink href="/" className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4">
            <StyleKitLogo className="h-9 w-auto lg:h-10" />
          </LocalizedLink>
          <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label={zh ? "主导航" : "Main navigation"}>
            {catalogLinks}
            <ResourcesDropdown />
          </nav>
          <div className="ml-auto flex min-w-0 items-center gap-1 xl:gap-2">
            <button
              type="button"
              aria-label={t("nav.search")}
              onClick={() => openCommandPalette("header")}
              className="hidden h-10 items-center justify-center gap-2 rounded-md border border-border px-3 text-sm text-foreground/70 transition-colors hover:border-foreground/50 md:flex xl:mr-2 xl:min-w-36 xl:justify-start"
            >
              <Search size={16} aria-hidden />
              <span className="lg:hidden xl:inline">{t("nav.search")}</span>
              <kbd className="ml-auto hidden text-xs xl:inline"><ShortcutHint keys="K" separator=" " /></kbd>
            </button>
            <div className="hidden xl:flex">
              <GitHubStarButton variant="compact" />
            </div>
            <KitNavButton />
            <div className="hidden items-center lg:flex">
              <span className={mounted ? undefined : "invisible"}><LanguageSwitcher /></span>
              {themeButton}
            </div>
            <CommunityNotificationLink />
            <div className="ml-2 hidden lg:flex"><UserMenu /></div>
            <button
              ref={menuButton}
              type="button"
              className="-mr-2 grid size-11 place-items-center lg:hidden"
              aria-label={zh ? "切换菜单" : "Toggle menu"}
              aria-controls={isMenuOpen ? menuId : undefined}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X aria-hidden /> : <Menu aria-hidden />}
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <nav
            id={menuId}
            aria-label={zh ? "主导航" : "Main navigation"}
            className="max-h-[calc(100dvh-11rem-env(safe-area-inset-bottom))] overflow-y-auto border-t border-border pb-4 lg:hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-3 py-2">
              {catalogLinks}
            </div>
            <div className="border-y border-border py-4">
              <Resources mobile close={() => setIsMenuOpen(false)} />
            </div>
            <div className="flex items-center gap-2 py-2">
              <button
                type="button"
                className={cn(navLink, "mr-auto")}
                onClick={() => {
                  setIsMenuOpen(false);
                  openCommandPalette("mobile_menu");
                }}
              >
                <Search size={16} aria-hidden />
                {t("nav.search")}
              </button>
              <GitHubStarButton variant="compact" />
              <LanguageSwitcher />
              {themeButton}
            </div>
            {mounted && <MobileUserMenu />}
          </nav>
        )}
      </div>
    </header>
  );
}

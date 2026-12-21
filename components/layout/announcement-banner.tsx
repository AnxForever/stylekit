"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n/context";
import type { SiteAnnouncement } from "@/lib/site-announcements";
import { getAnnouncementDismissalKeys, hasAnnouncementDismissal } from "@/lib/site-announcement-dismissal";

export interface AnnouncementBannerCopy {
  en: SiteAnnouncement | null;
  zh: SiteAnnouncement | null;
}

/**
 * Both locales are passed so statically rendered pages can select the right
 * announcement from the payload instead of relying on request headers.
 */
export function AnnouncementBanner({
  announcements,
}: {
  announcements?: AnnouncementBannerCopy;
}) {
  const { t, locale } = useI18n();
  const pathname = usePathname();
  // Render the banner in the initial HTML so it occupies its final 40px before
  // first paint. A head bootstrap hides previously dismissed announcements
  // before the body is painted, avoiding the full-page layout shift caused by
  // inserting the banner after hydration.
  const [visible, setVisible] = useState(true);
  const announcement = announcements
    ? locale === "zh"
      ? announcements.zh
      : announcements.en
    : null;
  const isIsolatedSurface =
    /\/styles\/[^/]+\/showcase\/?$/.test(pathname) ||
    pathname.includes("/admin") ||
    pathname.startsWith("/validation/") ||
    pathname.startsWith("/workspace");
  const isAnnouncementRoute =
    announcement !== null &&
    (pathname === announcement.ctaHref || pathname?.endsWith("/changelog"));

  useEffect(() => {
    if (!announcement) return;
    if (isAnnouncementRoute) return;

    try {
      const dismissed = hasAnnouncementDismissal(window.localStorage, announcement.id, announcement.locale);
      document.documentElement.dataset.siteAnnouncementDismissed =
        dismissed ? "true" : "false";
      // The head bootstrap covers the initial revision; this synchronizes client-side locale or revision changes.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(!dismissed);
    } catch {
      document.documentElement.dataset.siteAnnouncementDismissed = "false";
      // If storage is unavailable, a changed revision should still be visible.
      setVisible(true);
    }
  }, [announcement, isAnnouncementRoute]);

  const dismiss = useCallback(() => {
    setVisible(false);
    document.documentElement.dataset.siteAnnouncementDismissed = "true";
    if (!announcement) return;
    try {
      localStorage.setItem(getAnnouncementDismissalKeys(announcement.id, announcement.locale).current, "1");
    } catch {
      // localStorage may be unavailable in private or restricted contexts.
    }
  }, [announcement]);

  if (!announcement || !visible || isIsolatedSurface || isAnnouncementRoute) return null;
  const ctaLabel = announcement.ctaLabel || (locale === "zh" ? "查看详情" : "View details");

  return (
    <div
      role="banner"
      data-site-announcement
      className="flex h-10 items-center justify-center gap-3 bg-foreground px-3 text-sm font-medium text-background"
    >
      <span className="hidden shrink-0 text-xs opacity-80 sm:inline">
        {t("changelog.badge")}
      </span>
      <span className="max-w-3xl truncate" title={announcement.title}>
        {announcement.title}
      </span>
      {announcement.body ? (
        <span
          className={announcement.body.length > 72 ? "sr-only" : "hidden max-w-sm truncate text-sm font-normal opacity-80 lg:inline"}
          title={announcement.body}
        >
          {announcement.body}
        </span>
      ) : null}
      <Link
        href={announcement.ctaHref || `/${locale}/changelog`}
        prefetch={false}
        onClick={dismiss}
        className="shrink-0 underline underline-offset-2 opacity-80 hover:opacity-100 transition-opacity"
      >
        {ctaLabel}
      </Link>
      <button
        type="button"
        onClick={dismiss}
        className="grid size-9 shrink-0 place-items-center opacity-80 transition-opacity hover:opacity-100"
        aria-label={locale === "zh" ? "关闭公告" : "Dismiss announcement"}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M1 1l12 12M13 1L1 13" />
        </svg>
      </button>
    </div>
  );
}

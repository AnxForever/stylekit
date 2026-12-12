"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";
import {
  ANALYTICS_ROUTES,
  ANALYTICS_SITE,
  PAGE_TITLES,
  navDocuments,
  navMain,
  navSecondary,
  type AnalyticsNavItem,
} from "../_data";

export type AnalyticsChromeActive = keyof typeof PAGE_TITLES | "not-found";

const NAV_ITEM_BASE =
  "w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors";
const NAV_ITEM_ACTIVE =
  "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900";
const NAV_ITEM_IDLE =
  "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100";

function SidebarLink({
  item,
  active,
  onNavigate,
}: {
  item: AnalyticsNavItem;
  active: boolean;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`${NAV_ITEM_BASE} ${active ? NAV_ITEM_ACTIVE : NAV_ITEM_IDLE}`}
    >
      <item.icon className="w-4 h-4" />
      {item.label}
    </Link>
  );
}

export function TemplateChrome({
  active,
  children,
}: {
  active: AnalyticsChromeActive;
  children: ReactNode;
}) {
  const [desktopOpen, setDesktopOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const sync = () => {
      setIsMobile(query.matches);
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const title = active === "not-found" ? "Page not found" : PAGE_TITLES[active];
  const isOpen = isMobile ? mobileOpen : desktopOpen;

  function toggleSidebar() {
    if (isMobile) {
      setMobileOpen((open) => !open);
    } else {
      setDesktopOpen((open) => !open);
    }
  }

  return (
    <>
      <TemplateBackButton variant="default" />
      <div className="flex h-screen bg-white dark:bg-zinc-950">
        {mobileOpen ? (
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-30 bg-zinc-950/40 md:hidden"
          />
        ) : null}

        <aside
          id="analytics-sidebar"
          inert={!isOpen}
          className={`${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          } fixed inset-y-0 left-0 z-40 flex w-72 flex-col shrink-0 border-r border-zinc-200 bg-zinc-50 transition-transform duration-200 dark:border-zinc-800 dark:bg-zinc-900 md:static md:z-auto md:translate-x-0 md:transition-all ${
            desktopOpen ? "md:w-72" : "md:w-0 md:overflow-hidden"
          }`}
        >
          <Link
            href={ANALYTICS_ROUTES.dashboard}
            onClick={() => setMobileOpen(false)}
            className="h-12 px-4 flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800"
          >
            <span className="w-5 h-5 rounded bg-zinc-900 dark:bg-zinc-100" />
            <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {ANALYTICS_SITE.name}
            </span>
          </Link>
          <nav aria-label="Analytics navigation" className="flex-1 overflow-y-auto px-3 py-3">
            <div className="space-y-1">
              {navMain.map((item) => (
                <SidebarLink
                  key={item.key}
                  item={item}
                  active={active === item.key}
                  onNavigate={() => setMobileOpen(false)}
                />
              ))}
            </div>
            <div className="mt-6">
              <p className="px-3 mb-2 text-xs font-medium text-zinc-500 dark:text-zinc-500 uppercase tracking-wider">
                Documents
              </p>
              <div className="space-y-1">
                {navDocuments.map((item) => (
                  <SidebarLink
                    key={item.key}
                    item={item}
                    active={active === item.key}
                    onNavigate={() => setMobileOpen(false)}
                  />
                ))}
              </div>
            </div>
            <div className="mt-auto pt-6">
              <div className="space-y-1">
                {navSecondary.map((item) => (
                  <SidebarLink
                    key={item.key}
                    item={item}
                    active={active === item.key}
                    onNavigate={() => setMobileOpen(false)}
                  />
                ))}
              </div>
            </div>
          </nav>
          <div className="px-3 py-3 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-3 px-3 py-2">
              <div className="w-8 h-8 rounded-full bg-zinc-300 dark:bg-zinc-700 flex items-center justify-center text-xs font-medium text-zinc-700 dark:text-zinc-300">
                {ANALYTICS_SITE.user.initials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                  {ANALYTICS_SITE.user.name}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                  {ANALYTICS_SITE.user.email}
                </p>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="h-12 shrink-0 flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 px-4">
            <button
              type="button"
              onClick={toggleSidebar}
              aria-expanded={isOpen}
              aria-controls="analytics-sidebar"
              aria-label="Toggle sidebar"
              className="p-1.5 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <Menu className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
            </button>
            <div className="w-px h-4 bg-zinc-200 dark:bg-zinc-700 mx-2" />
            <h1 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{title}</h1>
          </header>

          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
      </div>
    </>
  );
}

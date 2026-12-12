"use client";

import Link from "next/link";
import { Bell, ChevronRight, LayoutDashboard, Search, X } from "lucide-react";
import { useState, useSyncExternalStore, type ReactNode } from "react";

import { TemplateBackButton } from "@/components/templates/template-back-button";

import {
  ADMIN_USER,
  DASHBOARD_BASE,
  DASHBOARD_META,
  DASHBOARD_NAV,
  DASHBOARD_ROUTES,
  NOTIFICATIONS,
  type DashboardPageKey,
} from "../_data";

const MOBILE_QUERY = "(max-width: 767px)";

function subscribeToMobileQuery(onChange: () => void) {
  const query = window.matchMedia(MOBILE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getIsMobile() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function getIsMobileOnServer() {
  return false;
}

export function TemplateChrome({
  active,
  children,
}: {
  active: DashboardPageKey;
  children: ReactNode;
}) {
  const isMobile = useSyncExternalStore(subscribeToMobileQuery, getIsMobile, getIsMobileOnServer);
  const [sidebarPreference, setSidebarPreference] = useState<"auto" | "open" | "closed">("auto");
  const [showNotifications, setShowNotifications] = useState(false);
  const sidebarOpen = sidebarPreference === "auto" ? !isMobile : sidebarPreference === "open";
  const meta = DASHBOARD_META[active];

  return (
    <div className="min-h-screen bg-[#faf8f5] text-gray-800">
      <a
        href="#template-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[10000] focus:rounded-xl focus:bg-[#4a9d9a] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
      >
        跳至主要内容
      </a>

      {/* Sidebar */}
      <aside
        id="dashboard-sidebar"
        className={`fixed top-0 left-0 h-full bg-[#faf8f5] border-r border-gray-200/60 z-40 transition-all duration-300 overflow-hidden ${
          sidebarOpen ? "w-60" : "w-0"
        }`}
      >
        <div className="w-60 p-6 h-full flex flex-col">
          {/* Logo */}
          <Link href={DASHBOARD_BASE} className="flex items-center gap-3 mb-10">
            <div className="w-9 h-9 rounded-xl bg-[#4a9d9a] flex items-center justify-center shrink-0">
              <LayoutDashboard className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <span className="font-semibold text-lg text-gray-800 whitespace-nowrap">WarmPanel</span>
          </Link>

          {/* Nav */}
          <nav aria-label="主导航" className="space-y-1 flex-1">
            {DASHBOARD_NAV.map((item) => {
              const isActive = active === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setShowNotifications(false)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-[#4a9d9a] text-white shadow-lg shadow-[#4a9d9a]/25"
                      : "text-gray-500 hover:bg-white hover:text-gray-800 hover:shadow-sm"
                  }`}
                >
                  <item.icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                  <span className="font-medium whitespace-nowrap">{item.label}</span>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-60" aria-hidden="true" />}
                </Link>
              );
            })}
          </nav>

          {/* Sidebar footer */}
          <div className="mt-6 pt-6 border-t border-gray-100">
            <Link href={ADMIN_USER.href} className="flex items-center gap-3 px-2 py-1 rounded-xl">
              <div className="w-8 h-8 rounded-xl bg-[#e8b86d] flex items-center justify-center text-white text-sm font-semibold shrink-0">
                {ADMIN_USER.initial}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-medium text-gray-700 truncate">{ADMIN_USER.name}</div>
                <div className="text-xs text-gray-400 truncate">{ADMIN_USER.email}</div>
              </div>
            </Link>
          </div>
        </div>
      </aside>

      {/* Mobile scrim */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="关闭侧边栏"
          onClick={() => setSidebarPreference("closed")}
          className="fixed inset-0 z-30 bg-gray-900/20 backdrop-blur-[1px] md:hidden"
        />
      )}

      {/* Main content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? "md:ml-60" : "ml-0"}`}>
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-[#faf8f5]/80 backdrop-blur-md border-b border-gray-200/50">
          <div className="flex items-center justify-between gap-4 px-6 md:px-8 py-4">
            <div className="flex items-center gap-4 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarPreference(sidebarOpen ? "closed" : "open")}
                className="p-2 rounded-xl hover:bg-white hover:shadow-sm transition-all duration-200"
                aria-label="切换侧边栏"
                aria-expanded={sidebarOpen}
                aria-controls="dashboard-sidebar"
              >
                <LayoutDashboard className="w-5 h-5 text-gray-500" aria-hidden="true" />
              </button>
              <div className="min-w-0">
                <h1 className="text-xl font-semibold text-gray-800 truncate">{meta.title}</h1>
                <p className="text-xs text-gray-400 truncate">{meta.subtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
                <input
                  type="text"
                  placeholder="搜索..."
                  aria-label="搜索"
                  className="w-52 lg:w-64 pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4a9d9a]/30 focus:border-[#4a9d9a] transition-all duration-200"
                />
              </div>

              {/* Notification bell */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowNotifications((prev) => !prev)}
                  className="relative p-2.5 rounded-xl bg-white shadow-lg shadow-black/5 hover:shadow-xl transition-all duration-200"
                  aria-label="通知"
                  aria-expanded={showNotifications}
                >
                  <Bell className="w-[18px] h-[18px] text-gray-600" aria-hidden="true" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#c17767] rounded-full" />
                </button>

                {/* Notification dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-2xl shadow-black/10 border border-gray-100 z-50 overflow-hidden">
                    <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                      <span className="text-sm font-semibold text-gray-800">通知</span>
                      <button
                        type="button"
                        onClick={() => setShowNotifications(false)}
                        className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
                        aria-label="关闭通知"
                      >
                        <X className="w-4 h-4 text-gray-400" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="divide-y divide-gray-50">
                      {NOTIFICATIONS.map((n) => (
                        <Link
                          key={n.id}
                          href={n.href}
                          onClick={() => setShowNotifications(false)}
                          className="flex items-start gap-3 px-5 py-4 hover:bg-[#faf8f5] transition-colors"
                        >
                          <div className={`w-9 h-9 rounded-xl ${n.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                            <n.icon className={`w-4 h-4 ${n.color}`} aria-hidden="true" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-medium text-gray-800">{n.title}</div>
                            <div className="text-xs text-gray-400 mt-0.5">{n.desc}</div>
                            <div className="text-xs text-gray-300 mt-1">{n.time}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="px-5 py-3 border-t border-gray-100">
                      <Link
                        href={DASHBOARD_ROUTES.reports}
                        onClick={() => setShowNotifications(false)}
                        className="block w-full text-center text-xs font-medium text-[#4a9d9a] hover:underline"
                      >
                        查看全部通知
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href={ADMIN_USER.href}
                aria-label="账户设置"
                className="w-9 h-9 rounded-xl bg-[#e8b86d] flex items-center justify-center text-white text-sm font-semibold"
              >
                {ADMIN_USER.initial}
              </Link>
            </div>
          </div>
        </header>

        {/* Click-outside overlay for notifications */}
        {showNotifications && (
          <div className="fixed inset-0 z-10" onClick={() => setShowNotifications(false)} />
        )}

        {/* Page content */}
        <main id="template-content" tabIndex={-1} className="p-6 md:p-8">
          {children}
        </main>
      </div>

      <TemplateBackButton variant="warm" />
    </div>
  );
}

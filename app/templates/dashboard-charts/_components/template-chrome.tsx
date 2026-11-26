"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { BarChart2, Bell, ChevronRight, Menu, Search, X } from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";

import {
  ADMIN_USER,
  DASHBOARD_BASE,
  DASHBOARD_META,
  DASHBOARD_NAV,
  NOTIFICATIONS,
  type DashboardPageKey,
} from "../_data";

export function TemplateChrome({
  active,
  children,
}: {
  active: DashboardPageKey;
  children: ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const meta = DASHBOARD_META[active];

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex">
      {/* ------------------------------------------------------------------ */}
      {/* Sidebar                                                              */}
      {/* ------------------------------------------------------------------ */}
      <aside
        className={`fixed top-0 left-0 h-full bg-gray-900 border-r border-gray-800 z-40 flex flex-col transition-all duration-200 ${
          sidebarOpen ? "w-56" : "w-0 overflow-hidden"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-gray-800 shrink-0">
          <Link href={DASHBOARD_BASE} className="flex items-center gap-3">
            <span className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
              <BarChart2 className="w-4 h-4 text-white" aria-hidden="true" />
            </span>
            <span className="font-semibold text-gray-100 whitespace-nowrap">Insight</span>
          </Link>
        </div>

        {/* Nav */}
        <nav aria-label="Dashboard sections" className="flex-1 py-4 px-3 space-y-0.5 overflow-y-auto">
          {DASHBOARD_NAV.map((item) => {
            const isActive = active === item.key;
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setNotificationsOpen(false)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors group whitespace-nowrap ${
                  isActive
                    ? "bg-blue-600/20 text-blue-400 font-medium"
                    : "text-gray-400 hover:bg-gray-800 hover:text-gray-200"
                }`}
              >
                {/* Active indicator bar */}
                <span
                  className={`absolute left-0 w-0.5 h-6 rounded-r-full transition-opacity ${
                    isActive ? "bg-blue-500 opacity-100" : "opacity-0"
                  }`}
                  aria-hidden="true"
                />
                <item.icon
                  className={`w-[18px] h-[18px] shrink-0 ${
                    isActive ? "text-blue-400" : "text-gray-500 group-hover:text-gray-300"
                  }`}
                  aria-hidden="true"
                />
                {item.label}
                {isActive && (
                  <ChevronRight className="w-3.5 h-3.5 ml-auto text-blue-500" aria-hidden="true" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* User avatar at bottom */}
        <div className="px-4 py-4 border-t border-gray-800 shrink-0">
          <Link href={ADMIN_USER.href} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm font-semibold text-white shrink-0">
              {ADMIN_USER.initial}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-medium text-gray-200 truncate">{ADMIN_USER.name}</p>
              <p className="text-[10px] text-gray-500 truncate">{ADMIN_USER.email}</p>
            </div>
          </Link>
        </div>
      </aside>

      {/* ------------------------------------------------------------------ */}
      {/* Main area                                                            */}
      {/* ------------------------------------------------------------------ */}
      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-200 ${
          sidebarOpen ? "ml-56" : "ml-0"
        }`}
      >
        {/* Header */}
        <header className="sticky top-0 z-30 bg-gray-950/90 backdrop-blur-lg border-b border-gray-800">
          <div className="flex items-center justify-between px-6 py-3">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen((v) => !v)}
                className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 transition-colors"
                aria-label="Toggle sidebar"
                aria-expanded={sidebarOpen}
              >
                {sidebarOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
              <div>
                <h1 className="text-base font-semibold text-gray-100">{meta.title}</h1>
                <p className="text-xs text-gray-500 hidden sm:block">{meta.subtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative hidden md:block">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  placeholder="Search..."
                  aria-label="Search dashboard"
                  className="w-48 pl-9 pr-4 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-blue-600 transition-colors"
                />
              </div>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setNotificationsOpen((v) => !v)}
                  className="relative p-2 hover:bg-gray-800 rounded-lg text-gray-400 transition-colors"
                  aria-label="Notifications"
                  aria-expanded={notificationsOpen}
                >
                  <Bell className="w-5 h-5" aria-hidden="true" />
                  <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full" />
                </button>

                {notificationsOpen && (
                  <div className="absolute right-0 top-full mt-2 w-72 bg-gray-800 border border-gray-700 rounded-lg shadow-xl z-20 overflow-hidden">
                    <p className="px-4 py-2.5 text-[10px] font-medium uppercase tracking-wider text-gray-500 border-b border-gray-700">
                      Notifications
                    </p>
                    <ul>
                      {NOTIFICATIONS.map((item) => (
                        <li key={item.id} className="border-b border-gray-700/60 last:border-b-0">
                          <Link
                            href={item.href}
                            onClick={() => setNotificationsOpen(false)}
                            className="block px-4 py-3 hover:bg-gray-700/50 transition-colors"
                          >
                            <span className="block text-xs font-medium text-gray-200">{item.title}</span>
                            <span className="mt-0.5 block text-[11px] leading-relaxed text-gray-500">
                              {item.detail}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main id="template-content" className="flex-1 p-6 space-y-6">
          {children}
        </main>
      </div>

      <TemplateBackButton variant="dark" />
    </div>
  );
}

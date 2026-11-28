"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  Bell,
  ChevronRight,
  LogOut,
  Menu,
  MoveUpRight,
  Settings,
  X,
} from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";

import {
  KOKONUT_META,
  KOKONUT_NAV_SECTIONS,
  KOKONUT_PROFILE_ITEMS,
  KOKONUT_ROUTES,
  KOKONUT_USER,
  type KokonutPageKey,
} from "../_data";

export function TemplateChrome({
  active,
  children,
}: {
  active: KokonutPageKey;
  children: ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const meta = KOKONUT_META[active];

  return (
    <>
      <TemplateBackButton variant="dark" />
      <div className="min-h-screen bg-white dark:bg-[#0F0F12]">
        <a
          href="#template-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:rounded-lg focus:bg-zinc-900 focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label="Open navigation"
          aria-expanded={mobileMenuOpen}
          className="lg:hidden fixed top-4 left-4 z-[70] p-2 rounded-lg bg-white dark:bg-[#0F0F12] shadow-md"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="h-5 w-5 text-gray-600 dark:text-gray-300" aria-hidden="true" />
        </button>

        {/* Sidebar */}
        <nav
          aria-label="Primary navigation"
          className={`fixed inset-y-0 left-0 z-[70] w-64 bg-white dark:bg-[#0F0F12] transform transition-transform duration-200 ease-in-out lg:translate-x-0 border-r border-gray-200 dark:border-[#1F1F23] ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="h-full flex flex-col">
            <div className="h-16 px-6 flex items-center justify-between border-b border-gray-200 dark:border-[#1F1F23]">
              <Link href={KOKONUT_ROUTES.dashboard} className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center text-white dark:text-zinc-900 text-sm font-bold">
                  K
                </span>
                <span className="text-lg font-semibold text-gray-900 dark:text-white">KokonutUI</span>
              </Link>
              <button
                type="button"
                aria-label="Close navigation"
                onClick={() => setMobileMenuOpen(false)}
                className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-[#1F1F23] transition-colors"
              >
                <X className="h-5 w-5 text-gray-600 dark:text-gray-300" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-4 px-4">
              <div className="space-y-6">
                {KOKONUT_NAV_SECTIONS.map((section) => (
                  <div key={section.title}>
                    <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      {section.title}
                    </div>
                    <div className="space-y-1">
                      {section.items.map((item) => (
                        <Link
                          key={item.key}
                          href={item.href}
                          aria-current={active === item.key ? "page" : undefined}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`w-full flex items-center px-3 py-2 text-sm rounded-md transition-colors ${
                            active === item.key
                              ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                              : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-[#1F1F23]"
                          }`}
                        >
                          <item.icon className="h-4 w-4 mr-3 flex-shrink-0" aria-hidden="true" />
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="px-4 py-4 border-t border-gray-200 dark:border-[#1F1F23]">
              <div className="space-y-1">
                <Link
                  href={KOKONUT_ROUTES.settings}
                  aria-current={active === "settings" ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`w-full flex items-center px-3 py-2 text-sm rounded-md transition-colors ${
                    active === "settings"
                      ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                      : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-[#1F1F23]"
                  }`}
                >
                  <Settings className="h-4 w-4 mr-3" aria-hidden="true" />
                  Settings
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile overlay */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-[65] lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Main content area */}
        <div className="flex min-h-screen min-w-0 flex-col lg:ml-64">
          {/* Top Nav */}
          <header className="h-16 border-b border-gray-200 dark:border-[#1F1F23]">
            <div className="px-3 sm:px-6 flex items-center justify-between bg-white dark:bg-[#0F0F12] h-full">
              <nav
                aria-label="Breadcrumb"
                className="font-medium text-sm hidden sm:flex items-center space-x-1 pl-10 lg:pl-0"
              >
                <Link
                  href={KOKONUT_ROUTES.dashboard}
                  className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  kokonutUI
                </Link>
                <ChevronRight className="h-4 w-4 text-gray-500 dark:text-gray-400 mx-1" aria-hidden="true" />
                <span className="text-gray-900 dark:text-gray-100">{meta.label}</span>
              </nav>
              <div className="flex items-center gap-2 sm:gap-4 ml-auto sm:ml-0">
                <Link
                  href={KOKONUT_ROUTES.activity}
                  aria-label="Open activity feed"
                  className="p-1.5 sm:p-2 hover:bg-gray-100 dark:hover:bg-[#1F1F23] rounded-full transition-colors"
                >
                  <Bell className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600 dark:text-gray-300" aria-hidden="true" />
                </Link>
                {/* Profile dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setProfileOpen(!profileOpen)}
                    aria-expanded={profileOpen}
                    aria-label="Open profile menu"
                    className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-sm font-medium text-zinc-700 dark:text-zinc-200 ring-2 ring-gray-200 dark:ring-[#2B2B30]"
                  >
                    {KOKONUT_USER.initials}
                  </button>
                  {profileOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} aria-hidden="true" />
                      <div className="absolute right-0 top-10 z-50 w-72 sm:w-80 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-lg overflow-hidden">
                        <div className="px-6 pt-8 pb-6">
                          <div className="flex items-center gap-4 mb-6">
                            <div className="relative shrink-0">
                              <div className="w-16 h-16 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-xl font-semibold text-zinc-700 dark:text-zinc-200 ring-4 ring-white dark:ring-zinc-900">
                                {KOKONUT_USER.initials}
                              </div>
                              <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-zinc-900" />
                            </div>
                            <div className="flex-1">
                              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">{KOKONUT_USER.name}</h2>
                              <p className="text-zinc-600 dark:text-zinc-400">{KOKONUT_USER.role}</p>
                            </div>
                          </div>
                          <div className="h-px bg-zinc-200 dark:bg-zinc-800 my-4" />
                          <div className="space-y-1">
                            {KOKONUT_PROFILE_ITEMS.map((item) =>
                              item.href ? (
                                <Link
                                  key={item.label}
                                  href={item.href}
                                  onClick={() => setProfileOpen(false)}
                                  className="w-full flex items-center justify-between p-2 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 rounded-lg transition-colors"
                                >
                                  <div className="flex items-center gap-2">
                                    <item.icon className="w-4 h-4 text-zinc-600 dark:text-zinc-400" aria-hidden="true" />
                                    <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{item.label}</span>
                                  </div>
                                  <div className="flex items-center">
                                    {item.value && (
                                      <span className="text-sm text-zinc-500 dark:text-zinc-400 mr-2">{item.value}</span>
                                    )}
                                    {item.external && <MoveUpRight className="w-4 h-4 text-zinc-400" aria-hidden="true" />}
                                  </div>
                                </Link>
                              ) : (
                                <div
                                  key={item.label}
                                  className="w-full flex items-center justify-between p-2 rounded-lg"
                                >
                                  <div className="flex items-center gap-2">
                                    <item.icon className="w-4 h-4 text-zinc-600 dark:text-zinc-400" aria-hidden="true" />
                                    <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{item.label}</span>
                                  </div>
                                  {item.value && (
                                    <span className="text-sm text-zinc-500 dark:text-zinc-400">{item.value}</span>
                                  )}
                                </div>
                              ),
                            )}
                            <button
                              type="button"
                              className="w-full flex items-center gap-2 p-2 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 rounded-lg transition-colors"
                            >
                              <LogOut className="w-4 h-4 text-zinc-600 dark:text-zinc-400" aria-hidden="true" />
                              <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Logout</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </header>
          {/* Page Content */}
          <main id="template-content" tabIndex={-1} className="flex-1 overflow-auto p-6 bg-white dark:bg-[#0F0F12]">
            {children}
          </main>
        </div>
      </div>
    </>
  );
}

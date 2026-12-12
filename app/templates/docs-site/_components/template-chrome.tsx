"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import Link from "next/link";
import { Book, ChevronDown, Menu, Search, X } from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";

import {
  SIDEBAR_SECTIONS,
  TEMPLATE_BASE,
  VERSIONS,
  VERSION_BADGE,
  docHref,
  type DocSlug,
} from "../_data";

export type PageKey = DocSlug | "changelog" | "legal" | "not-found";

interface VersionContextValue {
  version: string;
  setVersion: (next: string) => void;
}

const VersionContext = createContext<VersionContextValue | null>(null);

export function useDocVersion() {
  const value = useContext(VersionContext);
  if (!value) throw new Error("useDocVersion must be used inside TemplateChrome");
  return value;
}

export function TemplateChrome({ active, children }: { active: PageKey; children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [version, setVersion] = useState("v3.0");
  const [versionDropdownOpen, setVersionDropdownOpen] = useState(false);

  const filteredSections = searchQuery.trim()
    ? SIDEBAR_SECTIONS.map((section) => ({
        ...section,
        items: section.items.filter((item) =>
          item.label.toLowerCase().includes(searchQuery.toLowerCase()),
        ),
      })).filter((section) => section.items.length > 0)
    : SIDEBAR_SECTIONS;

  return (
    <VersionContext.Provider value={{ version, setVersion }}>
      <div className="min-h-screen bg-white text-gray-900">
        {/* Top Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 h-14">
          <div className="max-w-[90rem] mx-auto px-4 md:px-8 h-full flex items-center justify-between">
            {/* Left */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                className="lg:hidden p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                aria-label="Toggle navigation"
                aria-expanded={sidebarOpen}
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <Link href={TEMPLATE_BASE} prefetch={false} className="flex items-center gap-2 font-semibold">
                <Book className="w-5 h-5 text-indigo-600" />
                <span className="text-gray-900">DocKit</span>
              </Link>

              {/* Version selector */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setVersionDropdownOpen((open) => !open)}
                  aria-haspopup="listbox"
                  aria-expanded={versionDropdownOpen}
                  className={`flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full border transition-colors ${VERSION_BADGE[version]}`}
                >
                  {version}
                  <ChevronDown className="w-3 h-3" />
                </button>
                {versionDropdownOpen && (
                  <div
                    role="listbox"
                    aria-label="Documentation version"
                    className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50 min-w-[100px]"
                  >
                    {VERSIONS.map((entry) => (
                      <button
                        type="button"
                        key={entry}
                        role="option"
                        aria-selected={entry === version}
                        onClick={() => {
                          setVersion(entry);
                          setVersionDropdownOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                          entry === version ? "text-indigo-700 font-medium" : "text-gray-700"
                        }`}
                      >
                        {entry}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Center - Search */}
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search docs..."
                aria-label="Search docs"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="w-64 lg:w-80 pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-50 transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Right */}
            <div className="flex items-center gap-3">
              <Link
                href={`${TEMPLATE_BASE}/changelog`}
                aria-current={active === "changelog" ? "page" : undefined}
                className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
              >
                Changelog
              </Link>
            </div>
          </div>
        </nav>

        <div className="pt-14 max-w-[90rem] mx-auto flex min-h-[calc(100vh-3.5rem)]">
          {/* Sidebar */}
          <aside
            className={`max-lg:fixed max-lg:z-30 max-lg:transition-transform max-lg:duration-200 lg:sticky top-14 h-[calc(100vh-3.5rem)] w-[280px] shrink-0 bg-gray-50 border-r border-gray-200 overflow-y-auto ${
              sidebarOpen ? "max-lg:translate-x-0" : "max-lg:-translate-x-full"
            }`}
          >
            {/* Mobile search */}
            <div className="md:hidden px-4 pt-4 pb-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search docs..."
                  aria-label="Search docs"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-300 transition"
                />
              </div>
            </div>

            <nav aria-label="Documentation" className="p-4 pt-6">
              {filteredSections.length === 0 ? (
                <div className="text-sm text-gray-400 text-center py-8">
                  No results for &ldquo;{searchQuery}&rdquo;
                </div>
              ) : (
                filteredSections.map((section) => (
                  <div key={section.sectionId} className="mb-6">
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-3">
                      {section.title}
                    </h4>
                    <ul className="space-y-0.5">
                      {section.items.map((item) => {
                        const isActive = active === item.slug;
                        return (
                          <li key={item.slug}>
                            <Link
                              href={docHref(item.slug)}
                              aria-current={isActive ? "page" : undefined}
                              onClick={() => setSidebarOpen(false)}
                              className={`block px-3 py-2 text-sm rounded-lg transition-colors ${
                                isActive
                                  ? "bg-indigo-50 text-indigo-700 font-medium border-l-2 border-indigo-600 pl-[10px]"
                                  : "text-gray-600 hover:bg-white hover:text-gray-900"
                              }`}
                            >
                              {item.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))
              )}
            </nav>
          </aside>

          {/* Mobile overlay */}
          {sidebarOpen && (
            <button
              type="button"
              className="fixed inset-0 bg-black/20 z-20 lg:hidden"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
            />
          )}

          {children}
        </div>

        {/* Footer */}
        <footer className="border-t border-gray-200 py-6 px-4 md:px-8 mt-8">
          <div className="max-w-[90rem] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-400">
            <p>
              Copyright 2025 DocKit. Part of{" "}
              <Link href="/templates" className="text-gray-500 hover:text-indigo-600 transition-colors">
                StyleKit Templates
              </Link>
            </p>
            <div className="flex items-center gap-4">
              <Link href={`${TEMPLATE_BASE}/privacy`} className="hover:text-gray-600 transition-colors">
                Privacy
              </Link>
              <Link href={`${TEMPLATE_BASE}/terms`} className="hover:text-gray-600 transition-colors">
                Terms
              </Link>
              <Link
                href={`${TEMPLATE_BASE}/changelog`}
                aria-current={active === "changelog" ? "page" : undefined}
                className="hover:text-gray-600 transition-colors"
              >
                Changelog
              </Link>
            </div>
          </div>
        </footer>

        <TemplateBackButton variant="dark" />
      </div>
    </VersionContext.Provider>
  );
}

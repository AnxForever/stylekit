"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Layers, Menu, X } from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";
import {
  FOOTER_LINKS,
  NAV_LINKS,
  SITE,
  TEMPLATE_BASE,
  neuIn,
  neuOut,
  neuSubtle,
  type NeuPageKey,
} from "../_data";

export function TemplateChrome({
  active,
  children,
}: {
  active: NeuPageKey;
  children: ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#e0e5ec] text-gray-700">
      <a
        href="#template-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-[#e0e5ec] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-indigo-600 focus:shadow-[4px_4px_8px_#b8bcc2,-4px_-4px_8px_#ffffff]"
      >
        Skip to content
      </a>

      {/* ── Navigation ─────────────────────────────────────────────────────────── */}
      <nav
        aria-label="Primary navigation"
        className="sticky top-0 z-50 bg-[#e0e5ec] pt-4 pb-2 px-4 md:px-8"
      >
        <div
          className={`max-w-6xl mx-auto flex items-center justify-between px-5 py-3 rounded-2xl ${neuOut}`}
        >
          {/* Logo */}
          <Link
            href={TEMPLATE_BASE}
            prefetch={false}
            className="flex items-center gap-2 text-xl font-bold text-gray-800 select-none"
          >
            <div
              className={`w-8 h-8 rounded-lg ${neuIn} flex items-center justify-center`}
            >
              <Layers className="w-4 h-4 text-indigo-600" />
            </div>
            {SITE.name}
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active === link.key ? "page" : undefined}
                className={`px-4 py-2 rounded-xl text-sm font-medium text-gray-600 ${neuSubtle} hover:shadow-[2px_2px_4px_#b8bcc2,-2px_-2px_4px_#ffffff] active:${neuIn} transition-all duration-200 ${
                  active === link.key ? "text-indigo-600" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href={`${TEMPLATE_BASE}/contact`}
              className={`px-4 py-2 rounded-xl text-sm font-medium text-gray-600 ${neuSubtle} transition-all duration-200`}
            >
              Sign in
            </Link>
            <Link
              href={`${TEMPLATE_BASE}/contact`}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white shadow-[4px_4px_8px_#b8bcc2,-4px_-4px_8px_#ffffff] hover:shadow-[2px_2px_4px_#b8bcc2,-2px_-2px_4px_#ffffff] transition-all duration-200"
            >
              Start free
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className={`md:hidden w-10 h-10 rounded-xl flex items-center justify-center ${neuSubtle} transition-all duration-200`}
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-gray-700" />
            ) : (
              <Menu className="w-5 h-5 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden max-w-6xl mx-auto mt-2 p-4 rounded-2xl ${neuOut} flex flex-col gap-2`}
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={active === link.key ? "page" : undefined}
                className={`px-4 py-3 rounded-xl text-sm font-medium text-gray-600 ${neuSubtle} transition-all duration-200`}
              >
                {link.label}
              </Link>
            ))}
            <div className="h-px bg-gray-300/50 my-1" />
            <Link
              href={`${TEMPLATE_BASE}/contact`}
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl text-sm font-semibold bg-indigo-600 text-white shadow-[4px_4px_8px_#b8bcc2,-4px_-4px_8px_#ffffff] transition-all duration-200"
            >
              Start free
            </Link>
          </div>
        )}
      </nav>

      <main id="template-content" tabIndex={-1} className="flex-1">
        {children}
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────────────── */}
      <footer className="py-10 px-6 md:px-8 border-t border-gray-300/30">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div
              className={`w-7 h-7 rounded-lg ${neuIn} flex items-center justify-center`}
            >
              <Layers className="w-3.5 h-3.5 text-indigo-600" />
            </div>
            <span className="font-bold text-gray-700">{SITE.name}</span>
            <span className="text-gray-400 text-sm ml-2">
              &copy; {new Date().getFullYear()}
            </span>
          </div>

          <p className="text-sm text-gray-400">
            Part of{" "}
            <Link
              href="/templates"
              className="text-gray-600 hover:text-indigo-600 transition-colors"
            >
              StyleKit Templates
            </Link>
          </p>

          <div className="flex gap-6 text-sm text-gray-400">
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-gray-600 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>

      <TemplateBackButton variant="neumorphic" />
    </div>
  );
}

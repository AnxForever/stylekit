"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";
import {
  COMPARE_HREF,
  CONTACT_HREF,
  FAQ_HREF,
  SITE,
  TEMPLATE_BASE,
  type PageKey,
} from "../_data";

const NAV_ITEMS: Array<{ key: PageKey; label: string; href: string }> = [
  { key: "home", label: "Plans", href: TEMPLATE_BASE },
  { key: "compare", label: "Compare", href: COMPARE_HREF },
  { key: "faq", label: "FAQ", href: FAQ_HREF },
  { key: "contact", label: "Contact", href: CONTACT_HREF },
];

export function TemplateChrome({
  active,
  children,
}: {
  active: PageKey;
  children: ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">
      {/* Navigation */}
      <header className="border-b border-gray-100 sticky top-0 bg-white/90 backdrop-blur-sm z-10">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <Link
            href={TEMPLATE_BASE}
            className="text-xl font-bold tracking-tight"
            aria-label={`${SITE.name} pricing home`}
          >
            {SITE.name}
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm text-gray-500"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active === item.key ? "page" : undefined}
                className={`transition-colors hover:text-gray-900 ${
                  active === item.key ? "text-gray-900 font-medium" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/templates"
              className="hidden sm:inline text-sm text-gray-500 hover:text-gray-900 transition-colors"
            >
              Back to Templates
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              className="md:hidden grid place-items-center w-9 h-9 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav aria-label="Mobile navigation" className="md:hidden border-t border-gray-100 px-4 py-3">
            <div className="max-w-6xl mx-auto grid gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active === item.key ? "page" : undefined}
                  className={`py-3 text-sm border-b border-gray-50 last:border-0 transition-colors hover:text-gray-900 ${
                    active === item.key ? "text-gray-900 font-medium" : "text-gray-500"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/templates"
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm text-gray-400 transition-colors hover:text-gray-900"
              >
                Back to Templates
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main>{children}</main>

      {/* Footer */}
      <footer className="py-8 px-4 md:px-8 border-t border-gray-100">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-gray-400">
          <p>
            Copyright {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>
            Part of{" "}
            <Link
              href="/templates"
              className="text-gray-500 hover:text-emerald-600 transition-colors"
            >
              StyleKit Templates
            </Link>
          </p>
        </div>
      </footer>

      <TemplateBackButton variant="modern" />
    </div>
  );
}

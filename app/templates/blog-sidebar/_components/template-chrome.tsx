import type { ReactNode } from "react";
import Link from "next/link";

import { TemplateBackButton } from "@/components/templates/template-back-button";
import {
  FOOTER_LINKS,
  NAV_ITEMS,
  SITE,
  TEMPLATE_BASE,
  type TemplatePageKey,
} from "../_data";

function navItemClass(isActive: boolean, mobile: boolean) {
  const state = isActive
    ? "text-gray-900 font-medium"
    : "text-gray-600 hover:text-gray-900";
  return mobile ? `text-sm transition-colors ${state}` : `transition-colors ${state}`;
}

export function TemplateChrome({
  active,
  children,
}: {
  active: TemplatePageKey;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <Link
            href={TEMPLATE_BASE}
            className="text-xl font-bold tracking-tight hover:opacity-80 transition-opacity"
          >
            {SITE.name}
            <span className="text-emerald-500">{SITE.nameAccent}</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active === item.key ? "page" : undefined}
                className={navItemClass(active === item.key, false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={SITE.subscribeHref}
              className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
            >
              {SITE.subscribeLabel}
            </Link>
          </div>
        </div>
        <div className="md:hidden border-t border-gray-100 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active === item.key ? "page" : undefined}
                className={navItemClass(active === item.key, true)}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href={SITE.subscribeHref}
            className="px-3 py-1.5 bg-gray-900 text-white text-xs font-medium rounded-lg hover:bg-gray-800 transition-colors"
          >
            {SITE.subscribeLabel}
          </Link>
        </div>
      </nav>

      {children}

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 px-4 md:px-8 mt-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            {SITE.copyright} Part of{" "}
            <Link
              href="/templates"
              className="text-gray-600 hover:text-emerald-600 transition-colors"
            >
              StyleKit Templates
            </Link>
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-gray-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>

      <TemplateBackButton variant="editorial" />
    </div>
  );
}

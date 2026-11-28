import type { ReactNode } from "react";
import Link from "next/link";

import { TemplateBackButton } from "@/components/templates/template-back-button";
import {
  BREAKING_ITEMS,
  FOOTER_LINKS,
  FOOTER_META_LINKS,
  NAV_ITEMS,
  SITE,
  TEMPLATE_BASE,
  type TemplatePageKey,
} from "../_data";

function BreakingTicker() {
  const tickerText = BREAKING_ITEMS.join("   ·   ");

  return (
    <div className="bg-red-600 text-white overflow-hidden flex items-stretch">
      <div className="flex-shrink-0 px-4 py-2 bg-red-800 flex items-center">
        <span className="text-xs font-bold uppercase tracking-widest whitespace-nowrap">
          Breaking
        </span>
      </div>
      <div className="flex-1 overflow-hidden py-2 relative">
        <div
          className="whitespace-nowrap text-xs font-medium inline-block"
          style={{
            animation: "ticker-scroll 40s linear infinite",
          }}
        >
          {tickerText}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{tickerText}
        </div>
      </div>
    </div>
  );
}

export function TemplateChrome({
  active,
  children,
}: {
  active: TemplatePageKey;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* Ticker animation keyframes */}
      <style>{`
        @keyframes ticker-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      <BreakingTicker />

      <header className="border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          {/* Top bar */}
          <div className="flex items-center justify-between py-2.5 border-b border-zinc-100 text-xs text-zinc-500">
            <span className="hidden sm:block uppercase tracking-widest">
              {SITE.established}
            </span>
            <nav aria-label="Site navigation" className="flex items-center gap-5">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active === item.key ? "page" : undefined}
                  className={`transition-colors hover:text-zinc-900 ${
                    active === item.key ? "text-zinc-900 font-semibold" : ""
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={`${TEMPLATE_BASE}/about#contribute`}
                className="hover:text-zinc-900 transition-colors"
              >
                Contribute
              </Link>
              <Link
                href={SITE.subscribeHref}
                className="px-3 py-1 bg-red-600 text-white rounded font-semibold uppercase tracking-wider hover:bg-red-700 transition-colors"
              >
                {SITE.subscribeLabel}
              </Link>
            </nav>
          </div>

          {/* Masthead */}
          <div className="py-7 md:py-10 text-center">
            <Link
              href={TEMPLATE_BASE}
              aria-label={`${SITE.name} — home`}
              aria-current={active === "home" ? "page" : undefined}
              className="inline-block group"
            >
              <span className="block font-serif text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-zinc-900 group-hover:text-red-600 transition-colors">
                {SITE.name}
              </span>
              <span className="block text-[10px] md:text-xs tracking-[0.4em] text-zinc-400 mt-2 uppercase">
                {SITE.tagline}
              </span>
            </Link>
          </div>
        </div>
      </header>

      {children}

      <footer className="py-8 md:py-10 px-4 md:px-6 lg:px-8 border-t border-zinc-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
            <div className="text-center md:text-left">
              <Link
                href={TEMPLATE_BASE}
                className="font-serif text-xl font-bold text-zinc-900 hover:text-red-600 transition-colors"
              >
                {SITE.name}
              </Link>
              <p className="text-xs text-zinc-400 mt-1">{SITE.founded}</p>
            </div>
            <div className="flex gap-5 text-xs text-zinc-500">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="hover:text-zinc-900 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="border-t border-zinc-100 pt-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-zinc-400">
            <span>
              {SITE.copyright}&nbsp;·&nbsp;Part of{" "}
              <Link href="/templates" className="text-zinc-600 hover:underline">
                StyleKit Templates
              </Link>
            </span>
            <div className="flex gap-4">
              {FOOTER_META_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="hover:text-zinc-600 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <TemplateBackButton variant="editorial" />
    </div>
  );
}

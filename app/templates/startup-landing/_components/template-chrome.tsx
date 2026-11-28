"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Box, Menu, X } from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";

import { FOOTER_COLS, NAV_ITEMS, SITE, TEMPLATE_BASE, type PageKey } from "../_data";
import { display, mono } from "../_fonts";

function navClass(isActive: boolean) {
  return `${mono.className} text-[13px] transition-colors ${
    isActive
      ? "text-[#111110] underline decoration-[#1D4ED8] decoration-2 underline-offset-8"
      : "text-[#111110]/60 hover:text-[#111110]"
  }`;
}

export function TemplateChrome({ active, children }: { active: PageKey; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className={`${display.className} min-h-screen bg-[#FAFAF7] text-[#111110] antialiased selection:bg-[#1D4ED8] selection:text-white`}
    >
      <TemplateBackButton variant="minimalist" />

      <style>{`
        @keyframes fd-rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
        @keyframes fd-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
        .fd-rise { opacity: 0; animation: fd-rise 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .fd-blink { animation: fd-blink 1.1s step-end infinite; }
        @media (prefers-reduced-motion: reduce) {
          .fd-rise { animation: none; opacity: 1; transform: none; }
          .fd-blink { animation: none; opacity: 1; }
        }
      `}</style>

      <a
        href="#template-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:bg-[#111110] focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#FAFAF7]"
      >
        Skip to content
      </a>

      {/* ── Nav ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-[#111110]/10 bg-[#FAFAF7]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between border-x border-[#111110]/10 px-5 md:h-[70px] md:px-10">
          <Link href={TEMPLATE_BASE} className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center bg-[#1D4ED8]">
              <Box className="h-4 w-4 text-white" strokeWidth={2.5} />
            </span>
            <span className="text-[17px] font-extrabold tracking-[-0.02em]">{SITE.name}</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active === link.key ? "page" : undefined}
                className={navClass(active === link.key)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <Link
              href={`${TEMPLATE_BASE}#faq`}
              className={`${mono.className} text-[13px] text-[#111110]/60 transition-colors hover:text-[#111110]`}
            >
              Docs
            </Link>
            <Link
              href={`${TEMPLATE_BASE}/pricing`}
              className="group inline-flex items-center gap-1.5 bg-[#111110] px-4 py-2 text-sm font-semibold text-[#FAFAF7] transition-colors hover:bg-[#1D4ED8]"
            >
              Start free
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="text-[#111110] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <nav aria-label="Mobile" className="border-t border-[#111110]/10 bg-[#FAFAF7] px-5 py-4 md:hidden">
            {NAV_ITEMS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={active === link.key ? "page" : undefined}
                className={`${mono.className} block py-2.5 text-sm ${
                  active === link.key ? "text-[#1D4ED8]" : "text-[#111110]/70"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={`${TEMPLATE_BASE}#faq`}
              onClick={() => setMenuOpen(false)}
              className={`${mono.className} block py-2.5 text-sm text-[#111110]/70`}
            >
              Docs
            </Link>
            <Link
              href={`${TEMPLATE_BASE}/pricing`}
              onClick={() => setMenuOpen(false)}
              className="mt-3 block bg-[#111110] px-4 py-2.5 text-center text-sm font-semibold text-[#FAFAF7]"
            >
              Start free
            </Link>
          </nav>
        )}
      </header>

      <main id="template-content">{children}</main>

      {/* ── Footer ──────────────────────────────────────────────── */}
      <footer className="bg-[#FAFAF7]">
        <div className="mx-auto max-w-6xl border-x border-[#111110]/10 px-5 py-14 md:px-10 md:py-16">
          <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(4,0.75fr)]">
            <div>
              <Link href={TEMPLATE_BASE} className="flex items-center gap-2.5">
                <span className="grid h-7 w-7 place-items-center bg-[#1D4ED8]">
                  <Box className="h-4 w-4 text-white" strokeWidth={2.5} />
                </span>
                <span className="text-[17px] font-extrabold tracking-[-0.02em]">{SITE.name}</span>
              </Link>
              <p className="mt-5 max-w-[17rem] text-[14px] leading-relaxed text-[#111110]/50">{SITE.tagline}</p>
              <p
                className={`${mono.className} mt-6 flex items-center gap-2 text-[11px] tracking-wide text-[#111110]/45`}
              >
                <span className="h-1.5 w-1.5 bg-[#22C55E]" />
                {SITE.status}
              </p>
            </div>

            {FOOTER_COLS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className={`${mono.className} mb-4 text-[11px] tracking-[0.2em] text-[#111110]/35`}>
                  {col.title.toUpperCase()}
                </p>
                {col.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="block py-1.5 text-[14px] text-[#111110]/55 transition-colors hover:text-[#111110]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#111110]/10 pt-6">
            <p className={`${mono.className} text-[11px] tracking-wide text-[#111110]/40`}>
              &copy; 2026 FOUNDRY, INC.
            </p>
            <p className={`${mono.className} text-[11px] tracking-[0.14em] text-[#111110]/40`}>
              BUILT FOR TEAMS THAT SHIP
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

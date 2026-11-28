"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";
import { FOOTER_COLS, STUDIO, archivo, mono } from "../_data";

export type PageKey = "home" | "listings" | "about";

const NAV_ITEMS: Array<{ key: PageKey | null; label: string; href: string }> = [
  { key: "listings", label: "Listings", href: "/templates/real-estate/listings" },
  { key: null, label: "Neighborhoods", href: "/templates/real-estate#neighborhoods" },
  { key: null, label: "Selling", href: "/templates/real-estate/about#services" },
  { key: "about", label: "The Firm", href: "/templates/real-estate/about" },
];

function Wordmark({ tone = "ink" }: { tone?: "ink" | "light" }) {
  return (
    <span className={`${archivo.className} text-xl font-extrabold tracking-tight ${tone === "light" ? "text-[#F7F6F3]" : "text-[#1A1712]"}`}>
      HAUS<span className="text-[#B4552D]">.</span>
    </span>
  );
}

export function TemplateChrome({ active, children }: { active: PageKey; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className={`${archivo.className} min-h-screen bg-[#F7F6F3] text-[#1A1712] antialiased selection:bg-[#B4552D] selection:text-[#F7F6F3]`}
    >
      <TemplateBackButton variant="minimalist" />
      <style>{`
        @keyframes haus-rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
        @keyframes haus-lit { 0%, 100% { opacity: 1; } 50% { opacity: 0.72; } }
        @keyframes haus-sun { 0%, 100% { opacity: 1; } 50% { opacity: 0.72; } }
        @keyframes haus-drift { from { transform: translateX(-8px); } to { transform: translateX(8px); } }
        .haus-rise { opacity: 0; animation: haus-rise 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .haus-lit { animation: haus-lit 4s ease-in-out infinite; }
        .haus-sun { animation: haus-sun 6s ease-in-out infinite; }
        .haus-drift { animation: haus-drift 14s ease-in-out infinite alternate; }
        @media (prefers-reduced-motion: reduce) {
          .haus-rise, .haus-lit, .haus-sun, .haus-drift { animation: none; opacity: 1; }
        }
      `}</style>

      <a
        href="#template-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[#1A1712] focus:px-4 focus:py-3 focus:text-sm focus:text-[#F7F6F3]"
      >
        Skip to content
      </a>

      {/* Drafting-paper grid atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(#1A1712 1px, transparent 1px), linear-gradient(90deg, #1A1712 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          opacity: 0.03,
          maskImage: "radial-gradient(ellipse 100% 70% at 50% 0%, black 40%, transparent 82%)",
          WebkitMaskImage: "radial-gradient(ellipse 100% 70% at 50% 0%, black 40%, transparent 82%)",
        }}
      />

      {/* ── Nav ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-[#1A1712]/12 bg-[#F7F6F3]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <Link href="/templates/real-estate" className="flex items-center">
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={item.key === active ? "page" : undefined}
                className={`${archivo.className} text-[11px] uppercase tracking-[0.18em] transition-colors hover:text-[#1A1712] ${
                  item.key === active ? "text-[#1A1712] underline decoration-[#B4552D] decoration-2 underline-offset-8" : "text-[#1A1712]/60"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <a href={STUDIO.phoneHref} className={`${mono.className} text-[13px] text-[#1A1712]/70 transition-colors hover:text-[#1A1712]`}>
              {STUDIO.phone}
            </a>
            <Link
              href="/templates/real-estate/about#contact"
              className="bg-[#B4552D] px-4 py-2 text-sm font-semibold text-[#F7F6F3] transition-colors hover:bg-[#9C4423]"
            >
              Book a tour
            </Link>
          </div>

          <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen} className="md:hidden">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <nav aria-label="Mobile" className="border-t border-[#1A1712]/12 px-5 py-4 md:hidden">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={item.key === active ? "page" : undefined}
                className={`${archivo.className} block py-2.5 text-[13px] uppercase tracking-[0.16em] ${
                  item.key === active ? "text-[#1A1712]" : "text-[#1A1712]/70"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/templates/real-estate/about#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-3 block bg-[#B4552D] px-4 py-2.5 text-center text-sm font-semibold text-[#F7F6F3]"
            >
              Book a tour
            </Link>
          </nav>
        )}
      </header>

      <main id="template-content" tabIndex={-1} className="relative z-10">
        {children}
      </main>

      {/* ── Footer ──────────────────────────────────────────────── */}
      <footer className="relative z-10 bg-[#17150F] text-[#F7F6F3]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <div className="grid gap-10 md:grid-cols-[1.3fr_repeat(4,0.7fr)]">
            <div>
              <Link href="/templates/real-estate">
                <Wordmark tone="light" />
              </Link>
              <p className="mt-5 max-w-[17rem] text-sm leading-relaxed text-[#F7F6F3]/45">
                An architectural brokerage for modern homes. Modernist, converted, and newly drawn — from Marin County
                to Savannah.
              </p>
            </div>
            {FOOTER_COLS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className={`${mono.className} mb-4 text-[11px] tracking-[0.2em] text-[#F7F6F3]/35`}>{col.title.toUpperCase()}</p>
                {col.links.map((link) => (
                  <Link key={link.label} href={link.href} className="block py-1.5 text-sm text-[#F7F6F3]/55 transition-colors hover:text-[#F7F6F3]">
                    {link.label}
                  </Link>
                ))}
              </nav>
            ))}
          </div>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#F7F6F3]/10 pt-6">
            <p className={`${mono.className} text-[11px] text-[#F7F6F3]/35`}>&copy; 2026 HAUS PROPERTY, LLC.</p>
            <p className={`${mono.className} text-[11px] tracking-[0.16em] text-[#F7F6F3]/35`}>BY APPOINTMENT · CA DRE #01998271</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

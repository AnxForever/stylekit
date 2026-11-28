"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Menu, Waypoints, X } from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";

import { FOOTER_COLS, NAV_ITEMS, SITE, TEMPLATE_BASE, type PageKey } from "../_data";
import { mono, sans } from "../_fonts";

function navClass(isActive: boolean) {
  return `text-sm transition-colors ${
    isActive
      ? "text-[#EDEAE0] underline decoration-[#FF4D00] decoration-2 underline-offset-8"
      : "text-[#EDEAE0]/60 hover:text-[#EDEAE0]"
  }`;
}

export function TemplateChrome({ active, children }: { active: PageKey; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className={`${sans.className} min-h-screen bg-[#0B0B0E] text-[#EDEAE0] antialiased selection:bg-[#FF4D00] selection:text-[#0B0B0E]`}
    >
      <TemplateBackButton variant="dark" />
      <style>{`
        @keyframes mdn-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        @keyframes mdn-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes mdn-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
        .mdn-rise { opacity: 0; animation: mdn-rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .mdn-marquee { animation: mdn-marquee 28s linear infinite; }
        .mdn-pulse { animation: mdn-pulse 2.4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .mdn-rise { animation: none; opacity: 1; }
          .mdn-marquee { animation: none; }
          .mdn-pulse { animation: none; }
        }
      `}</style>

      {/* Grain + grid atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(237,234,224,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(237,234,224,0.035) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 90% 60% at 50% 0%, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 90% 60% at 50% 0%, black 30%, transparent 75%)",
        }}
      />

      {/* ── Nav ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-[#EDEAE0]/10 bg-[#0B0B0E]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <Link href={TEMPLATE_BASE} className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center bg-[#FF4D00]">
              <Waypoints className="h-4 w-4 text-[#0B0B0E]" strokeWidth={2.5} />
            </span>
            <span className={`${mono.className} text-sm font-medium tracking-[0.18em]`}>{SITE.name}</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active === item.key ? "page" : undefined}
                className={navClass(active === item.key)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href={`${TEMPLATE_BASE}/contact`}
              className="text-sm text-[#EDEAE0]/60 transition-colors hover:text-[#EDEAE0]"
            >
              Sign in
            </Link>
            <Link
              href={`${TEMPLATE_BASE}/pricing`}
              className="group inline-flex items-center gap-1.5 bg-[#EDEAE0] px-4 py-2 text-sm font-medium text-[#0B0B0E] transition-colors hover:bg-[#FF4D00]"
            >
              Get started
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <nav aria-label="Mobile" className="border-t border-[#EDEAE0]/10 px-5 py-4 md:hidden">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={active === item.key ? "page" : undefined}
                className={`block py-2.5 text-sm ${
                  active === item.key ? "text-[#EDEAE0]" : "text-[#EDEAE0]/70"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={`${TEMPLATE_BASE}/pricing`}
              onClick={() => setMenuOpen(false)}
              className="mt-3 block bg-[#EDEAE0] px-4 py-2.5 text-center text-sm font-medium text-[#0B0B0E]"
            >
              Get started
            </Link>
          </nav>
        )}
      </header>

      {children}

      {/* ── Footer ──────────────────────────────────────────────── */}
      <footer className="relative z-10">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <div className="grid gap-10 md:grid-cols-[1.2fr_repeat(4,0.7fr)]">
            <div>
              <Link href={TEMPLATE_BASE} className="flex items-center gap-2.5">
                <span className="grid h-7 w-7 place-items-center bg-[#FF4D00]">
                  <Waypoints className="h-4 w-4 text-[#0B0B0E]" strokeWidth={2.5} />
                </span>
                <span className={`${mono.className} text-sm font-medium tracking-[0.18em]`}>{SITE.name}</span>
              </Link>
              <p className="mt-5 max-w-[16rem] text-sm leading-relaxed text-[#EDEAE0]/40">{SITE.tagline}</p>
            </div>
            {FOOTER_COLS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className={`${mono.className} mb-4 text-[11px] tracking-[0.2em] text-[#EDEAE0]/35`}>
                  {col.title.toUpperCase()}
                </p>
                {col.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="block py-1.5 text-sm text-[#EDEAE0]/55 transition-colors hover:text-[#EDEAE0]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            ))}
          </div>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#EDEAE0]/10 pt-6">
            <p className={`${mono.className} text-[11px] text-[#EDEAE0]/30`}>
              &copy; 2026 MERIDIAN SYSTEMS, INC.
            </p>
            <p className={`${mono.className} text-[11px] tracking-[0.16em] text-[#EDEAE0]/30`}>
              ALL SYSTEMS NOMINAL
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

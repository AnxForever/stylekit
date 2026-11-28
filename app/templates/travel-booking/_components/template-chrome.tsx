"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Menu, X } from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";
import { display, mono, sans } from "../_fonts";
import { FOOTER_COLS, NAV_LINKS, TRAVEL_ROUTES, type TravelPageKey } from "../_data";

export function TemplateChrome({ active, children }: { active: TravelPageKey; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={`${sans.className} min-h-screen bg-[#F6F1E7] text-[#2A2018] antialiased selection:bg-[#C2571B] selection:text-[#F6F1E7]`}>
      <TemplateBackButton variant="warm" />

      <style>{`
        @keyframes wf-rise { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
        @keyframes wf-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @keyframes wf-float-x { 0%, 100% { transform: translate(-50%, 0); } 50% { transform: translate(-50%, -6px); } }
        @keyframes wf-drift { 0%, 100% { transform: translateX(0) rotate(-8deg); } 50% { transform: translateX(24px) rotate(-8deg); } }
        @keyframes wf-drift-slow { 0%, 100% { transform: translateX(0) rotate(6deg); } 50% { transform: translateX(-20px) rotate(6deg); } }
        @keyframes wf-twinkle { 0%, 100% { opacity: 0.9; } 50% { opacity: 0.2; } }
        @keyframes wf-flow { to { stroke-dashoffset: -240; } }
        @keyframes wf-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .wf-rise { opacity: 0; animation: wf-rise 0.8s cubic-bezier(0.22,1,0.36,1) forwards; }
        .wf-float { animation: wf-float 7s ease-in-out infinite; }
        .wf-drift { animation: wf-drift 12s ease-in-out infinite; }
        .wf-drift-slow { animation: wf-drift-slow 16s ease-in-out infinite; }
        .wf-twinkle circle { animation: wf-twinkle 4s ease-in-out infinite; }
        .wf-twinkle circle:nth-child(2) { animation-delay: 0.8s; }
        .wf-twinkle circle:nth-child(3) { animation-delay: 1.6s; }
        .wf-twinkle circle:nth-child(4) { animation-delay: 2.4s; }
        .wf-twinkle circle:nth-child(5) { animation-delay: 3.2s; }
        .wf-flow { stroke-dasharray: 4 8; animation: wf-flow 6s linear infinite; }
        .wf-marquee { animation: wf-marquee 32s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .wf-rise, .wf-float, .wf-drift, .wf-drift-slow, .wf-marquee { animation: none; opacity: 1; transform: none; }
          .wf-twinkle circle, .wf-flow { animation: none; }
        }
      `}</style>

      {/* Paper atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(42,32,24,0.05) 1px, transparent 1px), radial-gradient(ellipse 80% 50% at 50% 0%, rgba(194,87,27,0.06), transparent 70%)",
          backgroundSize: "26px 26px, 100% 100%",
        }}
      />

      <a
        href="#template-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:bg-[#2A2018] focus:px-4 focus:py-3 focus:text-sm focus:text-[#F6F1E7]"
      >
        Skip to content
      </a>

      {/* ── Nav ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-[#2A2018]/10 bg-[#F6F1E7]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <Link
            href={TRAVEL_ROUTES.home}
            className="flex items-center gap-2.5"
            aria-current={active === "home" ? "page" : undefined}
          >
            <span className="grid h-8 w-8 place-items-center rounded-full border border-[#C2571B] text-[#C2571B]">
              <Compass className="h-4 w-4" strokeWidth={1.8} />
            </span>
            <span className={`${display.className} text-xl tracking-tight`}>Wayfare</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                aria-current={active === link.key ? "page" : undefined}
                className={`text-sm transition-colors ${
                  active === link.key ? "text-[#2A2018]" : "text-[#6F6151] hover:text-[#2A2018]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <Link
              href={`${TRAVEL_ROUTES.about}#manage`}
              className="text-sm text-[#6F6151] transition-colors hover:text-[#2A2018]"
            >
              Sign in
            </Link>
            <Link
              href={TRAVEL_ROUTES.stays}
              className="group inline-flex items-center gap-1.5 bg-[#C2571B] px-4 py-2 text-sm font-medium text-[#F6F1E7] transition-colors hover:bg-[#9E4413]"
            >
              Plan a trip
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
          <nav aria-label="Mobile" className="border-t border-[#2A2018]/10 px-5 py-4 md:hidden">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={active === link.key ? "page" : undefined}
                className={`block py-2.5 text-sm ${active === link.key ? "text-[#2A2018]" : "text-[#6F6151]"}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={TRAVEL_ROUTES.stays}
              onClick={() => setMenuOpen(false)}
              className="mt-3 block bg-[#C2571B] px-4 py-2.5 text-center text-sm font-medium text-[#F6F1E7]"
            >
              Plan a trip
            </Link>
          </nav>
        )}
      </header>

      <div id="template-content" tabIndex={-1}>{children}</div>

      {/* ── Footer ──────────────────────────────────────────────── */}
      <footer className="relative z-10 bg-[#2A2018] text-[#F6F1E7]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <div className="grid gap-10 md:grid-cols-[1.3fr_repeat(4,0.7fr)]">
            <div>
              <Link href={TRAVEL_ROUTES.home} className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-full border border-[#E08B4C] text-[#E08B4C]">
                  <Compass className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <span className={`${display.className} text-xl`}>Wayfare</span>
              </Link>
              <p className="mt-5 max-w-[16rem] text-sm leading-relaxed text-[#F6F1E7]/50">
                The journal of elsewhere. A booking house run by travel editors, printed on the web since 2019.
              </p>
              <p className={`${mono.className} mt-5 text-[11px] tracking-wide text-[#F6F1E7]/35`}>51.51 N / 0.13 W · LONDON</p>
            </div>
            {FOOTER_COLS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className={`${mono.className} mb-4 text-[11px] tracking-[0.18em] text-[#F6F1E7]/40`}>{col.title.toUpperCase()}</p>
                {col.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="block py-1.5 text-sm text-[#F6F1E7]/60 transition-colors hover:text-[#F6F1E7]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#F6F1E7]/10 pt-6">
            <p className={`${mono.className} text-[11px] text-[#F6F1E7]/40`}>&copy; 2026 WAYFARE TRAVEL CO. · ISSUE 14</p>
            <p className="text-[11px] text-[#F6F1E7]/40">
              Part of{" "}
              <a href="https://www.stylekit.top/templates" className="text-[#E08B4C] underline-offset-4 transition-colors hover:text-[#F6F1E7] hover:underline">
                StyleKit Templates
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

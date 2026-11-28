"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Menu, Moon, X } from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";

import { FOOTER_COLS, GLASS, NAV_LINKS, ROUTES, SITE, type PageKey } from "../_data";
import { mono, sans } from "../_fonts";

function navClass(isActive: boolean) {
  return `text-sm transition-colors ${
    isActive
      ? "text-[#E7F2F0] underline decoration-[#7DE3E0] decoration-1 underline-offset-8"
      : "text-[#E7F2F0]/60 hover:text-[#E7F2F0]"
  }`;
}

export function TemplateChrome({ active, children }: { active: PageKey; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className={`${sans.className} relative min-h-screen bg-[#050D0F] text-[#E7F2F0] antialiased selection:bg-[#7DE3E0] selection:text-[#04191A]`}
    >
      <TemplateBackButton variant="glass" />

      <style>{`
        @keyframes noc-rise { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; } }
        @keyframes noc-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        @keyframes noc-drift { 0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.75; } 50% { transform: translate(4%, -3%) scale(1.1); opacity: 1; } }
        @keyframes noc-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes noc-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
        @keyframes noc-sonar { to { transform: rotate(360deg); } }
        @keyframes noc-ping { 0% { transform: scale(1); opacity: 0.7; } 100% { transform: scale(2.8); opacity: 0; } }
        @keyframes noc-eq { 0%, 100% { transform: scaleY(0.3); } 50% { transform: scaleY(1); } }
        .noc-rise { opacity: 0; animation: noc-rise 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .noc-float { animation: noc-float 7s ease-in-out infinite; }
        .noc-drift { animation: noc-drift 17s ease-in-out infinite; }
        .noc-drift-slow { animation: noc-drift 24s ease-in-out infinite; }
        .noc-marquee { animation: noc-marquee 36s linear infinite; }
        .noc-pulse { animation: noc-pulse 2.4s ease-in-out infinite; }
        .noc-sonar { animation: noc-sonar 9s linear infinite; }
        .noc-ping { animation: noc-ping 3.2s ease-out infinite; }
        .noc-eq { animation: noc-eq 900ms ease-in-out infinite; transform-origin: bottom; }
        @media (prefers-reduced-motion: reduce) {
          .noc-rise { animation: none; opacity: 1; }
          .noc-float, .noc-drift, .noc-drift-slow, .noc-marquee, .noc-pulse, .noc-sonar, .noc-ping, .noc-eq { animation: none; }
        }
      `}</style>

      {/* ── Aurora backdrop ─────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(60% 50% at 14% 8%, rgba(16,185,129,0.18), transparent 60%)," +
              "radial-gradient(55% 45% at 86% 14%, rgba(34,211,238,0.15), transparent 60%)," +
              "radial-gradient(75% 60% at 50% 104%, rgba(125,227,224,0.13), transparent 66%)",
          }}
        />
        <div className="noc-drift absolute -left-32 top-[-12%] h-[46vw] w-[46vw] rounded-full bg-emerald-500/20 blur-[130px]" />
        <div className="noc-drift-slow absolute right-[-14%] top-[6%] h-[42vw] w-[42vw] rounded-full bg-cyan-500/[0.16] blur-[140px]" />
        <div className="noc-drift absolute bottom-[-18%] left-1/3 h-[44vw] w-[44vw] rounded-full bg-teal-400/[0.14] blur-[150px]" />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(120% 80% at 50% 0%, transparent 52%, rgba(2,7,8,0.82) 100%)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.06] mix-blend-soft-light"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div className="relative z-10">
        {/* ── Nav ─────────────────────────────────────────────── */}
        <header className="sticky top-0 z-40 px-4 pt-4">
          <div className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl ${GLASS} px-4 py-3 md:px-6`}>
            <Link href={ROUTES.home} className="flex items-center gap-2.5">
              <span className="relative grid h-8 w-8 place-items-center rounded-xl border border-white/15 bg-gradient-to-br from-[#7DE3E0]/30 to-emerald-400/10">
                <Moon className="h-4 w-4 text-[#7DE3E0]" strokeWidth={2} />
              </span>
              <span className="text-lg font-semibold tracking-tight">{SITE.name}</span>
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
              {NAV_LINKS.map((link) => (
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

            <div className="hidden items-center gap-3 md:flex">
              <Link href={ROUTES.contact} className="text-sm text-[#E7F2F0]/60 transition-colors hover:text-[#E7F2F0]">
                Sign in
              </Link>
              <Link
                href={ROUTES.pricing}
                className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7DE3E0] to-emerald-300 px-4 py-2 text-sm font-semibold text-[#04191A] shadow-[0_8px_30px_-8px_rgba(125,227,224,0.6)] transition-transform hover:-translate-y-0.5"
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
              className="text-[#E7F2F0] md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {menuOpen && (
            <nav aria-label="Mobile" className={`mx-auto mt-2 max-w-6xl rounded-2xl ${GLASS} p-4 md:hidden`}>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active === link.key ? "page" : undefined}
                  className={`block py-2.5 text-sm ${
                    active === link.key ? "text-[#E7F2F0]" : "text-[#E7F2F0]/75"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href={ROUTES.pricing}
                onClick={() => setMenuOpen(false)}
                className="mt-3 block rounded-full bg-gradient-to-r from-[#7DE3E0] to-emerald-300 px-4 py-2.5 text-center text-sm font-semibold text-[#04191A]"
              >
                Get started
              </Link>
            </nav>
          )}
        </header>

        {children}

        {/* ── Footer ──────────────────────────────────────────── */}
        <footer className="border-t border-white/[0.06]">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
            <div className="grid gap-10 md:grid-cols-[1.3fr_repeat(4,0.7fr)]">
              <div>
                <Link href={ROUTES.home} className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-xl border border-white/15 bg-gradient-to-br from-[#7DE3E0]/30 to-emerald-400/10">
                    <Moon className="h-4 w-4 text-[#7DE3E0]" strokeWidth={2} />
                  </span>
                  <span className="text-lg font-semibold tracking-tight">{SITE.name}</span>
                </Link>
                <p className="mt-5 max-w-[16rem] text-sm leading-relaxed text-[#E7F2F0]/40">{SITE.tagline}</p>
              </div>
              {FOOTER_COLS.map((col) => (
                <nav key={col.title} aria-label={col.title}>
                  <p className={`${mono.className} mb-4 text-[11px] tracking-[0.18em] text-[#E7F2F0]/35`}>
                    {col.title.toUpperCase()}
                  </p>
                  {col.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="block py-1.5 text-sm text-[#E7F2F0]/55 transition-colors hover:text-[#E7F2F0]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              ))}
            </div>
            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-6">
              <p className={`${mono.className} text-[11px] text-[#E7F2F0]/30`}>{SITE.copyright}</p>
              <p className={`${mono.className} flex items-center gap-2 text-[11px] tracking-[0.14em] text-[#E7F2F0]/30`}>
                <span className="noc-pulse h-1.5 w-1.5 rounded-full bg-[#7DE3E0]" />
                {SITE.status}
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

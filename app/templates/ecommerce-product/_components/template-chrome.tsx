"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Menu, Search, ShoppingBag, Truck, X } from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";

import {
  FOOTER_COLS,
  FOOTER_SOCIALS,
  INK,
  NAV_LINKS,
  ROUTES,
  display,
  mono,
  type PageKey,
} from "../_data";
import { CartProvider, useCart } from "./cart";

function Wordmark() {
  return (
    <Link href={ROUTES.home} className="flex items-center gap-2.5">
      <span className="grid h-8 w-8 place-items-center rounded-[7px] bg-[#E8A317]">
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="9" r="4.6" fill={INK} />
          <rect x="4" y="16" width="16" height="2.4" rx="1.2" fill={INK} />
        </svg>
      </span>
      <span className={`${mono.className} text-[15px] font-bold tracking-[0.24em] text-[#1B1712]`}>MONO GOODS</span>
    </Link>
  );
}

function ChromeShell({ active, children }: { active: PageKey; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();
  const activeNavKey: PageKey = active === "product" ? "shop" : active;
  const currentIndex = NAV_LINKS.findIndex((link) => link.key === activeNavKey);

  return (
    <div className={`${display.className} min-h-screen bg-[#F5F1E6] text-[#1B1712] antialiased selection:bg-[#E8A317] selection:text-[#1B1712]`}>
      <TemplateBackButton variant="minimalist" />

      <style>{`
        @keyframes mg-rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
        @keyframes mg-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes mg-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .mg-rise { opacity: 0; animation: mg-rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .mg-float { animation: mg-float 6s ease-in-out infinite; }
        .mg-marquee { animation: mg-marquee 34s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .mg-rise { animation: none; opacity: 1; }
          .mg-float { animation: none; }
          .mg-marquee { animation: none; }
        }
      `}</style>

      {/* ── Announcement bar ────────────────────────────────────── */}
      <div className="bg-[#1B1712] text-[#F5F1E6]">
        <div className={`${mono.className} mx-auto flex max-w-6xl items-center justify-center gap-2.5 px-5 py-2 text-center text-[11px] tracking-[0.16em] md:px-8`}>
          <Truck className="h-3.5 w-3.5 text-[#E8A317]" strokeWidth={2} />
          COMPLIMENTARY CARBON-NEUTRAL SHIPPING ON ORDERS OVER $150
        </div>
      </div>

      {/* ── Nav ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-[#E6DFCE] bg-[#F5F1E6]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <Wordmark />

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link, index) => (
              <Link
                key={link.label}
                href={link.href}
                aria-current={index === currentIndex ? "page" : undefined}
                className={`text-sm transition-colors hover:text-[#1B1712] ${
                  index === currentIndex ? "text-[#1B1712]" : "text-[#6E6656]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <Link
              href={ROUTES.shop}
              aria-label="Search the catalog"
              className="grid h-9 w-9 place-items-center rounded-full text-[#6E6656] transition-colors hover:bg-[#EAE3D2] hover:text-[#1B1712]"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </Link>
            <Link
              href={ROUTES.shop}
              aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
              className="relative grid h-9 w-9 place-items-center rounded-full text-[#1B1712] transition-colors hover:bg-[#EAE3D2]"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.75} />
              {count > 0 && (
                <span className={`${mono.className} absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-[#E8A317] px-1 text-[10px] font-bold text-[#1B1712]`}>
                  {count > 99 ? "99" : count}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="grid h-9 w-9 place-items-center rounded-full text-[#1B1712] transition-colors hover:bg-[#EAE3D2] md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#E6DFCE] px-5 py-3 md:hidden">
            {NAV_LINKS.map((link, index) => (
              <Link
                key={link.label}
                href={link.href}
                aria-current={index === currentIndex ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`block py-2.5 text-sm ${index === currentIndex ? "text-[#1B1712]" : "text-[#4A4438]"}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      {children}

      {/* ── Footer ──────────────────────────────────────────────── */}
      <footer className="bg-[#F5F1E6]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(4,0.7fr)]">
            <div>
              <Wordmark />
              <p className="mt-5 max-w-[17rem] text-sm leading-relaxed text-[#6E6656]">
                A small studio making design objects from honest materials — built to be repaired,
                kept, and handed on.
              </p>
              <p className={`${mono.className} mt-5 text-[11px] tracking-[0.14em] text-[#98907E]`}>COPENHAGEN · SINCE 2016</p>
            </div>
            {FOOTER_COLS.map((col) => (
              <nav key={col.title}>
                <p className={`${mono.className} mb-4 text-[10px] tracking-[0.2em] text-[#98907E]`}>{col.title.toUpperCase()}</p>
                {col.links.map((link) => (
                  <Link key={link.label} href={link.href} className="block py-1.5 text-sm text-[#5A5346] transition-colors hover:text-[#1B1712]">
                    {link.label}
                  </Link>
                ))}
              </nav>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6DFCE] pt-6">
            <p className={`${mono.className} text-[11px] tracking-[0.08em] text-[#98907E]`}>&copy; 2026 MONO GOODS STUDIO</p>
            <div className="flex flex-wrap items-center gap-5">
              {FOOTER_SOCIALS.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className={`${mono.className} text-[11px] tracking-[0.12em] text-[#98907E] transition-colors hover:text-[#1B1712]`}
                >
                  {social.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function TemplateChrome({ active, children }: { active: PageKey; children: ReactNode }) {
  return (
    <CartProvider>
      <ChromeShell active={active}>{children}</ChromeShell>
    </CartProvider>
  );
}

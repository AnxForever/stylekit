"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Dribbble, Linkedin, Menu, Twitter, X } from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";
import { ABOUT_HREF, CONTACT_HREF, PORTFOLIO_SITE, WORK_HREF } from "../_data";

export type PageKey = "home" | "work" | "about" | "contact" | "not-found";

const NAV_ITEMS: Array<{ key: PageKey; label: string; href: string }> = [
  { key: "work", label: "Work", href: WORK_HREF },
  { key: "about", label: "About", href: ABOUT_HREF },
  { key: "contact", label: "Contact", href: CONTACT_HREF },
];

const FOOTER_LINKS = [
  { label: "Contact details for Mira Chen", href: `${ABOUT_HREF}#contact`, icon: Twitter },
  { label: "Selected work by Mira Chen", href: WORK_HREF, icon: Dribbble },
  { label: "About Mira Chen", href: ABOUT_HREF, icon: Linkedin },
];

export function TemplateChrome({ active, children }: { active: PageKey; children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* ── Navigation ──────────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-40 bg-white border-b-2 border-black">
        <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-16 py-4 flex items-center justify-between">
          <Link
            href={PORTFOLIO_SITE.homeHref}
            className="text-base font-bold tracking-widest uppercase select-none hover:text-[#ff3366] transition-colors duration-150"
          >
            {PORTFOLIO_SITE.name}
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active === item.key ? "page" : undefined}
                className={`hover:text-[#ff3366] transition-colors duration-150 ${
                  active === item.key ? "text-[#ff3366]" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-1"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t-2 border-black bg-white">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={active === item.key ? "page" : undefined}
                className={`block w-full text-left px-6 py-4 text-sm font-medium uppercase tracking-widest border-b border-black last:border-b-0 hover:bg-black hover:text-white transition-colors duration-150 ${
                  active === item.key ? "bg-black text-white" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <main>{children}</main>

      {/* ── Footer ──────────────────────────────────────────────────────────── */}
      <footer className="border-t-2 border-black px-4 md:px-8 lg:px-16 py-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500 tracking-wide">{PORTFOLIO_SITE.footerNote}</p>

          <div className="flex items-center gap-5">
            {FOOTER_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="text-gray-400 hover:text-black transition-colors duration-150"
                >
                  <Icon className="w-4 h-4" />
                </Link>
              );
            })}
          </div>

          <p className="text-xs text-gray-400">
            Part of{" "}
            <Link href="/templates" className="underline hover:text-black transition-colors duration-150">
              StyleKit Templates
            </Link>
          </p>
        </div>
      </footer>

      <TemplateBackButton variant="minimalist" />
    </div>
  );
}

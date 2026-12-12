"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { LocalizedLink as Link } from "@/components/i18n/localized-link";
import { Menu, X } from "lucide-react";

import { BrutalLinkButton } from "./brutal-link-button";
import {
  FOOTER_COLUMNS,
  FOOTER_UTILITY_LINKS,
  NAV_ITEMS,
  SITE,
  TEMPLATE_HOME,
} from "../_data";
import { TemplateBackButton } from "@/components/templates/template-back-button";

export type TemplatePageKey =
  | "home"
  | "pricing"
  | "about"
  | "faq"
  | "contact"
  | "not-found";

export function TemplateChrome({
  active,
  children,
}: {
  active: TemplatePageKey;
  children: ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);

  // Close mobile menu on outside click
  useEffect(() => {
    if (!mobileMenuOpen) return;
    function handleClick(e: MouseEvent) {
      if (backdropRef.current && e.target === backdropRef.current) {
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [mobileMenuOpen]);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen bg-white">
      <a
        href="#template-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-black focus:px-4 focus:py-3 focus:font-black focus:text-white"
      >
        跳到主要内容
      </a>

      {/* Mobile menu backdrop */}
      {mobileMenuOpen && (
        <div
          ref={backdropRef}
          className="fixed inset-0 z-40 bg-black/60"
          aria-hidden="true"
        />
      )}

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="fixed top-0 left-0 right-0 z-[60] bg-[#ccff00] border-b-4 border-black shadow-[0_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between border-b-2 border-black">
            <Link
              href={TEMPLATE_HOME}
              prefetch={false}
              className="font-black text-2xl"
              onClick={() => setMobileMenuOpen(false)}
            >
              {SITE.name}
              <span className="text-[#ff006e]">.</span>
            </Link>
            <button
              className="p-2 bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
              aria-label="Close menu"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
          <nav className="px-4 py-6 flex flex-col gap-4" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active === item.key ? "page" : undefined}
                className="font-black text-2xl border-b-2 border-black pb-4 hover:text-[#ff006e] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <BrutalLinkButton
                href={`${TEMPLATE_HOME}#signup`}
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                开始使用
              </BrutalLinkButton>
            </div>
          </nav>
        </div>
      )}

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#ccff00] border-b-4 border-black">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href={TEMPLATE_HOME} prefetch={false} className="font-black text-2xl">
            {SITE.name}
            <span className="text-[#ff006e]">.</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active === item.key ? "page" : undefined}
                className="font-bold hover:text-[#ff006e] transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <BrutalLinkButton href={`${TEMPLATE_HOME}#signup`} variant="primary" size="sm">
              开始使用
            </BrutalLinkButton>
          </div>
          <button
            className="md:hidden p-2 bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <main id="template-content">{children}</main>

      {/* Footer */}
      <footer className="py-12 bg-black text-white border-t-4 border-[#ff006e]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="font-black text-2xl mb-4">
                {SITE.name}
                <span className="text-[#ff006e]">.</span>
              </div>
              <p className="text-sm text-zinc-400">{SITE.tagline}</p>
            </div>
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="font-black mb-4">{col.title}</h4>
                <ul className="space-y-2 text-sm text-zinc-400">
                  {col.links.map((link) => (
                    <li key={`${col.title}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-zinc-400">{SITE.copyright}</p>
            <div className="flex gap-4">
              {FOOTER_UTILITY_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-zinc-400 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
      <TemplateBackButton variant="brutal" />
    </div>
  );
}

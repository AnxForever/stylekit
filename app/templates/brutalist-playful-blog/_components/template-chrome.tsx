"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";
import { BLOG_SITE } from "../_data";

export type BlogPageKey = "home" | "posts" | "about";

const NAV_ITEMS: Array<{
  label: string;
  href: string;
  activeKey: BlogPageKey | null;
}> = [
  { label: "BLOG", href: `${BLOG_SITE.basePath}/posts`, activeKey: "posts" },
  { label: "ABOUT", href: `${BLOG_SITE.basePath}/about`, activeKey: "about" },
  { label: "CONTACT", href: `${BLOG_SITE.basePath}/about#contact`, activeKey: null },
];

export function TemplateChrome({
  active,
  children,
}: {
  active: BlogPageKey;
  children: ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setReadingProgress(Math.min(100, Math.max(0, progress)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-black font-mono">
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-50 bg-gray-200">
        <div
          className="h-full bg-[#ccff00] transition-all duration-100"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      {/* Navigation */}
      <nav className="border-b-4 border-black bg-[#ccff00] mt-1">
        <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-12 py-4 flex items-center justify-between">
          <Link
            href={BLOG_SITE.basePath}
            prefetch={false}
            aria-current={active === "home" ? "page" : undefined}
            className="border-4 border-black bg-black px-3 py-1 text-lg font-black text-[#ccff00] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            {BLOG_SITE.name}
          </Link>

          <div className="hidden md:flex items-center gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = item.activeKey === active;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`border-4 border-black px-4 py-2 text-xs font-black tracking-[0.12em] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all ${
                    isActive
                      ? "bg-black text-[#ccff00] shadow-none translate-x-[2px] translate-y-[2px]"
                      : "bg-white text-black"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="brutal-mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="md:hidden border-4 border-black bg-white w-10 h-10 flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {menuOpen && (
          <div
            id="brutal-mobile-nav"
            className="md:hidden border-t-4 border-black px-4 pb-4 pt-3 space-y-2"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={item.activeKey === active ? "page" : undefined}
                className={`block border-4 border-black px-4 py-2 text-xs font-black tracking-[0.12em] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                  item.activeKey === active
                    ? "bg-black text-[#ccff00] shadow-none"
                    : "bg-white text-black"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {children}

      {/* Footer */}
      <footer className="py-8 px-4 md:px-8 lg:px-12 border-t-4 border-black bg-black text-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-black text-lg text-[#ccff00]">
              {BLOG_SITE.name}
            </span>
            <span className="text-xs text-gray-400">
              {BLOG_SITE.copyright} &middot; Part of{" "}
              <Link
                href="/templates"
                className="text-white hover:text-[#ccff00] transition-colors"
              >
                StyleKit Templates
              </Link>
            </span>
          </div>
          <div className="flex gap-3">
            {[
              { label: "POSTS", href: `${BLOG_SITE.basePath}/posts` },
              { label: "ABOUT", href: `${BLOG_SITE.basePath}/about` },
              { label: "TEMPLATES", href: "/templates" },
            ].map((s) => (
              <Link
                key={s.label}
                href={s.href}
                className="border-2 border-white px-3 py-1 text-[10px] font-black tracking-[0.12em] hover:bg-[#ccff00] hover:text-black hover:border-[#ccff00] transition-colors"
              >
                {s.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>

      <TemplateBackButton variant="brutal" />
    </div>
  );
}

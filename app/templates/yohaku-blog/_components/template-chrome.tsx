"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";

import { TemplateBackButton } from "@/components/templates/template-back-button";
import { BLOG_SITE, TEMPLATE_BASE_PATH } from "../_data";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type YohakuRoute = "home" | "posts" | "about" | "not-found";

const NAV_ITEMS: Array<{
  key: Exclude<YohakuRoute, "not-found">;
  label: string;
  href: string;
}> = [
  { key: "home", label: "Home", href: TEMPLATE_BASE_PATH },
  { key: "posts", label: "Posts", href: `${TEMPLATE_BASE_PATH}/posts` },
  { key: "about", label: "About", href: `${TEMPLATE_BASE_PATH}/about` },
];

// ---------------------------------------------------------------------------
// Paper Texture SVG (inline, no external dependency)
// ---------------------------------------------------------------------------

const NOISE_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`;

// ---------------------------------------------------------------------------
// Header
// ---------------------------------------------------------------------------

function SiteHeader({ active }: { active: YohakuRoute }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[var(--yh-bg)]/80 backdrop-blur-xl shadow-[0_1px_0_var(--yh-border)]"
          : "bg-transparent"
      }`}
      style={{
        transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      }}
    >
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <Link
          href={TEMPLATE_BASE_PATH}
          className="text-lg font-semibold tracking-tight text-[var(--yh-text)] no-underline transition-opacity hover:opacity-60"
        >
          {BLOG_SITE.name}
        </Link>

        <nav className="flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={active === item.key ? "page" : undefined}
              className={`text-sm no-underline transition-colors duration-300 ${
                active === item.key
                  ? "text-[var(--yh-text)] font-medium"
                  : "text-[var(--yh-muted)] hover:text-[var(--yh-text)]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

function SiteFooter() {
  return (
    <footer className="border-t border-[var(--yh-border)] py-12 mt-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-xs text-[var(--yh-muted)] tracking-wide">
            {BLOG_SITE.tagline}
          </p>
          <div className="flex items-center gap-4 text-xs text-[var(--yh-muted)]">
            <span>RSS</span>
            <span className="text-[var(--yh-border)]">|</span>
            <span>Sitemap</span>
            <span className="text-[var(--yh-border)]">|</span>
            <span>GitHub</span>
          </div>
          <p className="text-[11px] text-[var(--yh-muted)]/60">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

// ---------------------------------------------------------------------------
// Chrome
// ---------------------------------------------------------------------------

export function TemplateChrome({
  active,
  children,
}: {
  active: YohakuRoute;
  children: ReactNode;
}) {
  return (
    <div
      className="min-h-screen pb-[calc(5rem+env(safe-area-inset-bottom))] antialiased md:pb-0"
      style={
        {
          "--yh-bg": "#fefdfa",
          "--yh-text": "#1c1c1e",
          "--yh-muted": "#8e8e93",
          "--yh-border": "#e5e5e7",
          "--yh-accent": "oklch(0.55 0.15 250)",
          backgroundColor: "var(--yh-bg)",
          color: "var(--yh-text)",
        } as CSSProperties
      }
    >
      {/* Paper texture overlay */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[1] opacity-40"
        style={{ backgroundImage: NOISE_SVG, backgroundRepeat: "repeat" }}
      />

      {/* Content */}
      <div className="relative z-[2]">
        <SiteHeader active={active} />
        {children}
        <SiteFooter />
      </div>

      <TemplateBackButton variant="minimalist" position="mobile-bottom" />

      {/* Keyframe animation */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

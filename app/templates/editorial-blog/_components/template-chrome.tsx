import Link from "next/link";
import type { ReactNode } from "react";

import { TemplateBackButton } from "@/components/templates/template-back-button";
import { ARTICLE_CATEGORIES, PUBLICATION } from "../_data";

export type PageKey = "home" | "archive" | "post" | "about" | "not-found";

const NAV_ITEMS: Array<{ key: "archive" | "about"; label: string; href: string }> = [
  { key: "archive", label: "Archive", href: "/templates/editorial-blog/archive" },
  { key: "about", label: "About", href: "/templates/editorial-blog/about" },
];

const PUBLICATION_LINKS = [
  { label: "About", href: "/templates/editorial-blog/about" },
  { label: "Archive", href: "/templates/editorial-blog/archive" },
  { label: "Newsletter", href: "/templates/editorial-blog#subscribe" },
  { label: "Contribute", href: "/templates/editorial-blog/about#contribute" },
];

function isActive(active: PageKey, key: "archive" | "about") {
  if (active === key) return true;
  return active === "post" && key === "archive";
}

export function TemplateChrome({
  active,
  children,
}: {
  active: PageKey;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* ------------------------------------------------------------------ */}
      {/* Masthead                                                            */}
      {/* ------------------------------------------------------------------ */}
      <header className="border-b border-zinc-200 bg-white sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-4 py-4 sm:gap-5">
            <Link
              href="/templates/editorial-blog"
              aria-current={active === "home" ? "page" : undefined}
              className="group flex shrink-0 items-baseline gap-3"
            >
              <span className="font-serif text-xl tracking-tight text-zinc-900 sm:text-2xl">
                {PUBLICATION.name}
              </span>
              <span className="ml-1 text-[10px] tracking-widest uppercase text-zinc-400 hidden sm:inline">
                {PUBLICATION.tagline}
              </span>
            </Link>

            <span
              aria-hidden="true"
              className="hidden sm:block h-4 w-px bg-zinc-200"
            />

            <nav aria-label="Primary navigation" className="flex items-center gap-5">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={isActive(active, item.key) ? "page" : undefined}
                  className={`text-[10px] tracking-widest uppercase transition-colors ${
                    isActive(active, item.key)
                      ? "text-zinc-900 font-semibold"
                      : "text-zinc-400 hover:text-zinc-700"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {children}

      {/* ------------------------------------------------------------------ */}
      {/* Footer                                                              */}
      {/* ------------------------------------------------------------------ */}
      <footer className="border-t border-zinc-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-10">
          <div className="grid sm:grid-cols-3 gap-8 mb-10">
            <div>
              <p className="font-serif text-lg text-zinc-900 mb-2">
                {PUBLICATION.name}
              </p>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {PUBLICATION.description}
              </p>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-semibold mb-3">
                Categories
              </p>
              <ul className="space-y-2">
                {ARTICLE_CATEGORIES.map((category) => (
                  <li key={category}>
                    <Link
                      href={`/templates/editorial-blog/archive#${category.toLowerCase()}`}
                      className="text-xs text-zinc-500 hover:text-zinc-900 transition-colors"
                    >
                      {category}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-semibold mb-3">
                Publication
              </p>
              <ul className="space-y-2">
                {PUBLICATION_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs text-zinc-500 hover:text-zinc-900 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-zinc-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[10px] text-zinc-400 tracking-wide">
              &copy; 2026 {PUBLICATION.name}. Part of{" "}
              <Link
                href="/templates"
                className="text-zinc-500 hover:text-zinc-800 underline underline-offset-2"
              >
                StyleKit Templates
              </Link>
              .
            </p>
            <div className="flex gap-4 text-[10px] text-zinc-400">
              <span>Privacy Policy</span>
              <span>Terms of Use</span>
              <span>Accessibility</span>
            </div>
          </div>
        </div>
      </footer>

      <TemplateBackButton variant="editorial" />
    </div>
  );
}

"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Activity, Menu, X } from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";
import { FITNESS_LEGAL_LINKS, FITNESS_NAV, FITNESS_SITE, type FitnessPageKey } from "../_data";

export function TemplateChrome({
  active,
  children,
}: {
  active: FitnessPageKey;
  children: ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between gap-4">
          <Link href="/templates/fitness-health" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <span className="font-bold text-lg">{FITNESS_SITE.name}</span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden sm:flex items-center gap-1 bg-gray-900 rounded-lg p-1">
            {FITNESS_NAV.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active === item.key ? "page" : undefined}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  active === item.key
                    ? "bg-gray-800 text-white"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <span className="text-emerald-400 text-sm font-bold">A</span>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="sm:hidden p-2 rounded-lg bg-gray-900 border border-gray-800 text-gray-300"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav aria-label="Mobile navigation" className="sm:hidden border-t border-gray-800 px-4 py-3">
            <div className="flex flex-col gap-1">
              {FITNESS_NAV.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active === item.key ? "page" : undefined}
                  className={`px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                    active === item.key
                      ? "bg-gray-800 text-white"
                      : "text-gray-400 hover:text-gray-200"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        ) : null}
      </header>

      <div id="template-content">{children}</div>

      <footer className="border-t border-gray-800 py-10 px-4 md:px-8 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            Copyright 2025 FitPulse. Part of{" "}
            <Link href="/templates" className="text-gray-400 hover:text-white transition-colors">
              StyleKit Templates
            </Link>
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            {FITNESS_LEGAL_LINKS.map((item) => (
              <Link key={item.label} href={item.href} className="hover:text-gray-300">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>

      <TemplateBackButton variant="fitness" />
    </div>
  );
}

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";
import {
  ELSEWHERE,
  NAV_ITEMS,
  SITE,
  TEMPLATE_BASE,
  type PortfolioPageKey,
} from "../_data";

function navLinkClass(isActive: boolean) {
  return `transition-colors ${
    isActive ? "text-white" : "text-white/50 hover:text-white"
  }`;
}

export function TemplateChrome({
  active,
  children,
}: {
  active: PortfolioPageKey;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white">
      {/* ───── Navigation ───── */}
      <nav className="sticky top-0 z-30 border-b border-white/10 bg-[#0d0d0d]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href={TEMPLATE_BASE}
            prefetch={false}
            className="text-lg font-bold tracking-wider hover:text-white/80 transition-colors"
          >
            {SITE.name}
            <span className="text-violet-400">{SITE.accent}</span>
          </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8 text-sm">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active === item.key ? "page" : undefined}
                className={navLinkClass(active === item.key)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Availability indicator */}
          <div className="flex items-center gap-2 text-xs text-white/50 border border-white/10 rounded-full px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
            </span>
            {SITE.availability}
          </div>
        </div>

        {/* Mobile nav */}
        <div className="md:hidden border-t border-white/10 px-4 flex items-center gap-6 overflow-x-auto text-sm">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={active === item.key ? "page" : undefined}
              className={`py-3 shrink-0 ${navLinkClass(active === item.key)}`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      {children}

      {/* ───── Footer ───── */}
      <footer className="border-t border-white/10 py-10 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: logo + copyright */}
          <div className="text-center md:text-left">
            <p className="text-sm font-bold tracking-wider mb-1">
              {SITE.name}
              <span className="text-violet-400">{SITE.accent}</span>
            </p>
            <p className="text-xs text-white/25">
              {SITE.copyright} Part of{" "}
              <Link
                href="/templates"
                className="text-white/40 hover:text-violet-400 transition-colors"
              >
                StyleKit Templates
              </Link>
            </p>
          </div>

          {/* Right: social links */}
          <div className="flex gap-6">
            {ELSEWHERE.map((channel) => (
              <Link
                key={channel.id}
                href={`${TEMPLATE_BASE}/about#elsewhere-${channel.id}`}
                className="text-sm text-white/30 hover:text-white transition-colors flex items-center gap-1 group"
              >
                {channel.label}
                <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
              </Link>
            ))}
          </div>
        </div>
      </footer>

      <TemplateBackButton variant="dark" />
    </div>
  );
}

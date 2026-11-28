import type { ReactNode } from "react";
import Link from "next/link";
import { BarChart3, Sparkles, Users, Zap } from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";

import {
  AUTH_BASE_PATH,
  AUTH_BRAND,
  AUTH_CHROME_COPY,
  PANEL_COPY,
  type AuthRouteKey,
  type PanelHighlightIcon,
} from "../_data";

const HIGHLIGHT_ICONS: Record<PanelHighlightIcon, typeof Users> = {
  users: Users,
  chart: BarChart3,
  zap: Zap,
};

// ---------------------------------------------------------------------------
// Left brand panel
// ---------------------------------------------------------------------------

function LeftPanel() {
  return (
    <div className="hidden lg:flex lg:w-1/2 flex-col justify-between relative overflow-hidden p-12 bg-[#0B3B2D]">
      {/* Night glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,rgba(232,196,104,0.12),transparent_55%)]" />

      {/* Ring constellation */}
      <div className="absolute top-16 right-14 w-40 h-40 rounded-full border border-white/10" />
      <div className="absolute top-28 right-28 w-64 h-64 rounded-full border border-white/[0.06]" />
      <div className="absolute top-24 right-24 w-2 h-2 rounded-full bg-[#E8C468]" />
      <div className="absolute top-48 right-12 w-1.5 h-1.5 rounded-full bg-white/40" />
      <div className="absolute top-64 right-40 w-1 h-1 rounded-full bg-white/30" />

      {/* Layered hill silhouettes */}
      <div className="absolute -bottom-28 -left-24 right-[-20%] h-72 rounded-[100%] bg-[#0E4736]" />
      <div className="absolute -bottom-40 left-[15%] right-[-30%] h-72 rounded-[100%] bg-[#124F3C]" />
      <div className="absolute -bottom-52 left-[45%] right-[-40%] h-72 rounded-[100%] bg-[#175A44]" />

      {/* Logo */}
      <div className="relative z-10">
        <Link
          href={AUTH_BASE_PATH}
          aria-label={AUTH_BRAND.logoLabel}
          className="flex w-fit items-center gap-2.5 no-underline"
        >
          <div className="w-9 h-9 rounded-xl flex items-center justify-center border border-white/20 bg-white/10">
            <Sparkles className="w-5 h-5 text-[#E8C468]" aria-hidden="true" />
          </div>
          <span className="text-white text-xl font-bold tracking-tight">{AUTH_BRAND.name}</span>
        </Link>
      </div>

      {/* Main copy */}
      <div className="relative z-10 space-y-6">
        <div>
          <h2 className="text-4xl font-bold text-white leading-tight">
            {PANEL_COPY.headingLines[0]}
            <br />
            {PANEL_COPY.headingLines[1]}
          </h2>
          <p className="mt-4 text-emerald-100/80 text-base leading-relaxed max-w-sm">
            {PANEL_COPY.description}
          </p>
        </div>

        {/* Stat / testimonial cards */}
        <div className="space-y-3">
          {PANEL_COPY.highlights.map((highlight) => {
            const Icon = HIGHLIGHT_ICONS[highlight.icon];
            const badgeTone =
              highlight.tone === "gold" ? "bg-[#E8C468]/20" : "bg-emerald-300/20";
            const iconTone =
              highlight.tone === "gold" ? "text-[#E8C468]" : "text-emerald-100";

            return (
              <div
                key={highlight.title}
                className="bg-white/[0.07] border border-white/10 rounded-2xl p-4 flex items-start gap-3"
              >
                <div
                  className={`w-8 h-8 ${badgeTone} rounded-lg flex items-center justify-center flex-shrink-0`}
                >
                  <Icon className={`w-4 h-4 ${iconTone}`} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{highlight.title}</p>
                  <p className="text-emerald-100/60 text-xs mt-0.5">{highlight.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer note */}
      <div className="relative z-10">
        <p className="text-emerald-100/40 text-xs">
          &copy; {new Date().getFullYear()} {AUTH_BRAND.legalName} &middot;{" "}
          {AUTH_CHROME_COPY.copyrightSuffix}
        </p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Shell
// ---------------------------------------------------------------------------

export function TemplateChrome({
  active,
  children,
}: {
  active: AuthRouteKey;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      <LeftPanel />

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-10 lg:p-14">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link
            href={AUTH_BASE_PATH}
            aria-label={AUTH_BRAND.logoLabel}
            className="flex w-fit items-center gap-2 mb-8 lg:hidden no-underline"
          >
            <div className="w-8 h-8 bg-emerald-700 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
            </div>
            <span className="text-gray-900 text-lg font-bold tracking-tight">{AUTH_BRAND.name}</span>
          </Link>

          {/* Screen switcher */}
          <nav
            aria-label={AUTH_CHROME_COPY.navLabel}
            className="flex gap-1 p-1 bg-gray-100 rounded-xl mb-8"
          >
            {AUTH_CHROME_COPY.navItems.map((item) => {
              const current = item.key === active;

              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={`flex-1 py-2 text-center text-sm font-medium rounded-lg transition-all duration-200 ${
                    current ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Screen card */}
          <main className="bg-white rounded-2xl border border-gray-200/80 shadow-xl shadow-gray-200/60 p-8">
            {children}
          </main>

          {/* Footer */}
          <p className="mt-6 text-center text-xs text-gray-400">
            {AUTH_CHROME_COPY.footerLead}{" "}
            <Link
              href={`${AUTH_BASE_PATH}/legal/privacy`}
              className="text-gray-500 hover:text-emerald-700 transition-colors"
            >
              {AUTH_CHROME_COPY.footerLink}
            </Link>
          </p>
        </div>
      </div>

      <TemplateBackButton variant="modern" />
    </div>
  );
}

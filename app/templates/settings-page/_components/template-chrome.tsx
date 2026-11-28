import Link from "next/link";
import type { ReactNode } from "react";
import {
  Bell,
  CreditCard,
  LayoutDashboard,
  Palette,
  Shield,
  User,
  type LucideIcon,
} from "lucide-react";

import { TemplateBackButton } from "@/components/templates/template-back-button";

import {
  SETTINGS_NAV,
  SETTINGS_SUBTITLE,
  SETTINGS_TITLE,
  TEMPLATE_BASE,
  type SettingsPageKey,
  type SettingsSectionKey,
} from "../_data";

const SECTION_ICONS: Record<SettingsSectionKey, LucideIcon> = {
  profile: User,
  notifications: Bell,
  appearance: Palette,
  security: Shield,
  billing: CreditCard,
};

const ITEM_CLASS =
  "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm whitespace-nowrap transition-colors";
const ACTIVE_CLASS = "bg-white shadow-sm text-gray-900 font-medium";
const IDLE_CLASS = "text-gray-500 hover:text-gray-700 hover:bg-white/50";

export function TemplateChrome({
  active,
  children,
}: {
  active: SettingsPageKey;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <Link href={TEMPLATE_BASE} prefetch={false} className="text-xl font-bold">
            Settings
          </Link>
          <Link
            href="/templates"
            className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
          >
            Back
          </Link>
        </div>
      </nav>

      {/* Main */}
      <div className="max-w-6xl w-full mx-auto px-4 md:px-8 py-8 flex-1">
        <h1 className="text-2xl font-bold mb-1">{SETTINGS_TITLE}</h1>
        <p className="text-sm text-gray-500 mb-8">{SETTINGS_SUBTITLE}</p>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Section Navigation */}
          <nav aria-label="Settings sections" className="md:w-56 shrink-0">
            <div className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
              <Link
                href={TEMPLATE_BASE}
                prefetch={false}
                aria-current={active === "overview" ? "page" : undefined}
                className={`${ITEM_CLASS} ${active === "overview" ? ACTIVE_CLASS : IDLE_CLASS}`}
              >
                <LayoutDashboard className="w-[18px] h-[18px]" />
                Overview
              </Link>
              {SETTINGS_NAV.map((item) => {
                const Icon = SECTION_ICONS[item.key];
                const isActive = active === item.key;
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    prefetch={false}
                    aria-current={isActive ? "page" : undefined}
                    className={`${ITEM_CLASS} ${isActive ? ACTIVE_CLASS : IDLE_CLASS}`}
                  >
                    <Icon className="w-[18px] h-[18px]" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Content */}
          <div className="flex-1 min-w-0">{children}</div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-6 px-4 md:px-8 mt-12">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm text-gray-400">
            Copyright 2025. Part of{" "}
            <Link href="/templates" className="text-gray-500 hover:text-blue-600 transition-colors">
              StyleKit Templates
            </Link>
          </p>
        </div>
      </footer>
      <TemplateBackButton variant="modern" />
    </div>
  );
}

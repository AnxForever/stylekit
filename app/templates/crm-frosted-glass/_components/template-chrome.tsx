import type { ReactNode } from "react";
import Link from "next/link";

import { TemplateBackButton } from "@/components/templates/template-back-button";

import {
  CRM_BASE_PATH,
  CRM_COLORS,
  CRM_NAV_GROUPS,
  CRM_OWNER,
  CRM_PAGE_META,
  CRM_SITE,
  type CrmNavItem,
  type CrmRouteKey,
} from "../_data";
import { mono, sans, serif } from "../_fonts";
import { OwnerDot } from "./crm-primitives";

const NAV_ITEMS: CrmNavItem[] = CRM_NAV_GROUPS.flatMap((group) => group.items);

export function TemplateChrome({ active, children }: { active: CrmRouteKey; children: ReactNode }) {
  return (
    <div className={`${sans.className} min-h-screen`} style={{ backgroundColor: CRM_COLORS.paper, color: CRM_COLORS.ink }}>
      <TemplateBackButton />

      <div className="flex min-h-screen">
        <aside
          className="hidden w-56 shrink-0 flex-col justify-between border-r lg:flex"
          style={{ borderColor: CRM_COLORS.line }}
        >
          <div>
            <div className="border-b px-5 py-5" style={{ borderColor: CRM_COLORS.line }}>
              <p className={`${serif.className} text-2xl leading-none`}>
                {CRM_SITE.name}
                <span style={{ color: CRM_COLORS.green }}>{CRM_SITE.wordmarkSuffix}</span>
              </p>
              <p className={`${mono.className} mt-1.5 text-[10px] uppercase tracking-[0.22em] opacity-60`}>
                {CRM_SITE.tagline}
              </p>
            </div>
            <nav aria-label="Primary" className="px-3 py-5">
              {CRM_NAV_GROUPS.map((group) => (
                <div key={group.label} className="mb-6">
                  <p className={`${mono.className} mb-2 px-2 text-[10px] uppercase tracking-[0.2em] opacity-50`}>
                    {group.label}
                  </p>
                  {group.items.map((item) => (
                    <SidebarLink key={item.key} item={item} active={item.key === active} />
                  ))}
                </div>
              ))}
            </nav>
          </div>
          <div className="border-t px-5 py-4" style={{ borderColor: CRM_COLORS.line }}>
            <div className="flex items-center gap-2.5">
              <OwnerDot initials={CRM_OWNER.initials} />
              <div className="min-w-0">
                <p className="truncate text-[13px]">{CRM_OWNER.name}</p>
                <p className={`${mono.className} text-[10px] uppercase tracking-[0.1em] opacity-50`}>
                  {CRM_OWNER.role}
                </p>
              </div>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header
            className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3.5 md:px-7"
            style={{ borderColor: CRM_COLORS.line }}
          >
            <div className="flex items-baseline gap-3">
              <Link
                href={CRM_BASE_PATH}
                className={`${serif.className} text-xl no-underline lg:hidden`}
                style={{ color: CRM_COLORS.ink }}
              >
                {CRM_SITE.name}
                <span style={{ color: CRM_COLORS.green }}>{CRM_SITE.wordmarkSuffix}</span>
              </Link>
              <p className={`${mono.className} text-[11px] uppercase tracking-[0.14em] opacity-60`}>
                {CRM_PAGE_META[active].breadcrumb}
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <Link
                href={`${CRM_BASE_PATH}/contacts`}
                className={`${mono.className} hidden items-center gap-2 border px-3 py-1.5 text-[13px] no-underline sm:flex`}
                style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card, color: CRM_COLORS.ink }}
              >
                <span aria-hidden="true" className="text-[11px] opacity-50">/</span>
                <span className="opacity-50">Search deals, people, notes</span>
              </Link>
              <Link
                href={`${CRM_BASE_PATH}/deals`}
                className={`${mono.className} px-3.5 py-1.5 text-[11px] uppercase tracking-[0.12em] no-underline transition-opacity hover:opacity-85`}
                style={{ backgroundColor: CRM_COLORS.green, color: CRM_COLORS.paper }}
              >
                + New Deal
              </Link>
              <OwnerDot initials={CRM_OWNER.initials} />
            </div>
          </header>

          <nav
            aria-label="Sections"
            className={`${mono.className} flex gap-1 overflow-x-auto border-b px-3 py-2 text-[10px] uppercase tracking-[0.12em] lg:hidden`}
            style={{ borderColor: CRM_COLORS.line }}
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={item.key === active ? "page" : undefined}
                className="whitespace-nowrap px-2 py-1 no-underline"
                style={
                  item.key === active
                    ? {
                        backgroundColor: CRM_COLORS.card,
                        boxShadow: `inset 2px 0 0 ${CRM_COLORS.green}`,
                        color: CRM_COLORS.ink,
                      }
                    : { color: CRM_COLORS.ink, opacity: 0.6 }
                }
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {children}
        </main>
      </div>
    </div>
  );
}

function SidebarLink({ item, active }: { item: CrmNavItem; active: boolean }) {
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className="flex items-center justify-between px-2 py-1.5 text-[13px] no-underline transition-opacity hover:opacity-100"
      style={
        active
          ? { backgroundColor: CRM_COLORS.card, boxShadow: `inset 2px 0 0 ${CRM_COLORS.green}` }
          : { opacity: 0.72 }
      }
    >
      <span>{item.name}</span>
      {item.count ? <span className={`${mono.className} text-[10px] opacity-60`}>{item.count}</span> : null}
    </Link>
  );
}

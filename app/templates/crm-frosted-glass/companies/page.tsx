"use client";

import Link from "next/link";
import { useState } from "react";

import { OwnerDot, Panel, PanelHeader, StageChip } from "../_components/crm-primitives";
import { TemplateChrome } from "../_components/template-chrome";
import {
  CRM_COLORS,
  CRM_COMPANIES,
  CRM_PAGE_META,
  CRM_ROUTES,
  CRM_STAGES,
  formatCrmAmount,
  type CrmStage,
} from "../_data";
import { mono, serif } from "../_fonts";

type StageFilter = "All" | CrmStage;

const META = CRM_PAGE_META.companies;
const FILTERS: StageFilter[] = ["All", ...CRM_STAGES];

export default function CompaniesPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<StageFilter>("All");

  const totalValue = CRM_COMPANIES.reduce((sum, company) => sum + company.valueNumber, 0);
  const contactCount = CRM_COMPANIES.reduce((sum, company) => sum + company.contacts.length, 0);
  const uncovered = CRM_COMPANIES.filter((company) => company.contacts.length === 0).length;

  const needle = query.trim().toLowerCase();
  const rows = CRM_COMPANIES.filter((company) => {
    if (filter !== "All" && company.stage !== filter) {
      return false;
    }
    if (!needle) {
      return true;
    }
    return [company.name, company.industry, company.location, ...company.contacts.map((contact) => contact.name)]
      .some((field) => field.toLowerCase().includes(needle));
  });

  const topAccounts = [...CRM_COMPANIES]
    .sort((a, b) => b.valueNumber - a.valueNumber)
    .slice(0, 3);
  const topValue = topAccounts[0]?.valueNumber ?? 0;

  const stats = [
    { label: "Accounts on ledger", value: "86", note: "full book" },
    { label: "With open deals", value: String(CRM_COMPANIES.length), note: "this quarter" },
    { label: "Open pipeline", value: formatCrmAmount(totalValue), note: `${CRM_COMPANIES.length} deals` },
    { label: "Named contacts", value: String(contactCount), note: `${uncovered} accounts uncovered` },
  ];

  return (
    <TemplateChrome active="companies">
      <div className="px-4 py-6 md:px-7 md:py-8">
        <header
          className="flex flex-wrap items-end justify-between gap-4 border-b pb-4"
          style={{ borderColor: CRM_COLORS.line }}
        >
          <div>
            <h1 className={`${serif.className} text-2xl leading-none md:text-3xl`}>{META.title}</h1>
            <p className="mt-2 max-w-xl text-[13px] leading-relaxed opacity-60">{META.summary}</p>
          </div>
          <p className={`${mono.className} text-[10px] uppercase tracking-[0.14em] opacity-50`}>
            {CRM_COMPANIES.length} of 86 accounts with activity
          </p>
        </header>

        <section
          aria-label="Company summary"
          className="mt-5 grid grid-cols-2 border xl:grid-cols-4"
          style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`px-4 py-4 md:px-5 ${index % 2 === 1 ? "border-l" : ""} ${index >= 2 ? "border-t xl:border-t-0 xl:border-l" : ""}`}
              style={{ borderColor: CRM_COLORS.line }}
            >
              <p className={`${mono.className} text-[10px] uppercase tracking-[0.18em] opacity-55`}>{stat.label}</p>
              <p className={`${mono.className} mt-2 text-xl tabular-nums md:text-2xl`}>{stat.value}</p>
              <p className="mt-1 text-[11px] opacity-50">{stat.note}</p>
            </div>
          ))}
        </section>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by stage">
            {FILTERS.map((stage) => (
              <button
                key={stage}
                type="button"
                onClick={() => setFilter(stage)}
                aria-pressed={filter === stage}
                className={`${mono.className} border px-2.5 py-1.5 text-[10px] uppercase tracking-[0.12em] transition-colors`}
                style={
                  filter === stage
                    ? { borderColor: CRM_COLORS.green, backgroundColor: CRM_COLORS.green, color: CRM_COLORS.paper }
                    : { borderColor: CRM_COLORS.line, color: CRM_COLORS.ink, opacity: 0.65 }
                }
              >
                {stage}
              </button>
            ))}
          </div>
          <label
            className="flex items-center gap-2 border px-3 py-2 sm:w-72"
            style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
          >
            <span aria-hidden="true" className={`${mono.className} text-[11px] opacity-50`}>
              /
            </span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search accounts"
              aria-label="Search companies"
              className="w-full bg-transparent text-[13px] outline-none placeholder:opacity-50"
              style={{ color: CRM_COLORS.ink }}
            />
          </label>
        </div>

        <div className="mt-5 grid gap-6 xl:grid-cols-[1fr_290px]">
          <section
            aria-label="Company ledger"
            className="min-w-0 border"
            style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
          >
            <div
              className="flex items-baseline justify-between gap-3 border-b px-5 py-3"
              style={{ borderColor: CRM_COLORS.line }}
            >
              <h2 className="text-[13px] font-medium">Account book</h2>
              <p className={`${mono.className} text-[10px] uppercase tracking-[0.14em] opacity-50`}>
                {rows.length} shown / {formatCrmAmount(rows.reduce((sum, company) => sum + company.valueNumber, 0))}
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left">
                <thead>
                  <tr className={`${mono.className} text-[10px] uppercase tracking-[0.14em] opacity-50`}>
                    <th className="px-5 py-2.5 font-normal">Company</th>
                    <th className="px-3 py-2.5 font-normal">Industry</th>
                    <th className="px-3 py-2.5 font-normal">Stage</th>
                    <th className="px-3 py-2.5 text-right font-normal">Contacts</th>
                    <th className="px-3 py-2.5 font-normal">Primary contact</th>
                    <th className="px-3 py-2.5 font-normal">Owner</th>
                    <th className="px-5 py-2.5 text-right font-normal">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((company) => (
                    <tr
                      key={company.name}
                      className="border-t transition-colors hover:bg-[#F4F2EC]"
                      style={{ borderColor: CRM_COLORS.line }}
                    >
                      <td className="px-5 py-3">
                        <p className="text-[13px]">{company.name}</p>
                        <p className={`${mono.className} mt-0.5 text-[9px] uppercase tracking-[0.1em] opacity-45`}>
                          {company.location} / since {company.since}
                        </p>
                      </td>
                      <td className="px-3 py-3 text-[12px] opacity-65">{company.industry}</td>
                      <td className="px-3 py-3">
                        <StageChip stage={company.stage} />
                      </td>
                      <td className={`${mono.className} px-3 py-3 text-right text-[12px] tabular-nums`}>
                        {company.contacts.length}
                      </td>
                      <td className="px-3 py-3 text-[12px]">
                        {company.contacts[0] ? (
                          <span className="opacity-75">{company.contacts[0].name}</span>
                        ) : (
                          <span className={`${mono.className} text-[9px] uppercase tracking-[0.1em] opacity-40`}>
                            Unassigned
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-2">
                          <OwnerDot initials={company.owner} />
                          <span className={`${mono.className} text-[10px] uppercase opacity-50`}>{company.owner}</span>
                        </div>
                      </td>
                      <td className={`${mono.className} px-5 py-3 text-right text-[12px] tabular-nums`}>
                        {company.value}
                      </td>
                    </tr>
                  ))}
                  {rows.length === 0 ? (
                    <tr className="border-t" style={{ borderColor: CRM_COLORS.line }}>
                      <td colSpan={7} className="px-5 py-10 text-center">
                        <p className="text-[13px] opacity-70">No accounts match the current filter.</p>
                        <button
                          type="button"
                          onClick={() => {
                            setQuery("");
                            setFilter("All");
                          }}
                          className={`${mono.className} mt-3 px-3 py-1.5 text-[10px] uppercase tracking-[0.12em]`}
                          style={{ backgroundColor: CRM_COLORS.green, color: CRM_COLORS.paper }}
                        >
                          Reset view
                        </button>
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
            <p
              className={`${mono.className} border-t px-5 py-3 text-[9px] uppercase tracking-[0.12em] opacity-40`}
              style={{ borderColor: CRM_COLORS.line }}
            >
              Contact counts and deal value aggregated from the pipeline and contact ledger
            </p>
          </section>

          <aside className="space-y-6">
            <Panel>
              <PanelHeader title="Concentration" meta="top accounts" />
              <div className="px-5 py-3">
                {topAccounts.map((company) => (
                  <div key={company.name} className="border-b py-3 last:border-b-0" style={{ borderColor: "#EAE6DB" }}>
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-[12px]">{company.name}</p>
                      <p className={`${mono.className} text-[11px] tabular-nums`}>{company.value}</p>
                    </div>
                    <div className="mt-2 h-1.5 w-full" style={{ backgroundColor: "#EAE6DB" }}>
                      <div
                        className="h-full"
                        style={{
                          width: `${Math.round((company.valueNumber / topValue) * 100)}%`,
                          backgroundColor: company.owner === "AS" ? CRM_COLORS.green : "#2F2C22",
                          opacity: company.owner === "AS" ? 1 : 0.82,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p
                className={`${mono.className} border-t px-5 py-3 text-[9px] uppercase tracking-[0.12em] opacity-40`}
                style={{ borderColor: CRM_COLORS.line }}
              >
                Top 3 hold {Math.round((topAccounts.reduce((sum, company) => sum + company.valueNumber, 0) / totalValue) * 100)}% of open value
              </p>
            </Panel>

            <Panel>
              <PanelHeader title="Coverage" meta="account hygiene" />
              <dl className="px-5 py-3">
                {[
                  { label: "Named contacts", value: `${contactCount} across ${CRM_COMPANIES.length} accounts` },
                  { label: "Uncovered accounts", value: `${uncovered} need a contact` },
                  { label: "Average open deal", value: formatCrmAmount(Math.round(totalValue / CRM_COMPANIES.length)) },
                  { label: "Oldest relationship", value: "Bergman & Co. / 2015" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-3 border-b py-2.5 last:border-b-0"
                    style={{ borderColor: "#EAE6DB" }}
                  >
                    <dt className={`${mono.className} text-[9px] uppercase tracking-[0.12em] opacity-50`}>{item.label}</dt>
                    <dd className="text-right text-[12px] opacity-75">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="border-t px-5 py-3" style={{ borderColor: CRM_COLORS.line }}>
                <Link
                  href={CRM_ROUTES.contacts}
                  className={`${mono.className} text-[10px] uppercase tracking-[0.12em] no-underline opacity-60 transition-opacity hover:opacity-100`}
                  style={{ color: CRM_COLORS.ink }}
                >
                  Open contact ledger
                </Link>
              </div>
            </Panel>
          </aside>
        </div>

        <p className={`${mono.className} mt-6 text-[10px] uppercase tracking-[0.12em] opacity-40`}>
          Sample data / filters run in the browser
        </p>
      </div>
    </TemplateChrome>
  );
}

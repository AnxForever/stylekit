"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { OwnerDot, Panel, PanelHeader } from "../_components/crm-primitives";
import { TemplateChrome } from "../_components/template-chrome";
import {
  CRM_COLORS,
  CRM_DOCUMENTS,
  CRM_DOCUMENT_TYPES,
  CRM_PAGE_META,
  CRM_ROUTES,
  type CrmDocumentType,
} from "../_data";
import { mono, serif } from "../_fonts";

type TypeFilter = "All" | CrmDocumentType;

const META = CRM_PAGE_META.documents;
const FILTERS: TypeFilter[] = ["All", ...CRM_DOCUMENT_TYPES];

const TYPE_STYLES: Record<CrmDocumentType, { bg: string; fg: string }> = {
  Proposal: { bg: "#DFE8E3", fg: CRM_COLORS.green },
  Contract: { bg: "#E9E5D9", fg: CRM_COLORS.ink },
  "Security review": { bg: "#F0E6D2", fg: CRM_COLORS.amber },
  Invoice: { bg: "#EAE6DB", fg: CRM_COLORS.ink },
  Report: { bg: "#EAE6DB", fg: CRM_COLORS.ink },
  Notes: { bg: "#EFECE2", fg: CRM_COLORS.ink },
};

function DocumentTypeTag({ type }: { type: CrmDocumentType }) {
  const style = TYPE_STYLES[type];
  return (
    <span
      className={`${mono.className} inline-block whitespace-nowrap px-2 py-0.5 text-[9px] uppercase tracking-[0.08em]`}
      style={{ backgroundColor: style.bg, color: style.fg }}
    >
      {type}
    </span>
  );
}

export default function DocumentsPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<TypeFilter>("All");

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return CRM_DOCUMENTS.filter((document) => {
      if (filter !== "All" && document.type !== filter) {
        return false;
      }
      if (!needle) {
        return true;
      }
      return [document.name, document.type, document.company, document.owner, document.status]
        .some((field) => field.toLowerCase().includes(needle));
    });
  }, [filter, query]);

  const signedCount = CRM_DOCUMENTS.filter((document) => document.status === "Signed").length;
  const reviewCount = CRM_DOCUMENTS.filter((document) => document.status === "In review");
  const filedCount = CRM_DOCUMENTS.filter((document) => document.status === "Filed").length;

  const typeCounts = CRM_DOCUMENT_TYPES.map((type) => ({
    type,
    count: CRM_DOCUMENTS.filter((document) => document.type === type).length,
  })).sort((a, b) => b.count - a.count);
  const maxTypeCount = typeCounts[0]?.count ?? 1;

  const stats = [
    { label: "Files in vault", value: String(CRM_DOCUMENTS.length), note: "this quarter" },
    { label: "Signed", value: String(signedCount), note: "executed" },
    { label: "In review", value: String(reviewCount.length), note: "awaiting sign-off" },
    { label: "Filed", value: String(filedCount), note: "archived" },
  ];

  return (
    <TemplateChrome active="documents">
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
            {CRM_DOCUMENTS.length} files / {signedCount} signed
          </p>
        </header>

        <section
          aria-label="Document summary"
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
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by document type">
            {FILTERS.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFilter(type)}
                aria-pressed={filter === type}
                className={`${mono.className} border px-2.5 py-1.5 text-[10px] uppercase tracking-[0.12em] transition-colors`}
                style={
                  filter === type
                    ? { borderColor: CRM_COLORS.green, backgroundColor: CRM_COLORS.green, color: CRM_COLORS.paper }
                    : { borderColor: CRM_COLORS.line, color: CRM_COLORS.ink, opacity: 0.65 }
                }
              >
                {type}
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
              placeholder="Search documents"
              aria-label="Search documents"
              className="w-full bg-transparent text-[13px] outline-none placeholder:opacity-50"
              style={{ color: CRM_COLORS.ink }}
            />
          </label>
        </div>

        <div className="mt-5 grid gap-6 xl:grid-cols-[1fr_290px]">
          <div className="min-w-0">
            <section
              aria-label="Document vault"
              className="border"
              style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
            >
              <div
                className="flex items-baseline justify-between gap-3 border-b px-5 py-3"
                style={{ borderColor: CRM_COLORS.line }}
              >
                <h2 className="text-[13px] font-medium">Vault</h2>
                <p className={`${mono.className} text-[10px] uppercase tracking-[0.14em] opacity-50`}>
                  {rows.length} shown / {CRM_DOCUMENTS.length} total
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[880px] text-left">
                  <thead>
                    <tr className={`${mono.className} text-[10px] uppercase tracking-[0.14em] opacity-50`}>
                      <th className="px-5 py-2.5 font-normal">Document</th>
                      <th className="px-3 py-2.5 font-normal">Type</th>
                      <th className="px-3 py-2.5 font-normal">Company</th>
                      <th className="px-3 py-2.5 font-normal">Owner</th>
                      <th className="px-3 py-2.5 text-right font-normal">Size</th>
                      <th className="px-3 py-2.5 font-normal">Updated</th>
                      <th className="px-5 py-2.5 font-normal">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((document) => (
                      <tr
                        key={document.id}
                        className="border-t transition-colors hover:bg-[#F4F2EC]"
                        style={{ borderColor: CRM_COLORS.line }}
                      >
                        <td className="px-5 py-3">
                          <p className="text-[13px] leading-snug">{document.name}</p>
                          <p className={`${mono.className} mt-0.5 text-[9px] uppercase tracking-[0.1em] opacity-40`}>
                            {document.id}
                          </p>
                        </td>
                        <td className="px-3 py-3">
                          <DocumentTypeTag type={document.type} />
                        </td>
                        <td className="px-3 py-3 text-[12px] opacity-65">{document.company}</td>
                        <td className="px-3 py-3">
                          <div className="flex items-center gap-2">
                            <OwnerDot initials={document.owner} />
                            <span className={`${mono.className} text-[10px] uppercase opacity-50`}>
                              {document.owner}
                            </span>
                          </div>
                        </td>
                        <td className={`${mono.className} px-3 py-3 text-right text-[11px] tabular-nums opacity-60`}>
                          {document.size}
                        </td>
                        <td className={`${mono.className} px-3 py-3 text-[11px] tabular-nums opacity-55`}>
                          {document.updated}
                        </td>
                        <td className="px-5 py-3">
                          <span
                            className={`${mono.className} text-[10px] uppercase tracking-[0.08em]`}
                            style={{
                              color:
                                document.status === "Signed"
                                  ? CRM_COLORS.green
                                  : document.status === "In review"
                                    ? CRM_COLORS.amber
                                    : CRM_COLORS.ink,
                              opacity: document.status === "Signed" || document.status === "In review" ? 1 : 0.55,
                            }}
                          >
                            {document.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {rows.length === 0 ? (
                      <tr className="border-t" style={{ borderColor: CRM_COLORS.line }}>
                        <td colSpan={7} className="px-5 py-10 text-center">
                          <p className="text-[13px] opacity-70">No documents match &ldquo;{query}&rdquo;.</p>
                          <button
                            type="button"
                            onClick={() => {
                              setQuery("");
                              setFilter("All");
                            }}
                            className={`${mono.className} mt-3 px-3 py-1.5 text-[10px] uppercase tracking-[0.12em]`}
                            style={{ backgroundColor: CRM_COLORS.green, color: CRM_COLORS.paper }}
                          >
                            Reset vault view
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
                Files are versioned on upload / signed contracts file automatically
              </p>
            </section>
          </div>

          <aside className="space-y-6">
            <Panel>
              <PanelHeader title="By type" meta={`${CRM_DOCUMENT_TYPES.length} classes`} />
              <div className="px-5 py-3">
                {typeCounts.map((entry) => (
                  <div
                    key={entry.type}
                    className="grid grid-cols-[6.5rem_minmax(0,1fr)_1.25rem] items-center gap-2.5 border-b py-2.5 last:border-b-0"
                    style={{ borderColor: "#EAE6DB" }}
                  >
                    <span className={`${mono.className} truncate text-[9px] uppercase tracking-[0.08em] opacity-55`}>
                      {entry.type}
                    </span>
                    <div className="h-1.5 w-full" style={{ backgroundColor: "#EAE6DB" }}>
                      <div
                        className="h-full"
                        style={{
                          width: `${Math.round((entry.count / maxTypeCount) * 100)}%`,
                          backgroundColor: entry.type === "Contract" ? CRM_COLORS.green : "#2F2C22",
                          opacity: entry.type === "Contract" ? 1 : 0.82,
                        }}
                      />
                    </div>
                    <span className={`${mono.className} text-right text-[10px] tabular-nums opacity-55`}>
                      {entry.count}
                    </span>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel>
              <PanelHeader title="Awaiting review" meta={`${reviewCount.length} open`} />
              <ul className="px-5 py-2">
                {reviewCount.map((document) => (
                  <li
                    key={document.id}
                    className="flex items-start gap-2.5 border-b py-3 last:border-b-0"
                    style={{ borderColor: "#EAE6DB" }}
                  >
                    <OwnerDot initials={document.owner} />
                    <div className="min-w-0">
                      <p className="text-[12px] leading-snug">{document.name}</p>
                      <p className={`${mono.className} mt-0.5 text-[9px] uppercase tracking-[0.1em] opacity-45`}>
                        {document.company} / {document.updated}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="border-t px-5 py-3" style={{ borderColor: CRM_COLORS.line }}>
                <Link
                  href={CRM_ROUTES.invoices}
                  className={`${mono.className} text-[10px] uppercase tracking-[0.12em] no-underline opacity-60 transition-opacity hover:opacity-100`}
                  style={{ color: CRM_COLORS.ink }}
                >
                  Open invoice ledger
                </Link>
              </div>
            </Panel>
          </aside>
        </div>

        <p className={`${mono.className} mt-6 text-[10px] uppercase tracking-[0.12em] opacity-40`}>
          Sample data / search and type filters run in the browser
        </p>
      </div>
    </TemplateChrome>
  );
}

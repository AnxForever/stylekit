"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { OwnerDot, Panel, PanelHeader } from "../_components/crm-primitives";
import { TemplateChrome } from "../_components/template-chrome";
import {
  CRM_COLORS,
  CRM_INVOICES,
  CRM_INVOICE_STATUSES,
  CRM_PAGE_META,
  CRM_ROUTES,
  formatCrmAmount,
  type CrmInvoiceStatus,
} from "../_data";
import { mono, serif } from "../_fonts";

type StatusFilter = "All" | CrmInvoiceStatus;

const META = CRM_PAGE_META.invoices;
const STATUS_FILTERS: StatusFilter[] = ["All", "Overdue", "Due", "Sent", "Draft", "Paid"];

const STATUS_STYLES: Record<CrmInvoiceStatus, { bg: string; fg: string }> = {
  Paid: { bg: "#DFE8E3", fg: CRM_COLORS.green },
  Sent: { bg: "#E9E5D9", fg: CRM_COLORS.ink },
  Due: { bg: "#F0E6D2", fg: CRM_COLORS.amber },
  Overdue: { bg: CRM_COLORS.amber, fg: CRM_COLORS.paper },
  Draft: { bg: "#EAE6DB", fg: CRM_COLORS.ink },
};

function InvoiceStatusChip({ status }: { status: CrmInvoiceStatus }) {
  const style = STATUS_STYLES[status];
  return (
    <span
      className={`${mono.className} inline-block px-2 py-0.5 text-[10px] uppercase tracking-[0.08em]`}
      style={{ backgroundColor: style.bg, color: style.fg }}
    >
      {status}
    </span>
  );
}

export default function InvoicesPage() {
  const [filter, setFilter] = useState<StatusFilter>("All");

  const billed = CRM_INVOICES.reduce((sum, invoice) => sum + invoice.amountValue, 0);
  const paidTotal = CRM_INVOICES.filter((invoice) => invoice.status === "Paid")
    .reduce((sum, invoice) => sum + invoice.amountValue, 0);
  const outstanding = CRM_INVOICES.filter(
    (invoice) => invoice.status === "Sent" || invoice.status === "Due" || invoice.status === "Overdue",
  ).reduce((sum, invoice) => sum + invoice.amountValue, 0);
  const overdueInvoices = CRM_INVOICES.filter((invoice) => invoice.status === "Overdue");
  const overdueTotal = overdueInvoices.reduce((sum, invoice) => sum + invoice.amountValue, 0);
  const draftCount = CRM_INVOICES.filter((invoice) => invoice.status === "Draft").length;

  const rows = useMemo(
    () => (filter === "All" ? CRM_INVOICES : CRM_INVOICES.filter((invoice) => invoice.status === filter)),
    [filter],
  );

  const largestOpen = [...CRM_INVOICES]
    .filter((invoice) => invoice.status !== "Paid")
    .sort((a, b) => b.amountValue - a.amountValue)[0];

  const recentPayments = useMemo(
    () => CRM_INVOICES.filter((invoice) => invoice.status === "Paid").slice(0, 3),
    [],
  );

  const stats = [
    { label: "Outstanding", value: formatCrmAmount(outstanding), note: `${CRM_INVOICES.length - draftCount} issued` },
    { label: "Overdue", value: formatCrmAmount(overdueTotal), note: `${overdueInvoices.length} invoices` },
    { label: "Paid this quarter", value: formatCrmAmount(paidTotal), note: "cleared" },
    { label: "Drafts", value: String(draftCount), note: "not yet sent" },
  ];

  return (
    <TemplateChrome active="invoices">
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
            {CRM_INVOICES.length} invoices / {formatCrmAmount(billed)} billed
          </p>
        </header>

        <section
          aria-label="Billing summary"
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
              <p
                className={`${mono.className} mt-2 text-xl tabular-nums md:text-2xl`}
                style={{ color: stat.label === "Overdue" && overdueTotal > 0 ? CRM_COLORS.amber : CRM_COLORS.ink }}
              >
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] opacity-50">{stat.note}</p>
            </div>
          ))}
        </section>

        <div className="mt-5 flex flex-wrap gap-1.5" role="group" aria-label="Filter by invoice status">
          {STATUS_FILTERS.map((status) => {
            const count = status === "All" ? CRM_INVOICES.length : CRM_INVOICES.filter((invoice) => invoice.status === status).length;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setFilter(status)}
                aria-pressed={filter === status}
                className={`${mono.className} flex items-baseline gap-1.5 border px-2.5 py-1.5 text-[10px] uppercase tracking-[0.12em] transition-colors`}
                style={
                  filter === status
                    ? { borderColor: CRM_COLORS.green, backgroundColor: CRM_COLORS.green, color: CRM_COLORS.paper }
                    : { borderColor: CRM_COLORS.line, color: CRM_COLORS.ink, opacity: 0.65 }
                }
              >
                {status}
                <span className="text-[9px] tabular-nums opacity-60">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid gap-6 xl:grid-cols-[1fr_290px]">
          <div className="min-w-0">
            <section
              aria-label="Invoice ledger"
              className="border"
              style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
            >
              <div
                className="flex items-baseline justify-between gap-3 border-b px-5 py-3"
                style={{ borderColor: CRM_COLORS.line }}
              >
                <h2 className="text-[13px] font-medium">Billing ledger</h2>
                <p className={`${mono.className} text-[10px] uppercase tracking-[0.14em] opacity-50`}>
                  {rows.length} shown / {formatCrmAmount(rows.reduce((sum, invoice) => sum + invoice.amountValue, 0))}
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[860px] text-left">
                  <thead>
                    <tr className={`${mono.className} text-[10px] uppercase tracking-[0.14em] opacity-50`}>
                      <th className="px-5 py-2.5 font-normal">Invoice</th>
                      <th className="px-3 py-2.5 font-normal">Client</th>
                      <th className="px-3 py-2.5 font-normal">Scope</th>
                      <th className="px-3 py-2.5 font-normal">Issued</th>
                      <th className="px-3 py-2.5 font-normal">Due</th>
                      <th className="px-3 py-2.5 font-normal">Status</th>
                      <th className="px-3 py-2.5 text-right font-normal">Amount</th>
                      <th className="px-5 py-2.5 font-normal">Owner</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((invoice) => (
                      <tr
                        key={invoice.number}
                        className="border-t transition-colors hover:bg-[#F4F2EC]"
                        style={{ borderColor: CRM_COLORS.line }}
                      >
                        <td className={`${mono.className} px-5 py-3 text-[12px] tabular-nums`}>{invoice.number}</td>
                        <td className="px-3 py-3 text-[13px]">{invoice.client}</td>
                        <td className="px-3 py-3 text-[12px] opacity-60">{invoice.scope}</td>
                        <td className={`${mono.className} px-3 py-3 text-[11px] tabular-nums opacity-55`}>
                          {invoice.issued}
                        </td>
                        <td
                          className={`${mono.className} px-3 py-3 text-[11px] tabular-nums`}
                          style={{ color: invoice.status === "Overdue" ? CRM_COLORS.amber : CRM_COLORS.ink, opacity: 0.75 }}
                        >
                          {invoice.due}
                        </td>
                        <td className="px-3 py-3">
                          <InvoiceStatusChip status={invoice.status} />
                        </td>
                        <td className={`${mono.className} px-3 py-3 text-right text-[12px] tabular-nums`}>
                          {invoice.amount}
                        </td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2">
                            <OwnerDot initials={invoice.owner} />
                            <span className={`${mono.className} text-[10px] uppercase opacity-50`}>{invoice.owner}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {rows.length === 0 ? (
                      <tr className="border-t" style={{ borderColor: CRM_COLORS.line }}>
                        <td colSpan={8} className="px-5 py-10 text-center">
                          <p className="text-[13px] opacity-70">No invoices with that status.</p>
                          <button
                            type="button"
                            onClick={() => setFilter("All")}
                            className={`${mono.className} mt-3 px-3 py-1.5 text-[10px] uppercase tracking-[0.12em]`}
                            style={{ backgroundColor: CRM_COLORS.green, color: CRM_COLORS.paper }}
                          >
                            Show all invoices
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
                {CRM_INVOICE_STATUSES.length} statuses / billing run closes on the last Friday of the month
              </p>
            </section>
          </div>

          <aside className="space-y-6">
            <Panel>
              <PanelHeader title="Payment health" meta="quarter to date" />
              <div className="px-5 py-4">
                <div className="flex items-baseline justify-between gap-3">
                  <p className={`${mono.className} text-[9px] uppercase tracking-[0.12em] opacity-50`}>Cleared</p>
                  <p className={`${mono.className} text-[12px] tabular-nums`}>
                    {formatCrmAmount(paidTotal)} / {formatCrmAmount(billed)}
                  </p>
                </div>
                <div className="mt-2 h-1.5 w-full" style={{ backgroundColor: "#EAE6DB" }}>
                  <div
                    className="h-full"
                    style={{
                      width: `${Math.round((paidTotal / billed) * 100)}%`,
                      backgroundColor: CRM_COLORS.green,
                    }}
                  />
                </div>
                <dl className="mt-4">
                  {[
                    { label: "Largest open invoice", value: largestOpen ? `${largestOpen.number} / ${largestOpen.amount}` : "None" },
                    { label: "Next due", value: "#2052 / 29 Aug" },
                    { label: "Overdue share", value: `${Math.round((overdueTotal / outstanding) * 100)}% of outstanding` },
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
              </div>
            </Panel>

            <Panel>
              <PanelHeader title="Recent payments" meta="cleared" />
              <ul className="px-5 py-2">
                {recentPayments.map((invoice) => (
                  <li
                    key={invoice.number}
                    className="flex items-baseline justify-between gap-3 border-b py-3 last:border-b-0"
                    style={{ borderColor: "#EAE6DB" }}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[12px]">{invoice.client}</p>
                      <p className={`${mono.className} mt-0.5 text-[9px] uppercase tracking-[0.1em] opacity-45`}>
                        {invoice.number} / {invoice.due}
                      </p>
                    </div>
                    <p className={`${mono.className} text-[11px] tabular-nums`}>{invoice.amount}</p>
                  </li>
                ))}
              </ul>
              <div className="border-t px-5 py-3" style={{ borderColor: CRM_COLORS.line }}>
                <Link
                  href={CRM_ROUTES.deals}
                  className={`${mono.className} text-[10px] uppercase tracking-[0.12em] no-underline opacity-60 transition-opacity hover:opacity-100`}
                  style={{ color: CRM_COLORS.ink }}
                >
                  Open pipeline
                </Link>
              </div>
            </Panel>
          </aside>
        </div>

        <p className={`${mono.className} mt-6 text-[10px] uppercase tracking-[0.12em] opacity-40`}>
          Sample data / invoices derived from open pipeline deals
        </p>
      </div>
    </TemplateChrome>
  );
}

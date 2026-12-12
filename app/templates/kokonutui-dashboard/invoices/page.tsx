"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, FileText, Receipt } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  KOKONUT_INVOICES,
  KOKONUT_INVOICE_FILTERS,
  KOKONUT_INVOICE_STATUS,
  KOKONUT_META,
  type KokonutInvoiceFilter,
} from "../_data";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function KokonutInvoicesPage() {
  const [filter, setFilter] = useState<KokonutInvoiceFilter>("all");

  const invoices = KOKONUT_INVOICES.filter((invoice) => filter === "all" || invoice.status === filter);
  const total = KOKONUT_INVOICES.reduce((sum, invoice) => sum + invoice.amountValue, 0);
  const paid = KOKONUT_INVOICES.filter((invoice) => invoice.status === "paid").reduce(
    (sum, invoice) => sum + invoice.amountValue,
    0,
  );
  const outstanding = KOKONUT_INVOICES.filter(
    (invoice) => invoice.status === "pending" || invoice.status === "overdue",
  ).reduce((sum, invoice) => sum + invoice.amountValue, 0);
  const overdue = KOKONUT_INVOICES.filter((invoice) => invoice.status === "overdue").length;

  const stats = [
    { label: "Total invoiced", value: currency.format(total), icon: Receipt, tone: "text-zinc-900 dark:text-zinc-100" },
    { label: "Collected", value: currency.format(paid), icon: CheckCircle2, tone: "text-emerald-600 dark:text-emerald-400" },
    { label: "Outstanding", value: currency.format(outstanding), icon: FileText, tone: "text-amber-600 dark:text-amber-400" },
    { label: "Overdue", value: overdue.toString(), icon: AlertCircle, tone: "text-red-600 dark:text-red-400" },
  ];

  return (
    <TemplateChrome active="invoices">
      <div className="space-y-6">
        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{KOKONUT_META.invoices.label}</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{KOKONUT_META.invoices.summary}</p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{item.label}</p>
                <item.icon className={`w-4 h-4 ${item.tone}`} aria-hidden="true" />
              </div>
              <p className={`mt-2 text-2xl font-semibold ${item.tone}`}>{item.value}</p>
            </div>
          ))}
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filter invoices"
            className="inline-flex flex-wrap rounded-lg border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-1"
          >
            {KOKONUT_INVOICE_FILTERS.map((option) => (
              <button
                key={option.key}
                type="button"
                aria-pressed={filter === option.key}
                onClick={() => setFilter(option.key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  filter === option.key
                    ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            {invoices.length.toString().padStart(2, "0")} of {KOKONUT_INVOICES.length} invoices
          </span>
        </div>

        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Invoice Register</h3>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Amounts are derived from the transaction ledger and grouped by client project.
          </p>

          {invoices.length === 0 ? (
            <p className="mt-6 rounded-lg border border-dashed border-zinc-200 dark:border-zinc-800 p-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
              No invoices match this filter.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    <th scope="col" className="pb-2 font-medium">Invoice</th>
                    <th scope="col" className="pb-2 font-medium">Client</th>
                    <th scope="col" className="pb-2 font-medium">Project</th>
                    <th scope="col" className="pb-2 font-medium">Issued</th>
                    <th scope="col" className="pb-2 font-medium">Due</th>
                    <th scope="col" className="pb-2 font-medium">Status</th>
                    <th scope="col" className="pb-2 font-medium text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {invoices.map((invoice) => {
                    const status = KOKONUT_INVOICE_STATUS[invoice.status];
                    return (
                      <tr key={invoice.id}>
                        <th scope="row" className="py-3 pr-4 text-left font-medium text-zinc-900 dark:text-zinc-100">
                          {invoice.number}
                        </th>
                        <td className="py-3 pr-4 text-zinc-700 dark:text-zinc-300">{invoice.client}</td>
                        <td className="py-3 pr-4 text-xs text-zinc-600 dark:text-zinc-400">{invoice.project}</td>
                        <td className="py-3 pr-4 text-xs text-zinc-600 dark:text-zinc-400">{invoice.issued}</td>
                        <td className="py-3 pr-4 text-xs text-zinc-600 dark:text-zinc-400">{invoice.due}</td>
                        <td className="py-3 pr-4">
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${status.bg} ${status.className}`}
                          >
                            {status.label}
                          </span>
                        </td>
                        <td className="py-3 text-right text-zinc-900 dark:text-zinc-100">{invoice.amount}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 dark:border-zinc-800 pt-4 text-xs text-zinc-500 dark:text-zinc-400">
            <span>Net outstanding across pending and overdue invoices.</span>
            <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{currency.format(outstanding)}</span>
          </div>
        </section>
      </div>
    </TemplateChrome>
  );
}

"use client";

import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Clock3, Wallet } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  KOKONUT_ACTIVITY,
  KOKONUT_ACTIVITY_FILTERS,
  KOKONUT_META,
  KOKONUT_STATUS_CONFIG,
  type KokonutActivityFilter,
} from "../_data";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function KokonutTransactionsPage() {
  const [filter, setFilter] = useState<KokonutActivityFilter>("all");

  const entries = KOKONUT_ACTIVITY.filter((entry) => {
    if (filter === "all") return true;
    if (filter === "pending") return entry.status === "pending";
    return entry.direction === filter;
  });

  const incoming = KOKONUT_ACTIVITY.filter((entry) => entry.direction === "incoming").reduce(
    (sum, entry) => sum + entry.amountValue,
    0,
  );
  const outgoing = KOKONUT_ACTIVITY.filter((entry) => entry.direction === "outgoing").reduce(
    (sum, entry) => sum + entry.amountValue,
    0,
  );
  const pending = KOKONUT_ACTIVITY.filter((entry) => entry.status === "pending").reduce(
    (sum, entry) => sum + entry.amountValue,
    0,
  );

  const totals = [
    { label: "Money in", value: currency.format(incoming), icon: ArrowDownLeft, tone: "text-emerald-600 dark:text-emerald-400" },
    { label: "Money out", value: currency.format(outgoing), icon: ArrowUpRight, tone: "text-red-600 dark:text-red-400" },
    { label: "Net movement", value: currency.format(incoming - outgoing), icon: Wallet, tone: "text-zinc-900 dark:text-zinc-100" },
    { label: "Pending review", value: currency.format(pending), icon: Clock3, tone: "text-amber-600 dark:text-amber-400" },
  ];

  return (
    <TemplateChrome active="transactions">
      <div className="space-y-6">
        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{KOKONUT_META.transactions.label}</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{KOKONUT_META.transactions.summary}</p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {totals.map((item) => (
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
            aria-label="Filter transactions"
            className="inline-flex flex-wrap rounded-lg border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-1"
          >
            {KOKONUT_ACTIVITY_FILTERS.map((option) => (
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
            {entries.length.toString().padStart(2, "0")} of {KOKONUT_ACTIVITY.length} transactions
          </span>
        </div>

        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Transaction Ledger</h3>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Every entry below is reconciled against an account and a category.
          </p>

          {entries.length === 0 ? (
            <p className="mt-6 rounded-lg border border-dashed border-zinc-200 dark:border-zinc-800 p-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
              No transactions match this filter.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    <th scope="col" className="pb-2 font-medium">Description</th>
                    <th scope="col" className="pb-2 font-medium">Category</th>
                    <th scope="col" className="pb-2 font-medium">Status</th>
                    <th scope="col" className="pb-2 font-medium">Timestamp</th>
                    <th scope="col" className="pb-2 font-medium text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {entries.map((entry) => {
                    const status = KOKONUT_STATUS_CONFIG[entry.status];
                    const StatusIcon = status.icon;
                    const incomingEntry = entry.direction === "incoming";
                    return (
                      <tr key={entry.id}>
                        <th scope="row" className="py-3 pr-4 text-left font-medium text-zinc-900 dark:text-zinc-100">
                          <div className="flex items-center gap-2.5">
                            <span className="p-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                              <entry.icon className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
                            </span>
                            <span>
                              <span className="block">{entry.title}</span>
                              <span className="block text-[11px] font-normal text-zinc-500 dark:text-zinc-400">
                                {entry.description}
                              </span>
                            </span>
                          </div>
                        </th>
                        <td className="py-3 pr-4 text-xs text-zinc-600 dark:text-zinc-400">{entry.category}</td>
                        <td className="py-3 pr-4">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${status.bg} ${status.class}`}
                          >
                            <StatusIcon className="w-3 h-3" aria-hidden="true" />
                            {entry.status.charAt(0).toUpperCase() + entry.status.slice(1)}
                          </span>
                        </td>
                        <td className="py-3 pr-4 text-xs text-zinc-600 dark:text-zinc-400">{entry.timestamp}</td>
                        <td
                          className={`py-3 text-right text-xs font-medium ${
                            incomingEntry
                              ? "text-emerald-600 dark:text-emerald-400"
                              : "text-red-600 dark:text-red-400"
                          }`}
                        >
                          {incomingEntry ? "+" : "-"}
                          {entry.amount}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </TemplateChrome>
  );
}

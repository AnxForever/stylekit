"use client";

import { useState } from "react";
import { BarChart2 } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  KOKONUT_ANALYTICS_STATS,
  KOKONUT_CASH_FLOW,
  KOKONUT_CATEGORIES,
  KOKONUT_META,
  KOKONUT_MONTHLY,
  KOKONUT_RANGES,
  type KokonutRange,
} from "../_data";

export default function KokonutAnalyticsPage() {
  const [range, setRange] = useState<KokonutRange>("30d");
  const stats = KOKONUT_ANALYTICS_STATS[range];
  const bars = KOKONUT_CASH_FLOW[range];
  const activeRange = KOKONUT_RANGES.find((option) => option.key === range) ?? KOKONUT_RANGES[1];

  return (
    <TemplateChrome active="analytics">
      <div className="space-y-6">
        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{KOKONUT_META.analytics.label}</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{KOKONUT_META.analytics.summary}</p>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Analytics range"
            className="inline-flex rounded-lg border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-1"
          >
            {KOKONUT_RANGES.map((option) => (
              <button
                key={option.key}
                type="button"
                aria-pressed={range === option.key}
                onClick={() => setRange(option.key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  range === option.key
                    ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            Showing {activeRange.caption.toLowerCase()}
          </span>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-4"
            >
              <p className="text-xs text-zinc-500 dark:text-zinc-400">{item.label}</p>
              <p className="mt-1 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{item.value}</p>
              <p
                className={`mt-1 text-sm ${
                  item.positive ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
                }`}
              >
                {item.trend}
              </p>
            </div>
          ))}
        </section>

        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Cash Flow Trend</h3>
            <span className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
              <BarChart2 className="w-3.5 h-3.5" aria-hidden="true" />
              {activeRange.caption}
            </span>
          </div>
          <div className="mt-4 flex items-end gap-2 h-44" aria-hidden="true">
            {bars.map((height, index) => (
              <div
                key={index}
                className="flex-1 rounded-t-md bg-zinc-900/70 dark:bg-zinc-100/80 transition-all duration-300"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
            Net inflow across every reporting interval in the selected range.
          </p>
        </section>

        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Category Breakdown</h3>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">Share of spend across the last 30 days.</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <th scope="col" className="pb-2 font-medium">Category</th>
                  <th scope="col" className="pb-2 font-medium">Share</th>
                  <th scope="col" className="pb-2 font-medium text-right">Spend</th>
                  <th scope="col" className="pb-2 font-medium text-right">MoM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {KOKONUT_CATEGORIES.map((row) => (
                  <tr key={row.name}>
                    <th scope="row" className="py-3 text-left font-medium text-zinc-900 dark:text-zinc-100">
                      {row.name}
                    </th>
                    <td className="py-3 pr-6">
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 w-24 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-zinc-900 dark:bg-zinc-100"
                            style={{ width: `${row.share}%` }}
                          />
                        </div>
                        <span className="text-xs text-zinc-600 dark:text-zinc-400">{row.share}%</span>
                      </div>
                    </td>
                    <td className="py-3 text-right text-zinc-700 dark:text-zinc-300">{row.spend}</td>
                    <td
                      className={`py-3 text-right text-xs font-medium ${
                        row.positive ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
                      }`}
                    >
                      {row.delta}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Monthly Movement</h3>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">Inflow, outflow, and net position per month.</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <th scope="col" className="pb-2 font-medium">Month</th>
                  <th scope="col" className="pb-2 font-medium text-right">Inflow</th>
                  <th scope="col" className="pb-2 font-medium text-right">Outflow</th>
                  <th scope="col" className="pb-2 font-medium text-right">Net</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {KOKONUT_MONTHLY.map((row) => (
                  <tr key={row.month}>
                    <th scope="row" className="py-3 text-left font-medium text-zinc-900 dark:text-zinc-100">
                      {row.month}
                    </th>
                    <td className="py-3 text-right text-zinc-700 dark:text-zinc-300">{row.inflow}</td>
                    <td className="py-3 text-right text-zinc-700 dark:text-zinc-300">{row.outflow}</td>
                    <td
                      className={`py-3 text-right font-medium ${
                        row.positive ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
                      }`}
                    >
                      {row.net}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </TemplateChrome>
  );
}

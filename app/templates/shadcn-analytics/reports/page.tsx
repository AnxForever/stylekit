"use client";

import { useState } from "react";
import { CheckCircle2, Download, Loader2 } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import { PAGE_SUMMARIES, lifecycleStages, tableData } from "../_data";

function formatAmount(value: number) {
  return `$${value.toFixed(2)}`;
}

export default function ShadcnAnalyticsReportsPage() {
  const [exported, setExported] = useState<number[]>([]);
  const [announcement, setAnnouncement] = useState("");

  const readyCount = tableData.filter((row) => row.status === "Done").length;
  const inProgressCount = tableData.length - readyCount;
  const totalTarget = tableData.reduce((sum, row) => sum + Number(row.target.replace("$", "")), 0);
  const totalLimit = tableData.reduce((sum, row) => sum + Number(row.limit.replace("$", "")), 0);
  const allExported = exported.length === tableData.length;

  function exportReport(id: number) {
    if (exported.includes(id)) return;
    setExported((current) => [...current, id]);
    const row = tableData.find((item) => item.id === id);
    setAnnouncement(`${row?.header ?? "Report"} exported as CSV.`);
  }

  function exportAll() {
    if (allExported) return;
    setExported(tableData.map((row) => row.id));
    setAnnouncement(`All ${tableData.length} reports exported as CSV.`);
  }

  return (
    <TemplateChrome active="reports">
      <div className="flex flex-col gap-4 px-4 py-4 md:gap-6 md:py-6 lg:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Reports</h2>
            <p className="mt-1 max-w-xl text-sm text-zinc-500 dark:text-zinc-400">{PAGE_SUMMARIES.reports}</p>
          </div>
          <button
            type="button"
            onClick={exportAll}
            disabled={allExported}
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            {allExported ? <CheckCircle2 className="w-4 h-4" /> : <Download className="w-4 h-4" />}
            {allExported ? "All exported" : "Export all"}
          </button>
        </div>

        <p role="status" aria-live="polite" className="min-h-5 text-sm text-zinc-500 dark:text-zinc-400">
          {announcement}
        </p>

        {/* Summary */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Generated reports</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{tableData.length}</p>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{readyCount} ready / {inProgressCount} in progress</p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Total target</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{formatAmount(totalTarget)}</p>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Across all report sections</p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Total limit</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{formatAmount(totalLimit)}</p>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Budget headroom {formatAmount(totalLimit - totalTarget)}</p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Exported</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{exported.length} / {tableData.length}</p>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Downloads stay local to this page</p>
          </div>
        </div>

        {/* Pipeline */}
        <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm p-6">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Report pipeline</h3>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-4">
            {lifecycleStages.map((stage) => (
              <div key={stage.stage} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{stage.stage}</p>
                <p className="mt-1 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{stage.count}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Report cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {tableData.map((row) => {
            const isExported = exported.includes(row.id);
            return (
              <article
                key={row.id}
                className="flex flex-col rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{row.type}</p>
                    <h3 className="mt-1 truncate text-base font-semibold text-zinc-900 dark:text-zinc-100">{row.header}</h3>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs px-2 py-0.5 rounded-full border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400">
                    {row.status === "Done" ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Loader2 className="w-3.5 h-3.5 text-zinc-400 animate-spin" />
                    )}
                    {row.status}
                  </span>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-xs text-zinc-500 dark:text-zinc-400">Reviewer</dt>
                    <dd className="mt-0.5 truncate text-zinc-700 dark:text-zinc-300">{row.reviewer}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-500 dark:text-zinc-400">Format</dt>
                    <dd className="mt-0.5 text-zinc-700 dark:text-zinc-300">CSV</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-500 dark:text-zinc-400">Target</dt>
                    <dd className="mt-0.5 tabular-nums text-zinc-700 dark:text-zinc-300">{row.target}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-500 dark:text-zinc-400">Limit</dt>
                    <dd className="mt-0.5 tabular-nums text-zinc-700 dark:text-zinc-300">{row.limit}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={() => exportReport(row.id)}
                  disabled={isExported}
                  className={`mt-5 inline-flex items-center justify-center gap-2 rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                    isExported
                      ? "border-emerald-200 text-emerald-700 dark:border-emerald-800 dark:text-emerald-400"
                      : "border-zinc-200 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  }`}
                >
                  {isExported ? <CheckCircle2 className="w-4 h-4" /> : <Download className="w-4 h-4" />}
                  {isExported ? "Exported" : "Export CSV"}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </TemplateChrome>
  );
}

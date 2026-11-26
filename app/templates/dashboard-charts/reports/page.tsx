"use client";

import { useMemo, useState } from "react";
import { Check, Download, FileText } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  DATE_RANGE_LABELS,
  REPORT_RANGE_FILTERS,
  REPORT_RANGE_FILTER_LABELS,
  REPORTS,
  type ReportEntry,
  type ReportFormat,
  type ReportRangeFilter,
} from "../_data";

function formatBadgeClass(format: ReportFormat) {
  switch (format) {
    case "CSV":
      return "bg-emerald-600/15 text-emerald-400 border-emerald-600/30";
    case "PDF":
      return "bg-red-600/15 text-red-400 border-red-600/30";
    case "XLSX":
      return "bg-blue-600/15 text-blue-400 border-blue-600/30";
  }
}

export default function DashboardChartsReportsPage() {
  const [rangeFilter, setRangeFilter] = useState<ReportRangeFilter>("all");
  const [queued, setQueued] = useState<string[]>([]);

  const filteredReports = useMemo(
    () =>
      rangeFilter === "all"
        ? REPORTS
        : REPORTS.filter((report) => report.range === rangeFilter),
    [rangeFilter],
  );

  const hasQueued = queued.length > 0;

  function queueExport(reports: ReportEntry[]) {
    const ids = reports.map((report) => report.id);
    setQueued((previous) => Array.from(new Set([...previous, ...ids])));
  }

  return (
    <TemplateChrome active="reports">
      {/* ------------------------------------------------------------------ */}
      {/* Filter bar                                                          */}
      {/* ------------------------------------------------------------------ */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter reports by date range">
          {REPORT_RANGE_FILTERS.map((range) => {
            const isActive = rangeFilter === range;
            return (
              <button
                key={range}
                type="button"
                onClick={() => setRangeFilter(range)}
                aria-pressed={isActive}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors ${
                  isActive
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "bg-gray-800 border-gray-700 text-gray-400 hover:text-gray-200 hover:border-gray-600"
                }`}
              >
                {REPORT_RANGE_FILTER_LABELS[range]}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500">{filteredReports.length} reports</span>
          <button
            type="button"
            onClick={() => queueExport(filteredReports)}
            disabled={filteredReports.length === 0}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium bg-gray-900 border border-gray-700 text-gray-300 hover:border-gray-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Queue all
          </button>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Local export feedback                                               */}
      {/* ------------------------------------------------------------------ */}
      <div
        role="status"
        className={`rounded-lg border px-4 py-3 text-xs transition-colors ${
          hasQueued
            ? "bg-blue-600/10 border-blue-600/30 text-blue-300"
            : "bg-gray-900 border-gray-800 text-gray-500"
        }`}
      >
        {hasQueued
          ? `${queued.length} export${queued.length === 1 ? "" : "s"} queued locally. Connect a data source to deliver files.`
          : "Exports are simulated in this preview. Nothing leaves the browser."}
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Report list                                                         */}
      {/* ------------------------------------------------------------------ */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-800 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-gray-100">Available reports</h2>
            <p className="text-xs text-gray-500 mt-0.5">
              {rangeFilter === "all"
                ? "Every range in the workspace"
                : DATE_RANGE_LABELS[rangeFilter]}
            </p>
          </div>
          <span className="px-2.5 py-1 text-[10px] font-medium bg-blue-600/15 text-blue-400 rounded-full border border-blue-600/30">
            Export
          </span>
        </div>

        {filteredReports.length === 0 ? (
          <p className="px-6 py-12 text-center text-sm text-gray-500">
            No reports match this range yet.
          </p>
        ) : (
          <ul>
            {filteredReports.map((report) => {
              const isQueued = queued.includes(report.id);
              return (
                <li
                  key={report.id}
                  className="border-b border-gray-800/60 last:border-b-0 hover:bg-gray-800/30 transition-colors"
                >
                  <div className="flex flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <div className="w-9 h-9 rounded-lg bg-gray-800 border border-gray-700 flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4 text-gray-400" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-medium text-gray-100">{report.title}</h3>
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border ${formatBadgeClass(
                              report.format,
                            )}`}
                          >
                            {report.format}
                          </span>
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-gray-800 text-gray-400 border border-gray-700">
                            {REPORT_RANGE_FILTER_LABELS[report.range]}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-gray-500">{report.description}</p>
                        <p className="mt-1.5 text-[11px] text-gray-600">
                          {report.id} / {report.size} / {report.updated}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => queueExport([report])}
                      disabled={isQueued}
                      className={`flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors shrink-0 ${
                        isQueued
                          ? "bg-emerald-600/15 border-emerald-600/30 text-emerald-400 cursor-default"
                          : "bg-gray-800 border-gray-700 text-gray-300 hover:border-gray-600 hover:text-gray-100"
                      }`}
                    >
                      {isQueued ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Queued
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          Export
                        </>
                      )}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </TemplateChrome>
  );
}

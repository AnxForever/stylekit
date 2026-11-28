"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Loader2,
  MoreVertical,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import {
  TIME_RANGES,
  chartData,
  statCards,
  tableData,
  type TimeRange,
  type TrafficPoint,
} from "./_data";

/* ── SVG Area Chart Component ── */
function AreaChartSVG({ data, timeRange }: { data: TrafficPoint[]; timeRange: TimeRange }) {
  const filtered = useMemo(() => {
    const ref = new Date("2024-06-30");
    const days = timeRange === "7d" ? 7 : timeRange === "30d" ? 30 : 90;
    const start = new Date(ref);
    start.setDate(start.getDate() - days);
    return data.filter((d) => new Date(d.date) >= start);
  }, [data, timeRange]);

  const maxVal = Math.max(...filtered.flatMap((d) => [d.desktop, d.mobile]), 1);
  const w = 800;
  const h = 250;
  const pad = { top: 10, right: 10, bottom: 30, left: 10 };
  const cw = w - pad.left - pad.right;
  const ch = h - pad.top - pad.bottom;

  function toPath(key: "desktop" | "mobile") {
    return filtered
      .map((d, i) => {
        const x = pad.left + (i / Math.max(filtered.length - 1, 1)) * cw;
        const y = pad.top + ch - (d[key] / maxVal) * ch;
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  }

  function toArea(key: "desktop" | "mobile") {
    const line = toPath(key);
    const lastX = pad.left + cw;
    const firstX = pad.left;
    const bottom = pad.top + ch;
    return `${line} L${lastX},${bottom} L${firstX},${bottom} Z`;
  }

  const labels = filtered.filter((_, i) => i % Math.max(Math.floor(filtered.length / 5), 1) === 0);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-[250px]" preserveAspectRatio="none">
      <defs>
        <linearGradient id="gDesktop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="currentColor" stopOpacity={0.3} />
          <stop offset="95%" stopColor="currentColor" stopOpacity={0.02} />
        </linearGradient>
        <linearGradient id="gMobile" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="currentColor" stopOpacity={0.15} />
          <stop offset="95%" stopColor="currentColor" stopOpacity={0.02} />
        </linearGradient>
      </defs>
      {/* Grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map((frac) => (
        <line
          key={frac}
          x1={pad.left}
          y1={pad.top + ch * (1 - frac)}
          x2={pad.left + cw}
          y2={pad.top + ch * (1 - frac)}
          stroke="currentColor"
          strokeOpacity={0.08}
          strokeWidth={1}
        />
      ))}
      {/* Areas */}
      <path d={toArea("mobile")} className="text-zinc-600 dark:text-zinc-400" fill="url(#gMobile)" />
      <path d={toArea("desktop")} className="text-zinc-900 dark:text-zinc-100" fill="url(#gDesktop)" />
      {/* Lines */}
      <path d={toPath("mobile")} fill="none" className="text-zinc-400 dark:text-zinc-500" stroke="currentColor" strokeWidth={1.5} />
      <path d={toPath("desktop")} fill="none" className="text-zinc-900 dark:text-zinc-100" stroke="currentColor" strokeWidth={2} />
      {/* X-axis labels */}
      {labels.map((d) => {
        const i = filtered.indexOf(d);
        const x = pad.left + (i / Math.max(filtered.length - 1, 1)) * cw;
        const label = new Date(d.date).toLocaleDateString("en-US", { month: "short", day: "numeric" });
        return (
          <text key={d.date} x={x} y={h - 5} textAnchor="middle" className="fill-zinc-400 dark:fill-zinc-500 text-[10px]">
            {label}
          </text>
        );
      })}
    </svg>
  );
}

export default function ShadcnAnalyticsPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>("90d");
  const [page, setPage] = useState(0);
  const pageSize = 5;
  const totalPages = Math.ceil(tableData.length / pageSize);
  const pagedData = tableData.slice(page * pageSize, (page + 1) * pageSize);

  return (
    <TemplateChrome active="dashboard">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
        {/* Stat Cards */}
        <div className="grid grid-cols-1 gap-4 px-4 sm:grid-cols-2 lg:px-6 xl:grid-cols-4">
          {statCards.map((card) => (
            <div
              key={card.label}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5"
            >
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm text-zinc-500 dark:text-zinc-400">{card.label}</p>
                <span
                  className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border ${
                    card.trend === "up"
                      ? "border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400"
                      : "border-red-200 dark:border-red-800 text-red-700 dark:text-red-400"
                  }`}
                >
                  {card.trend === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {card.badge}
                </span>
              </div>
              <p className="text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{card.value}</p>
              <div className="mt-3 text-sm">
                <p className="flex items-center gap-1 font-medium text-zinc-700 dark:text-zinc-300">
                  {card.footer}
                  {card.trend === "up" ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                </p>
                <p className="text-zinc-500 dark:text-zinc-400">{card.detail}</p>
              </div>
            </div>
          ))}
        </div>
        {/* Chart */}
        <div className="px-4 lg:px-6">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm">
            <div className="flex items-center justify-between p-5 pb-0">
              <div>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Total Visitors</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">Total for the last 3 months</p>
              </div>
              <div className="flex items-center gap-1 border border-zinc-200 dark:border-zinc-700 rounded-lg p-0.5">
                {TIME_RANGES.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setTimeRange(opt.value)}
                    aria-pressed={timeRange === opt.value}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      timeRange === opt.value
                        ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900"
                        : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="p-5 pt-4">
              <AreaChartSVG data={chartData} timeRange={timeRange} />
              <div className="flex items-center gap-4 mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-0.5 bg-zinc-900 dark:bg-zinc-100 rounded" />
                  Desktop
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-0.5 bg-zinc-400 dark:bg-zinc-500 rounded" />
                  Mobile
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Data Table */}
        <div className="px-4 lg:px-6">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800">
                    <th className="text-left px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">Header</th>
                    <th className="text-left px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">Section Type</th>
                    <th className="text-left px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">Status</th>
                    <th className="text-right px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">Target</th>
                    <th className="text-right px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">Limit</th>
                    <th className="text-left px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">Reviewer</th>
                    <th className="w-10 px-4 py-3">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {pagedData.map((row) => (
                    <tr key={row.id} className="border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                      <td className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-100">{row.header}</td>
                      <td className="px-4 py-3">
                        <span className="inline-block text-xs px-2 py-0.5 rounded-full border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400">
                          {row.type}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400">
                          {row.status === "Done" ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Loader2 className="w-3.5 h-3.5 text-zinc-400 animate-spin" />
                          )}
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right text-zinc-900 dark:text-zinc-100 tabular-nums">{row.target}</td>
                      <td className="px-4 py-3 text-right text-zinc-900 dark:text-zinc-100 tabular-nums">{row.limit}</td>
                      <td className="px-4 py-3 text-zinc-700 dark:text-zinc-300">{row.reviewer}</td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          aria-label={`Open actions for ${row.header}`}
                          className="p-1 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                        >
                          <MoreVertical className="w-4 h-4 text-zinc-400" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Pagination */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-zinc-200 dark:border-zinc-800">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {page * pageSize + 1}-{Math.min((page + 1) * pageSize, tableData.length)} of {tableData.length} rows
              </p>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => setPage(0)} disabled={page === 0} className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-30 transition-colors">
                  <ChevronsLeft className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                </button>
                <button type="button" onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0} className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-30 transition-colors">
                  <ChevronLeft className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                </button>
                <button type="button" onClick={() => setPage(Math.min(totalPages - 1, page + 1))} disabled={page >= totalPages - 1} className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-30 transition-colors">
                  <ChevronRight className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                </button>
                <button type="button" onClick={() => setPage(totalPages - 1)} disabled={page >= totalPages - 1} className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-30 transition-colors">
                  <ChevronsRight className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </TemplateChrome>
  );
}

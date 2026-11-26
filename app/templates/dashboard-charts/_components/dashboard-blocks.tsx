"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, Calendar } from "lucide-react";

import {
  DATE_RANGES,
  DATE_RANGE_LABELS,
  type BarDatum,
  type DateRange,
  type LineDatum,
  type SortDir,
  type StatCard,
  type TableRow,
} from "../_data";

// ---------------------------------------------------------------------------
// Helper: status badge colours
// ---------------------------------------------------------------------------

export function statusBadgeClass(status: TableRow["status"]) {
  switch (status) {
    case "Active":
      return "bg-emerald-900/50 text-emerald-400 border border-emerald-800";
    case "Inactive":
      return "bg-red-900/50 text-red-400 border border-red-800";
    case "Pending":
      return "bg-amber-900/50 text-amber-400 border border-amber-800";
  }
}

// ---------------------------------------------------------------------------
// Date range filter
// ---------------------------------------------------------------------------

export function DateRangePicker({
  dateRange,
  onChange,
}: {
  dateRange: DateRange;
  onChange: (range: DateRange) => void;
}) {
  const [dateDropdownOpen, setDateDropdownOpen] = useState(false);

  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <button
          onClick={() => setDateDropdownOpen((v) => !v)}
          className="flex items-center gap-2 px-4 py-2 text-sm bg-gray-800 border border-gray-700 rounded-lg text-gray-300 hover:border-gray-600 transition-colors"
          aria-expanded={dateDropdownOpen}
          aria-label="Choose date range"
        >
          <Calendar className="w-4 h-4 text-gray-400" aria-hidden="true" />
          {DATE_RANGE_LABELS[dateRange]}
        </button>
        {dateDropdownOpen && (
          <div className="absolute top-full mt-1 left-0 bg-gray-800 border border-gray-700 rounded-lg overflow-hidden shadow-xl z-20 min-w-[160px]">
            {DATE_RANGES.map((r) => (
              <button
                key={r}
                onClick={() => {
                  onChange(r);
                  setDateDropdownOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                  dateRange === r
                    ? "bg-blue-600/20 text-blue-400"
                    : "text-gray-300 hover:bg-gray-700"
                }`}
              >
                {DATE_RANGE_LABELS[r]}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="flex gap-1 bg-gray-800 border border-gray-700 rounded-lg p-0.5">
        {DATE_RANGES.map((r) => (
          <button
            key={r}
            onClick={() => onChange(r)}
            aria-pressed={dateRange === r}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              dateRange === r
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            {r}
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Stat cards
// ---------------------------------------------------------------------------

export function StatCards({ stats }: { stats: StatCard[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
              {stat.label}
            </span>
            <div className="w-8 h-8 rounded-lg bg-blue-600/15 border border-blue-600/30 flex items-center justify-center">
              <stat.icon className="w-4 h-4 text-blue-400" aria-hidden="true" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-100 mb-1">{stat.value}</div>
          <div
            className={`flex items-center gap-1 text-xs font-medium ${
              stat.positive ? "text-emerald-400" : "text-red-400"
            }`}
          >
            {stat.positive ? (
              <ArrowUp className="w-3 h-3" aria-hidden="true" />
            ) : (
              <ArrowDown className="w-3 h-3" aria-hidden="true" />
            )}
            {stat.change}
            <span className="text-gray-600 font-normal ml-0.5">vs prev period</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Area/Line chart (div-based)
// ---------------------------------------------------------------------------

export function AreaChart({ data, gradientId }: { data: LineDatum[]; gradientId: string }) {
  const max = Math.max(...data.map((d) => d.value));
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - (d.value / max) * 80;
    return { x, y, ...d };
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPoints = [
    `0,100`,
    ...points.map((p) => `${p.x},${p.y}`),
    `100,100`,
  ].join(" ");

  return (
    <div className="relative w-full h-36">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <polygon points={areaPoints} fill={`url(#${gradientId})`} />
        <polyline
          points={polylinePoints}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="1.5" fill="#3b82f6" />
        ))}
      </svg>
      {/* x-axis labels */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-between px-0.5">
        {points.map((p, i) => (
          <span key={i} className="text-[9px] text-gray-500 leading-none">
            {p.label}
          </span>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Bar chart card
// ---------------------------------------------------------------------------

export function BarChartPanel({
  data,
  title,
  subtitle,
  badge,
  valueFormatter,
}: {
  data: BarDatum[];
  title: string;
  subtitle: string;
  badge: string;
  valueFormatter?: (value: number) => string;
}) {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const maxBar = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="h-full bg-gray-900 border border-gray-800 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-sm font-semibold text-gray-100">{title}</h2>
          <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
        </div>
        <span className="px-2.5 py-1 text-[10px] font-medium bg-blue-600/15 text-blue-400 rounded-full border border-blue-600/30">
          {badge}
        </span>
      </div>

      {/* Bars */}
      <div className="flex items-end gap-1.5 h-44 relative">
        {/* y-axis gridlines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-5">
          {[100, 75, 50, 25, 0].map((pct) => (
            <div key={pct} className="flex items-center gap-2">
              <span className="text-[9px] text-gray-600 w-6 text-right">{pct}</span>
              <div className="flex-1 border-t border-gray-800/80" />
            </div>
          ))}
        </div>

        {/* Bar columns */}
        <div className="flex-1 flex items-end gap-1.5 pl-8 h-full pb-5 relative">
          {data.map((d, i) => {
            const heightPct = d.value > 0 ? (d.value / maxBar) * 100 : 0;
            const isHovered = hoveredBar === i;
            return (
              <div
                key={i}
                className="flex-1 flex flex-col items-center gap-1 h-full justify-end"
                onMouseEnter={() => d.value > 0 && setHoveredBar(i)}
                onMouseLeave={() => setHoveredBar(null)}
              >
                {/* Tooltip */}
                {isHovered && d.value > 0 && (
                  <div className="absolute -top-8 bg-gray-700 border border-gray-600 text-gray-100 text-[10px] font-medium px-2 py-1 rounded-md whitespace-nowrap shadow-lg z-10 pointer-events-none">
                    {d.label}: {valueFormatter ? valueFormatter(d.value) : d.value}
                  </div>
                )}
                {/* Bar */}
                <div className="w-full relative" style={{ height: `${heightPct}%` }}>
                  <div
                    className={`absolute inset-0 rounded-t-md transition-colors duration-150 ${
                      d.value === 0
                        ? "bg-transparent"
                        : isHovered
                        ? "bg-blue-400"
                        : "bg-blue-600"
                    }`}
                  />
                </div>
                {/* Label */}
                {d.label && (
                  <span className="text-[9px] text-gray-500 leading-none whitespace-nowrap">
                    {d.label}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Trend card (area chart + summary row)
// ---------------------------------------------------------------------------

export function TrendPanel({
  data,
  title,
  subtitle,
  badgeLabel = "Trend",
  badgeTone = "purple",
  gradientId,
  unit = "%",
}: {
  data: LineDatum[];
  title: string;
  subtitle: string;
  badgeLabel?: string;
  badgeTone?: "purple" | "blue";
  gradientId: string;
  unit?: string;
}) {
  const badgeClass =
    badgeTone === "blue"
      ? "bg-blue-600/15 text-blue-400 border border-blue-600/30"
      : "bg-purple-600/15 text-purple-400 border border-purple-600/30";

  return (
    <div className="h-full bg-gray-900 border border-gray-800 rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-semibold text-gray-100">{title}</h2>
          <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
        </div>
        <span className={`px-2.5 py-1 text-[10px] font-medium rounded-full ${badgeClass}`}>
          {badgeLabel}
        </span>
      </div>

      <AreaChart data={data} gradientId={gradientId} />

      {/* Summary row */}
      <div className="mt-4 flex items-center justify-between text-xs border-t border-gray-800 pt-4">
        <div>
          <p className="text-gray-500">Peak</p>
          <p className="font-semibold text-gray-100 mt-0.5">
            {Math.max(...data.map((d) => d.value))}
            {unit}
          </p>
        </div>
        <div>
          <p className="text-gray-500">Average</p>
          <p className="font-semibold text-gray-100 mt-0.5">
            {Math.round(data.reduce((s, d) => s + d.value, 0) / data.length)}
            {unit}
          </p>
        </div>
        <div>
          <p className="text-gray-500">Low</p>
          <p className="font-semibold text-gray-100 mt-0.5">
            {Math.min(...data.map((d) => d.value))}
            {unit}
          </p>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Sortable contributor table
// ---------------------------------------------------------------------------

const TABLE_COLUMNS: Array<{ key: keyof TableRow; label: string }> = [
  { key: "id", label: "ID" },
  { key: "user", label: "User" },
  { key: "region", label: "Region" },
  { key: "revenue", label: "Revenue" },
  { key: "sessions", label: "Sessions" },
  { key: "conversion", label: "Conv. %" },
  { key: "status", label: "Status" },
];

export function ContributorTable({
  rows,
  title = "Top Contributors",
  subtitle = "Click column headers to sort",
}: {
  rows: TableRow[];
  title?: string;
  subtitle?: string;
}) {
  const [sortField, setSortField] = useState<keyof TableRow>("revenue");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const sortedRows = useMemo(() => {
    return rows.toSorted((a, b) => {
      const av = a[sortField];
      const bv = b[sortField];
      if (typeof av === "number" && typeof bv === "number") {
        return sortDir === "asc" ? av - bv : bv - av;
      }
      return sortDir === "asc"
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
  }, [rows, sortField, sortDir]);

  function handleSort(field: keyof TableRow) {
    if (field === sortField) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("desc");
    }
  }

  function SortIcon({ field }: { field: keyof TableRow }) {
    if (field !== sortField) {
      return <ArrowUpDown className="w-3 h-3 ml-1 text-gray-600 inline" aria-hidden="true" />;
    }
    return sortDir === "asc" ? (
      <ArrowUp className="w-3 h-3 ml-1 text-blue-400 inline" aria-hidden="true" />
    ) : (
      <ArrowDown className="w-3 h-3 ml-1 text-blue-400 inline" aria-hidden="true" />
    );
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-800 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-gray-100">{title}</h2>
          <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
        </div>
        <span className="text-xs text-gray-500">{rows.length} entries</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-800 bg-gray-800/40">
              {TABLE_COLUMNS.map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className="text-left py-3 px-4 text-[11px] font-medium text-gray-400 uppercase tracking-wider cursor-pointer hover:text-gray-200 select-none transition-colors"
                >
                  {col.label}
                  <SortIcon field={col.key} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedRows.length === 0 ? (
              <tr>
                <td colSpan={TABLE_COLUMNS.length} className="py-10 px-4 text-center text-sm text-gray-500">
                  No contributors match this filter.
                </td>
              </tr>
            ) : (
              sortedRows.map((row, i) => (
                <tr
                  key={row.id}
                  className={`border-b border-gray-800/60 hover:bg-gray-800/40 transition-colors ${
                    i === sortedRows.length - 1 ? "border-b-0" : ""
                  }`}
                >
                  <td className="py-3 px-4 text-xs font-mono text-gray-500">{row.id}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-blue-600/20 border border-blue-600/30 flex items-center justify-center text-xs font-semibold text-blue-400 shrink-0">
                        {row.user.charAt(0)}
                      </div>
                      <span className="text-gray-200 font-medium">{row.user}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-400">{row.region}</td>
                  <td className="py-3 px-4 font-semibold text-gray-100">
                    ¥{row.revenue.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-gray-300">{row.sessions.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden max-w-[60px]">
                        <div
                          className="h-full bg-blue-500 rounded-full"
                          style={{ width: `${(row.conversion / 6) * 100}%` }}
                        />
                      </div>
                      <span className="text-gray-300 text-xs">{row.conversion}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium ${statusBadgeClass(
                        row.status
                      )}`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {/* Table footer */}
      <div className="px-6 py-3 border-t border-gray-800 flex items-center justify-between text-xs text-gray-500">
        <span>
          Showing {rows.length} of {rows.length} results
        </span>
        <div className="flex items-center gap-1">
          <button className="px-2.5 py-1 rounded-md bg-gray-800 hover:bg-gray-700 transition-colors text-gray-400">
            Prev
          </button>
          <button className="px-2.5 py-1 rounded-md bg-blue-600 text-white">1</button>
          <button className="px-2.5 py-1 rounded-md bg-gray-800 hover:bg-gray-700 transition-colors text-gray-400">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

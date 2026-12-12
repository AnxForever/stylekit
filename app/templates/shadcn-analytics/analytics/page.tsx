"use client";

import { useState } from "react";
import { TrendingDown, TrendingUp } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  PAGE_SUMMARIES,
  TIME_RANGES,
  TRAFFIC_BY_RANGE,
  type TimeRange,
} from "../_data";

function ChangeBadge({ change }: { change: number }) {
  const up = change >= 0;
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border tabular-nums ${
        up
          ? "border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400"
          : "border-red-200 dark:border-red-800 text-red-700 dark:text-red-400"
      }`}
    >
      {up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
      {up ? "+" : ""}
      {change}%
    </span>
  );
}

const DEVICE_COLORS = [
  "bg-zinc-900 dark:bg-zinc-100",
  "bg-zinc-500 dark:bg-zinc-400",
  "bg-zinc-300 dark:bg-zinc-600",
];

function formatNumber(value: number) {
  return value.toLocaleString("en-US");
}

export default function ShadcnAnalyticsAnalyticsPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>("90d");
  const snapshot = TRAFFIC_BY_RANGE[timeRange];
  const rangeLabel = TIME_RANGES.find((option) => option.value === timeRange)?.label ?? "";
  const total = snapshot.totalSessions;
  const maxSeries = Math.max(...snapshot.series.map((point) => point.value), 1);

  const kpis = [
    { label: "Sessions", value: formatNumber(total), hint: `Change vs. previous ${rangeLabel}`, change: snapshot.sessionChange },
    { label: "Unique Visitors", value: formatNumber(snapshot.visitors), hint: "One visitor can open several sessions", change: null },
    { label: "Avg. Session Duration", value: snapshot.avgDuration, hint: "Time spent per session", change: null },
    { label: "Bounce Rate", value: snapshot.bounceRate, hint: "Sessions with a single page view", change: null },
  ];

  return (
    <TemplateChrome active="analytics">
      <div className="flex flex-col gap-4 px-4 py-4 md:gap-6 md:py-6 lg:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Traffic sources</h2>
            <p className="mt-1 max-w-xl text-sm text-zinc-500 dark:text-zinc-400">{PAGE_SUMMARIES.analytics}</p>
          </div>
          <div
            role="group"
            aria-label="Traffic date range"
            className="flex items-center gap-1 border border-zinc-200 dark:border-zinc-700 rounded-lg p-0.5"
          >
            {TIME_RANGES.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setTimeRange(option.value)}
                aria-pressed={timeRange === option.value}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  timeRange === option.value
                    ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900"
                    : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm text-zinc-500 dark:text-zinc-400">{kpi.label}</p>
                {kpi.change === null ? null : <ChangeBadge change={kpi.change} />}
              </div>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{kpi.value}</p>
              <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{kpi.hint}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {/* Sources */}
          <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm p-5">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Sessions by source</h3>
              <span className="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">{formatNumber(total)} total</span>
            </div>
            <div className="mt-5 space-y-4">
              {snapshot.sources.map((source) => {
                const share = (source.sessions / total) * 100;
                return (
                  <div key={source.label}>
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="flex min-w-0 items-center gap-2 text-zinc-700 dark:text-zinc-300">
                        <span className="truncate">{source.label}</span>
                        <ChangeBadge change={source.change} />
                      </span>
                      <span className="shrink-0 tabular-nums text-zinc-500 dark:text-zinc-400">
                        {formatNumber(source.sessions)} / {share.toFixed(1)}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                      <div
                        className="h-full rounded-full bg-zinc-900 dark:bg-zinc-100"
                        style={{ width: `${share}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Devices */}
          <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm p-5">
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Sessions by device</h3>
            <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              {snapshot.devices.map((device, index) => (
                <div
                  key={device.label}
                  className={DEVICE_COLORS[index] ?? DEVICE_COLORS[0]}
                  style={{ width: `${(device.sessions / total) * 100}%` }}
                />
              ))}
            </div>
            <dl className="mt-5 space-y-3">
              {snapshot.devices.map((device, index) => (
                <div key={device.label} className="flex items-center justify-between gap-3 text-sm">
                  <dt className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 rounded-full ${DEVICE_COLORS[index] ?? DEVICE_COLORS[0]}`}
                    />
                    {device.label}
                  </dt>
                  <dd className="tabular-nums text-zinc-500 dark:text-zinc-400">
                    {formatNumber(device.sessions)} / {((device.sessions / total) * 100).toFixed(1)}%
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 border-t border-zinc-200 pt-4 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
              Desktop still leads, but mobile sessions grew the fastest across the selected range.
            </p>
          </section>
        </div>

        {/* Sessions over time */}
        <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm p-5">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Sessions over time</h3>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">Last {rangeLabel}</span>
          </div>
          <div className="mt-6 flex h-44 items-end gap-2" aria-hidden="true">
            {snapshot.series.map((point) => (
              <div key={point.label} className="flex h-full flex-1 items-end">
                <div
                  className="w-full rounded-t-sm bg-zinc-900 dark:bg-zinc-100"
                  style={{ height: `${Math.max((point.value / maxSeries) * 100, 4)}%` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-2 text-[10px] text-zinc-500 dark:text-zinc-400" aria-hidden="true">
            {snapshot.series.map((point) => (
              <span key={point.label} className="flex-1 truncate text-center">
                {point.label}
              </span>
            ))}
          </div>
          <table className="sr-only">
            <caption>Sessions over time</caption>
            <thead>
              <tr>
                <th scope="col">Period</th>
                <th scope="col">Sessions</th>
              </tr>
            </thead>
            <tbody>
              {snapshot.series.map((point) => (
                <tr key={point.label}>
                  <td>{point.label}</td>
                  <td>{formatNumber(point.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </TemplateChrome>
  );
}

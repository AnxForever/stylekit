"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

import {
  BarChartPanel,
  DateRangePicker,
  StatCards,
  TrendPanel,
} from "../_components/dashboard-blocks";
import { TemplateChrome } from "../_components/template-chrome";
import {
  ANALYTICS_CHANNELS,
  ANALYTICS_DEVICES,
  ANALYTICS_FUNNEL,
  ANALYTICS_HOURS,
  ANALYTICS_REGIONS,
  analyticsStatsByRange,
  conversionDataByRange,
  DATE_RANGE_LABELS,
  sessionDataByRange,
  type DateRange,
} from "../_data";

const DEVICE_GRADIENT = ANALYTICS_DEVICES.map((device, index) => {
  const start = ANALYTICS_DEVICES.slice(0, index).reduce(
    (total, entry) => total + entry.share,
    0,
  );
  return `${device.color} ${start}% ${start + device.share}%`;
}).join(", ");

const DEVICE_LABEL = ANALYTICS_DEVICES.map(
  (device) => `${device.label} ${device.share}%`,
).join(", ");

function SectionHeading({
  title,
  subtitle,
  badge,
}: {
  title: string;
  subtitle: string;
  badge: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-sm font-semibold text-gray-100">{title}</h2>
        <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
      </div>
      <span className="px-2.5 py-1 text-[10px] font-medium bg-blue-600/15 text-blue-400 rounded-full border border-blue-600/30">
        {badge}
      </span>
    </div>
  );
}

export default function DashboardChartsAnalyticsPage() {
  const [dateRange, setDateRange] = useState<DateRange>("30d");

  const stats = analyticsStatsByRange[dateRange];
  const sessionData = sessionDataByRange[dateRange];
  const conversionData = conversionDataByRange[dateRange];
  const totalSessions = stats[0].value;

  const maxHour = Math.max(...ANALYTICS_HOURS.map((h) => h.value));
  const funnelTop = ANALYTICS_FUNNEL[0].rate;

  return (
    <TemplateChrome active="analytics">
      <DateRangePicker dateRange={dateRange} onChange={setDateRange} />

      <StatCards stats={stats} />

      {/* ---------------------------------------------------------------- */}
      {/* Chart breakdown                                                   */}
      {/* ---------------------------------------------------------------- */}
      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <BarChartPanel
            data={sessionData}
            title="Session Volume"
            subtitle={DATE_RANGE_LABELS[dateRange]}
            badge="Volume"
            valueFormatter={(value) => value.toLocaleString()}
          />
        </div>
        <div className="lg:col-span-2">
          <TrendPanel
            data={conversionData}
            title="Conversion Trend"
            subtitle={DATE_RANGE_LABELS[dateRange]}
            badgeLabel="Rate"
            gradientId="areaGradAnalytics"
          />
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Channels and funnel                                               */}
      {/* ---------------------------------------------------------------- */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="h-full bg-gray-900 border border-gray-800 rounded-xl p-6">
          <SectionHeading title="Traffic Sources" subtitle="Share of sessions by channel" badge="Mix" />
          <ul className="mt-6 space-y-4">
            {ANALYTICS_CHANNELS.map((channel) => (
              <li key={channel.name}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-gray-200">{channel.name}</span>
                  <span className="flex items-center gap-2">
                    <span
                      className={`flex items-center gap-0.5 ${
                        channel.positive ? "text-emerald-400" : "text-red-400"
                      }`}
                    >
                      {channel.positive ? (
                        <ArrowUp className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <ArrowDown className="w-3 h-3" aria-hidden="true" />
                      )}
                      {channel.change}
                    </span>
                    <span className="text-gray-400">{channel.share}%</span>
                  </span>
                </div>
                <div className="mt-2 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full"
                    style={{ width: `${channel.share}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="h-full bg-gray-900 border border-gray-800 rounded-xl p-6">
          <SectionHeading title="Conversion Funnel" subtitle="Last 30 days, all channels" badge="Funnel" />
          <ol className="mt-6 space-y-2">
            {ANALYTICS_FUNNEL.map((step, index) => (
              <li
                key={step.step}
                className="relative rounded-md bg-blue-600/10 border border-blue-600/20 px-3 py-2.5"
                style={{ width: `${Math.max((step.rate / funnelTop) * 100, 34)}%` }}
              >
                <div className="flex items-center justify-between gap-3 text-xs whitespace-nowrap">
                  <span className="text-gray-300">{step.step}</span>
                  <span className="font-semibold text-blue-400">{step.rate}%</span>
                </div>
                <span className="absolute right-2 -bottom-1.5 text-[9px] text-gray-600">
                  {index === 0 ? "entry" : `step ${index + 1}`}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[11px] text-gray-500">
            Purchase completes at {ANALYTICS_FUNNEL[ANALYTICS_FUNNEL.length - 1].rate}% of visits.
          </p>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Hourly activity                                                   */}
      {/* ---------------------------------------------------------------- */}
      <div className="h-full bg-gray-900 border border-gray-800 rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-gray-100">Sessions by Hour</h2>
            <p className="text-xs text-gray-500 mt-0.5">Local time, aggregated across the period</p>
          </div>
          <span className="px-2.5 py-1 text-[10px] font-medium bg-blue-600/15 text-blue-400 rounded-full border border-blue-600/30">
            Heat
          </span>
        </div>

        <div className="mt-6 grid grid-cols-12 gap-1.5">
          {ANALYTICS_HOURS.map((entry) => {
            const intensity = entry.value / maxHour;
            return (
              <div
                key={entry.hour}
                className="rounded-md px-1.5 py-1.5 flex flex-col justify-between h-14"
                style={{ backgroundColor: `rgba(37, 99, 235, ${0.12 + intensity * 0.78})` }}
                title={`${entry.hour}:00 - ${entry.value}% of peak`}
              >
                <span className="text-[9px] text-gray-200/80">{entry.hour}</span>
                <span className="text-[10px] font-semibold text-white">{entry.value}</span>
              </div>
            );
          })}
        </div>
        <div className="mt-3 flex items-center justify-end gap-2 text-[10px] text-gray-500">
          <span>Low</span>
          <span className="flex gap-1">
            {[0.15, 0.35, 0.55, 0.75, 0.95].map((alpha) => (
              <span
                key={alpha}
                className="w-4 h-2 rounded-sm"
                style={{ backgroundColor: `rgba(37, 99, 235, ${alpha})` }}
              />
            ))}
          </span>
          <span>High</span>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Devices and regions                                               */}
      {/* ---------------------------------------------------------------- */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="h-full bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-gray-100">Sessions by Device</h2>
          <p className="text-xs text-gray-500 mt-0.5">{DATE_RANGE_LABELS[dateRange]}</p>
          <div className="mt-6 flex items-center gap-8">
            <div
              className="relative w-36 h-36 rounded-full shrink-0"
              style={{ background: `conic-gradient(${DEVICE_GRADIENT})` }}
              role="img"
              aria-label={`Device share: ${DEVICE_LABEL}`}
            >
              <div className="absolute inset-3 rounded-full bg-gray-900 flex flex-col items-center justify-center">
                <span className="text-lg font-bold text-gray-100">{totalSessions}</span>
                <span className="text-[10px] uppercase tracking-wider text-gray-500">Sessions</span>
              </div>
            </div>
            <ul className="flex-1 space-y-3">
              {ANALYTICS_DEVICES.map((device) => (
                <li key={device.label} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-gray-300">
                    <span
                      className="w-2.5 h-2.5 rounded-sm"
                      style={{ backgroundColor: device.color }}
                    />
                    {device.label}
                  </span>
                  <span className="font-semibold text-gray-100">{device.share}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="h-full bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-gray-100">Top Regions</h2>
          <p className="text-xs text-gray-500 mt-0.5">Share of active users</p>
          <ul className="mt-6 space-y-4">
            {ANALYTICS_REGIONS.map((region) => (
              <li key={region.label}>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-300">{region.label}</span>
                  <span className="font-semibold text-gray-100">{region.share}%</span>
                </div>
                <div className="mt-2 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-purple-500 rounded-full"
                    style={{ width: `${region.share}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </TemplateChrome>
  );
}

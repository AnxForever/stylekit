"use client";

import { ArrowUpRight, TrendingDown } from "lucide-react";
import { useState } from "react";

import {
  ANALYTICS_CHART_DATA,
  ANALYTICS_CHART_LABELS,
  ANALYTICS_METRICS,
  TRAFFIC_SOURCES,
} from "../_data";

const SPARK_COLORS = ["#4a9d9a", "#e8b86d", "#c17767", "#6b8e8e", "#4a9d9a", "#e8b86d"];

export function AnalyticsView() {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const maxValue = Math.max(...ANALYTICS_CHART_DATA);

  return (
    <>
      {/* Metrics grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        {ANALYTICS_METRICS.map((metric, i) => (
          <div
            key={metric.label}
            className="bg-white rounded-2xl shadow-xl shadow-black/[0.04] p-6 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="text-xs text-gray-400 mb-2">{metric.label}</div>
            <div className="text-2xl font-semibold text-gray-800 mb-2">{metric.value}</div>
            <div className="flex items-center gap-1">
              {metric.positive ? (
                <ArrowUpRight className="w-3.5 h-3.5 text-[#4a9d9a]" aria-hidden="true" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5 text-[#c17767]" aria-hidden="true" />
              )}
              <span className={`text-xs font-medium ${metric.positive ? "text-[#4a9d9a]" : "text-[#c17767]"}`}>
                {metric.change}
              </span>
              <span className="text-xs text-gray-400 ml-1">vs 上月</span>
            </div>
            {/* Mini sparkline bar */}
            <div className="mt-4 h-1 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${40 + (i * 13) % 55}%`,
                  backgroundColor: SPARK_COLORS[i % 6],
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Chart + breakdown */}
      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-white rounded-2xl shadow-xl shadow-black/[0.04] p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-0.5">流量趋势</h2>
          <p className="text-xs text-gray-400 mb-6">全年页面访问量分布</p>
          <div className="flex items-stretch gap-3 h-52">
            {ANALYTICS_CHART_DATA.map((value, i) => {
              const isHovered = hoveredBar === i;
              return (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center gap-2 cursor-pointer"
                  onMouseEnter={() => setHoveredBar(i)}
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  <div className="w-full relative flex-1">
                    {isHovered && (
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-10 bg-gray-800 text-white text-xs font-medium px-2.5 py-1.5 rounded-lg whitespace-nowrap shadow-xl pointer-events-none">
                        {value}K
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-800" />
                      </div>
                    )}
                    <div
                      className="absolute bottom-0 w-full rounded-t-md transition-all duration-200"
                      style={{
                        height: `${(value / maxValue) * 100}%`,
                        backgroundColor: isHovered ? "#c17767" : "#e8b86d",
                        opacity: isHovered ? 1 : 0.75,
                      }}
                    />
                  </div>
                  <span className="text-[10px] text-gray-400">{ANALYTICS_CHART_LABELS[i]}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl shadow-black/[0.04] p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-0.5">流量来源</h2>
          <p className="text-xs text-gray-400 mb-5">渠道分布占比</p>
          <div className="space-y-4">
            {TRAFFIC_SOURCES.map((source) => (
              <div key={source.label}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-gray-600">{source.label}</span>
                  <span className="font-medium text-gray-800">{source.pct}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${source.pct}%`, backgroundColor: source.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

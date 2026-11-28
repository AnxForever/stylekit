"use client";

import { useState } from "react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  ANALYTICS_CHART_DATA,
  ANALYTICS_CHART_LABELS,
  REPORT_HISTORY,
  REPORT_STATUS_COLORS,
  REPORT_STATUS_ORDER,
  REPORT_STATUS_PROGRESS,
  REPORTS,
} from "../_data";

export default function WarmDashboardReportsPage() {
  const [selectedTitle, setSelectedTitle] = useState(REPORTS[0].title);
  const selected = REPORTS.find((report) => report.title === selectedTitle) ?? REPORTS[0];
  const record = REPORT_HISTORY.find((item) => item.title === selected.title);
  const completePct = REPORT_STATUS_PROGRESS[selected.badge] ?? 0;
  const completeColor = REPORT_STATUS_COLORS[selected.badge] ?? "#9ca3af";
  const maxValue = Math.max(...ANALYTICS_CHART_DATA);

  const distribution = REPORT_STATUS_ORDER.map((status) => {
    const count = REPORTS.filter((report) => report.badge === status).length;
    return {
      status,
      count,
      pct: Math.round((count / REPORTS.length) * 100),
      color: REPORT_STATUS_COLORS[status] ?? "#9ca3af",
    };
  });

  return (
    <TemplateChrome active="reports">
      <div className="space-y-6">
        {/* Report catalogue */}
        <div className="bg-white rounded-2xl shadow-xl shadow-black/[0.04] p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-1">报告中心</h2>
          <p className="text-xs text-gray-400 mb-5">生成与管理所有业务报告</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {REPORTS.map((report) => {
              const isActive = selected.title === report.title;
              return (
                <button
                  key={report.title}
                  type="button"
                  onClick={() => setSelectedTitle(report.title)}
                  aria-pressed={isActive}
                  className={`p-5 border rounded-2xl text-left transition-all duration-200 group ${
                    isActive
                      ? "border-[#4a9d9a]/40 bg-[#4a9d9a]/[0.04] shadow-lg"
                      : "border-gray-100 hover:border-[#4a9d9a]/30 hover:shadow-lg"
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        isActive ? "bg-[#4a9d9a]/10" : "bg-[#faf8f5] group-hover:bg-[#4a9d9a]/10"
                      }`}
                    >
                      <report.icon
                        className={`w-5 h-5 transition-colors ${
                          isActive ? "text-[#4a9d9a]" : "text-gray-400 group-hover:text-[#4a9d9a]"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-lg ${report.badgeColor}`}>
                      {report.badge}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-gray-800 mb-0.5">{report.title}</div>
                  <div className="text-xs text-gray-400">{report.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chart + report preview */}
        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 bg-white rounded-2xl shadow-xl shadow-black/[0.04] p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-0.5">月度报告量</h2>
            <p className="text-xs text-gray-400 mb-6">全年生成与归档的报告数量</p>
            <div className="flex items-stretch gap-3 h-52">
              {ANALYTICS_CHART_DATA.map((value, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="w-full relative flex-1">
                    <div className="absolute -top-9 left-1/2 -translate-x-1/2 z-10 bg-gray-800 text-white text-xs font-medium px-2.5 py-1.5 rounded-lg whitespace-nowrap shadow-xl pointer-events-none opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      {value} 份
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-800" />
                    </div>
                    <div
                      className="absolute bottom-0 w-full rounded-t-md bg-[#e8b86d]/75 transition-all duration-200 group-hover:bg-[#c17767]"
                      style={{ height: `${(value / maxValue) * 100}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-gray-400">{ANALYTICS_CHART_LABELS[i]}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl shadow-black/[0.04] p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-0.5">报告详情</h2>
            <p className="text-xs text-gray-400 mb-5">选择上方报告卡片查看</p>

            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#4a9d9a]/10 flex items-center justify-center">
                <selected.icon className="w-5 h-5 text-[#4a9d9a]" aria-hidden="true" />
              </div>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-lg ${selected.badgeColor}`}>
                {selected.badge}
              </span>
            </div>

            <div className="text-base font-semibold text-gray-800">{selected.title}</div>
            <div className="text-xs text-gray-400 mt-0.5">{selected.desc}</div>

            <div className="mt-5">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-gray-500">完成度</span>
                <span className="font-medium text-gray-800">{completePct}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${completePct}%`, backgroundColor: completeColor }}
                />
              </div>
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-3">
              {[
                { label: "负责人", value: record?.owner ?? "—" },
                { label: "文件大小", value: record?.size ?? "—" },
                { label: "更新时间", value: record?.createdAt ?? "—" },
                { label: "周期", value: record?.period ?? selected.desc },
              ].map((field) => (
                <div key={field.label} className="rounded-xl bg-[#faf8f5] px-4 py-3">
                  <dt className="text-xs text-gray-400">{field.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-gray-800">{field.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Distribution + history */}
        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl shadow-black/[0.04] p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-0.5">报告状态分布</h2>
            <p className="text-xs text-gray-400 mb-5">共 {REPORTS.length} 份报告</p>
            <div className="space-y-4">
              {distribution.map((item) => (
                <div key={item.status}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-gray-600">{item.status}</span>
                    <span className="font-medium text-gray-800">
                      {item.count} 份 / {item.pct}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${item.pct}%`, backgroundColor: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 bg-white rounded-2xl shadow-xl shadow-black/[0.04] p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-0.5">最近生成</h2>
            <p className="text-xs text-gray-400 mb-5">按时间排序的报告记录</p>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-3 px-3 text-xs font-medium text-gray-400 uppercase tracking-wider">报告</th>
                    <th className="text-left py-3 px-3 text-xs font-medium text-gray-400 uppercase tracking-wider hidden md:table-cell">周期</th>
                    <th className="text-left py-3 px-3 text-xs font-medium text-gray-400 uppercase tracking-wider hidden lg:table-cell">负责人</th>
                    <th className="text-left py-3 px-3 text-xs font-medium text-gray-400 uppercase tracking-wider">时间</th>
                    <th className="text-left py-3 px-3 text-xs font-medium text-gray-400 uppercase tracking-wider">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {REPORT_HISTORY.map((row) => (
                    <tr key={row.title} className="border-b border-gray-50 hover:bg-[#faf8f5] transition-colors">
                      <td className="py-4 px-3">
                        <div className="text-sm font-medium text-gray-800">{row.title}</div>
                        <div className="text-xs text-gray-400">{row.size}</div>
                      </td>
                      <td className="py-4 px-3 text-sm text-gray-500 hidden md:table-cell">{row.period}</td>
                      <td className="py-4 px-3 text-sm text-gray-500 hidden lg:table-cell">{row.owner}</td>
                      <td className="py-4 px-3 text-sm text-gray-400">{row.createdAt}</td>
                      <td className="py-4 px-3">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600">
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: REPORT_STATUS_COLORS[row.status] ?? "#9ca3af" }}
                          />
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </TemplateChrome>
  );
}

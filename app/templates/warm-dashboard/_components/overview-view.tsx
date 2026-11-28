"use client";

import { TrendingDown, TrendingUp } from "lucide-react";
import { useState, type FormEvent } from "react";

import {
  CHART_DATA_BY_RANGE,
  CHART_LABELS_BY_RANGE,
  DATE_RANGE_OPTIONS,
  DASHBOARD_STATS,
  PROJECTS,
  RECENT_ACTIVITY,
  projectStatusBadge,
  type DateRange,
  type ProjectItem,
} from "../_data";

export function OverviewView() {
  const [dateRange, setDateRange] = useState<DateRange>("90d");
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [projects, setProjects] = useState<ProjectItem[]>(PROJECTS);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectOwner, setProjectOwner] = useState("");

  const chartData = CHART_DATA_BY_RANGE[dateRange];
  const chartLabels = CHART_LABELS_BY_RANGE[dateRange];
  const maxValue = Math.max(...chartData);

  function handleCreateProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = projectName.trim();
    if (!name) return;
    const owner = projectOwner.trim() || "未分配";
    setProjects((current) => [
      { name, owner, status: "计划中", progress: 0, statusColor: "bg-[#c17767]" },
      ...current,
    ]);
    setProjectName("");
    setProjectOwner("");
    setShowProjectForm(false);
  }

  return (
    <>
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {DASHBOARD_STATS.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl shadow-xl shadow-black/[0.04] p-6 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-400">{stat.label}</span>
              <div className={`w-9 h-9 ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon className="w-4 h-4 text-white" aria-hidden="true" />
              </div>
            </div>
            <div className="text-2xl font-semibold text-gray-800 mb-1">{stat.value}</div>
            <div className="flex items-center gap-1">
              {stat.positive ? (
                <TrendingUp className="w-3.5 h-3.5 text-[#4a9d9a]" aria-hidden="true" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5 text-[#c17767]" aria-hidden="true" />
              )}
              <span className={`text-xs font-medium ${stat.positive ? "text-[#4a9d9a]" : "text-[#c17767]"}`}>
                {stat.change} 较上月
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Bar Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl shadow-black/[0.04] p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">月度趋势</h2>
              <p className="text-xs text-gray-400 mt-0.5">用户增长数据</p>
            </div>
            <div className="flex items-center gap-1 bg-[#faf8f5] rounded-xl p-1">
              {DATE_RANGE_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setDateRange(option.value)}
                  aria-pressed={dateRange === option.value}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${
                    dateRange === option.value
                      ? "bg-[#4a9d9a] text-white shadow-md shadow-[#4a9d9a]/20"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Chart */}
          <div className="relative">
            <div className="flex items-stretch gap-1.5 h-52">
              {chartData.map((value, i) => {
                const isHovered = hoveredBar === i;
                const heightPct = (value / maxValue) * 100;
                return (
                  <div
                    key={i}
                    className="flex-1 flex flex-col items-center gap-1.5 group cursor-pointer"
                    onMouseEnter={() => setHoveredBar(i)}
                    onMouseLeave={() => setHoveredBar(null)}
                  >
                    <div className="w-full relative flex-1">
                      {/* Tooltip */}
                      {isHovered && (
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-10 bg-gray-800 text-white text-xs font-medium px-2.5 py-1.5 rounded-lg whitespace-nowrap shadow-xl pointer-events-none">
                          {value}
                          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-800" />
                        </div>
                      )}
                      <div className="absolute bottom-0 w-full" style={{ height: `${heightPct}%` }}>
                        <div
                          className={`w-full h-full rounded-t-md transition-all duration-200 ${
                            isHovered ? "bg-[#e8b86d]" : "bg-[#4a9d9a]/70 group-hover:bg-[#4a9d9a]"
                          }`}
                        />
                      </div>
                    </div>
                    {dateRange !== "30d" && (
                      <span className="text-[10px] text-gray-400 shrink-0">{chartLabels[i]}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-xl shadow-black/[0.04] p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-0.5">最近动态</h2>
          <p className="text-xs text-gray-400 mb-5">团队活动记录</p>
          <div className="space-y-4">
            {RECENT_ACTIVITY.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div
                  className={`w-9 h-9 rounded-xl ${item.color} flex items-center justify-center text-sm font-semibold text-white shrink-0`}
                >
                  {item.avatar}
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-800">
                    <span className="font-medium">{item.user}</span>{" "}
                    <span className="text-gray-500">{item.action}</span>
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Projects table */}
      <div className="mt-6 bg-white rounded-2xl shadow-xl shadow-black/[0.04] p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">项目列表</h2>
            <p className="text-xs text-gray-400 mt-0.5">所有活跃项目</p>
          </div>
          <button
            type="button"
            onClick={() => setShowProjectForm((open) => !open)}
            aria-expanded={showProjectForm}
            className="px-5 py-2.5 bg-[#4a9d9a] text-white text-sm font-medium rounded-xl shadow-lg shadow-[#4a9d9a]/25 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
          >
            新建项目
          </button>
        </div>

        {showProjectForm && (
          <form
            onSubmit={handleCreateProject}
            className="mb-5 grid gap-3 sm:grid-cols-[1fr_1fr_auto] bg-[#faf8f5] border border-gray-100 rounded-2xl p-4"
          >
            <input
              type="text"
              value={projectName}
              onChange={(event) => setProjectName(event.target.value)}
              placeholder="项目名称"
              aria-label="项目名称"
              className="px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4a9d9a]/30 focus:border-[#4a9d9a] transition-all"
            />
            <input
              type="text"
              value={projectOwner}
              onChange={(event) => setProjectOwner(event.target.value)}
              placeholder="负责人"
              aria-label="负责人"
              className="px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4a9d9a]/30 focus:border-[#4a9d9a] transition-all"
            />
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="px-4 py-2.5 bg-[#4a9d9a] text-white text-sm font-medium rounded-xl shadow-lg shadow-[#4a9d9a]/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
              >
                创建
              </button>
              <button
                type="button"
                onClick={() => setShowProjectForm(false)}
                className="px-4 py-2.5 bg-white border border-gray-200 text-gray-500 text-sm font-medium rounded-xl hover:text-gray-700 transition-colors"
              >
                取消
              </button>
            </div>
          </form>
        )}

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider">项目名称</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider">负责人</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider">状态</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider">进度</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((row, index) => (
                <tr key={`${row.name}-${index}`} className="border-b border-gray-50 hover:bg-[#faf8f5] transition-colors">
                  <td className="py-4 px-4 text-sm font-medium text-gray-800">{row.name}</td>
                  <td className="py-4 px-4 text-sm text-gray-500">{row.owner}</td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-lg ${projectStatusBadge(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${row.statusColor} rounded-full transition-all duration-500`}
                          style={{ width: `${row.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-400 w-8 shrink-0">{row.progress}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

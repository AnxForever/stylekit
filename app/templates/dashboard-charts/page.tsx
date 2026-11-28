"use client";

import { useState } from "react";

import {
  BarChartPanel,
  ContributorTable,
  DateRangePicker,
  StatCards,
  TrendPanel,
} from "./_components/dashboard-blocks";
import { TemplateChrome } from "./_components/template-chrome";
import {
  barDataByRange,
  DATE_RANGE_LABELS,
  lineDataByRange,
  statsByRange,
  TABLE_ROWS,
  type DateRange,
} from "./_data";

export default function DashboardChartsHomePage() {
  const [dateRange, setDateRange] = useState<DateRange>("30d");

  const stats = statsByRange[dateRange];
  const barData = barDataByRange[dateRange];
  const lineData = lineDataByRange[dateRange];

  return (
    <TemplateChrome active="dashboard">
      {/* ---------------------------------------------------------------- */}
      {/* Date range filter                                                 */}
      {/* ---------------------------------------------------------------- */}
      <DateRangePicker dateRange={dateRange} onChange={setDateRange} />

      {/* ---------------------------------------------------------------- */}
      {/* Stat cards                                                        */}
      {/* ---------------------------------------------------------------- */}
      <StatCards stats={stats} />

      {/* ---------------------------------------------------------------- */}
      {/* Charts row                                                        */}
      {/* ---------------------------------------------------------------- */}
      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <BarChartPanel
            data={barData}
            title="Revenue Breakdown"
            subtitle={DATE_RANGE_LABELS[dateRange]}
            badge="Bar"
          />
        </div>

        <div className="lg:col-span-2">
          <TrendPanel
            data={lineData}
            title="User Growth Trend"
            subtitle={DATE_RANGE_LABELS[dateRange]}
            gradientId="areaGradHome"
          />
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Sortable data table                                               */}
      {/* ---------------------------------------------------------------- */}
      <ContributorTable rows={TABLE_ROWS} />
    </TemplateChrome>
  );
}

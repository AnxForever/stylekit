"use client";

import { useMemo, useState } from "react";
import { DollarSign, Search, TrendingUp, Users, X } from "lucide-react";

import { ContributorTable } from "../_components/dashboard-blocks";
import { TemplateChrome } from "../_components/template-chrome";
import { TABLE_ROWS } from "../_data";

export default function DashboardChartsUsersPage() {
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) {
      return TABLE_ROWS;
    }
    return TABLE_ROWS.filter((row) =>
      [row.id, row.user, row.region, row.status].some((value) =>
        value.toLowerCase().includes(needle),
      ),
    );
  }, [query]);

  const totals = useMemo(() => {
    const revenue = TABLE_ROWS.reduce((sum, row) => sum + row.revenue, 0);
    const conversion =
      TABLE_ROWS.reduce((sum, row) => sum + row.conversion, 0) / TABLE_ROWS.length;
    return {
      revenue,
      conversion: conversion.toFixed(1),
      active: TABLE_ROWS.filter((row) => row.status === "Active").length,
      pending: TABLE_ROWS.filter((row) => row.status === "Pending").length,
    };
  }, []);

  return (
    <TemplateChrome active="users">
      {/* ------------------------------------------------------------------ */}
      {/* Directory summary                                                   */}
      {/* ------------------------------------------------------------------ */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
              Tracked Revenue
            </span>
            <div className="w-8 h-8 rounded-lg bg-blue-600/15 border border-blue-600/30 flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-blue-400" aria-hidden="true" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-100">¥{totals.revenue.toLocaleString()}</p>
          <p className="mt-1 text-xs text-gray-500">Across {TABLE_ROWS.length} contributors</p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
              Active Contributors
            </span>
            <div className="w-8 h-8 rounded-lg bg-blue-600/15 border border-blue-600/30 flex items-center justify-center">
              <Users className="w-4 h-4 text-blue-400" aria-hidden="true" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-100">{totals.active}</p>
          <p className="mt-1 text-xs text-gray-500">
            {totals.pending} pending review
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
              Avg. Conversion
            </span>
            <div className="w-8 h-8 rounded-lg bg-blue-600/15 border border-blue-600/30 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-blue-400" aria-hidden="true" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-100">{totals.conversion}%</p>
          <p className="mt-1 text-xs text-gray-500">Compared across all regions</p>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Local search                                                        */}
      {/* ------------------------------------------------------------------ */}
      <div className="relative max-w-md">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500"
          aria-hidden="true"
        />
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search contributors..."
          aria-label="Search contributors"
          className="w-full pl-9 pr-9 py-2 bg-gray-900 border border-gray-700 rounded-lg text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-blue-600 transition-colors"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-gray-500 hover:text-gray-300 hover:bg-gray-800 transition-colors"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <ContributorTable
        rows={rows}
        title="Contributor directory"
        subtitle="Search by name, ID, region, or status"
      />
    </TemplateChrome>
  );
}

"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Database, RefreshCw, Rows3, Search, X } from "lucide-react";
import Link from "next/link";

import { TemplateChrome } from "../_components/template-chrome";
import {
  ANALYTICS_ROUTES,
  PAGE_SUMMARIES,
  libraryDatasets,
} from "../_data";

const NUMBER = new Intl.NumberFormat("en-US");

export default function ShadcnAnalyticsDataLibraryPage() {
  const [query, setQuery] = useState("");

  const normalized = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    if (!normalized) {
      return libraryDatasets;
    }
    return libraryDatasets.filter((dataset) =>
      [dataset.name, dataset.source, dataset.owner, dataset.format, dataset.description, ...dataset.tags]
        .join(" ")
        .toLowerCase()
        .includes(normalized),
    );
  }, [normalized]);

  const totalRows = libraryDatasets.reduce((sum, dataset) => sum + dataset.rows, 0);
  const owners = new Set(libraryDatasets.map((dataset) => dataset.owner));

  return (
    <TemplateChrome active="data-library">
      <div className="flex flex-col gap-4 px-4 py-4 md:gap-6 md:py-6 lg:px-6">
        <div>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Data Library</h2>
          <p className="mt-1 max-w-xl text-sm text-zinc-500 dark:text-zinc-400">{PAGE_SUMMARIES["data-library"]}</p>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5">
            <p className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <Database className="w-4 h-4" />
              Datasets
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{libraryDatasets.length}</p>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Across {owners.size} owners and five formats</p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5">
            <p className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <Rows3 className="w-4 h-4" />
              Total rows
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{NUMBER.format(totalRows)}</p>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Including event-level telemetry tables</p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5">
            <p className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <RefreshCw className="w-4 h-4" />
              Freshest source
            </p>
            <p className="mt-1 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">12 min</p>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Product usage telemetry, refreshed continuously</p>
          </div>
        </div>

        {/* Search */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search datasets, sources, owners, tags"
              aria-label="Search datasets"
              className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-9 pr-9 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-500"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear dataset search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
          <p className="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
            {filtered.length} of {libraryDatasets.length} datasets
          </p>
        </div>

        {/* Table */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <caption className="sr-only">Datasets with source, row count, freshness, and owner</caption>
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800">
                  <th scope="col" className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">Dataset</th>
                  <th scope="col" className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">Source</th>
                  <th scope="col" className="px-4 py-3 text-right font-medium text-zinc-500 dark:text-zinc-400">Rows</th>
                  <th scope="col" className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">Freshness</th>
                  <th scope="col" className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">Owner</th>
                  <th scope="col" className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">Format</th>
                  <th scope="col" className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
                    <span className="sr-only">Open</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((dataset) => (
                  <tr
                    key={dataset.id}
                    className="border-b border-zinc-100 last:border-0 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800/50"
                  >
                    <td className="px-4 py-3">
                      <p className="font-medium text-zinc-900 dark:text-zinc-100">{dataset.name}</p>
                      <p className="mt-0.5 max-w-md text-xs text-zinc-500 dark:text-zinc-400">{dataset.description}</p>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {dataset.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-zinc-200 px-1.5 py-0.5 text-[10px] text-zinc-500 dark:border-zinc-700 dark:text-zinc-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-zinc-700 dark:text-zinc-300">{dataset.source}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-zinc-700 dark:text-zinc-300">
                      {NUMBER.format(dataset.rows)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-zinc-600 dark:text-zinc-400">{dataset.freshness}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-zinc-700 dark:text-zinc-300">{dataset.owner}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex whitespace-nowrap rounded-full border border-zinc-200 px-2 py-0.5 text-xs text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
                        {dataset.format}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={ANALYTICS_ROUTES.reports}
                        aria-label={`Open reports generated from ${dataset.name}`}
                        className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300"
                      >
                        Reports
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-2 px-6 py-12 text-center">
              <Search className="h-6 w-6 text-zinc-400" />
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">No datasets match “{query.trim()}”</p>
              <p className="max-w-sm text-xs text-zinc-500 dark:text-zinc-400">
                Try a shorter term, an owner name, or one of the tags shown in the table.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-2 rounded-md border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                Clear search
              </button>
            </div>
          ) : null}

          <div className="border-t border-zinc-200 px-4 py-3 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
            Freshness reflects the last successful load. Search runs locally over the dataset metadata.
          </div>
        </div>
      </div>
    </TemplateChrome>
  );
}

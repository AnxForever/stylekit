"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Database, FileText, Folder, LayoutGrid, Search, X } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  ANALYTICS_ROUTES,
  PAGE_SUMMARIES,
  libraryDatasets,
  navDocuments,
  navMain,
  navSecondary,
  projectRows,
  tableData,
  type AnalyticsNavItem,
} from "../_data";

type SearchKind = "Page" | "Document" | "Project" | "Dataset";

interface SearchEntry {
  id: string;
  kind: SearchKind;
  label: string;
  description: string;
  href: string;
  keywords: string;
}

const KIND_STYLE: Record<SearchKind, string> = {
  Page: "border-zinc-900 text-zinc-900 dark:border-zinc-100 dark:text-zinc-100",
  Document: "border-zinc-200 text-zinc-600 dark:border-zinc-700 dark:text-zinc-400",
  Project: "border-zinc-200 text-zinc-600 dark:border-zinc-700 dark:text-zinc-400",
  Dataset: "border-zinc-200 text-zinc-600 dark:border-zinc-700 dark:text-zinc-400",
};

const KIND_ICON: Record<SearchKind, typeof FileText> = {
  Page: LayoutGrid,
  Document: FileText,
  Project: Folder,
  Dataset: Database,
};

const NUMBER = new Intl.NumberFormat("en-US");

function toEntries(items: AnalyticsNavItem[]): SearchEntry[] {
  return items.map((item) => ({
    id: `page-${item.key}`,
    kind: "Page",
    label: item.label,
    description: PAGE_SUMMARIES[item.key],
    href: item.href,
    keywords: `${item.label} ${item.key} ${PAGE_SUMMARIES[item.key]}`.toLowerCase(),
  }));
}

export default function ShadcnAnalyticsSearchPage() {
  const [query, setQuery] = useState("");

  const index = useMemo<SearchEntry[]>(() => {
    const pages = toEntries([...navMain, ...navDocuments, ...navSecondary]);

    const documents: SearchEntry[] = tableData.map((row) => ({
      id: `document-${row.id}`,
      kind: "Document",
      label: row.header,
      description: `${row.type} / ${row.status} / reviewer ${row.reviewer} / target ${row.target} of ${row.limit}`,
      href: ANALYTICS_ROUTES.reports,
      keywords: `${row.header} ${row.type} ${row.status} ${row.reviewer} ${row.target} ${row.limit}`.toLowerCase(),
    }));

    const projects: SearchEntry[] = projectRows.map((project) => ({
      id: `project-${project.id}`,
      kind: "Project",
      label: project.name,
      description: `${project.status} / owner ${project.owner} / ${project.progress}% complete / due ${project.due}`,
      href: ANALYTICS_ROUTES.projects,
      keywords: `${project.name} ${project.owner} ${project.status} ${project.summary}`.toLowerCase(),
    }));

    const datasets: SearchEntry[] = libraryDatasets.map((dataset) => ({
      id: `dataset-${dataset.id}`,
      kind: "Dataset",
      label: dataset.name,
      description: `${dataset.format} / ${dataset.source} / ${NUMBER.format(dataset.rows)} rows / ${dataset.freshness}`,
      href: ANALYTICS_ROUTES["data-library"],
      keywords: `${dataset.name} ${dataset.source} ${dataset.owner} ${dataset.format} ${dataset.tags.join(" ")} ${dataset.description}`.toLowerCase(),
    }));

    return [...pages, ...documents, ...projects, ...datasets];
  }, []);

  const normalized = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!normalized) {
      return [];
    }
    return index.filter((entry) => entry.keywords.includes(normalized));
  }, [index, normalized]);

  const pageEntries = useMemo(() => index.filter((entry) => entry.kind === "Page"), [index]);

  return (
    <TemplateChrome active="search">
      <div className="flex flex-col gap-4 px-4 py-4 md:gap-6 md:py-6 lg:px-6">
        <div>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Search</h2>
          <p className="mt-1 max-w-xl text-sm text-zinc-500 dark:text-zinc-400">{PAGE_SUMMARIES.search}</p>
        </div>

        <div className="relative w-full max-w-xl">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pages, documents, projects, and datasets"
            aria-label="Search the workspace"
            className="w-full rounded-lg border border-zinc-200 bg-white py-2.5 pl-9 pr-9 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-500"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>

        <p role="status" aria-live="polite" className="text-xs text-zinc-500 dark:text-zinc-400">
          {normalized
            ? `${results.length} ${results.length === 1 ? "match" : "matches"} for “${query.trim()}” across ${index.length} records`
            : `${index.length} records indexed: ${pageEntries.length} pages, ${tableData.length} documents, ${projectRows.length} projects, ${libraryDatasets.length} datasets`}
        </p>

        {normalized ? (
          results.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {results.map((entry) => {
                const Icon = KIND_ICON[entry.kind];
                return (
                  <li key={entry.id}>
                    <Link
                      href={entry.href}
                      className="group flex items-start gap-3 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800/50"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{entry.label}</span>
                          <span className={`rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wider ${KIND_STYLE[entry.kind]}`}>
                            {entry.kind}
                          </span>
                        </span>
                        <span className="mt-1 block text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                          {entry.description}
                        </span>
                      </span>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-zinc-300 px-6 py-14 text-center dark:border-zinc-700">
              <Search className="h-6 w-6 text-zinc-400" />
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">No records match “{query.trim()}”</p>
              <p className="max-w-sm text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                Try an owner name, a dataset source, a document type, or a shorter module name.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-2 rounded-md border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                Clear search
              </button>
            </div>
          )
        ) : (
          <div className="flex flex-col gap-4">
            <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm p-5">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Jump to a page</h3>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Every module in this workspace, including the ones in the sidebar.</p>
              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
                {pageEntries.map((entry) => (
                  <li key={entry.id}>
                    <Link
                      href={entry.href}
                      className="flex items-start justify-between gap-2 rounded-lg border border-zinc-200 p-3 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800/50"
                    >
                      <span>
                        <span className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">{entry.label}</span>
                        <span className="mt-0.5 block text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                          {entry.description}
                        </span>
                      </span>
                      <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-5">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">What is indexed</h3>
              <p className="mt-2 max-w-2xl text-xs leading-6 text-zinc-500 dark:text-zinc-400">
                Pages come from the sidebar, documents from the dashboard table, projects from the project list, and
                datasets from the data library. Filtering runs locally in the browser and updates as you type.
              </p>
            </section>
          </div>
        )}
      </div>
    </TemplateChrome>
  );
}

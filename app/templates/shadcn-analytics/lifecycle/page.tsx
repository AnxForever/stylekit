"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, CircleDashed, FileClock, Inbox } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  ANALYTICS_ROUTES,
  PAGE_SUMMARIES,
  lifecycleDocuments,
  lifecycleStages,
  type LifecycleStageName,
} from "../_data";

const STAGE_BAR: Record<LifecycleStageName, string> = {
  Draft: "bg-zinc-300 dark:bg-zinc-700",
  Review: "bg-zinc-500 dark:bg-zinc-500",
  Approved: "bg-zinc-900 dark:bg-zinc-100",
  Archived: "bg-zinc-400 dark:bg-zinc-600",
};

const STAGE_ICON: Record<LifecycleStageName, typeof FileClock> = {
  Draft: FileClock,
  Review: Inbox,
  Approved: CheckCircle2,
  Archived: CircleDashed,
};

type StageFilter = LifecycleStageName | "All";

export default function ShadcnAnalyticsLifecyclePage() {
  const [filter, setFilter] = useState<StageFilter>("All");

  const totalTracked = lifecycleDocuments.length;
  const totalWorkspace = lifecycleStages.reduce((sum, stage) => sum + stage.count, 0);
  const approvedCount = lifecycleDocuments.filter((doc) => doc.stage === "Approved").length;
  const reviewCount = lifecycleDocuments.filter((doc) => doc.stage === "Review").length;

  const visibleStages =
    filter === "All" ? lifecycleStages : lifecycleStages.filter((stage) => stage.stage === filter);

  return (
    <TemplateChrome active="lifecycle">
      <div className="flex flex-col gap-4 px-4 py-4 md:gap-6 md:py-6 lg:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Lifecycle stages</h2>
            <p className="mt-1 max-w-xl text-sm text-zinc-500 dark:text-zinc-400">{PAGE_SUMMARIES.lifecycle}</p>
          </div>
          <Link
            href={ANALYTICS_ROUTES.reports}
            className="inline-flex items-center gap-2 rounded-md border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Open reports
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Documents in this view</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{totalTracked}</p>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Across four lifecycle stages</p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Workspace total</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{totalWorkspace}</p>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{approvedCount} approved / {reviewCount} in review here</p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Approval share</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
              {Math.round((approvedCount / totalTracked) * 100)}%
            </p>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Of the documents listed below</p>
          </div>
        </div>

        {/* Pipeline */}
        <section className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Stage pipeline</h3>
            <span className="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">{totalWorkspace} documents in flight</span>
          </div>
          <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800" aria-hidden="true">
            {lifecycleStages.map((stage) => (
              <div
                key={stage.stage}
                className={STAGE_BAR[stage.stage]}
                style={{ width: `${(stage.count / totalWorkspace) * 100}%` }}
              />
            ))}
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {lifecycleStages.map((stage) => (
              <div key={stage.stage} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3">
                <dt className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${STAGE_BAR[stage.stage]}`} />
                  {stage.stage}
                </dt>
                <dd className="mt-1 text-lg font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                  {stage.count}
                  <span className="ml-1 text-xs font-normal text-zinc-500 dark:text-zinc-400">
                    {((stage.count / totalWorkspace) * 100).toFixed(0)}%
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Filter */}
        <div
          role="group"
          aria-label="Filter by lifecycle stage"
          className="flex flex-wrap items-center gap-1 self-start rounded-lg border border-zinc-200 p-0.5 dark:border-zinc-700"
        >
          <button
            type="button"
            onClick={() => setFilter("All")}
            aria-pressed={filter === "All"}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              filter === "All"
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            All stages
          </button>
          {lifecycleStages.map((stage) => (
            <button
              key={stage.stage}
              type="button"
              onClick={() => setFilter(stage.stage)}
              aria-pressed={filter === stage.stage}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                filter === stage.stage
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              {stage.stage}
            </button>
          ))}
        </div>

        {/* Stage groups */}
        <div className="flex flex-col gap-4">
          {visibleStages.map((stage) => {
            const documents = lifecycleDocuments.filter((doc) => doc.stage === stage.stage);
            const Icon = STAGE_ICON[stage.stage];
            return (
              <section
                key={stage.stage}
                aria-labelledby={`stage-${stage.stage}`}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-200 p-5 dark:border-zinc-800">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 id={`stage-${stage.stage}`} className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                        {stage.stage}
                      </h3>
                      <p className="mt-0.5 max-w-xl text-sm text-zinc-500 dark:text-zinc-400">{stage.description}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 px-2.5 py-0.5 text-xs tabular-nums text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
                    {stage.count} in stage / {documents.length} shown
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2 xl:grid-cols-3">
                  {documents.map((doc) => (
                    <article
                      key={doc.id}
                      className="flex flex-col rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{doc.header}</h4>
                        <span className="shrink-0 rounded-full border border-zinc-200 px-2 py-0.5 text-[10px] uppercase tracking-wider text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
                          {doc.type}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{doc.workflow}</p>
                      <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <dt className="text-zinc-500 dark:text-zinc-400">Owner</dt>
                          <dd className="mt-0.5 truncate text-zinc-700 dark:text-zinc-300">{doc.owner}</dd>
                        </div>
                        <div>
                          <dt className="text-zinc-500 dark:text-zinc-400">Updated</dt>
                          <dd className="mt-0.5 text-zinc-700 dark:text-zinc-300">{doc.updated}</dd>
                        </div>
                      </dl>
                      <Link
                        href={ANALYTICS_ROUTES.reports}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300"
                      >
                        View linked report
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </TemplateChrome>
  );
}

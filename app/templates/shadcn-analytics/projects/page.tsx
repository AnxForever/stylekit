"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarClock, Folder, Wallet } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  ANALYTICS_ROUTES,
  PAGE_SUMMARIES,
  lifecycleDocuments,
  projectRows,
  type ProjectStatus,
} from "../_data";

const STATUS_STYLE: Record<ProjectStatus, string> = {
  "On track": "border-emerald-200 text-emerald-700 dark:border-emerald-800 dark:text-emerald-400",
  "At risk": "border-red-200 text-red-700 dark:border-red-800 dark:text-red-400",
  "In review": "border-zinc-200 text-zinc-600 dark:border-zinc-700 dark:text-zinc-400",
  Complete: "border-zinc-900 text-zinc-900 dark:border-zinc-100 dark:text-zinc-100",
};

const STATUS_ORDER: ProjectStatus[] = ["On track", "In review", "At risk", "Complete"];

const BUDGET = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

type StatusFilter = ProjectStatus | "All";

export default function ShadcnAnalyticsProjectsPage() {
  const [filter, setFilter] = useState<StatusFilter>("All");

  const visible = filter === "All" ? projectRows : projectRows.filter((project) => project.status === filter);
  const active = projectRows.filter((project) => project.status !== "Complete");
  const totalBudget = projectRows.reduce((sum, project) => sum + project.budget, 0);
  const totalSpent = projectRows.reduce((sum, project) => sum + project.spent, 0);
  const averageProgress = Math.round(
    projectRows.reduce((sum, project) => sum + project.progress, 0) / projectRows.length,
  );

  return (
    <TemplateChrome active="projects">
      <div className="flex flex-col gap-4 px-4 py-4 md:gap-6 md:py-6 lg:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Projects</h2>
            <p className="mt-1 max-w-xl text-sm text-zinc-500 dark:text-zinc-400">{PAGE_SUMMARIES.projects}</p>
          </div>
          <Link
            href={ANALYTICS_ROUTES.team}
            className="inline-flex items-center gap-2 rounded-md border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Review owners
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5">
            <p className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <Folder className="w-4 h-4" />
              Active projects
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{active.length}</p>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{projectRows.length - active.length} complete this quarter</p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5">
            <p className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <Wallet className="w-4 h-4" />
              Portfolio budget
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{BUDGET.format(totalBudget)}</p>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{BUDGET.format(totalSpent)} committed so far</p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5">
            <p className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <CalendarClock className="w-4 h-4" />
              Average progress
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{averageProgress}%</p>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Across all tracked projects</p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Budget headroom</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
              {BUDGET.format(totalBudget - totalSpent)}
            </p>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
              {projectRows.filter((project) => project.status === "At risk").length} project flagged at risk
            </p>
          </div>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filter projects by status"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 p-0.5 dark:border-zinc-700"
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
              All projects
            </button>
            {STATUS_ORDER.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setFilter(status)}
                aria-pressed={filter === status}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  filter === status
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
          <p className="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
            {visible.length} of {projectRows.length} projects
          </p>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {visible.map((project) => {
            const budgetUse = Math.round((project.spent / project.budget) * 100);
            const linkedDocuments = project.documents.flatMap((id) => {
              const item = lifecycleDocuments.find((entry) => entry.id === id);
              return item ? [item] : [];
            });
            return (
              <article
                key={project.id}
                className="flex flex-col rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold text-zinc-900 dark:text-zinc-100">{project.name}</h3>
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">Owner {project.owner}</p>
                  </div>
                  <span className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-xs ${STATUS_STYLE[project.status]}`}>
                    {project.status}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{project.summary}</p>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                    <span>Progress</span>
                    <span className="tabular-nums text-zinc-700 dark:text-zinc-300">{project.progress}%</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                    <div
                      className={`h-full rounded-full ${
                        project.status === "At risk" ? "bg-red-500 dark:bg-red-400" : "bg-zinc-900 dark:bg-zinc-100"
                      }`}
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-zinc-200 pt-4 text-sm dark:border-zinc-800 sm:grid-cols-4">
                  <div>
                    <dt className="text-xs text-zinc-500 dark:text-zinc-400">Budget</dt>
                    <dd className="mt-0.5 tabular-nums text-zinc-900 dark:text-zinc-100">{BUDGET.format(project.budget)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-500 dark:text-zinc-400">Spent</dt>
                    <dd className="mt-0.5 tabular-nums text-zinc-900 dark:text-zinc-100">{BUDGET.format(project.spent)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-500 dark:text-zinc-400">Budget use</dt>
                    <dd className="mt-0.5 tabular-nums text-zinc-900 dark:text-zinc-100">{budgetUse}%</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-zinc-500 dark:text-zinc-400">Due</dt>
                    <dd className="mt-0.5 text-zinc-900 dark:text-zinc-100">{project.due}</dd>
                  </div>
                </dl>

                <p className="mt-3 text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                  Documents: {linkedDocuments.map((item) => item.header).join(", ")}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    {project.documents.length} linked {project.documents.length === 1 ? "document" : "documents"}
                  </span>
                  <Link
                    href={ANALYTICS_ROUTES.reports}
                    className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300"
                  >
                    Open report package
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </TemplateChrome>
  );
}

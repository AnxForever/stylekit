import Link from "next/link";
import { ArrowRight, Calendar, Folder, TrendingUp, Users2 } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import { KOKONUT_META, KOKONUT_PROJECTS, KOKONUT_PROJECT_STATUS, KOKONUT_ROUTES } from "../_data";

const TOTAL_BUDGET = "$845K";
const AVERAGE_SPENT = Math.round(
  KOKONUT_PROJECTS.reduce((sum, project) => sum + project.spent, 0) / KOKONUT_PROJECTS.length,
);
const AT_RISK = KOKONUT_PROJECTS.filter((project) => project.status === "at-risk").length;

export default function KokonutProjectsPage() {
  const stats = [
    { label: "Active projects", value: KOKONUT_PROJECTS.length.toString(), icon: Folder },
    { label: "Allocated budget", value: TOTAL_BUDGET, icon: TrendingUp },
    { label: "Average utilization", value: `${AVERAGE_SPENT}%`, icon: Users2 },
    { label: "Needs attention", value: AT_RISK.toString(), icon: Calendar },
  ];

  return (
    <TemplateChrome active="projects">
      <div className="space-y-6">
        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{KOKONUT_META.projects.label}</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{KOKONUT_META.projects.summary}</p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{item.label}</p>
                <item.icon className="w-4 h-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
              </div>
              <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{item.value}</p>
            </div>
          ))}
        </section>

        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Budget Utilisation</h3>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Spend against the approved envelope for every active project.
              </p>
            </div>
            <Link
              href={KOKONUT_ROUTES.transactions}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              Inspect transactions
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {KOKONUT_PROJECTS.map((project) => {
              const status = KOKONUT_PROJECT_STATUS[project.status];
              return (
                <div
                  key={project.id}
                  className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{project.name}</p>
                      <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                        {project.team} / {project.owner}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${status.bg} ${status.className}`}
                    >
                      {status.label}
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">{project.summary}</p>
                  <div className="mt-4 flex items-center justify-between text-xs">
                    <span className="text-zinc-500 dark:text-zinc-400">Budget {project.budget}</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">{project.spent}% utilized</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-zinc-900 dark:bg-zinc-100"
                      style={{ width: `${project.spent}%` }}
                    />
                  </div>
                  <div className="mt-3 flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Target delivery {project.due}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Portfolio Notes</h3>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-zinc-600 dark:text-zinc-400">
            <p>
              The ERP Migration is the largest envelope and is tracking ahead of the original reconciliation
              milestone.
            </p>
            <p>
              Risk Dashboard is flagged at risk after two scope additions; the team is reviewing the contingency
              reserve.
            </p>
            <p>
              Vendor Portal remains early but on track, with supplier onboarding scheduled for the next sprint.
            </p>
          </div>
        </section>
      </div>
    </TemplateChrome>
  );
}

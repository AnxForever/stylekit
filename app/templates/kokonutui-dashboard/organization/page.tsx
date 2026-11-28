import Link from "next/link";
import { ArrowRight, Building2, TrendingUp, Users2, Wallet } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  KOKONUT_ACCESS_BADGE,
  KOKONUT_DEPARTMENTS,
  KOKONUT_MEMBERS,
  KOKONUT_META,
  KOKONUT_ORG_TOTALS,
  KOKONUT_ROUTES,
} from "../_data";

const WORKSPACE_OWNER = KOKONUT_MEMBERS.find((member) => member.access === "Owner") ?? KOKONUT_MEMBERS[0];

export default function KokonutOrganizationPage() {
  const totals = [
    { label: "Departments", value: KOKONUT_ORG_TOTALS.departments.toString(), icon: Building2 },
    { label: "People", value: KOKONUT_ORG_TOTALS.members.toString(), icon: Users2 },
    { label: "Allocated budget", value: KOKONUT_ORG_TOTALS.budget, icon: Wallet },
    { label: "Utilisation", value: `${KOKONUT_ORG_TOTALS.utilization}%`, icon: TrendingUp },
  ];

  return (
    <TemplateChrome active="organization">
      <div className="space-y-6">
        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{KOKONUT_META.organization.label}</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{KOKONUT_META.organization.summary}</p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {totals.map((item) => (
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
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Department Ownership</h3>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Each department owns its own budget envelope and approval chain.
              </p>
            </div>
            <Link
              href={KOKONUT_ROUTES.members}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              Browse directory
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {KOKONUT_DEPARTMENTS.map((team) => (
              <div key={team.id} className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800">
                      <Building2 className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
                    </div>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{team.name}</p>
                  </div>
                  <span className="rounded-full bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
                    {team.members} people
                  </span>
                </div>
                <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Lead: {team.owner}</p>
                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{team.focus}</p>
                <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                  <span>Budget {team.budget}</span>
                  <span>{team.spend}% utilized</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-zinc-900 dark:bg-zinc-100"
                    style={{ width: `${team.spend}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6">
          <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Budget Split</h3>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Share of the {KOKONUT_ORG_TOTALS.budget} annual envelope by department.
            </p>
            <ul className="mt-4 space-y-3">
              {KOKONUT_DEPARTMENTS.map((team) => (
                <li key={team.id}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">{team.name}</span>
                    <span className="text-zinc-600 dark:text-zinc-400">
                      {team.budget} / {team.share}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-zinc-900 dark:bg-zinc-100"
                      style={{ width: `${team.share}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Reporting Structure</h3>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              The workspace owner sits above every department lead and inherits all policies.
            </p>

            <div className="mt-4 rounded-lg border border-zinc-900 dark:border-zinc-100 p-3">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-700 text-[11px] font-semibold text-zinc-700 dark:text-zinc-200">
                  {WORKSPACE_OWNER.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {WORKSPACE_OWNER.name}
                  </p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {WORKSPACE_OWNER.role} / {WORKSPACE_OWNER.team}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${KOKONUT_ACCESS_BADGE[WORKSPACE_OWNER.access]}`}
                >
                  {WORKSPACE_OWNER.access}
                </span>
              </div>
            </div>

            <ul className="ml-4 mt-2 space-y-2 border-l border-zinc-200 dark:border-zinc-800 pl-4">
              {KOKONUT_DEPARTMENTS.map((team) => (
                <li
                  key={team.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 p-2.5"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <Building2 className="w-3.5 h-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-zinc-900 dark:text-zinc-100">{team.name}</p>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{team.owner}</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] text-zinc-500 dark:text-zinc-400">{team.members} people</span>
                </li>
              ))}
            </ul>

            <Link
              href={KOKONUT_ROUTES.permissions}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              Review permission matrix
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </section>
        </div>
      </div>
    </TemplateChrome>
  );
}

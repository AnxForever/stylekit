"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Users } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  ANALYTICS_ROUTES,
  PAGE_SUMMARIES,
  teamMembers,
  type TeamMember,
} from "../_data";

const STATUS_STYLE: Record<TeamMember["status"], string> = {
  Available: "border-emerald-200 text-emerald-700 dark:border-emerald-800 dark:text-emerald-400",
  Focused: "border-zinc-200 text-zinc-600 dark:border-zinc-700 dark:text-zinc-400",
  "At capacity": "border-red-200 text-red-700 dark:border-red-800 dark:text-red-400",
};

type StatusFilter = TeamMember["status"] | "All";

const STATUS_ORDER: TeamMember["status"][] = ["Available", "Focused", "At capacity"];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join("");
}

export default function ShadcnAnalyticsTeamPage() {
  const [filter, setFilter] = useState<StatusFilter>("All");

  const visible = filter === "All" ? teamMembers : teamMembers.filter((member) => member.status === filter);
  const averageWorkload = Math.round(
    teamMembers.reduce((sum, member) => sum + member.workload, 0) / teamMembers.length,
  );
  const atCapacity = teamMembers.filter((member) => member.status === "At capacity").length;
  const totalDocuments = teamMembers.reduce((sum, member) => sum + member.documents, 0);

  return (
    <TemplateChrome active="team">
      <div className="flex flex-col gap-4 px-4 py-4 md:gap-6 md:py-6 lg:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Team</h2>
            <p className="mt-1 max-w-xl text-sm text-zinc-500 dark:text-zinc-400">{PAGE_SUMMARIES.team}</p>
          </div>
          <Link
            href={ANALYTICS_ROUTES.lifecycle}
            className="inline-flex items-center gap-2 rounded-md border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            See open stages
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5">
            <p className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <Users className="w-4 h-4" />
              Members
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{teamMembers.length}</p>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{totalDocuments} documents owned across the workspace</p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Average workload</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{averageWorkload}%</p>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Based on assigned documents and reviews</p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-t from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-900 shadow-sm p-5">
            <p className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <CalendarCheck className="w-4 h-4" />
              Capacity watch
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{atCapacity}</p>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Member at capacity, consider rebalancing reviews</p>
          </div>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filter team by availability"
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
              All members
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
            {visible.length} of {teamMembers.length} members
          </p>
        </div>

        {/* Member table */}
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <caption className="sr-only">Team members with role, workload, and review cadence</caption>
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800">
                  <th scope="col" className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">Member</th>
                  <th scope="col" className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">Role</th>
                  <th scope="col" className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">Focus</th>
                  <th scope="col" className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">Workload</th>
                  <th scope="col" className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">Review cadence</th>
                  <th scope="col" className="px-4 py-3 text-right font-medium text-zinc-500 dark:text-zinc-400">Docs</th>
                  <th scope="col" className="px-4 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">Status</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((member) => (
                  <tr
                    key={member.id}
                    className="border-b border-zinc-100 last:border-0 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800/50"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-300 text-xs font-medium text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300">
                          {initials(member.name)}
                        </span>
                        <span className="font-medium text-zinc-900 dark:text-zinc-100">{member.name}</span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-zinc-700 dark:text-zinc-300">{member.role}</td>
                    <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{member.focus}</td>
                    <td className="px-4 py-3">
                      <div className="flex min-w-32 items-center gap-2">
                        <div className="h-1.5 w-20 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                          <div
                            className={`h-full rounded-full ${
                              member.workload >= 90 ? "bg-red-500 dark:bg-red-400" : "bg-zinc-900 dark:bg-zinc-100"
                            }`}
                            style={{ width: `${member.workload}%` }}
                          />
                        </div>
                        <span className="tabular-nums text-xs text-zinc-500 dark:text-zinc-400">{member.workload}%</span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-zinc-600 dark:text-zinc-400">{member.reviews}</td>
                    <td className="px-4 py-3 text-right tabular-nums text-zinc-700 dark:text-zinc-300">{member.documents}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs ${STATUS_STYLE[member.status]}`}>
                        {member.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Owners match the reviewer column on the{" "}
          <Link href={ANALYTICS_ROUTES.reports} className="font-medium underline underline-offset-4">
            reports page
          </Link>
          , so reassigning a document updates both views.
        </p>
      </div>
    </TemplateChrome>
  );
}

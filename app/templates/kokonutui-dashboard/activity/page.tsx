"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDownLeft, ArrowRight, ArrowUpRight, Calendar } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  KOKONUT_ACTIVITY,
  KOKONUT_ACTIVITY_FILTERS,
  KOKONUT_EVENTS,
  KOKONUT_META,
  KOKONUT_ROUTES,
  KOKONUT_STATUS_CONFIG,
  type KokonutActivityFilter,
} from "../_data";

export default function KokonutActivityPage() {
  const [filter, setFilter] = useState<KokonutActivityFilter>("all");

  const entries = KOKONUT_ACTIVITY.filter((entry) => {
    if (filter === "all") return true;
    if (filter === "pending") return entry.status === "pending";
    return entry.direction === filter;
  });
  const pendingCount = KOKONUT_ACTIVITY.filter((entry) => entry.status === "pending").length;

  return (
    <TemplateChrome active="activity">
      <div className="space-y-6">
        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{KOKONUT_META.activity.label}</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{KOKONUT_META.activity.summary}</p>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filter activity"
            className="inline-flex flex-wrap rounded-lg border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-1"
          >
            {KOKONUT_ACTIVITY_FILTERS.map((option) => (
              <button
                key={option.key}
                type="button"
                aria-pressed={filter === option.key}
                onClick={() => setFilter(option.key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  filter === option.key
                    ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            {entries.length.toString().padStart(2, "0")} entries / {pendingCount} awaiting review
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-6">
          <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Activity Feed</h3>
            {entries.length === 0 ? (
              <p className="mt-6 rounded-lg border border-dashed border-zinc-200 dark:border-zinc-800 p-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
                No activity matches this filter.
              </p>
            ) : (
              <ul className="mt-4 space-y-2">
                {entries.map((entry) => {
                  const sc = KOKONUT_STATUS_CONFIG[entry.status];
                  const StatusIcon = sc.icon;
                  const incoming = entry.direction === "incoming";
                  return (
                    <li
                      key={entry.id}
                      className="flex items-center gap-3 rounded-lg border border-zinc-200 dark:border-zinc-800 p-3 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors"
                    >
                      <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                        <entry.icon className="w-4 h-4 text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{entry.title}</p>
                          <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium flex items-center gap-1 ${sc.bg} ${sc.class}`}>
                            <StatusIcon className="w-3 h-3" aria-hidden="true" />
                            {entry.status.charAt(0).toUpperCase() + entry.status.slice(1)}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] text-zinc-600 dark:text-zinc-400">
                          {entry.description} / {entry.category} / {entry.timestamp}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span
                          className={`text-xs font-medium ${
                            incoming ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
                          }`}
                        >
                          {incoming ? "+" : "-"}
                          {entry.amount}
                        </span>
                        {incoming ? (
                          <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        ) : (
                          <ArrowUpRight className="w-3.5 h-3.5 text-red-600 dark:text-red-400" aria-hidden="true" />
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Goal Milestones</h3>
              <Calendar className="w-4 h-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
            </div>
            <ul className="mt-4 space-y-3">
              {KOKONUT_EVENTS.map((event) => {
                const sc = KOKONUT_STATUS_CONFIG[event.status];
                return (
                  <li key={event.id} className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800">
                          <event.icon className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
                        </div>
                        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{event.title}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${sc.bg} ${sc.class}`}>
                        {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                      </span>
                    </div>
                    <p className="mt-2 text-[11px] text-zinc-600 dark:text-zinc-400">{event.date}</p>
                    <div className="mt-3 h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-zinc-900 dark:bg-zinc-100 rounded-full"
                        style={{ width: `${event.progress}%` }}
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] text-zinc-600 dark:text-zinc-400">
                      {event.progress}% of {event.amount} target
                    </p>
                  </li>
                );
              })}
            </ul>
            <Link
              href={KOKONUT_ROUTES.analytics}
              className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
            >
              Review performance
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </section>
        </div>
      </div>
    </TemplateChrome>
  );
}

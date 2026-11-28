"use client";

import { useState } from "react";
import { Calendar, CheckCircle2, Clock3, MapPin, Users2, Video } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  KOKONUT_MEETINGS,
  KOKONUT_META,
  KOKONUT_RSVP_CONFIG,
  type KokonutRsvp,
} from "../_data";

const RSVP_OPTIONS: Array<{ key: KokonutRsvp; label: string }> = [
  { key: "accepted", label: "Accept" },
  { key: "pending", label: "Maybe" },
  { key: "declined", label: "Decline" },
];

export default function KokonutMeetingsPage() {
  const [rsvps, setRsvps] = useState<Record<string, KokonutRsvp>>(
    Object.fromEntries(KOKONUT_MEETINGS.map((meeting) => [meeting.id, meeting.rsvp])),
  );

  const upcoming = KOKONUT_MEETINGS.filter((meeting) => meeting.status === "upcoming");
  const past = KOKONUT_MEETINGS.filter((meeting) => meeting.status === "past");
  const accepted = upcoming.filter((meeting) => rsvps[meeting.id] === "accepted").length;

  return (
    <TemplateChrome active="meetings">
      <div className="space-y-6">
        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{KOKONUT_META.meetings.label}</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{KOKONUT_META.meetings.summary}</p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Upcoming</p>
              <Calendar className="w-4 h-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
            </div>
            <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{upcoming.length}</p>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Accepted</p>
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            </div>
            <p className="mt-2 text-2xl font-semibold text-emerald-600 dark:text-emerald-400">{accepted}</p>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Completed</p>
              <Video className="w-4 h-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
            </div>
            <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{past.length}</p>
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Upcoming Meetings</h3>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            RSVP here; responses stay local to this preview.
          </p>

          <ul className="mt-4 space-y-3">
            {upcoming.map((meeting) => {
              const rsvp = KOKONUT_RSVP_CONFIG[rsvps[meeting.id]];
              return (
                <li key={meeting.id} className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{meeting.title}</h4>
                        <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${rsvp.bg} ${rsvp.className}`}>
                          {rsvp.label}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{meeting.agenda}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-zinc-500 dark:text-zinc-400">
                      <span className="flex items-center gap-1">
                        <Clock3 className="w-3.5 h-3.5" aria-hidden="true" />
                        {meeting.date} / {meeting.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        {meeting.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users2 className="w-3.5 h-3.5" aria-hidden="true" />
                        {meeting.attendees}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 dark:border-zinc-800 pt-3">
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      Host {meeting.host} / {meeting.duration}
                    </p>
                    <div role="group" aria-label={`RSVP for ${meeting.title}`} className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-800 p-0.5">
                      {RSVP_OPTIONS.map((option) => (
                        <button
                          key={option.key}
                          type="button"
                          aria-pressed={rsvps[meeting.id] === option.key}
                          onClick={() =>
                            setRsvps((current) => ({ ...current, [meeting.id]: option.key }))
                          }
                          className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                            rsvps[meeting.id] === option.key
                              ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                              : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Past Meetings</h3>
          <ul className="mt-4 divide-y divide-zinc-200 dark:divide-zinc-800">
            {past.map((meeting) => {
              const rsvp = KOKONUT_RSVP_CONFIG[rsvps[meeting.id]];
              return (
                <li key={meeting.id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{meeting.title}</p>
                    <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                      {meeting.date} / {meeting.host} / {meeting.location}
                    </p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${rsvp.bg} ${rsvp.className}`}>
                    {rsvp.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </TemplateChrome>
  );
}

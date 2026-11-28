"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, MessagesSquare, Search, Shield, Users2 } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  KOKONUT_ACCESS_BADGE,
  KOKONUT_MEMBER_STATUS,
  KOKONUT_MEMBERS,
  KOKONUT_META,
  KOKONUT_ROUTES,
} from "../_data";

export default function KokonutMembersPage() {
  const [query, setQuery] = useState("");

  const needle = query.trim().toLowerCase();
  const members = KOKONUT_MEMBERS.filter((member) => {
    if (!needle) return true;
    return [member.name, member.role, member.team, member.email, member.access]
      .join(" ")
      .toLowerCase()
      .includes(needle);
  });

  const online = KOKONUT_MEMBERS.filter((member) => member.status === "online").length;
  const admins = KOKONUT_MEMBERS.filter(
    (member) => member.access === "Owner" || member.access === "Admin",
  ).length;

  const stats = [
    { label: "Total members", value: KOKONUT_MEMBERS.length.toString(), icon: Users2 },
    { label: "Online now", value: online.toString(), icon: MessagesSquare },
    { label: "Owners and admins", value: admins.toString(), icon: Shield },
  ];

  return (
    <TemplateChrome active="members">
      <div className="space-y-6">
        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{KOKONUT_META.members.label}</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{KOKONUT_META.members.summary}</p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Member Directory</h3>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Search by name, role, team, or access level.
              </p>
            </div>
            <Link
              href={KOKONUT_ROUTES.permissions}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              <Shield className="w-3.5 h-3.5" aria-hidden="true" />
              Manage permissions
            </Link>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-2">
            <Search className="w-4 h-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search members"
              aria-label="Search members"
              className="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none"
            />
          </div>

          {members.length === 0 ? (
            <p className="mt-6 rounded-lg border border-dashed border-zinc-200 dark:border-zinc-800 p-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
              No members match that search.
            </p>
          ) : (
            <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {members.map((member) => {
                const status = KOKONUT_MEMBER_STATUS[member.status];
                return (
                  <li
                    key={member.id}
                    className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-4 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-700 text-xs font-semibold text-zinc-700 dark:text-zinc-200">
                          {member.initials}
                          <span
                            className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full ring-2 ring-white dark:ring-zinc-900 ${status.dot}`}
                            aria-hidden="true"
                          />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">{member.name}</p>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                            {member.role} / {member.team}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${KOKONUT_ACCESS_BADGE[member.access]}`}
                      >
                        {member.access}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 dark:border-zinc-800 pt-3">
                      <span className="flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        {member.email}
                      </span>
                      <Link
                        href={KOKONUT_ROUTES.chat}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                      >
                        <MessagesSquare className="w-3.5 h-3.5" aria-hidden="true" />
                        Message
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          <p className="mt-4 text-[11px] text-zinc-500 dark:text-zinc-400">
            Showing {members.length} of {KOKONUT_MEMBERS.length} members.
          </p>
        </section>
      </div>
    </TemplateChrome>
  );
}

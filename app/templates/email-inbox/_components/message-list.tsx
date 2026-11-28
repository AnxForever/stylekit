"use client";

import { useState } from "react";
import Link from "next/link";
import { Paperclip, Search, Star } from "lucide-react";

import { LABEL_COLORS, emailHref, type Email } from "../_data";
import { EmailSidebarTrigger } from "./template-chrome";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "unread", label: "Unread" },
  { key: "starred", label: "Starred" },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];

export function MessageList({
  title,
  messages,
  showFilters = false,
  emptyMessage = "No messages here.",
}: {
  title: string;
  messages: Email[];
  showFilters?: boolean;
  emptyMessage?: string;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [emailList, setEmailList] = useState(messages);

  const toggleStar = (id: number) => {
    setEmailList((prev) =>
      prev.map((email) => (email.id === id ? { ...email, starred: !email.starred } : email))
    );
  };

  const query = searchQuery.trim().toLowerCase();
  const visible = emailList.filter((email) => {
    const matchesQuery =
      !query ||
      email.subject.toLowerCase().includes(query) ||
      email.from.toLowerCase().includes(query);
    const matchesFilter =
      filter === "all" ||
      (filter === "unread" && !email.read) ||
      (filter === "starred" && email.starred);

    return matchesQuery && matchesFilter;
  });

  return (
    <div className="flex flex-col w-full md:w-80 lg:w-96 bg-white border-r border-gray-200 shrink-0 h-screen">
      <div className="p-3 border-b border-gray-200 space-y-2">
        <div className="flex items-center gap-2">
          <EmailSidebarTrigger />
          <h2 className="font-semibold text-gray-900">{title}</h2>
          <span className="text-xs text-gray-400 ml-auto">
            {emailList.filter((email) => !email.read).length} unread
          </span>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search mail..."
            aria-label="Search mail"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm bg-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-blue-200 transition-all"
          />
        </div>
        {showFilters && (
          <div className="flex gap-1.5 pt-0.5" role="group" aria-label="Filter messages">
            {FILTERS.map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => setFilter(option.key)}
                aria-pressed={filter === option.key}
                className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                  filter === option.key
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="flex-1 overflow-y-auto">
        {visible.map((email) => (
          <div
            key={email.id}
            className={`relative border-b border-gray-100 transition-colors hover:bg-gray-50 ${
              !email.read ? "bg-blue-50/50" : ""
            }`}
          >
            <Link href={emailHref(email.id)} className="block px-4 py-3 no-underline">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold shrink-0 mt-0.5">
                  {email.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm truncate ${
                        !email.read ? "font-bold text-gray-900" : "text-gray-700"
                      }`}
                    >
                      {email.from}
                    </span>
                    <span className="text-[11px] text-gray-400 shrink-0">{email.time}</span>
                  </div>
                  <p
                    className={`text-sm truncate mt-0.5 ${
                      !email.read ? "font-semibold text-gray-900" : "text-gray-600"
                    }`}
                  >
                    {email.subject}
                  </p>
                  <p className="text-xs text-gray-400 truncate mt-0.5">{email.preview}</p>
                  <div className="flex items-center gap-2 mt-1.5 pr-7">
                    {email.labels.map((label) => (
                      <span
                        key={label}
                        className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                          LABEL_COLORS[label] || "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {label}
                      </span>
                    ))}
                    {email.hasAttachment && <Paperclip className="w-3 h-3 text-gray-400" />}
                  </div>
                </div>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => toggleStar(email.id)}
              aria-label={email.starred ? `Unstar ${email.subject}` : `Star ${email.subject}`}
              aria-pressed={email.starred}
              className="absolute bottom-3 right-4 p-0.5"
            >
              <Star
                className={`w-3.5 h-3.5 ${
                  email.starred ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
                }`}
              />
            </button>
          </div>
        ))}
        {visible.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-gray-400">{emptyMessage}</p>
        )}
      </div>
    </div>
  );
}

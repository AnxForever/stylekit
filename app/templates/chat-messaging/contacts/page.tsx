"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, MessageCircle, Search } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import { CONTACTS } from "../_data";

const CHAT_ROOT = "/templates/chat-messaging";

export default function ChatContactsPage() {
  const [query, setQuery] = useState("");

  const filteredContacts = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return CONTACTS;
    return CONTACTS.filter(
      (contact) =>
        contact.name.toLowerCase().includes(term) ||
        contact.status.toLowerCase().includes(term)
    );
  }, [query]);

  return (
    <TemplateChrome active="contacts">
      <div className="flex-1 overflow-y-auto bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
          <Link
            href={CHAT_ROOT}
            className="inline-flex md:hidden items-center gap-1 text-sm text-gray-500 hover:text-gray-900 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Chats
          </Link>

          <div className="mt-4 md:mt-0">
            <p className="text-xs font-semibold text-indigo-500 uppercase tracking-wider">
              Directory
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-gray-900">Contacts</h2>
            <p className="mt-2 text-sm text-gray-500">
              {CONTACTS.length} people in your workspace. Search by name or status.
            </p>
          </div>

          <div className="relative mt-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="search"
              placeholder="Search contacts..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search contacts"
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-200 transition-all"
            />
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              {filteredContacts.length} of {CONTACTS.length}
            </span>
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-xs font-medium text-indigo-500 hover:text-indigo-600"
              >
                Clear search
              </button>
            ) : null}
          </div>

          {filteredContacts.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
              <p className="text-sm font-medium text-gray-900">No contacts found</p>
              <p className="mt-1 text-sm text-gray-500">
                Nothing matches &ldquo;{query.trim()}&rdquo;. Try a different name or status.
              </p>
            </div>
          ) : (
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {filteredContacts.map((contact) => (
                <li
                  key={contact.id}
                  className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4"
                >
                  <div className="relative shrink-0">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-xs">
                      {contact.avatar}
                    </div>
                    {contact.online && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-gray-900">{contact.name}</p>
                    <p className="text-xs text-gray-400 truncate">{contact.status}</p>
                  </div>
                  {contact.chatHandle ? (
                    <Link
                      href={`${CHAT_ROOT}/messages/${contact.chatHandle}`}
                      className="inline-flex items-center gap-1.5 shrink-0 rounded-xl bg-indigo-50 px-3 py-2 text-xs font-medium text-indigo-600 transition-colors hover:bg-indigo-100"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Message
                    </Link>
                  ) : (
                    <span className="shrink-0 text-xs text-gray-400">No thread yet</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </TemplateChrome>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Send, X } from "lucide-react";

import { EMAIL_INBOX_BASE } from "../_data";
import { EmailSidebarTrigger } from "./template-chrome";

export function ComposeForm() {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);

  const canSend = to.trim().length > 0 && subject.trim().length > 0;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSend) return;
    setSentTo(to.trim());
    setTo("");
    setSubject("");
    setBody("");
  };

  return (
    <main className="flex flex-col flex-1 min-w-0 bg-white h-screen">
      <div className="px-4 md:px-6 py-3 border-b border-gray-200 flex items-center gap-2">
        <EmailSidebarTrigger />
        <h1 className="font-semibold text-gray-900">New message</h1>
        <Link
          href={`${EMAIL_INBOX_BASE}/inbox`}
          aria-label="Discard and close"
          className="ml-auto p-2 hover:bg-gray-100 rounded-lg text-gray-500 no-underline transition-colors"
        >
          <X className="w-4 h-4" />
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col overflow-y-auto">
        <div className="px-4 md:px-6 divide-y divide-gray-100">
          <label className="flex items-center gap-3 py-3">
            <span className="w-16 text-sm text-gray-400">To</span>
            <input
              type="email"
              required
              value={to}
              onChange={(event) => setTo(event.target.value)}
              placeholder="name@example.com"
              className="flex-1 text-sm text-gray-700 outline-none bg-transparent"
            />
          </label>
          <label className="flex items-center gap-3 py-3">
            <span className="w-16 text-sm text-gray-400">Subject</span>
            <input
              type="text"
              required
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              placeholder="Subject"
              className="flex-1 text-sm text-gray-700 outline-none bg-transparent"
            />
          </label>
        </div>

        <label htmlFor="compose-body" className="sr-only">
          Message body
        </label>
        <textarea
          id="compose-body"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Write your message..."
          className="flex-1 min-h-[240px] px-4 md:px-6 py-4 text-sm text-gray-700 outline-none resize-none"
        />

        <div className="px-4 md:px-6 py-3 border-t border-gray-200 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={!canSend}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
            Send
          </button>
          {sentTo && (
            <p role="status" className="text-xs text-gray-400">
              Message sent to {sentTo}.
            </p>
          )}
        </div>
      </form>
    </main>
  );
}

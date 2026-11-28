"use client";

import { useState, type FormEvent } from "react";
import { MessagesSquare, SendHorizontal } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  KOKONUT_CHAT_MESSAGES,
  KOKONUT_CONVERSATIONS,
  KOKONUT_META,
  type KokonutChatMessage,
} from "../_data";

export default function KokonutChatPage() {
  const [selectedId, setSelectedId] = useState(KOKONUT_CONVERSATIONS[0].id);
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState<KokonutChatMessage[]>([]);

  const conversation =
    KOKONUT_CONVERSATIONS.find((item) => item.id === selectedId) ?? KOKONUT_CONVERSATIONS[0];
  const messages = [...KOKONUT_CHAT_MESSAGES, ...sent].filter(
    (message) => message.conversationId === selectedId,
  );

  function handleSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setSent((current) => [
      ...current,
      {
        id: `local-${current.length + 1}`,
        conversationId: selectedId,
        author: "You",
        direction: "outgoing",
        text,
        time: "Just now",
      },
    ]);
    setDraft("");
  }

  return (
    <TemplateChrome active="chat">
      <div className="space-y-6">
        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{KOKONUT_META.chat.label}</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{KOKONUT_META.chat.summary}</p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6">
          <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-4">
            <h3 className="px-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Conversations
            </h3>
            <ul className="mt-2 space-y-1">
              {KOKONUT_CONVERSATIONS.map((item) => {
                const active = item.id === selectedId;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id);
                        setDraft("");
                      }}
                      aria-pressed={active}
                      className={`w-full rounded-lg p-2.5 text-left transition-colors ${
                        active
                          ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                          : "hover:bg-zinc-100 dark:hover:bg-zinc-800/50"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                            active
                              ? "bg-white/15 text-white dark:bg-zinc-900/10 dark:text-zinc-900"
                              : "bg-zinc-200 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200"
                          }`}
                        >
                          {item.initials}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span className="truncate text-sm font-medium">{item.name}</span>
                            <span
                              className={`shrink-0 text-[10px] ${
                                active ? "text-white/70 dark:text-zinc-900/60" : "text-zinc-500 dark:text-zinc-400"
                              }`}
                            >
                              {item.time}
                            </span>
                          </span>
                          <span
                            className={`block truncate text-[11px] ${
                              active ? "text-white/75 dark:text-zinc-900/70" : "text-zinc-500 dark:text-zinc-400"
                            }`}
                          >
                            {item.lastMessage}
                          </span>
                        </span>
                        {item.unread > 0 && !active && (
                          <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 text-[10px] font-semibold text-white">
                            {item.unread}
                          </span>
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="flex flex-col rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70">
            <header className="flex items-center gap-3 border-b border-zinc-100 dark:border-zinc-800 p-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-700 text-xs font-semibold text-zinc-700 dark:text-zinc-200">
                {conversation.initials}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{conversation.name}</h3>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {conversation.role} / {messages.length} messages
                </p>
              </div>
              <MessagesSquare className="ml-auto w-4 h-4 text-zinc-400 dark:text-zinc-500" aria-hidden="true" />
            </header>

            <div className="h-[420px] space-y-3 overflow-y-auto p-4" aria-live="polite">
              {messages.map((message) => {
                const outgoing = message.direction === "outgoing";
                return (
                  <div key={message.id} className={`flex ${outgoing ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[85%] rounded-xl px-3.5 py-2 sm:max-w-[70%] ${
                        outgoing
                          ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                          : "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100"
                      }`}
                    >
                      <p className="text-[11px] font-medium opacity-70">
                        {message.author} / {message.time}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed">{message.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 border-t border-zinc-100 dark:border-zinc-800 p-3"
            >
              <input
                type="text"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder={`Message ${conversation.name}`}
                aria-label={`Message ${conversation.name}`}
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-zinc-400 dark:focus:border-zinc-600 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!draft.trim()}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-50 px-3 py-2 text-xs font-medium text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors disabled:cursor-not-allowed disabled:opacity-40"
              >
                <SendHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                Send
              </button>
            </form>
          </section>
        </div>
      </div>
    </TemplateChrome>
  );
}

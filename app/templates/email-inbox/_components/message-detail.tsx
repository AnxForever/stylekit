"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Paperclip, Reply, Send, Star } from "lucide-react";

import { EMAIL_FOLDERS, EMAIL_INBOX_BASE, type Email } from "../_data";
import { EmailSidebarTrigger } from "./template-chrome";

export function MessageDetail({ email }: { email: Email }) {
  const [starred, setStarred] = useState(email.starred);
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyBody, setReplyBody] = useState("");
  const [replySent, setReplySent] = useState(false);

  const folder = EMAIL_FOLDERS.find((entry) => entry.key === email.folder);
  const inboxHref = folder?.href ?? `${EMAIL_INBOX_BASE}/inbox`;

  const sendReply = () => {
    if (!replyBody.trim()) return;
    setReplyBody("");
    setReplyOpen(false);
    setReplySent(true);
  };

  return (
    <main className="flex flex-col flex-1 min-w-0 bg-white h-screen">
      <div className="px-4 md:px-6 py-3 border-b border-gray-200 flex items-center gap-2">
        <Link
          href={inboxHref}
          aria-label={`Back to ${folder?.label ?? "Inbox"}`}
          className="flex items-center gap-2 p-2 -ml-2 hover:bg-gray-100 rounded-lg text-sm text-gray-600 no-underline transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">{folder?.label ?? "Inbox"}</span>
        </Link>
        <div className="flex-1" />
        <EmailSidebarTrigger />
      </div>

      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6">
        <article className="mx-auto w-full max-w-3xl">
          <h1 className="text-xl font-bold text-gray-900 mb-4">{email.subject}</h1>
          <div className="flex items-start gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
              {email.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm">{email.from}</span>
                <span className="text-xs text-gray-400">&lt;{email.fromEmail}&gt;</span>
              </div>
              <div className="text-xs text-gray-400 mt-0.5">{email.date}</div>
            </div>
            <button
              type="button"
              onClick={() => setStarred((current) => !current)}
              aria-label={starred ? "Unstar message" : "Star message"}
              aria-pressed={starred}
              className="p-1"
            >
              <Star
                className={`w-4 h-4 ${
                  starred ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
                }`}
              />
            </button>
          </div>
          <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-wrap leading-relaxed">
            {email.body}
          </div>

          {email.attachments.length > 0 && (
            <div className="mt-8">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                Attachments ({email.attachments.length})
              </p>
              <ul className="space-y-2">
                {email.attachments.map((attachment) => (
                  <li
                    key={attachment.name}
                    className="flex items-center gap-3 border border-gray-200 rounded-lg px-3 py-2"
                  >
                    <Paperclip className="w-4 h-4 text-gray-400 shrink-0" />
                    <span className="text-sm text-gray-700 truncate">{attachment.name}</span>
                    <span className="text-xs text-gray-400 ml-auto shrink-0">{attachment.size}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>
      </div>

      <div className="px-4 md:px-6 py-3 border-t border-gray-200">
        <div className="mx-auto w-full max-w-3xl">
          {replyOpen ? (
            <div className="space-y-2">
              <label htmlFor="reply-body" className="sr-only">
                Reply to {email.from}
              </label>
              <textarea
                id="reply-body"
                rows={4}
                value={replyBody}
                onChange={(event) => setReplyBody(event.target.value)}
                placeholder={`Reply to ${email.from}...`}
                className="w-full text-sm text-gray-700 border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-200 transition-all resize-none"
              />
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setReplyOpen(false);
                    setReplyBody("");
                  }}
                  className="px-4 py-2 text-sm text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={sendReply}
                  disabled={!replyBody.trim()}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Send
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setReplyOpen(true);
                  setReplySent(false);
                }}
                className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Reply className="w-4 h-4" />
                Reply
              </button>
              {replySent && (
                <p role="status" className="text-xs text-gray-400">
                  Reply sent to {email.from}.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";

export default function ChatMessagingNotFound() {
  return (
    <TemplateChrome active="chats">
      <div className="flex-1 flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-sm text-center">
          <p className="text-xs font-semibold text-indigo-500 uppercase tracking-wider">
            404 / Conversation not found
          </p>
          <h2 className="mt-4 text-3xl font-bold text-gray-900">
            This thread isn&apos;t in your inbox.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-500">
            The conversation may have been archived, or the link never existed.
          </p>
          <Link
            href="/templates/chat-messaging"
            className="mt-6 inline-flex items-center gap-2 bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white rounded-xl transition-colors hover:bg-indigo-600"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to messages
          </Link>
        </div>
      </div>
    </TemplateChrome>
  );
}

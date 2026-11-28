import Link from "next/link";
import { Mail } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { EMAIL_INBOX_BASE } from "./_data";

export default function EmailInboxNotFound() {
  return (
    <TemplateChrome active="inbox">
      <main className="flex flex-1 min-w-0 items-center justify-center bg-white h-screen px-6">
        <div className="text-center">
          <Mail className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
            404 / Message not found
          </p>
          <h1 className="mt-3 text-xl font-bold text-gray-900">
            This message is not in your mailbox.
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            It may have been moved, archived, or deleted since you last opened it.
          </p>
          <Link
            href={EMAIL_INBOX_BASE}
            className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors no-underline"
          >
            Back to MailKit
          </Link>
        </div>
      </main>
    </TemplateChrome>
  );
}

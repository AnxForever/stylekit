import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";

export default function AdminPanelNotFound() {
  return (
    <TemplateChrome active="not-found">
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50">
            <SearchX className="h-6 w-6 text-indigo-500" aria-hidden="true" />
          </div>
          <p className="mt-6 text-xs font-medium uppercase tracking-wider text-gray-400">
            404 / Page not found
          </p>
          <h1 className="mt-2 text-xl font-semibold text-gray-900">
            This admin page does not exist
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-gray-500">
            The section may have been renamed, or the link points outside this
            admin panel. Use the sidebar or head back to the dashboard.
          </p>
          <Link
            href="/templates/admin-panel"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to dashboard
          </Link>
        </div>
      </div>
    </TemplateChrome>
  );
}

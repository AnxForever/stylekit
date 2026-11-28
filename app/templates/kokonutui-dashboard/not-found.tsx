import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { KOKONUT_ROUTES } from "./_data";

export default function KokonutuiDashboardNotFound() {
  return (
    <TemplateChrome active="dashboard">
      <div className="grid min-h-[60vh] place-items-center">
        <div className="w-full max-w-lg rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-10 text-center">
          <SearchX className="mx-auto h-8 w-8 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            404 / Page not found
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">This view does not exist</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            The panel may have moved, or it was never part of this workspace.
          </p>
          <Link
            href={KOKONUT_ROUTES.dashboard}
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-zinc-900 dark:bg-zinc-50 px-5 py-2.5 text-sm font-medium text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to dashboard
          </Link>
        </div>
      </div>
    </TemplateChrome>
  );
}

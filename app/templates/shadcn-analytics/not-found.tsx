import Link from "next/link";
import { ArrowLeft, BarChart3 } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { ANALYTICS_ROUTES } from "./_data";

export default function ShadcnAnalyticsNotFound() {
  return (
    <TemplateChrome active="not-found">
      <div className="grid min-h-full place-items-center px-6 py-16">
        <section className="flex max-w-md flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
            404 / Off the dashboard
          </span>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            This page is not in the workspace.
          </h2>
          <p className="mt-3 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
            The route may have moved, or the module was never published. The dashboard still has every metric you need.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <Link
              href={ANALYTICS_ROUTES.dashboard}
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to dashboard
            </Link>
            <Link
              href={ANALYTICS_ROUTES.analytics}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <BarChart3 className="w-4 h-4" />
              Open analytics
            </Link>
          </div>
        </section>
      </div>
    </TemplateChrome>
  );
}

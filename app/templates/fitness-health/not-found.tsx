import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";

export default function FitnessNotFound() {
  return (
    <TemplateChrome active="home">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-28">
        <p className="text-sm font-medium text-emerald-400 mb-4">404 / Session not found</p>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 max-w-2xl">
          This page is not on the schedule.
        </h1>
        <p className="max-w-xl text-gray-400 leading-7 mb-8">
          The program may have finished its block, or the link was never part of the studio. Head
          back to the dashboard or browse the current programs.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/templates/fitness-health"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-gray-950 transition-colors hover:bg-emerald-400"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to the dashboard
          </Link>
          <Link
            href="/templates/fitness-health/programs"
            className="inline-flex items-center gap-2 rounded-xl border border-gray-800 bg-gray-900 px-5 py-3 text-sm font-semibold text-gray-200 transition-colors hover:border-emerald-500/40 hover:text-white"
          >
            Browse programs
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </TemplateChrome>
  );
}

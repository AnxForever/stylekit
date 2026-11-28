import Link from "next/link";
import { Calendar } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { TEMPLATE_BASE } from "./_data";

export default function CalendarScheduleNotFound() {
  return (
    <TemplateChrome active="schedule">
      <div className="flex-1 grid place-items-center p-4 md:p-6">
        <section className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <Calendar className="h-6 w-6" />
          </div>
          <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-gray-400">
            404 / Not on the calendar
          </p>
          <h1 className="mt-2 text-2xl font-bold text-gray-900">This page is not on the calendar</h1>
          <p className="mt-3 text-sm leading-6 text-gray-500">
            The page may have moved, or the event was removed from the schedule.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <Link
              href={TEMPLATE_BASE}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors no-underline"
            >
              Back to schedule
            </Link>
            <Link
              href={`${TEMPLATE_BASE}/calendar`}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors no-underline"
            >
              Open the month view
            </Link>
          </div>
        </section>
      </div>
    </TemplateChrome>
  );
}

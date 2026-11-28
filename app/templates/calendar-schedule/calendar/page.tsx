"use client";

export const dynamic = "force-static";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { MonthView } from "../_components/calendar-views";
import {
  SidebarToggle,
  TemplateChrome,
  useCalendarShell,
} from "../_components/template-chrome";
import {
  CALENDAR_YEAR,
  DAYS_IN_MONTH,
  INITIAL_EVENTS,
  MONTHS,
  TEMPLATE_BASE,
  TODAY_DAY,
} from "../_data";

export default function CalendarMonthPage() {
  return (
    <TemplateChrome active="calendar">
      <CalendarMonth />
    </TemplateChrome>
  );
}

function CalendarMonth() {
  const { selectedDay, setSelectedDay } = useCalendarShell();

  const moveDay = (direction: -1 | 1) => {
    const next = selectedDay + direction;
    if (next >= 1 && next <= DAYS_IN_MONTH) setSelectedDay(next);
  };

  return (
    <>
      <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-3 flex items-center gap-3 sticky top-0 z-30">
        <SidebarToggle />
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => moveDay(-1)}
            aria-label="Previous day"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900 whitespace-nowrap">
            {MONTHS[1]} {CALENDAR_YEAR}
          </h1>
          <button
            type="button"
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => moveDay(1)}
            aria-label="Next day"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1" />
        <button
          type="button"
          onClick={() => setSelectedDay(TODAY_DAY)}
          className="px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-colors"
        >
          Today
        </button>
        <Link
          href={TEMPLATE_BASE}
          className="hidden sm:inline-flex px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors no-underline"
        >
          Day view
        </Link>
      </header>

      <MonthView
        events={INITIAL_EVENTS}
        selectedDay={selectedDay}
        onSelectDay={setSelectedDay}
      />
    </>
  );
}

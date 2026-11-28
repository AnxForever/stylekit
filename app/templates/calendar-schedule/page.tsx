"use client";

export const dynamic = "force-static";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

import { DayView, WeekView } from "./_components/calendar-views";
import { NewEventModal } from "./_components/new-event-modal";
import {
  SidebarToggle,
  TemplateChrome,
  useCalendarShell,
} from "./_components/template-chrome";
import {
  CALENDAR_YEAR,
  DAYS_IN_MONTH,
  INITIAL_EVENTS,
  MONTHS,
  TEMPLATE_BASE,
  TODAY_DAY,
  getWeekDays,
  type CalendarEvent,
  type NewEventFormData,
} from "./_data";

type ScheduleView = "day" | "week";

export default function CalendarScheduleTemplate() {
  return (
    <TemplateChrome active="schedule">
      <ScheduleHome />
    </TemplateChrome>
  );
}

function ScheduleHome() {
  const { selectedDay, setSelectedDay } = useCalendarShell();
  const [viewMode, setViewMode] = useState<ScheduleView>("day");
  const [showNewEvent, setShowNewEvent] = useState(false);
  const [events, setEvents] = useState<CalendarEvent[]>(INITIAL_EVENTS);
  const [nextId, setNextId] = useState(INITIAL_EVENTS.length + 1);

  const handleSaveEvent = useCallback((data: NewEventFormData) => {
    const newEvent: CalendarEvent = {
      id: nextId,
      title: data.title.trim(),
      time: data.time,
      duration: data.duration,
      color: data.color,
      location: data.location.trim() || undefined,
      day: parseInt(data.day, 10),
    };
    setEvents((prev) => [...prev, newEvent]);
    setNextId((prev) => prev + 1);
    setShowNewEvent(false);
    setSelectedDay(newEvent.day);
  }, [nextId, setSelectedDay]);

  const handleNavigateDay = (direction: -1 | 1) => {
    const step = viewMode === "week" ? 7 : 1;
    const next = selectedDay + direction * step;
    if (next >= 1 && next <= DAYS_IN_MONTH) setSelectedDay(next);
  };

  const headerTitle = useMemo(() => {
    if (viewMode === "day") return `${MONTHS[1]} ${selectedDay}, ${CALENDAR_YEAR}`;
    const weekDays = getWeekDays(selectedDay).filter((d) => d >= 1 && d <= DAYS_IN_MONTH);
    return `${MONTHS[1]} ${weekDays[0]} - ${weekDays[weekDays.length - 1]}, ${CALENDAR_YEAR}`;
  }, [viewMode, selectedDay]);

  return (
    <>
      <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-3 flex items-center gap-3 sticky top-0 z-30">
        <SidebarToggle />
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => handleNavigateDay(-1)}
            aria-label="Previous"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900 whitespace-nowrap">{headerTitle}</h1>
          <button
            type="button"
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => handleNavigateDay(1)}
            aria-label="Next"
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
        <div className="hidden sm:flex bg-gray-100 rounded-lg p-0.5">
          {(["day", "week"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setViewMode(mode)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${viewMode === mode ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"}`}
            >
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </button>
          ))}
          <Link
            href={`${TEMPLATE_BASE}/calendar`}
            className="px-3 py-1.5 text-xs font-medium rounded-md transition-colors text-gray-500 hover:text-gray-700 no-underline"
          >
            Month
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setShowNewEvent(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" /><span className="hidden sm:inline">New Event</span>
        </button>
      </header>

      {viewMode === "day" && <DayView events={events} selectedDay={selectedDay} />}
      {viewMode === "week" && (
        <WeekView
          events={events}
          selectedDay={selectedDay}
          onSelectDay={(day) => {
            setSelectedDay(day);
            setViewMode("day");
          }}
        />
      )}

      {showNewEvent && (
        <NewEventModal
          onClose={() => setShowNewEvent(false)}
          onSave={handleSaveEvent}
          initialDay={selectedDay}
        />
      )}
    </>
  );
}

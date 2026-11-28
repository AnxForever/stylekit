"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Calendar, Clock, MapPin, MoreHorizontal, Users } from "lucide-react";

import {
  DAYS,
  DAYS_IN_MONTH,
  MONTHS,
  WORK_HOURS,
  formatHour,
  getEventHref,
  getWeekDays,
  getWeekday,
  miniCalendarDays,
  parseDurationToHours,
  parseTimeToHour,
  type CalendarEvent,
} from "../_data";

function DayEventCard({ event }: { event: CalendarEvent }) {
  const href = getEventHref(event);
  const className = "bg-white rounded-xl border border-gray-200 p-4 flex gap-4 no-underline";
  const body = (
    <>
      <div className={`w-1 rounded-full ${event.color} shrink-0`} />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900">{event.title}</h3>
          <MoreHorizontal className="w-4 h-4 text-gray-400 shrink-0" aria-hidden="true" />
        </div>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />{event.time} ({event.duration})
          </span>
          {event.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />{event.location}
            </span>
          )}
          {event.attendees && (
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />{event.attendees} attendees
            </span>
          )}
        </div>
      </div>
    </>
  );

  return href ? (
    <Link href={href} className={`${className} hover:shadow-md transition-shadow`}>{body}</Link>
  ) : (
    <div className={className}>{body}</div>
  );
}

function UpcomingRow({ event }: { event: CalendarEvent }) {
  const href = getEventHref(event);
  const className = "bg-white rounded-xl border border-gray-200 p-3 flex items-center gap-3 no-underline";
  const body = (
    <>
      <div className={`w-2 h-2 rounded-full ${event.color} shrink-0`} />
      <div className="flex-1 min-w-0">
        <span className="text-sm font-medium text-gray-900 truncate block">{event.title}</span>
        <span className="text-xs text-gray-500">{MONTHS[1]} {event.day} &middot; {event.time}</span>
      </div>
    </>
  );

  return href ? (
    <Link href={href} className={`${className} hover:shadow-sm transition-shadow`}>{body}</Link>
  ) : (
    <div className={className}>{body}</div>
  );
}

/* ------------------------------------------------------------------ */
/* DayView                                                            */
/* ------------------------------------------------------------------ */

export function DayView({ events, selectedDay }: { events: CalendarEvent[]; selectedDay: number }) {
  const todayEvents = events.filter((e) => e.day === selectedDay);
  const upcomingEvents = events
    .filter((e) => e.day > selectedDay)
    .sort((a, b) => a.day - b.day || parseTimeToHour(a.time) - parseTimeToHour(b.time))
    .slice(0, 3);

  return (
    <div className="flex-1 p-4 md:p-6 overflow-y-auto">
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
          Schedule for {MONTHS[1]} {selectedDay}
        </h2>
        {todayEvents.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
            <Calendar className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No events scheduled for this day</p>
          </div>
        ) : (
          <div className="space-y-3">
            {todayEvents.map((event) => (
              <DayEventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>

      {upcomingEvents.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Upcoming</h2>
          <div className="space-y-2">
            {upcomingEvents.map((event) => (
              <UpcomingRow key={event.id} event={event} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* WeekView                                                           */
/* ------------------------------------------------------------------ */

export function WeekView({
  events, selectedDay, onSelectDay,
}: {
  events: CalendarEvent[]; selectedDay: number; onSelectDay: (day: number) => void;
}) {
  const weekDays = useMemo(() => getWeekDays(selectedDay), [selectedDay]);

  return (
    <div className="flex-1 overflow-auto">
      <div className="min-w-[640px]">
        {/* Day headers */}
        <div className="grid grid-cols-[60px_repeat(7,1fr)] border-b border-gray-200 bg-white sticky top-0 z-10">
          <div className="p-2" />
          {weekDays.map((day, i) => {
            const inMonth = day >= 1 && day <= DAYS_IN_MONTH;
            return (
              <button
                key={i}
                type="button"
                onClick={() => inMonth && onSelectDay(day)}
                disabled={!inMonth}
                className={`p-2 text-center border-l border-gray-100 transition-colors ${inMonth ? "hover:bg-blue-50 cursor-pointer" : "opacity-40"}`}
              >
                <div className="text-xs text-gray-500 font-medium">{DAYS[i]}</div>
                <div className={`text-lg font-semibold mt-0.5 w-8 h-8 mx-auto flex items-center justify-center rounded-full ${day === selectedDay ? "bg-blue-600 text-white" : "text-gray-900"}`}>
                  {inMonth ? day : ""}
                </div>
              </button>
            );
          })}
        </div>

        {/* Time grid */}
        <div className="grid grid-cols-[60px_repeat(7,1fr)]">
          {WORK_HOURS.map((hour) => (
            <div key={hour} className="contents">
              <div className="h-16 flex items-start justify-end pr-2 pt-0.5">
                <span className="text-[11px] text-gray-400 font-medium">{formatHour(hour)}</span>
              </div>
              {weekDays.map((day, dayIdx) => {
                const dayEvents = events.filter(
                  (e) => e.day === day && Math.floor(parseTimeToHour(e.time)) === hour,
                );
                return (
                  <div key={dayIdx} className="h-16 border-l border-t border-gray-100 relative">
                    {dayEvents.map((event) => {
                      const startHour = parseTimeToHour(event.time);
                      const durationHours = parseDurationToHours(event.duration);
                      const topOffset = (startHour - hour) * 64;
                      const height = Math.max(durationHours * 64, 24);
                      const href = getEventHref(event);
                      const className = `absolute left-0.5 right-0.5 ${event.color} text-white rounded-md px-1.5 py-0.5 overflow-hidden z-10 shadow-sm hover:shadow-md transition-shadow cursor-pointer no-underline`;
                      const body = (
                        <>
                          <div className="text-[11px] font-semibold truncate leading-tight">{event.title}</div>
                          {height >= 40 && <div className="text-[10px] opacity-90 truncate">{event.time}</div>}
                          {height >= 56 && event.location && <div className="text-[10px] opacity-80 truncate">{event.location}</div>}
                        </>
                      );
                      return href ? (
                        <Link
                          key={event.id}
                          href={href}
                          className={className}
                          style={{ top: `${topOffset}px`, height: `${height}px`, minHeight: "24px" }}
                          title={`${event.title} - ${event.time} (${event.duration})`}
                        >
                          {body}
                        </Link>
                      ) : (
                        <div
                          key={event.id}
                          className={className}
                          style={{ top: `${topOffset}px`, height: `${height}px`, minHeight: "24px" }}
                          title={`${event.title} - ${event.time} (${event.duration})`}
                        >
                          {body}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* MonthView                                                          */
/* ------------------------------------------------------------------ */

export function MonthView({
  events, selectedDay, onSelectDay,
}: {
  events: CalendarEvent[]; selectedDay: number; onSelectDay: (day: number) => void;
}) {
  const eventsByDay = useMemo(() => {
    const map = new Map<number, CalendarEvent[]>();
    for (const event of events) {
      const list = map.get(event.day) ?? [];
      list.push(event);
      map.set(event.day, list);
    }
    return map;
  }, [events]);

  const selectedDayEvents = events
    .filter((e) => e.day === selectedDay)
    .sort((a, b) => parseTimeToHour(a.time) - parseTimeToHour(b.time));

  return (
    <div className="flex-1 p-4 md:p-6 overflow-y-auto">
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
        <div className="grid grid-cols-7 border-b border-gray-200">
          {DAYS.map((day) => (
            <div key={day} className="py-2.5 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">{day}</div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {miniCalendarDays.map((d, i) => {
            const isCurrent = d.current;
            const isSelected = isCurrent && d.day === selectedDay;
            const dayEvents = isCurrent ? eventsByDay.get(d.day) ?? [] : [];
            const count = dayEvents.length;
            return (
              <div
                key={i}
                className={`min-h-[80px] md:min-h-[100px] p-2 border-t border-r border-gray-100 text-left transition-colors relative ${
                  isSelected ? "bg-blue-50 ring-2 ring-inset ring-blue-500"
                    : isCurrent ? "hover:bg-gray-50" : "bg-gray-50/50"
                } ${i % 7 === 6 ? "border-r-0" : ""}`}
              >
                {isCurrent ? (
                  <button
                    type="button"
                    onClick={() => onSelectDay(d.day)}
                    aria-label={`Show ${MONTHS[1]} ${d.day}`}
                    aria-current={isSelected ? "date" : undefined}
                    className="absolute inset-0 cursor-pointer"
                  />
                ) : null}
                <span className={`relative z-10 pointer-events-none text-sm font-medium inline-flex items-center justify-center w-7 h-7 rounded-full ${
                  isSelected ? "bg-blue-600 text-white" : isCurrent ? "text-gray-900" : "text-gray-300"
                }`}>{d.day}</span>
                {count > 0 && (
                  <div className="relative z-10 mt-1 space-y-0.5">
                    {dayEvents.slice(0, 2).map((evt) => {
                      const href = getEventHref(evt);
                      const chipClass = `${evt.color} text-white text-[10px] px-1.5 py-0.5 rounded truncate leading-tight hidden md:block no-underline`;
                      return href ? (
                        <Link key={evt.id} href={href} className={chipClass}>{evt.title}</Link>
                      ) : (
                        <div key={evt.id} className={chipClass}>{evt.title}</div>
                      );
                    })}
                    {count > 2 && <div className="text-[10px] text-gray-500 px-1.5 hidden md:block">+{count - 2} more</div>}
                    <div className="flex gap-0.5 md:hidden">
                      {dayEvents.slice(0, 4).map((evt) => (
                        <span key={evt.id} className={`w-1.5 h-1.5 rounded-full ${evt.color}`} />
                      ))}
                      {count > 4 && <span className="text-[9px] text-gray-400 leading-none">+{count - 4}</span>}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
          {MONTHS[1]} {selectedDay} &mdash; {getWeekday(selectedDay)}
        </h2>
        {selectedDayEvents.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-6 text-center">
            <Calendar className="w-8 h-8 text-gray-300 mx-auto mb-2" />
            <p className="text-gray-500 text-sm">No events on this day</p>
          </div>
        ) : (
          <div className="space-y-2">
            {selectedDayEvents.map((event) => {
              const href = getEventHref(event);
              const className = "bg-white rounded-xl border border-gray-200 p-3 flex items-center gap-3 no-underline";
              const body = (
                <>
                  <div className={`w-2 h-8 rounded-full ${event.color} shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-medium text-gray-900 block truncate">{event.title}</span>
                    <div className="flex flex-wrap gap-x-3 text-xs text-gray-500 mt-0.5">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{event.time} ({event.duration})</span>
                      {event.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{event.location}</span>}
                    </div>
                  </div>
                </>
              );
              return href ? (
                <Link key={event.id} href={href} className={`${className} hover:shadow-sm transition-shadow`}>{body}</Link>
              ) : (
                <div key={event.id} className={className}>{body}</div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export const dynamic = "force-static";

import Link from "next/link";
import { Clock, MapPin, Users } from "lucide-react";

import { SidebarToggle, TemplateChrome } from "../_components/template-chrome";
import {
  AGENDA_DAYS,
  CALENDAR_YEAR,
  INITIAL_EVENTS,
  MONTHS,
  TEMPLATE_BASE,
} from "../_data";

export default function AgendaPage() {
  return (
    <TemplateChrome active="agenda">
      <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-3 flex items-center gap-3 sticky top-0 z-30">
        <SidebarToggle />
        <div>
          <h1 className="text-lg font-semibold text-gray-900">Agenda</h1>
          <p className="text-xs text-gray-500">
            {INITIAL_EVENTS.length} events across {AGENDA_DAYS.length} days
          </p>
        </div>
        <div className="flex-1" />
        <Link
          href={`${TEMPLATE_BASE}/calendar`}
          className="px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-colors no-underline"
        >
          Month view
        </Link>
      </header>

      <div className="flex-1 p-4 md:p-6 overflow-y-auto">
        <div className="max-w-3xl">
          {AGENDA_DAYS.map((group) => (
            <section key={group.day} className="mb-8">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                {group.weekday}, {MONTHS[1]} {group.day}, {CALENDAR_YEAR}
              </h2>
              <div className="space-y-2">
                {group.events.map((event) => (
                  <Link
                    key={event.id}
                    href={`${TEMPLATE_BASE}/events/${event.slug}`}
                    className="bg-white rounded-xl border border-gray-200 p-3 flex items-center gap-3 hover:shadow-sm transition-shadow no-underline"
                  >
                    <div className={`w-2 h-10 rounded-full ${event.color} shrink-0`} />
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-medium text-gray-900 block truncate">{event.title}</span>
                      <div className="flex flex-wrap gap-x-3 text-xs text-gray-500 mt-0.5">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />{event.time} ({event.duration})
                        </span>
                        {event.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />{event.location}
                          </span>
                        )}
                        {event.attendees && (
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />{event.attendees} attendees
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </TemplateChrome>
  );
}

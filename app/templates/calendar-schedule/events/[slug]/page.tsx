export const dynamic = "force-static";

import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Clock, MapPin, User, Users } from "lucide-react";

import { EventRsvp } from "../../_components/event-rsvp";
import { SidebarToggle, TemplateChrome } from "../../_components/template-chrome";
import {
  CALENDAR_YEAR,
  INITIAL_EVENTS,
  MONTHS,
  TEMPLATE_BASE,
  getEvent,
  getEventsForDay,
  getWeekday,
} from "../../_data";

export function generateStaticParams() {
  return INITIAL_EVENTS.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = getEvent(slug);
  return event
    ? {
        title: `${event.title} — CalendarKit`,
        description: event.notes,
      }
    : { title: "Event not found — CalendarKit" };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();

  const sameDayEvents = getEventsForDay(event.day).filter(
    (entry) => entry.slug !== event.slug,
  );

  return (
    <TemplateChrome active="event">
      <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-3 flex items-center gap-3 sticky top-0 z-30">
        <SidebarToggle />
        <Link
          href={`${TEMPLATE_BASE}/calendar`}
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors no-underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to calendar
        </Link>
        <div className="flex-1" />
        <Link
          href={`${TEMPLATE_BASE}/agenda`}
          className="px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-colors no-underline"
        >
          Agenda
        </Link>
      </header>

      <div className="flex-1 p-4 md:p-6 overflow-y-auto">
        <article className="max-w-3xl">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className={`h-1.5 ${event.color}`} />
            <div className="p-6 md:p-8">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                {MONTHS[1]} {event.day}, {CALENDAR_YEAR} / {getWeekday(event.day)}
              </p>
              <h1 className="mt-2 text-2xl md:text-3xl font-bold text-gray-900">{event.title}</h1>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
                  <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500">Time</p>
                    <p className="text-sm font-medium text-gray-900">{event.time} ({event.duration})</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
                  <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500">Location</p>
                    <p className="text-sm font-medium text-gray-900">{event.location ?? "Not set"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
                  <Users className="w-4 h-4 text-gray-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500">Attendees</p>
                    <p className="text-sm font-medium text-gray-900">
                      {event.attendees ? `${event.attendees} people` : "No guest list"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
                  <User className="w-4 h-4 text-gray-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500">Host</p>
                    <p className="text-sm font-medium text-gray-900">{event.host ?? "Team calendar"}</p>
                  </div>
                </div>
              </div>

              <EventRsvp eventTitle={event.title} />

              <div className="mt-8 border-t border-gray-100 pt-6">
                <h2 className="text-sm font-semibold text-gray-900">Notes</h2>
                <p className="mt-2 text-sm leading-7 text-gray-600">{event.notes}</p>
              </div>

              <div className="mt-8 border-t border-gray-100 pt-6">
                <h2 className="text-sm font-semibold text-gray-900">Who is coming</h2>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {Array.from({ length: Math.min(event.attendees ?? 1, 5) }).map((_, index) => (
                      <span
                        key={index}
                        className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center"
                      >
                        <User className="w-3.5 h-3.5 text-gray-400" />
                      </span>
                    ))}
                  </div>
                  <p className="text-sm leading-6 text-gray-600">
                    {event.attendees
                      ? `${event.attendees} people are invited. Hosted by ${event.host ?? "the team"}.`
                      : `Hosted by ${event.host ?? "the team"}.`}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {sameDayEvents.length > 0 && (
            <section className="mt-6">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Also on {MONTHS[1]} {event.day}
              </h2>
              <div className="space-y-2">
                {sameDayEvents.map((entry) => (
                  <Link
                    key={entry.id}
                    href={`${TEMPLATE_BASE}/events/${entry.slug}`}
                    className="bg-white rounded-xl border border-gray-200 p-3 flex items-center gap-3 hover:shadow-sm transition-shadow no-underline"
                  >
                    <div className={`w-2 h-8 rounded-full ${entry.color} shrink-0`} />
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-medium text-gray-900 block truncate">{entry.title}</span>
                      <span className="text-xs text-gray-500">{entry.time} ({entry.duration})</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <nav className="mt-6 flex flex-wrap gap-2">
            <Link
              href={TEMPLATE_BASE}
              className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors no-underline"
            >
              Back to schedule
            </Link>
            <Link
              href={`${TEMPLATE_BASE}/agenda`}
              className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors no-underline"
            >
              View the full agenda
            </Link>
          </nav>
        </article>
      </div>
    </TemplateChrome>
  );
}

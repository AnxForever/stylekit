// Shared content and helpers for the CalendarKit template project.
// Every route in app/templates/calendar-schedule reads from this file.

export const TEMPLATE_BASE = "/templates/calendar-schedule";
export const CALENDAR_YEAR = 2026;
export const CALENDAR_MONTH = 1;
export const TODAY_DAY = 18;
export const DAYS_IN_MONTH = 28;
export const MONTH_LABEL = "February 2026";

export const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const DAYS_FULL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
export const WORK_HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
export const EVENT_COLORS = [
  "bg-blue-500", "bg-purple-500", "bg-green-500", "bg-orange-500", "bg-pink-500",
  "bg-indigo-500", "bg-teal-500", "bg-violet-500", "bg-red-500", "bg-amber-500",
];

export interface CalendarEvent {
  id: number;
  /** Seeded events have a detail page; events created in the browser do not. */
  slug?: string;
  title: string;
  time: string;
  duration: string;
  color: string;
  location?: string;
  attendees?: number;
  day: number;
  host?: string;
  notes?: string;
}

export interface SeededEvent extends CalendarEvent {
  slug: string;
}

export interface NewEventFormData {
  title: string;
  day: string;
  time: string;
  duration: string;
  color: string;
  location: string;
}

export const INITIAL_EVENTS: SeededEvent[] = [
  {
    id: 1,
    slug: "team-standup",
    title: "Team Standup",
    time: "9:00 AM",
    duration: "30m",
    color: "bg-blue-500",
    location: "Zoom",
    attendees: 8,
    day: 18,
    host: "Sarah Chen",
    notes: "Daily sync for the product team. Keep updates to one minute each: what shipped, what is blocked, and what needs a decision today.",
  },
  {
    id: 2,
    slug: "design-review",
    title: "Design Review",
    time: "10:30 AM",
    duration: "1h",
    color: "bg-purple-500",
    location: "Room A",
    attendees: 5,
    day: 18,
    host: "Marcus Webb",
    notes: "Walk through the new dashboard states before they go to engineering. Bring the empty state and the loading state, not just the happy path.",
  },
  {
    id: 3,
    slug: "lunch-with-sarah",
    title: "Lunch with Sarah",
    time: "12:00 PM",
    duration: "1h",
    color: "bg-green-500",
    location: "Cafe",
    day: 18,
    host: "Sarah Chen",
    notes: "Catch-up lunch to talk through the next quarter and the onboarding rewrite. No agenda, just a table by the window.",
  },
  {
    id: 4,
    slug: "sprint-planning",
    title: "Sprint Planning",
    time: "2:00 PM",
    duration: "1.5h",
    color: "bg-orange-500",
    location: "Zoom",
    attendees: 12,
    day: 18,
    host: "Priya Nair",
    notes: "Scope the sprint, confirm capacity, and close the two open questions on the billing migration.",
  },
  {
    id: 5,
    slug: "one-on-one-with-manager",
    title: "1:1 with Manager",
    time: "4:00 PM",
    duration: "30m",
    color: "bg-pink-500",
    location: "Office",
    day: 18,
    host: "Daniel Okafor",
    notes: "Monthly one-on-one. Bring the growth plan doc and the list of blockers from the platform work.",
  },
  {
    id: 6,
    slug: "product-sync",
    title: "Product Sync",
    time: "10:00 AM",
    duration: "45m",
    color: "bg-indigo-500",
    attendees: 6,
    day: 19,
    host: "Elena Ruiz",
    notes: "Align design, engineering, and support on the release timeline for the scheduling beta.",
  },
  {
    id: 7,
    slug: "code-review-session",
    title: "Code Review Session",
    time: "2:00 PM",
    duration: "1h",
    color: "bg-teal-500",
    attendees: 4,
    day: 19,
    host: "Tom Yao",
    notes: "Open review block for the calendar sync branch. Pair on the timezone edge cases first.",
  },
  {
    id: 8,
    slug: "workshop-react-patterns",
    title: "Workshop: React Patterns",
    time: "11:00 AM",
    duration: "2h",
    color: "bg-violet-500",
    location: "Auditorium",
    attendees: 25,
    day: 20,
    host: "Priya Nair",
    notes: "Hands-on workshop on server components, suspense boundaries, and the patterns we keep re-implementing by hand.",
  },
  {
    id: 9,
    slug: "client-presentation",
    title: "Client Presentation",
    time: "3:00 PM",
    duration: "1h",
    color: "bg-red-500",
    location: "Board Room",
    attendees: 8,
    day: 20,
    host: "Daniel Okafor",
    notes: "Present the first milestone to the client team. Demo the scheduling flow end to end and leave time for questions.",
  },
  {
    id: 10,
    slug: "team-retro",
    title: "Team Retro",
    time: "10:00 AM",
    duration: "1h",
    color: "bg-amber-500",
    location: "Zoom",
    attendees: 10,
    day: 21,
    host: "Sarah Chen",
    notes: "Close the sprint with three prompts: what worked, what slowed us down, and one change to try next sprint.",
  },
  {
    id: 11,
    slug: "marketing-sync",
    title: "Marketing Sync",
    time: "9:00 AM",
    duration: "30m",
    color: "bg-blue-500",
    location: "Zoom",
    attendees: 4,
    day: 16,
    host: "Elena Ruiz",
    notes: "Review the launch copy and the asset list for the February announcement.",
  },
  {
    id: 12,
    slug: "investor-update",
    title: "Investor Update",
    time: "1:00 PM",
    duration: "1h",
    color: "bg-red-500",
    location: "Board Room",
    attendees: 6,
    day: 16,
    host: "Daniel Okafor",
    notes: "Monthly update covering retention, pipeline, and the hiring plan for the next two quarters.",
  },
  {
    id: 13,
    slug: "engineering-all-hands",
    title: "Engineering All-Hands",
    time: "3:00 PM",
    duration: "1h",
    color: "bg-purple-500",
    location: "Auditorium",
    attendees: 40,
    day: 17,
    host: "Tom Yao",
    notes: "Roadmap review and an open Q&A with the platform team. The recording is shared with the wider company afterwards.",
  },
  {
    id: 14,
    slug: "yoga-class",
    title: "Yoga Class",
    time: "8:00 AM",
    duration: "1h",
    color: "bg-green-500",
    location: "Gym",
    day: 22,
    host: "Studio Front Desk",
    notes: "Slow flow session, all levels. Mats are provided; arrive ten minutes early to set up.",
  },
  {
    id: 15,
    slug: "quarterly-review",
    title: "Quarterly Review",
    time: "11:00 AM",
    duration: "2h",
    color: "bg-orange-500",
    location: "Board Room",
    attendees: 15,
    day: 24,
    host: "Daniel Okafor",
    notes: "Review the quarter against plan: revenue, delivery, and the three bets we made in January.",
  },
  {
    id: 16,
    slug: "hackathon-kickoff",
    title: "Hackathon Kickoff",
    time: "9:00 AM",
    duration: "1h",
    color: "bg-teal-500",
    location: "Main Hall",
    attendees: 50,
    day: 25,
    host: "Sarah Chen",
    notes: "Kickoff for the two-day internal hackathon. Team formation, judging criteria, and the demo schedule.",
  },
  {
    id: 17,
    slug: "coffee-chat",
    title: "Coffee Chat",
    time: "3:00 PM",
    duration: "30m",
    color: "bg-amber-500",
    location: "Cafe",
    day: 23,
    host: "Marcus Webb",
    notes: "Informal coffee with the design team. Open to anyone curious about the research practice.",
  },
];

function buildMiniCalendarDays(): { day: number; current: boolean }[] {
  const year = CALENDAR_YEAR;
  const month = CALENDAR_MONTH;
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();
  const days: { day: number; current: boolean }[] = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    days.push({ day: prevMonthDays - i, current: false });
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({ day: i, current: true });
  }
  const remaining = 42 - days.length;
  for (let i = 1; i <= remaining; i++) {
    days.push({ day: i, current: false });
  }
  return days;
}

export const miniCalendarDays = buildMiniCalendarDays();

export function parseTimeToHour(time: string): number {
  const match = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return 9;
  let hour = parseInt(match[1], 10);
  const minute = parseInt(match[2], 10);
  const period = match[3].toUpperCase();
  if (period === "PM" && hour !== 12) hour += 12;
  if (period === "AM" && hour === 12) hour = 0;
  return hour + minute / 60;
}

export function parseDurationToHours(duration: string): number {
  const match = duration.match(/^([\d.]+)\s*(h|m)$/i);
  if (!match) return 1;
  const value = parseFloat(match[1]);
  return match[2].toLowerCase() === "m" ? value / 60 : value;
}

export function formatHour(hour: number): string {
  if (hour === 0 || hour === 24) return "12 AM";
  if (hour === 12) return "12 PM";
  if (hour < 12) return `${hour} AM`;
  return `${hour - 12} PM`;
}

export function getWeekDays(selectedDay: number): number[] {
  const date = new Date(CALENDAR_YEAR, CALENDAR_MONTH, selectedDay);
  const dayOfWeek = date.getDay();
  const startDay = selectedDay - dayOfWeek;
  const daysInMonth = new Date(CALENDAR_YEAR, CALENDAR_MONTH + 1, 0).getDate();
  return Array.from({ length: 7 }, (_, i) => {
    const d = startDay + i;
    if (d < 1 || d > daysInMonth) return d;
    return d;
  });
}

export function getWeekday(day: number): string {
  return DAYS_FULL[new Date(CALENDAR_YEAR, CALENDAR_MONTH, day).getDay()];
}

export function getEvent(slug: string): SeededEvent | undefined {
  return INITIAL_EVENTS.find((event) => event.slug === slug);
}

export function getEventHref(event: CalendarEvent): string | undefined {
  return event.slug ? `${TEMPLATE_BASE}/events/${event.slug}` : undefined;
}

export function getEventsForDay(day: number): SeededEvent[] {
  return INITIAL_EVENTS.filter((event) => event.day === day).sort(
    (a, b) => parseTimeToHour(a.time) - parseTimeToHour(b.time),
  );
}

export interface AgendaDay {
  day: number;
  weekday: string;
  events: SeededEvent[];
}

export const AGENDA_DAYS: AgendaDay[] = Array.from(
  new Set(INITIAL_EVENTS.map((event) => event.day)),
)
  .sort((a, b) => a - b)
  .map((day) => ({
    day,
    weekday: getWeekday(day),
    events: getEventsForDay(day),
  }));

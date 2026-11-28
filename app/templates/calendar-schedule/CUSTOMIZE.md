# Customize CalendarKit

CalendarKit is a multi-page calendar template built with the Next.js App Router.
Every route reads its content from `_data.ts`, and the sidebar shell is shared by
all pages, so most edits happen in two files.

## File map

| Path | Purpose |
| --- | --- |
| `page.tsx` | Home route. Day and week schedule with the New Event dialog. |
| `calendar/page.tsx` | Full month grid with day selection. |
| `agenda/page.tsx` | Chronological list of every event, grouped by day. |
| `events/[slug]/page.tsx` | Event detail: time, location, attendees, notes, local RSVP. |
| `not-found.tsx` | Styled 404 for unknown event slugs. |
| `_data.ts` | Events, types, calendar constants, and date helpers. |
| `_components/template-chrome.tsx` | Sidebar shell, mobile menu, primary navigation, mini calendar. |
| `_components/calendar-views.tsx` | Day, week, and month views used by the route pages. |
| `_components/new-event-modal.tsx` | New Event dialog used on the home route. |
| `_components/event-rsvp.tsx` | Local RSVP buttons on the event detail page. |
| `layout.tsx` | Route metadata. |

## Edit the content

1. Open `_data.ts`.
2. Update `INITIAL_EVENTS`. Each entry keeps the shape in `SeededEvent`:
   `id`, `slug`, `title`, `time`, `duration`, `color`, `location`, `attendees`,
   `day`, `host`, and `notes`.
3. The `slug` is the event URL. It is used by `events/[slug]/page.tsx` and by
   `generateStaticParams`, so changing a slug changes the detail URL.
4. Add a new event by copying a block and giving it a unique `id` and `slug`.
   The month grid, day view, week view, agenda, and event pages all update.
5. Calendar-wide values live at the top of the file: `CALENDAR_YEAR`,
   `CALENDAR_MONTH`, `TODAY_DAY`, `DAYS_IN_MONTH`, and `MONTH_LABEL`. The
   template is written around February 2026 in this demo month.
6. Sidebar content such as the brand name, the "My Calendars" list, and the
   Settings / Notifications rows live in `_components/template-chrome.tsx`.

## Edit the colors

- Event colors are Tailwind classes in `EVENT_COLORS` and in each event's
  `color` field. Use any Tailwind background class that reads well with white
  text, for example `bg-emerald-500`.
- The interface accent is blue. Search for `blue-600`, `blue-50`, and
  `blue-700` in the pages and components to swap in another accent.
- The page background (`bg-gray-50`), cards (`bg-white`), and borders
  (`border-gray-200`) are plain Tailwind classes, so you can retheme the
  template by replacing those tokens consistently.

## Edit the fonts

The template uses the default Tailwind sans stack. To use a custom font:

1. Import it from `next/font/google` in `layout.tsx`.
2. Apply the generated `className` to a wrapper element, or set it on `<html>`
   through a local wrapper in the same file.
3. Keep the same sizes and weights in the components so the layout stays intact.

## Add a route

Create a folder under `app/templates/calendar-schedule/`, add a `page.tsx` that
renders `<TemplateChrome active="...">`, and add the link to `NAV_ITEMS` in
`_components/template-chrome.tsx`. Every page reads its content from `_data.ts`
so the new route stays in sync with the rest of the template.

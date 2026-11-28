# Customizing the Dashboard with Charts template

A dark analytics dashboard with a persistent sidebar, CSS-only charts, a sortable
contributor table, and local-only reports and settings pages.

## File map

| File | What it holds |
| --- | --- |
| `page.tsx` | Home route: date range filter, stat cards, revenue bar chart, growth trend, contributor table |
| `analytics/page.tsx` | Deeper breakdown: session volume, conversion trend, channels, funnel, hourly heat, devices, regions |
| `reports/page.tsx` | Report list with a local date-range filter and simulated export actions |
| `users/page.tsx` | Contributor directory with local search and summary totals |
| `settings/page.tsx` | Local-only preference form with save feedback |
| `not-found.tsx` | 404 page rendered inside the dashboard shell |
| `layout.tsx` | Template metadata (title and description) |
| `_data.ts` | All copy, navigation, chart series, report entries, and preference defaults |
| `_components/template-chrome.tsx` | Sidebar, top bar, notifications, and page shell |
| `_components/dashboard-blocks.tsx` | Reusable stat cards, date range picker, bar chart, trend chart, and contributor table |

## Edit content

1. Open `_data.ts`.
2. Update `statsByRange`, `barDataByRange`, and `lineDataByRange` to change the home
   dashboard. Each entry is keyed by `7d`, `30d`, `90d`, or `1y`.
3. Update `analyticsStatsByRange`, `sessionDataByRange`, `conversionDataByRange`,
   `ANALYTICS_CHANNELS`, `ANALYTICS_FUNNEL`, `ANALYTICS_DEVICES`, `ANALYTICS_REGIONS`,
   and `ANALYTICS_HOURS` for the analytics page.
4. Edit `TABLE_ROWS` to change the contributor table shown on the home and users pages.
5. Edit `REPORTS` for the report list, and `DEFAULT_PREFERENCES` plus the option arrays
   (`CURRENCY_OPTIONS`, `THEME_OPTIONS`, `DENSITY_OPTIONS`, `TIMEZONE_OPTIONS`) for settings.
6. Change `ADMIN_USER` and `NOTIFICATIONS` for the sidebar footer and the bell menu.
7. To add or rename a section, update `DASHBOARD_NAV`, `DASHBOARD_ROUTES`, and
   `DASHBOARD_META`, then add the matching folder under the template root.

## Edit colors

The palette is Tailwind utility classes, so no config file is required.

- Page background and text: `bg-gray-950 text-gray-100` in `_components/template-chrome.tsx`.
- Panels: `bg-gray-900 border-gray-800` on cards across `page.tsx`, `analytics/page.tsx`,
  `reports/page.tsx`, `users/page.tsx`, and `settings/page.tsx`.
- Accent: `blue-600` / `blue-400` for buttons, active navigation, and bars. Replace it with
  another Tailwind color (for example `teal` or `violet`) in the same files.
- Chart colors are hard-coded in `_components/dashboard-blocks.tsx`
  (`#3b82f6` in `AreaChart`) and in `analytics/page.tsx` (conic gradient and hourly heat cells).
- Status badges live in `statusBadgeClass` inside `_components/dashboard-blocks.tsx`.

## Edit fonts and type scale

The template uses the default Tailwind sans stack. To change it, add a font in
`layout.tsx` with `next/font/google`, wrap `children` in a `<div className={font.className}>`,
and keep the existing `text-*` sizes. Numeric emphasis uses `font-semibold` and `font-bold`;
section labels use `text-xs uppercase tracking-wider`.

## Notes

- All interactions are local: date filters, search, exports, and preferences never call a
  server and reset on reload.
- Chart cards are pure CSS and SVG, so they need no charting dependency.

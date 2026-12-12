# Warm Dashboard - Customize

A warm, calm admin dashboard: sidebar navigation, metric cards, CSS-only bar charts, a customer table, and a local settings form. All data lives in plain TypeScript, so the template runs without a backend.

## File map

```
app/templates/warm-dashboard/
  _data.ts                        All content, types, and route map
  _components/template-chrome.tsx Sidebar, top bar, notifications, back button
  _components/overview-view.tsx   Home dashboard: stats, chart, activity, projects
  _components/analytics-view.tsx  Analytics metrics, traffic chart, sources
  layout.tsx                      Metadata (title, description)
  page.tsx                        Home route / overview
  analytics/page.tsx              /analytics
  customers/page.tsx              /customers - search + status filter
  reports/page.tsx                /reports - report cards, CSS charts, history
  settings/page.tsx               /settings - local profile + notification form
  not-found.tsx                   404 page inside the same shell
```

## Routes and navigation

Every sidebar entry is defined once in `_data.ts`, and all paths live in one map:

```ts
export const DASHBOARD_ROUTES = {
  overview: "/templates/warm-dashboard",
  analytics: "/templates/warm-dashboard/analytics",
  customers: "/templates/warm-dashboard/customers",
  reports: "/templates/warm-dashboard/reports",
  settings: "/templates/warm-dashboard/settings",
};

export const DASHBOARD_NAV = [
  { icon: Home, label: "概览", key: "overview", href: DASHBOARD_ROUTES.overview },
  ...
];
```

`DASHBOARD_BASE` is `DASHBOARD_ROUTES.overview`. If you move the template to another folder, update the five paths in `DASHBOARD_ROUTES` and every sidebar, home, and 404 link follows. To add a page, create the route folder, add an entry to `DASHBOARD_NAV`, and add matching copy in `DASHBOARD_META` (the top bar reads its title and subtitle from there).

Each page passes its own key to the shell: `<TemplateChrome active="customers">`. The active key gets `aria-current="page"` and the teal highlight.

## Edit content

Everything the pages render comes from `_data.ts`:

- `DASHBOARD_STATS` - home metric cards (label, value, change, color, icon).
- `CHART_DATA_BY_RANGE` / `CHART_LABELS_BY_RANGE` - the 7/30/90 day bar chart.
- `RECENT_ACTIVITY` - activity feed items.
- `PROJECTS` - project table rows; new rows added on the page are local-only.
- `ANALYTICS_METRICS`, `ANALYTICS_CHART_DATA`, `TRAFFIC_SOURCES` - analytics page.
- `CUSTOMERS` - customer table (`name`, `email`, `role`, `status`, `joined`, `lastActive`).
- `REPORTS`, `REPORT_HISTORY`, `REPORT_STATUS_COLORS` - reports page cards, charts, and history.
- `NOTIFICATION_SETTINGS`, `LANGUAGE_OPTIONS`, `PROFILE_DEFAULTS` - settings page.
- `NOTIFICATIONS` - the bell dropdown; each entry has an `href` to a real route.

Icons come from `lucide-react`. Pick any icon and assign it to the `icon` field; the type is `LucideIcon`.

## Colors

The palette is repeated as Tailwind arbitrary values in the components and in `_data.ts`:

| Token | Value | Used for |
| --- | --- | --- |
| Page background | `#faf8f5` | shell, chart tracks |
| Teal | `#4a9d9a` | primary actions, active nav, first chart series |
| Amber | `#e8b86d` | secondary series, avatars |
| Clay | `#c17767` | negative deltas, warnings |
| Sage | `#6b8e8e` | third series, completed states |

Replace the hex values across the folder (a project-wide find and replace works) to re-skin the dashboard. Bar colors in reports and analytics are also set through `style={{ backgroundColor }}`, so update `REPORT_STATUS_COLORS` and `TRAFFIC_SOURCES` as well.

## Fonts

The template uses the Tailwind default sans stack; no `next/font` is required. To switch fonts, import one in `layout.tsx` and set it on the shell wrapper in `_components/template-chrome.tsx`:

```tsx
const inter = Inter({ subsets: ["latin"] });
// ...
<div className={`${inter.className} min-h-screen bg-[#faf8f5] text-gray-800`}>
```

## Behavior notes

- Charts are plain divs with percentage heights; there is no chart library. The analytics and overview charts use mouse state for tooltips, the reports chart uses CSS `group-hover`.
- The customer search, status filters, invite form, and detail dialog are local React state.
- The settings form and notification switches only update local state and show inline feedback; nothing is sent to a server.
- The sidebar collapses with the toggle in the top bar and becomes an overlay on small screens with a dismissible scrim.

# Customize the Shadcn Analytics template

A multi-page analytics dashboard built with the App Router. Every page shares one
chrome (collapsible sidebar plus top bar) and reads its content from a single
data module. All interactions are client-side only.

## File map

| Path | Purpose |
| --- | --- |
| `page.tsx` | Dashboard home: KPI cards, visitor area chart with a 3 months / 30 days / 7 days switch, paginated document table. |
| `lifecycle/page.tsx` | Stage pipeline with workspace counts, a per-stage filter, and document/workflow cards. |
| `analytics/page.tsx` | Traffic sources, device split, and a CSS-only sessions chart with a local range switch. |
| `projects/page.tsx` | Project cards with owner, status, progress, budget, spend, and linked document counts. |
| `team/page.tsx` | Member table with role, focus, workload, review cadence, and availability filter. |
| `data-library/page.tsx` | Dataset table with source, row count, freshness, owner, and local metadata search. |
| `reports/page.tsx` | Report cards built from the document rows, with local export feedback. |
| `word-assistant/page.tsx` | Prompt/asset list plus an editable draft preview with local approve and reset actions. |
| `settings/page.tsx` | Local-only preference form with save and reset feedback. |
| `get-help/page.tsx` | FAQ accordion plus support links into the other modules. |
| `search/page.tsx` | Local search across pages, documents, projects, and datasets with an empty state. |
| `not-found.tsx` | 404 page rendered inside the same chrome, linking back to the dashboard. |
| `layout.tsx` | Route-level metadata for the whole template. |
| `_data.ts` | All copy, navigation, chart series, table rows, lifecycle, project, team, library, assistant, help, and settings data. |
| `_components/template-chrome.tsx` | Sidebar, top bar, active navigation state, mobile backdrop, and the back button. |

Routes: `/templates/shadcn-analytics`, `/lifecycle`, `/analytics`, `/projects`,
`/team`, `/data-library`, `/reports`, `/word-assistant`, `/settings`, `/get-help`,
`/search`.

## Edit content

- Navigation labels and destinations: `navMain`, `navDocuments`, and `navSecondary`
  in `_data.ts`. Add a key to `AnalyticsRouteKey` and `ANALYTICS_ROUTES` when you add
  a route, then pass the same key as `active` to `TemplateChrome`.
- Dashboard numbers: `statCards`, `chartData`, and `tableData` in `_data.ts`.
  The chart filters `chartData` around `2024-06-30` inside `page.tsx`; move that
  reference date if you shift the timeline.
- Lifecycle page: `lifecycleStages` holds the workspace counts and stage copy;
  `lifecycleDocuments` holds the cards shown under each stage. Keep stage names in
  sync with `LifecycleStageName`.
- Projects page: `projectRows` drives the summary cards and project list. `budget`
  and `spent` are numbers formatted with `Intl.NumberFormat`; `documents` points at
  lifecycle document ids.
- Team page: `teamMembers` drives the table. `workload` is a percentage and
  `status` controls the availability filter.
- Data library: `libraryDatasets` holds every table row. The search box filters
  name, source, owner, format, description, and tags locally.
- Word assistant: `wordAssets` holds the prompt and template draft for each asset.
  Edits, approvals, and resets live in page state and are never submitted.
- Get help: `helpFaqs` fills the accordion and `supportLinks` renders the link
  cards. Routes come from `ANALYTICS_ROUTES`, so links follow route renames.
- Search: the index is assembled in `search/page.tsx` from the nav arrays,
  `tableData`, `projectRows`, and `libraryDatasets`. Add a source there when you
  introduce a new record type.
- Analytics page: `TRAFFIC_BY_RANGE` holds one snapshot per range (`90d`, `30d`,
  `7d`). Each snapshot owns its totals, source sessions, device sessions, and bar
  series, so the percentages update on their own.
- Reports page: cards come from `tableData`, so one edit updates both the dashboard
  table and the report cards. Pipeline counts live in `lifecycleStages`.
- Settings page: `DEFAULT_SETTINGS` sets the initial form values, and
  `DENSITY_OPTIONS` / `EXPORT_FORMAT_OPTIONS` set the segmented choices.

## Edit colors

The template is monochrome: `bg-zinc-900` / `dark:bg-zinc-100` for emphasis,
`border-zinc-200` / `dark:border-zinc-800` for surfaces, and emerald/red accents for
positive and negative changes. Swap those utilities in the page files, or replace
`zinc` with a palette that matches your brand. Keep the paired `dark:` classes so the
dashboard still works in both themes.

## Edit fonts

`layout.tsx` only exports metadata, so the template inherits the site font. To use a
different typeface, load it with `next/font/google` in `layout.tsx` and wrap
`children` in a `<div className={font.className}>` there. Change weights in the same
call; the pages use `font-semibold` and `tabular-nums` for numbers, so pick a family
with solid tabular figures.

## Behavior notes

- The sidebar toggle is local state; on small screens the sidebar becomes an overlay
  and the backdrop closes it.
- The lifecycle stage filter, project and team status filters, data library search,
  word assistant draft editor, help accordion, and workspace search never leave the
  page. Nothing is persisted, submitted, or fetched.
- Report exports, the analytics range switch, and the settings form follow the same
  local-only pattern.

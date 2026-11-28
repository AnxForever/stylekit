# Kontur - Frosted Glass CRM

A frosted-glass CRM dashboard exported from StyleKit. The template is a real
multi-page project: a dashboard, a pipeline board/list, a searchable contact
table, an account book, an invoice ledger, a document vault, an automations
console, a settings form, and a CSS-only reporting page.

## File map

| Path | Purpose |
| --- | --- |
| `layout.tsx` | Route segment metadata (title/description) |
| `page.tsx` | Dashboard: KPI row, revenue chart, pipeline board, contacts, activity rail |
| `_data.ts` | All sample content and types (deals, contacts, companies, invoices, documents, automations, settings, KPIs, tasks, colors, routes, nav) |
| `_fonts.ts` | `next/font/google` loaders (Archivo, IBM Plex Mono, Instrument Serif) |
| `_components/template-chrome.tsx` | Sidebar shell, top bar, mobile section nav; `active` marks the current route |
| `_components/crm-primitives.tsx` | `StageChip`, `OwnerDot`, `ToggleSwitch`, `Panel`, `PanelHeader`, `DealCard`, `KpiCard` |
| `deals/page.tsx` | Pipeline by stage with a local stage filter and board/list toggle |
| `contacts/page.tsx` | Contact table with local search |
| `companies/page.tsx` | Account book aggregated from contacts and pipeline deals, with stage filter and search |
| `invoices/page.tsx` | Derived invoice ledger with status filters, aging, and recent payments |
| `documents/page.tsx` | Document vault with type filter, search, and review queue |
| `automations/page.tsx` | Three automation rules with local enable switches and a run log |
| `settings/page.tsx` | Local workspace/currency/notification form with save feedback |
| `reports/page.tsx` | Summary cards, revenue bars, win-rate donut, stage mix, cycle time |
| `not-found.tsx` | 404 screen in the same shell |

Every internal link is absolute inside the project, for example
`/templates/crm-frosted-glass/deals`.

## Edit the content

1. Open `_data.ts`. Everything the pages render lives there: `CRM_KPIS`,
   `CRM_REVENUE`, `CRM_PIPELINE` (stage totals, average days, target days,
   deals), `CRM_CONTACTS`, `CRM_COMPANIES` (derived from pipeline deals and
   aggregated contact counts), `CRM_INVOICES` (derived from pipeline deals plus
   two archive payments), `CRM_DOCUMENTS`, `CRM_AUTOMATIONS`,
   `CRM_AUTOMATION_RUNS`, `CRM_NOTIFICATIONS`, `CRM_ACTIVITY`, `CRM_TASKS`,
   `CRM_WIN_RATE`, `CRM_PIPELINE_TOTAL`, `CRM_SETTINGS_DEFAULTS`, plus
   `CRM_SITE` and `CRM_OWNER` for the wordmark and the signed-in user.
2. Keep the types in sync when you add fields. `CrmStage` is a union of the four
   pipeline stages; add a stage there and it appears in filters, chips, reports,
   and `CRM_STAGES` at once (also update `STAGE_STYLES` in
   `_components/crm-primitives.tsx`). Invoice and document statuses have their
   own unions next to their data.
3. Routes live in `CRM_ROUTES`, page titles/summaries/breadcrumbs in
   `CRM_PAGE_META`, and navigation labels, counts, and hrefs in
   `CRM_NAV_GROUPS`. Add a route folder under
   `app/templates/crm-frosted-glass/`, add the key to `CrmRouteKey` and
   `CRM_ROUTES`, then add an item with the matching `key` to a group - the
   chrome marks it active automatically.
4. Charts on `reports/page.tsx` are derived from `_data.ts`: revenue bar heights
   come from `CRM_REVENUE[].value` (percent), stage bars from
   `totalValue`, cycle-time bars from `avgDays`, and the donut from
   `CRM_WIN_RATE.rate`. No chart library is involved.

## Edit the colors

`CRM_COLORS` in `_data.ts` is the single source of truth: `ink`, `paper`,
`card`, `line`, `green`, `amber`. Change those six values to re-theme the whole
project. A few one-off tints are inline where they only appear once
(`#EAE6DB` hairlines, `#2F2C22` chart bars, `#E9E5D9` / `#DFE8E3` / `#F0E6D2`
stage chips); search for them if you swap the palette.

## Edit the fonts

`_fonts.ts` exports three loaders. Swap the family, weights, or `subsets` there
and every page follows:

- `serif` (Instrument Serif) - wordmark and page titles
- `mono` (IBM Plex Mono) - labels, numbers, tables, buttons
- `sans` (Archivo) - body copy

## Interaction notes

- The deals stage filter and board/list toggle are local `useState`; contacts
  search, companies stage filter/search, invoice status filter, and documents
  type filter/search are local too. Automation switches and the settings form
  (including save feedback) never leave the browser. Nothing is fetched and
  nothing is persisted.
- The top-bar search box links to the contacts page, where the real search
  lives; `+ New Deal` links to the pipeline.

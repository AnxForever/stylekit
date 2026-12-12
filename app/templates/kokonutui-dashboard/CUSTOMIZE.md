# Customizing the KokonutUI Finance Dashboard

A neutral finance dashboard template: a persistent sidebar and topbar, account and
transaction cards, CSS-only analytics charts, a filterable activity feed, project
and department overviews, finance ledgers, a team directory with a permission
matrix, a local chat preview, a meeting RSVP list, and a local-only settings form.
Every route is static and all copy lives in `_data.ts`.

## File map

| File | Purpose |
| --- | --- |
| `page.tsx` | Home: account list, recent transactions, quick actions, goal cards |
| `analytics/page.tsx` | KPI cards, cash flow chart with a 7D / 30D / 90D switch, category and monthly tables |
| `organization/page.tsx` | Department ownership cards, budget split, and reporting lines |
| `projects/page.tsx` | Project budget cards with spent bars, owners, and delivery targets |
| `activity/page.tsx` | Activity feed with All / Incoming / Outgoing / Pending filter plus goal milestones |
| `transactions/page.tsx` | Full transaction ledger with type filter, status badges, and money-in / money-out totals |
| `invoices/page.tsx` | Invoice register derived from transactions with status filter and outstanding total |
| `payments/page.tsx` | Payment methods with a local default switch plus scheduled payouts |
| `members/page.tsx` | Searchable member directory with roles, teams, and access badges |
| `permissions/page.tsx` | Role / permission matrix with local toggles and a reset action |
| `chat/page.tsx` | Conversation list plus a thread with local send state |
| `meetings/page.tsx` | Upcoming and past meetings with local RSVP controls |
| `settings/page.tsx` | Local-only preference form with save feedback and a reset action |
| `not-found.tsx` | 404 page rendered inside the same chrome |
| `layout.tsx` | Page metadata |
| `_data.ts` | Routes, navigation, accounts, transactions, events, activity, analytics rows, organization, projects, invoices, payments, members, permissions, chat, meetings, settings options |
| `_components/template-chrome.tsx` | Sidebar, mobile menu, topbar breadcrumb, notification link, profile menu |

## Edit the content

1. **Routes** - `KOKONUT_BASE` plus `KOKONUT_ROUTES` in `_data.ts`. Links use the
   in-project form `/templates/kokonutui-dashboard/...` so they keep working after
   export. Change the base string only if the folder is renamed.
2. **Navigation** - `KOKONUT_NAV_SECTIONS` drives the sidebar and `KOKONUT_NAV`
   is its flattened list. Each item needs a `key` from `KokonutPageKey`, a
   `label`, an absolute `href`, and an icon. `active` on `TemplateChrome`
   decides which item gets `aria-current="page"`.
3. **Accounts** - `KOKONUT_ACCOUNTS`: title, description, balance string, and a
   `type` (`savings`, `checking`, `investment`, `debt`) that selects the icon and
   tint on the home cards.
4. **Transactions** - `KOKONUT_TRANSACTIONS` feeds the home list. Keep `amount`
   as a display string (it is prefixed with `+` or `-` from `type`).
5. **Goals** - `KOKONUT_EVENTS`: `progress` is a 0-100 number used by the bar,
   `status` must be one of the keys in `KOKONUT_STATUS_CONFIG`.
6. **Activity feed** - `KOKONUT_ACTIVITY` is the one list used by the activity
   page. `KOKONUT_ACTIVITY_FILTERS` controls the filter chips; "pending" filters
   by status while "incoming" and "outgoing" filter by direction.
7. **Analytics** - `KOKONUT_RANGES` defines the range buttons. Each range has an
   entry in `KOKONUT_ANALYTICS_STATS` (label, value, trend, `positive` for the
   color) and `KOKONUT_CASH_FLOW` (bar heights as percentages). Category and
   monthly tables are `KOKONUT_CATEGORIES` and `KOKONUT_MONTHLY`; `share` is a
   0-100 percentage for the inline bar.
8. **Settings** - `KOKONUT_NOTIFICATION_PREFERENCES` and
   `KOKONUT_POLICY_PREFERENCES` render the switch rows (`defaultValue` sets the
   initial state). Currency, cadence, and default view options live in
   `KOKONUT_CURRENCIES`, `KOKONUT_CADENCES`, and `KOKONUT_LANDING_VIEWS`.
   Nothing is persisted: it is a client-side demo of the form.
9. **Workspace modules** - `KOKONUT_DEPARTMENTS` (organization budget split),
   `KOKONUT_PROJECTS` (`spent` is a 0-100 bar value), `KOKONUT_INVOICES`,
   `KOKONUT_PAYMENT_METHODS` / `KOKONUT_SCHEDULED_PAYMENTS`, `KOKONUT_MEMBERS`,
   `KOKONUT_PERMISSIONS` (`defaults` seeds the role matrix), and
   `KOKONUT_CONVERSATIONS` / `KOKONUT_CHAT_MESSAGES` / `KOKONUT_MEETINGS` back
   the restored routes. Filters, search, chat messages, default payment method,
   and RSVPs are local component state; nothing is persisted.

Content is English with uppercase section labels. Keep the tone and do not add
emoji.

## Edit the colors

The palette is the zinc/neutral scale, applied with Tailwind classes directly in
the markup:

- Page surface: `bg-white dark:bg-[#0F0F12]`.
- Card surface: `bg-white dark:bg-zinc-900/70`.
- Hairline borders: `border-gray-200 dark:border-[#1F1F23]` for outer cards and
  `border-zinc-200 dark:border-zinc-800` for inner rows.
- Primary action / active nav: `bg-zinc-900` with `dark:bg-zinc-50` (inverted).
- Status colors: emerald for completed or positive, amber for pending, blue for
  in progress, red for outgoing or negative (see `KOKONUT_STATUS_CONFIG`).

To re-skin the template, replace the `#0F0F12` and `#1F1F23` literal values with
your own dark surfaces and swap the `zinc-900` / `zinc-50` pair for your accent.
Those three decisions cover the sidebar, topbar, cards, buttons, bars, and
tables.

## Edit the fonts

The template ships without a font import, so it inherits the app's default sans
stack. To pin a typeface, add one in `layout.tsx`:

```tsx
import { Geist } from "next/font/google";
const sans = Geist({ subsets: ["latin"] });
```

then apply `sans.className` to the root `div` inside
`_components/template-chrome.tsx`. Numbers use the same face; the dashboard
relies on tight tracking rather than a separate numeric font.

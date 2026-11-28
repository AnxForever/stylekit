# Customize Admin Panel

A light admin dashboard template built with the Next.js App Router and Tailwind CSS. The sidebar and top bar live in one shared chrome component, and each section of the panel is its own static route: Dashboard, Users, Content, Roles, and Settings.

## File map

| File | Purpose |
| --- | --- |
| `app/templates/admin-panel/page.tsx` | Home route (`/`). Renders the dashboard overview |
| `app/templates/admin-panel/users/page.tsx` | User management table, search, status filter, and the Add User dialog state |
| `app/templates/admin-panel/content/page.tsx` | Content table with type filter and search |
| `app/templates/admin-panel/roles/page.tsx` | Role cards with permission lists |
| `app/templates/admin-panel/settings/page.tsx` | General settings form and preference toggles |
| `app/templates/admin-panel/not-found.tsx` | 404 page rendered inside the same chrome, linking home |
| `app/templates/admin-panel/layout.tsx` | Metadata shared by every route |
| `app/templates/admin-panel/_data.ts` | Seed data and the status/type color helpers used by the views |
| `app/templates/admin-panel/_components/template-chrome.tsx` | Sidebar, top bar, notification panel, and route-aware navigation |
| `app/templates/admin-panel/_components/field-select.tsx` | Custom listbox used for every dropdown (not a native `select`) |
| `app/templates/admin-panel/_components/add-user-modal.tsx` | Self-contained Add User dialog with inline validation |
| `app/templates/admin-panel/_views/dashboard.tsx` | Stat cards, weekly bar chart, and recent activity |
| `app/templates/admin-panel/_views/users.tsx` | Users table. Receives selection/search/filter state from the route |
| `app/templates/admin-panel/_views/content.tsx` | Content table. Owns its search and type filter |
| `app/templates/admin-panel/_views/roles.tsx` | Role cards |
| `app/templates/admin-panel/_views/settings.tsx` | Settings form. Owns its local form state |

## Edit content

1. Open `_data.ts`. Tables, role cards, notifications, and the dashboard all read from it:
   - `users` (`name`, `email`, `role`, `status`, `lastLogin`) feeds the users table. `email` is the React key and selection id, so keep it unique.
   - `contentItems` (`id`, `title`, `type`, `author`, `status`, `date`) feeds the content table.
   - `roles` (`name`, `description`, `count`, `color`, `permissions`) feeds the role cards.
   - `notifications` feeds the bell panel in the chrome.
   - `barChartData` and `recentActivity` feed the dashboard.
2. `statusColor` maps a status string to Tailwind badge classes; `contentTypeColor` does the same for content types. Add a `case` when you introduce a new status or type, otherwise it falls back to gray.
3. Stat values on the dashboard and the users page are written inline in the view components, not in `_data.ts`. Edit `_views/dashboard.tsx` and `_views/users.tsx` to change them.
4. Sidebar labels, their order, and their hrefs live in `NAV_ITEMS` inside `_components/template-chrome.tsx`. Adding a section means adding an entry there plus a matching route folder with a `page.tsx` that renders `<TemplateChrome active="...">`.
5. `active` accepts `"dashboard" | "users" | "content" | "roles" | "settings" | "not-found"`. The current entry gets `aria-current="page"`; the top bar title comes from `PAGE_TITLES` in the same file.

## Colors

The palette uses Tailwind's default scales, so no hex values need editing:

| Role | Classes |
| --- | --- |
| Page background | `bg-gray-50` |
| Cards and header | `bg-white`, `border-gray-200` |
| Sidebar | `bg-gray-900`, active item `bg-white/10` |
| Accent | `indigo-500` / `indigo-600` for the logo, buttons, links, and chart bars |
| Muted text | `text-gray-500`, `text-gray-400` |
| Status badges | defined in `statusColor` in `_data.ts` (emerald, gray, red, amber) |

Sweep the template folder for `indigo-` and replace it with another Tailwind scale to change the accent everywhere. The sidebar is `gray-900`; swap it in `template-chrome.tsx` for a light shell.

## Fonts

The template inherits the application font stack and ships no font files. To use a custom typeface, add a `next/font/google` import in `layout.tsx` and apply the generated `className` to a wrapper element around `{children}` in that same layout.

## Routes

Internal links are absolute under `/templates/admin-panel`; the base is the `TEMPLATE_BASE` constant in `_components/template-chrome.tsx`. If you move or rename the template folder, update that constant and the `/templates/admin-panel` link in `not-found.tsx`; the sidebar entries and the top bar title follow it automatically.

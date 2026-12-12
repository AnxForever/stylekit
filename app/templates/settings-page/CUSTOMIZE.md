# Account Settings Template

A multi-page settings project: an overview at `/templates/settings-page`, then profile,
notifications, appearance, security, and billing on their own routes. Everything is local
demo state; there is no backend.

## File map

| Path | Purpose |
| --- | --- |
| `page.tsx` | Overview route, renders every settings section |
| `layout.tsx` | Template metadata |
| `not-found.tsx` | 404 page using the settings chrome |
| `_data.ts` | All copy, nav items, form defaults, plans, sessions, types |
| `_components/template-chrome.tsx` | Top bar, section sidebar, footer, back button |
| `_components/profile-section.tsx` | Profile form, avatar block, validation, save feedback |
| `_components/notifications-section.tsx` | Notification toggles with save feedback |
| `_components/appearance-section.tsx` | Theme picker |
| `_components/security-section.tsx` | Password form, two-factor toggle, session list, danger zone |
| `_components/billing-section.tsx` | Current plan, payment method, invoices, change-plan modal |
| `profile/page.tsx`, `notifications/page.tsx`, `appearance/page.tsx`, `security/page.tsx`, `billing/page.tsx` | Section routes |

## Edit content

Open `_data.ts`.

- Account details: `INITIAL_PROFILE` (first name, last name, email, bio, language).
- Notification rows: `NOTIFICATION_OPTIONS` plus the defaults in `INITIAL_NOTIFICATIONS`.
- Theme choices: `THEME_OPTIONS`, default in `INITIAL_THEME`.
- Plans, prices, and features: `PLAN_OPTIONS` and `PLAN_PRICE`.
- Payment method and invoices: `PAYMENT_METHOD`, `BILLING_HISTORY`.
- Signed-in devices: `INITIAL_SESSIONS`.
- Page title and subtitle: `SETTINGS_TITLE`, `SETTINGS_SUBTITLE`.
- Navigation labels and hrefs: `SETTINGS_NAV` (slug base in `TEMPLATE_BASE`).

## Add or rename a section

1. Add an entry to `SETTINGS_NAV` with a `key`, `label`, and `href`.
2. Extend `SettingsSectionKey` with the new key.
3. Add the icon to `SECTION_ICONS` in `_components/template-chrome.tsx`.
4. Create `_components/<name>-section.tsx` and a matching `app/templates/settings-page/<name>/page.tsx`.

## Colors

The template uses Tailwind utility classes only. The main tokens:

- Page background: `bg-gray-50`, cards: `bg-white rounded-xl border border-gray-200`.
- Primary action and active nav: `bg-blue-600` / `text-blue-600` (hover `bg-blue-700`).
- Success feedback: `emerald` (`bg-emerald-50`, `border-emerald-200`, `text-emerald-700`).
- Errors and the danger zone: `red` (`bg-red-50`, `border-red-200`, `text-red-600`).

Swap `blue` for another palette (for example `indigo` or `teal`) in the shared classes inside
`_components/*.tsx` to rebrand the accent. Keep contrast in mind for the success and error states.

## Fonts

No custom font is bundled; the template inherits the app default. To use your own font, add a
`next/font/google` import in `layout.tsx` and apply its `className` to a wrapper around
`{children}`.

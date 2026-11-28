# Customizing Arbor Auth

A split-screen authentication template for a fictional workspace product named
Arbor. It ships three working screens (sign in, registration, password reset)
plus a small overview page, all sharing one brand panel and one card shell.
Everything is client-side: validation, loading states, and the success messages
are simulated with local state.

## File map

| File | Purpose |
| --- | --- |
| `page.tsx` | Home: overview card linking to the three screens |
| `login/page.tsx` | Sign-in form with social buttons, inline validation, and success state |
| `signup/page.tsx` | Registration form with password-strength meter and terms links |
| `reset-password/page.tsx` | Reset request plus the "link sent" confirmation state |
| `legal/[slug]/page.tsx` | Terms of Service and Privacy Policy documents |
| `not-found.tsx` | 404 screen in the same shell |
| `_data.ts` | All copy, route keys, form types, validation helpers |
| `_components/template-chrome.tsx` | Split-screen shell: brand panel, screen switcher, footer, back button |
| `_components/auth-fields.tsx` | Text field, submit button, social buttons, strength meter, success block |
| `layout.tsx` | Page metadata |

Every route lives under `/templates/auth-pages/...` so links keep working in the
exported project.

## Edit the content

All text lives in `_data.ts`; no screen file hardcodes copy.

1. **Brand** - `AUTH_BRAND` (`name`, `legalName`, `logoLabel`) and
   `AUTH_CHROME_COPY` (switcher label, footer lines, copyright suffix).
2. **Left panel** - `PANEL_COPY`: `headingLines` (two lines, rendered with a line
   break), `description`, and `highlights`. Each highlight has `icon`
   (`users` / `chart` / `zap`), `tone` (`mint` / `gold`), `title`, `description`.
   Add an entry and it renders automatically.
3. **Overview** - `OVERVIEW_COPY` (heading, description, note) and
   `AUTH_SCREENS` (`title`, `description`, `href`, `icon`).
4. **Sign in** - `LOGIN_COPY`: title, subtitle, divider, button labels, success
   copy, remember/forgot labels, and `fields.email` / `fields.password`
   (`label`, `placeholder`, `autoComplete`, `required`, `invalid`).
5. **Registration** - `SIGNUP_COPY`, same shape plus `fields.name`,
   `fields.confirm`, and the `terms` sentence pieces used around the
   Terms of Service / Privacy Policy links.
6. **Password reset** - `RESET_COPY`: form copy, button labels, and the
   confirmation sentence split into `successLead` / `successTail` around the
   submitted email address.
7. **Social buttons** - `SOCIAL_PROVIDERS`: provider `id`, visible `label`, and
   the local `notice` shown when a provider is clicked.
8. **Legal pages** - `LEGAL_DOCUMENTS`: one entry per document with `slug`,
   `title`, `updated`, `intro`, and `sections`. Adding a new `slug` also adds a
   statically generated route at `/templates/auth-pages/legal/<slug>`.
9. **Validation** - `isValidEmail` and `getPasswordStrength` at the bottom of
   `_data.ts`. The strength thresholds and the simulated request delays
   (`wait(...)` calls in each screen) are the only behavior knobs.

Keep copy in its current language and tone; do not add emoji.

## Edit the colors

The palette is intentionally small:

- Accent and buttons: Tailwind `emerald-700` / `emerald-800` (see
  `_components/auth-fields.tsx`, `SubmitButton`).
- Page surface: `bg-slate-50`, card `bg-white`, borders `border-gray-200/80`.
- Brand panel: the hex values are inline in `_components/template-chrome.tsx` -
  panel `#0B3B2D`, hill layers `#0E4736`, `#124F3C`, `#175A44`, gold accent
  `#E8C468`.

To re-skin, replace the emerald classes with another Tailwind scale in
`auth-fields.tsx` and the three screen files, then adjust the inline hex values
in the panel (logo, rings, hills, highlight badges). Keep text contrast at or
above the current pairing: white on the green panel, `gray-900` on white.

## Edit the fonts

The template uses the site's default Tailwind sans stack and sets hierarchy with
weights and sizes only. To use a custom family, load it in `layout.tsx`:

```ts
import { Inter } from "next/font/google";

const sans = Inter({ subsets: ["latin"] });
```

Then apply `sans.className` to the outer wrapper in
`_components/template-chrome.tsx` (`<div className="min-h-screen bg-slate-50 flex">`).
The brand panel heading and the card headings both inherit from that wrapper, so
one change covers the whole template.

## Notes

- No data is posted anywhere; reloading clears every form.
- The screen switcher (Sign in / Register / Reset password) is built from
  `AUTH_CHROME_COPY.navItems` and marks the current screen with
  `aria-current="page"`.
- The password-strength meter labels come from `PASSWORD_STRENGTH_COPY`, and the
  show/hide control label from `PASSWORD_TOGGLE_COPY`.

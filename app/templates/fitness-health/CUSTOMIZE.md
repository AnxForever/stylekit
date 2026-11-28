# Customize FitPulse

A dark fitness studio template: a dashboard home page, a program catalog, program detail pages,
an about page, and studio policies. All content is static and lives in one data module.

## File map

| Path | What it is |
| --- | --- |
| `_data.ts` | Every string, number, program, coach, and dashboard figure. Start here. |
| `_components/template-chrome.tsx` | Sticky header (brand, primary nav, mobile menu) and footer shared by every route. |
| `_components/join-form.tsx` | Client-side "request a spot" form. Keeps state locally, submits nowhere. |
| `layout.tsx` | Route metadata (title and description). |
| `page.tsx` | Home dashboard: stat cards, activity rings, weekly chart, workout history, goals, nutrition, featured programs. |
| `programs/page.tsx` | Program catalog built from the same card language as the home page. |
| `programs/[slug]/page.tsx` | Program detail: description, outcomes, weekly schedule, coach, pricing, join form. |
| `about/page.tsx` | Studio story, method, coaches, and contact block (`#contact`). |
| `policies/page.tsx` | Privacy, terms, and support copy linked from the footer. |
| `not-found.tsx` | 404 page rendered with the template chrome. |

## Edit the content

- **Studio identity** - `FITNESS_SITE` in `_data.ts` holds the name, email, phone, address, hours,
  and description used in the header, footer, about page, and policies.
- **Programs** - `FITNESS_PROGRAMS` is the catalog. Each entry powers a card on `/programs`, the
  three featured cards on the home page (first three in the array), and a static route at
  `/programs/<slug>`. Change the `slug` and the route follows automatically.
- **Coaches** - `FITNESS_COACHES` is keyed by `slug`; a program points at one through `coachSlug`.
  The `initials` field drives the avatar, so no image is needed.
- **Dashboard figures** - `FITNESS_STATS`, `FITNESS_WORKOUTS`, `FITNESS_WEEKLY`, `FITNESS_GOALS`,
  `FITNESS_ACHIEVEMENTS`, `FITNESS_MACROS`, `FITNESS_MEALS`, `FITNESS_WATER`, and
  `FITNESS_CALORIES` are the sample numbers. Progress bars are plain percentages.
- **Navigation** - `FITNESS_NAV` holds the header links and labels. `FITNESS_LEGAL_LINKS` holds the
  footer privacy, terms, and support links. The `active` prop passed to `TemplateChrome` must be one
  of `home`, `programs`, `about`, or `policies` so the current item gets `aria-current="page"`.

## Edit colors

The palette is Tailwind utility classes, not theme variables. The main choices:

- Page background: `bg-gray-950`, cards `bg-gray-900` with `border-gray-800`.
- Accent: `emerald-500` for buttons, links, progress bars, and the brand tile.
- Secondary accents already in use: `orange` for calories, `amber` for achievements, `blue` for
  water and steps, `red` for high intensity and heart rate.

Replace `emerald-500` with your accent (for example `sky-500`) across `page.tsx`, the route pages,
and `_components/template-chrome.tsx`. Intensity badges come from `intensityColor()` in `_data.ts`,
so update that single helper to change all badges.

## Edit fonts

The template uses the site default sans stack, so there is no font file to change. To use a custom
face, add `next/font/google` in `layout.tsx` and apply the generated className to the wrapper element
in `_components/template-chrome.tsx`, which wraps every page.

## Add a program

1. Append an entry to `FITNESS_PROGRAMS` in `_data.ts` with a unique `slug`.
2. Point `coachSlug` at an existing coach in `FITNESS_COACHES`.
3. Fill in `schedule` (one object per weekly session), `includes`, and `outcomes`.

`generateStaticParams` in `programs/[slug]/page.tsx` reads the array, so the new page is built
automatically. Cards on the home page and catalog pick it up too.

## Notes

- The join form is intentionally front-end only. Connect it to your booking backend in
  `_components/join-form.tsx` by replacing the `handleSubmit` body.
- The home dashboard calls no APIs; the "weekly activity" selector only swaps its label.
- `TemplateBackButton` sits in the chrome so it appears on every route of the template.

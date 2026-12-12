# Customizing the Startup Landing template

A multi-page CI/CD marketing site: one shared shell, four routes, and all copy in
a single data module. No backend is required; the pricing toggle, FAQ
accordion, and contact form keep their state in the browser.

## File map

```
app/templates/startup-landing/
├── page.tsx                        Home: hero, terminal, steps, features, metrics,
│                                   testimonials, pricing preview, FAQ, final CTA
├── layout.tsx                      Page metadata (title / description)
├── not-found.tsx                   404 page rendered inside the template shell
├── _data.ts                        All shared copy, plans, comparison rows, FAQ,
│                                   milestones, team, footer link targets
├── _fonts.ts                       Bricolage Grotesque (display) + JetBrains Mono
├── _components/
│   ├── template-chrome.tsx         Sticky header, mobile menu, skip link, footer
│   ├── plan-cards.tsx              Plan grid reused on home and pricing
│   ├── plan-toggle.tsx             Monthly / yearly switch
│   └── contact-form.tsx            Local-only contact form with validation
├── pricing/page.tsx                Plans, limit comparison table, sales CTA
├── about/page.tsx                  Story, production numbers, milestones, team
└── contact/page.tsx                Contact options, form, legal block
```

Every page renders `<TemplateChrome active="...">`, so the header, mobile menu,
and footer are edited in one place. `active` is one of `home`, `pricing`,
`about`, `contact`.

## Edit content

- Open `_data.ts`. Navigation, logos, pipeline stages, feature cards, metrics,
  testimonials, plans, comparison rows, FAQ entries, milestones, team members,
  contact options, and footer columns all live there.
- Route targets are derived from `TEMPLATE_BASE` at the top of `_data.ts`. If
  you rename the folder, change this one value; every link, anchor, and plan CTA
  follows it.
- Section copy that only appears on the home page (hero headline, section
  headings, body paragraphs, final CTA) lives directly in `page.tsx`.
- To add a plan, append to `PLANS` with `name`, `monthly`, `yearly`, `blurb`,
  `features`, `cta`, `ctaHref`, and `featured`. Add a matching row to
  `COMPARISON_ROWS` when it introduces a new limit.
- To add a FAQ entry, append to `FAQS`. The home page renders all of them with
  the first one open by default.
- Team members and milestones are placeholders. Replace `TEAM` and `MILESTONES`
  with real people and dates before shipping.

## Edit colors

The palette is literal hex values, so find and replace them across the folder:

| Token | Value | Used for |
| --- | --- | --- |
| Paper | `#FAFAF7` | Page background, light buttons |
| Ink | `#111110` | Text, borders, featured plan card |
| Terminal | `#0C0C0A` | Terminal card, metrics band, dark CTAs |
| Signal blue | `#1D4ED8` | Accents, active nav, links, featured CTA |
| Success green | `#22C55E` | Pipeline checks, status dot |
| Error red | `#B91C1C` | Contact form validation messages |

Borders use the ink color at reduced opacity (`border-[#111110]/10`). The design
depends on thin square rules, so avoid rounded corners and shadows except for the
terminal card and its annotation chip.

## Edit fonts and typography

Both fonts are loaded in `_fonts.ts` through `next/font/google`:

- `display` (Bricolage Grotesque) is applied on the shell wrapper in
  `_components/template-chrome.tsx`.
- `mono` (JetBrains Mono) is applied per element for labels, numbers, and
  terminal text.

To swap a font, change the import and the exported name in `_fonts.ts`. Keep the
weight list in sync with the `font-extrabold` and `font-medium` classes used
across the pages.

## Forms

`_components/contact-form.tsx` validates locally (name length, email pattern,
topic, message length), shows per-field errors, and then simulates a request with
a short `setTimeout` before rendering the success state. `EMAIL_PATTERN` is shared
from `_data.ts`.

To connect a real backend, replace the `window.setTimeout` block in
`handleSubmit` with a `fetch` call to your own endpoint and keep the
`sent`/`submitting` states. The form is a client component; everything else in
the template renders without client JavaScript.

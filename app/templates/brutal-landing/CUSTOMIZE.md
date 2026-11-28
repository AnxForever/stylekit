# Customizing the Brutal Landing template

A Neo-Brutalist multi-page site: one shared shell, four routes, and all copy in a
single data module. No backend is required; forms and accordions keep their
state in the browser.

## File map

```
app/templates/brutal-landing/
├── page.tsx                        Home: hero, stats, features, pricing, signup, FAQ
├── layout.tsx                      Page metadata (title / description)
├── not-found.tsx                   404 page rendered inside the template shell
├── _data.ts                        All shared copy, plans, FAQ entries, link targets
├── _components/
│   ├── template-chrome.tsx         Fixed header, mobile menu, footer, back button
│   ├── brutal-link-button.tsx      Link styled like the BrutalButton component
│   ├── feature-tabs.tsx            Home feature explainer with clickable cards
│   ├── faq-accordion.tsx           Accordion used on the home and FAQ pages
│   ├── signup-form.tsx             Home email capture with local validation
│   └── contact-form.tsx            Contact form with local validation
├── pricing/page.tsx                Plans, what is included, sales contact
├── faq/page.tsx                    Full FAQ list
└── contact/page.tsx                Contact form and direct contact details
```

Every page renders `<TemplateChrome active="...">`, so the header, mobile menu,
and footer are edited in one place.

## Edit content

- Open `_data.ts`. Navigation, stats, features, pricing plans, FAQ entries,
  footer columns, contact topics, and contact details all live there.
- Route targets are constants at the top of `_data.ts`
  (`TEMPLATE_HOME`, `TEMPLATE_PRICING`, `TEMPLATE_FAQ`, `TEMPLATE_CONTACT`).
  If you rename the folder, update these four values.
- Home-only section copy (hero headline, feature headings, CTA headline) lives
  directly in `page.tsx` and `_components/`.
- To add a FAQ entry, append to `FAQ_ITEMS`. The home page shows the first
  `HOME_FAQ_COUNT` entries; the FAQ page shows all of them.
- To add a plan, append to `PRICING_PLANS` with `name`, `price`, `summary`,
  `features`, `popular`, `ctaLabel`, and `ctaHref`.

## Edit colors

The palette is literal hex values, so find and replace them across the folder:

| Token | Value | Used for |
| --- | --- | --- |
| Acid lime | `#ccff00` | Header, hero, success sections |
| Hot pink | `#ff006e` | Accents, popular plan, errors |
| Cyan | `#00d9ff` | Secondary card highlights |
| Surface gray | `#f0f0f0` | Pricing sections |
| Ink | `black` / `white` | Borders, text, shadows |

Shadows use the hard offset pattern `shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]`.
Change the offset or the color in both `_components/brutal-link-button.tsx` and
the places that draw their own cards and inputs.

## Edit fonts and typography

The template uses the default Tailwind sans stack with heavy `font-black`
weights. To add a display font:

1. Import it from `next/font/google` in `layout.tsx`.
2. Apply the generated `className` on the `<main>` wrapper in
   `_components/template-chrome.tsx`, or on `<body>` in a root layout.
3. Keep the existing weight scale (`font-black` for headings, `font-bold` for
   navigation) so the brutal contrast stays intact.

## Forms

`signup-form.tsx` and `contact-form.tsx` validate locally with the shared
`EMAIL_REGEX` from `_data.ts` and simulate a request with `setTimeout`. Replace
the `setTimeout` block with a `fetch` call to your own endpoint when wiring a
real backend. Both forms are client components and can stay static otherwise.

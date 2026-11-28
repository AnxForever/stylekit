# Customize Meridian

Meridian is a dark, instrument-panel style SaaS landing page built with the Next.js App Router and Tailwind CSS. Home, pricing, about, and contact are separate routes that share one header and footer.

## File map

| File | Purpose |
| --- | --- |
| `app/templates/saas-landing/page.tsx` | Home: hero, status panel, logo marquee, feature grid, metrics, testimonials, pricing, FAQ, closing CTA |
| `app/templates/saas-landing/pricing/page.tsx` | Pricing route: page heading, monthly/yearly plan grid, plan notes, FAQ, CTA |
| `app/templates/saas-landing/about/page.tsx` | About route: mission, operating principles, stats band, CTA |
| `app/templates/saas-landing/contact/page.tsx` | Contact route: contact options, local form, legal/compliance block, CTA |
| `app/templates/saas-landing/not-found.tsx` | 404 page rendered inside the same chrome |
| `app/templates/saas-landing/layout.tsx` | Metadata for every route in the template |
| `app/templates/saas-landing/_data.ts` | All shared copy and data: nav items, features, metrics, testimonials, plans, FAQs, footer columns, about and contact content |
| `app/templates/saas-landing/_fonts.ts` | The three Google fonts used across the template |
| `app/templates/saas-landing/_components/template-chrome.tsx` | Sticky header, mobile menu, grid atmosphere, footer, and the animation keyframes |
| `app/templates/saas-landing/_components/pricing-section.tsx` | Home pricing block with the monthly/yearly toggle |
| `app/templates/saas-landing/_components/plan-toggle.tsx` | Monthly/yearly switch used by the home and pricing routes |
| `app/templates/saas-landing/_components/plan-cards.tsx` | The three plan cards |
| `app/templates/saas-landing/_components/faq-section.tsx` | Accordion FAQ section |
| `app/templates/saas-landing/_components/metrics-band.tsx` | Light stat band |
| `app/templates/saas-landing/_components/contact-form.tsx` | Client-only contact form with local success state |

## Edit content

1. Open `_data.ts`. Every section reads from it, so changing a string there updates every route that renders it.
2. Replace `SITE` with your product name, tagline, and inbox addresses. The name is used in the header, footer, and page metadata.
3. Edit `NAV_ITEMS` to add or rename routes. Each item needs a `key` that matches the `active` prop passed to `TemplateChrome` from each page.
4. Update `FEATURES`, `METRICS`, `TESTIMONIALS`, `PLANS`, and `FAQS` with your own copy. Feature `id` values are also the anchors used by the footer links.
5. Edit `FOOTER_COLS` to point at your own routes. Links use absolute in-project paths such as `/templates/saas-landing/pricing`.
6. Edit `ABOUT_MISSION`, `TEAM_VALUES`, `CONTACT_OPTIONS`, and `CONTACT_VOLUMES` to change the about and contact pages.
7. The contact form is local-only: `contact-form.tsx` calls `preventDefault()` and shows a success panel. Wire it to your own endpoint if you need real submissions.

## Colors

The palette lives in Tailwind arbitrary values inside the components. Search and replace these codes across the template folder:

| Color | Hex | Role |
| --- | --- | --- |
| Ink | `#0B0B0E` | Page background |
| Panel | `#101014` | Cards, status panel, form |
| Paper | `#EDEAE0` | Body text and inverted bands |
| Signal | `#FF4D00` | Accent, CTAs, active nav underline |
| Healthy | `#4ADE80` | "OK" log lines and status dot |

Opacity variants such as `bg-[#EDEAE0]/10` and `text-[#EDEAE0]/55` are used for borders and muted text; keep the same alpha pattern when swapping the base colors.

## Fonts

`_fonts.ts` loads Instrument Serif (display), Instrument Sans (body), and IBM Plex Mono (labels, prices, UI notation). Replace the imports there to change the whole template at once, then keep the exported names `serif`, `sans`, and `mono` so the components continue to resolve.

## Routes

Template links are absolute: `/templates/saas-landing` for home, plus `/pricing`, `/about`, and `/contact`. If you move the folder, update `TEMPLATE_BASE` in `_data.ts` and the `href` values in `NAV_ITEMS` and `FOOTER_COLS`.

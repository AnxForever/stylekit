# Customize this template

A three-tier pricing page with a monthly/yearly toggle, a feature comparison table, an FAQ
accordion, and a sales contact form. Every route reads from `_data.ts`, so copy edits happen in one
place.

## Start

Install Node.js 20 or newer and pnpm. From the project root:

```bash
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000). For a production build run `pnpm build`, then
`pnpm start`.

## File map

| Change | File |
| --- | --- |
| Plans, prices, features, FAQ, stats, site name and contact details | `app/templates/pricing-page/_data.ts` |
| Header navigation, mobile menu, footer, back button | `app/templates/pricing-page/_components/template-chrome.tsx` |
| Home page sections and hero copy | `app/templates/pricing-page/page.tsx` |
| Billing toggle and plan cards | `app/templates/pricing-page/_components/pricing-cards.tsx` |
| Comparison table (desktop) | `app/templates/pricing-page/_components/comparison-table.tsx` |
| Check and cross marks in feature rows | `app/templates/pricing-page/_components/feature-value.tsx` |
| FAQ accordion | `app/templates/pricing-page/_components/faq-accordion.tsx` |
| Contact form fields, validation, success state | `app/templates/pricing-page/_components/contact-form.tsx` |
| Compare page (table plus stacked mobile cards) | `app/templates/pricing-page/compare/page.tsx` |
| FAQ page | `app/templates/pricing-page/faq/page.tsx` |
| Contact page | `app/templates/pricing-page/contact/page.tsx` |
| 404 page | `app/templates/pricing-page/not-found.tsx` |
| Page title and description | `app/templates/pricing-page/layout.tsx` |

Routes in this template:

- `/templates/pricing-page` - plans, billing toggle, comparison table, FAQ
- `/templates/pricing-page/compare` - full feature comparison, stacked cards on mobile
- `/templates/pricing-page/faq` - full FAQ
- `/templates/pricing-page/contact` - sales contact form

If you move the template to another route, update `TEMPLATE_BASE` in `_data.ts`. The compare, FAQ,
and contact links are derived from it.

## Content

Everything shared between routes lives in `_data.ts`.

- `PLANS` holds the three tiers. Each entry has `id`, `name`, `desc`, `cta`, optional `badge`,
  `monthlyPrice`, `yearlyPrice`, optional `yearlyBilled`, and a `features` object. Prices use the
  yen symbol in `formatPrice`; change that helper for another currency.
- `FEATURE_LABELS` controls which feature rows appear, in what order, and the optional tooltip text.
- `FAQS` is the question and answer list used on the home page and the FAQ route.
- `TRUST_STATS` is the four-item strip below the plan cards.
- `SITE` holds the template name, the sales and support email addresses, and the response-time
  lines shown on the contact page.
- `TEAM_SIZES` and `PLAN_OPTIONS` are the segmented options in the contact form.

To add a plan, append an object to `PLANS`:

```ts
{
  id: "enterprise",
  name: "Enterprise",
  desc: "For organizations with custom compliance needs.",
  cta: "Contact Sales",
  monthlyPrice: 599,
  yearlyPrice: 479,
  yearlyBilled: 5748,
  features: {
    projects: "Unlimited",
    storage: "10 TB",
    members: "Unlimited",
    api: true,
    support: "24/7 Dedicated",
    analytics: true,
    customDomain: true,
    sla: true,
  },
}
```

Every `features` key must exist in `PlanFeatures` at the top of `_data.ts`. The home grid and the
comparison pages are generated from the array, so no other file needs to change. Keep `id` unique;
it is the React key and the selected-plan value on the home page.

To add an FAQ, append `{ q: "...", a: "..." }` to `FAQS`. To reorder feature rows, reorder
`FEATURE_LABELS`.

The contact form validates in the browser only and shows a success state; it does not send
anything. Wire `handleSubmit` in `_components/contact-form.tsx` to your own endpoint before
publishing.

## Colors

The palette is an emerald accent on a near-black and white base:

- Accent: `emerald-500` / `emerald-600` (badges, toggle, prices highlight, links, primary buttons).
  Softer accents use `emerald-50` and `emerald-100`.
- Ink: `gray-900` for headings, dark plan cards, and primary buttons; `gray-500` and `gray-400` for
  supporting copy.
- Surfaces: `white` for cards, `gray-50` for the trust strip and FAQ band, `gray-100` for
  separators.

Search the template folder for `emerald-` to change the accent everywhere, and for `gray-900` to
change the dark surfaces. Alternatively, define CSS variables in a stylesheet and replace the
utility classes with them.

## Fonts

The template uses the default Tailwind sans stack. To use your own face, load it in
`layout.tsx` with `next/font/google` and wrap the children:

```tsx
import { Inter } from "next/font/google";

const sans = Inter({ subsets: ["latin"] });

export default function PricingPageLayout({ children }: { children: ReactNode }) {
  return <div className={sans.className}>{children}</div>;
}
```

Keep several weights available: headlines use `font-extrabold`, plan prices use `font-extrabold`,
and body copy relies on the regular weight.

## Before publishing

Replace the sample plan limits, prices, email addresses, and FAQ answers. All names and figures in
`_data.ts` are fictional. Update the metadata in `layout.tsx`, connect the contact form to a real
endpoint, then check every route on a narrow screen.

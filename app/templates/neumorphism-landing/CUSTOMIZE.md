# Customizing Neumorphism Landing

A soft-UI SaaS landing template. The base surface is `#e0e5ec`, depth comes from
paired light and dark shadows, and the accent is `indigo-600`. Every route is
static, the shared copy lives in `_data.ts`, and the shared navigation / mobile
menu / footer live in `_components/template-chrome.tsx`.

## File map

| File | Purpose |
| --- | --- |
| `page.tsx` | Home: hero, stats, tabbed features, pricing, testimonials, trial signup |
| `features/page.tsx` | Full feature breakdown with highlights and metrics |
| `pricing/page.tsx` | Plans with the monthly/yearly toggle, plan inclusions and FAQ |
| `contact/page.tsx` | Local-only contact form with topic selector and success state |
| `legal/page.tsx` | Privacy, terms and security sections (`#privacy`, `#terms`, `#security`) |
| `not-found.tsx` | 404 page in the same chrome |
| `_data.ts` | All copy, navigation, features, plans, testimonials and policies |
| `_components/template-chrome.tsx` | Sticky nav, mobile menu, footer, back button |
| `_components/pricing-plans.tsx` | Billing toggle and plan cards shared by home and pricing |
| `layout.tsx` | Page metadata |

## Edit the content

1. **Site identity** - `SITE` in `_data.ts`: product name and contact email.
   The name also appears in the chrome header and footer.
2. **Navigation** - `NAV_LINKS` and `FOOTER_LINKS`. Each item has a `label`, an
   absolute `href` inside this template, and a `key` used for
   `aria-current="page"`. Keep hrefs in the
   `/templates/neumorphism-landing/...` form so links keep working in the
   exported project.
3. **Features** - `FEATURES`: icon (any `lucide-react` icon), title, short
   description, long detail, `highlights` list and a metric. The home tabs, the
   features page and the feature teasers all read from this array.
4. **Pricing** - `PRICING`: prices are numbers rendered with a `¥` prefix;
   `highlighted: true` paints a card indigo. `PLAN_INCLUDES` and `PRICING_FAQ`
   feed the pricing page.
5. **Testimonials** - `TESTIMONIALS`: quote, author, role, company and rating
   (rendered as stars).
6. **Contact channels** - `CONTACT_CHANNELS`: the three cards beside the contact
   form. Their icons come from `CHANNEL_ICONS` in `contact/page.tsx`, in the
   same order. `CONTACT_TOPICS` drives the segmented topic switch on that form.
7. **Policies** - `LEGAL_SECTIONS`: each entry needs a unique `id` (used as the
   anchor and linked from the footer), a title, an updated line and paragraphs.

All copy is English. No emoji.

## Edit the colors

The shadow tokens are declared once at the top of `_data.ts`:

```ts
export const neuOut = "shadow-[6px_6px_12px_#b8bcc2,-6px_-6px_12px_#ffffff]";
export const neuOutLg = "shadow-[8px_8px_16px_#b8bcc2,-8px_-8px_16px_#ffffff]";
export const neuIn = "shadow-[inset_4px_4px_8px_#b8bcc2,inset_-4px_-4px_8px_#ffffff]";
export const neuSubtle = "shadow-[4px_4px_8px_#b8bcc2,-4px_-4px_8px_#ffffff]";
```

To re-skin the template, change the dark shadow hex (`#b8bcc2`) and the light
highlight (`#ffffff`) together, then update the base surface `bg-[#e0e5ec]` in
`_components/template-chrome.tsx`, `page.tsx` and the other route files. The
accent appears as `text-indigo-600`, `bg-indigo-600` and `bg-indigo-100` in the
same files; swapping those for another Tailwind color family is enough to move
the accent.

Keep the light source consistent: raised surfaces use a dark shadow to the
bottom right and a light shadow to the top left. Inset surfaces invert both.

## Edit the fonts

The template uses the default sans stack, so there is no font import to change.
To add one, import it in `layout.tsx` with `next/font/google`, attach the
`className` (or a CSS variable) to the wrapper returned by the layout, and the
chrome inherits it. Bold weights drive the hierarchy (`font-bold` on headings,
`font-semibold` on buttons, `font-medium` on labels).

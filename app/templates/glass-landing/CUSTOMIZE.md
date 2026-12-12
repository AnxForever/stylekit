# Customize Nocturne

Nocturne is a glassmorphism product landing page for a spatial audio platform, built with the Next.js App Router and Tailwind CSS. Home, features, pricing, contact, and the two legal pages are separate routes that share one glass header, aurora backdrop, and footer.

## File map

| File | Purpose |
| --- | --- |
| `app/templates/glass-landing/page.tsx` | Home: hero and player, press marquee, feature grid, soundstage, metrics, testimonials, pricing, FAQ, closing CTA |
| `app/templates/glass-landing/features/page.tsx` | Features route: the six engine parts in depth, room profiles, metrics, CTA |
| `app/templates/glass-landing/pricing/page.tsx` | Pricing route: plan grid with the monthly/yearly toggle, what every plan includes, billing notes |
| `app/templates/glass-landing/contact/page.tsx` | Contact route: who answers, local-only form, studio details |
| `app/templates/glass-landing/privacy/page.tsx` | Privacy route, rendered from `PRIVACY_SECTIONS` |
| `app/templates/glass-landing/terms/page.tsx` | Terms route, rendered from `TERMS_SECTIONS` |
| `app/templates/glass-landing/not-found.tsx` | 404 page inside the same chrome |
| `app/templates/glass-landing/layout.tsx` | Metadata for every route in the template |
| `app/templates/glass-landing/_data.ts` | Every shared string and type: routes, nav, features, rooms, metrics, testimonials, plans, FAQs, contact, footer, legal |
| `app/templates/glass-landing/_fonts.ts` | The three Google fonts used across the template |
| `app/templates/glass-landing/_components/template-chrome.tsx` | Header, mobile menu, aurora backdrop, footer, and the `noc-*` animation keyframes |
| `app/templates/glass-landing/_components/hero-player.tsx` | The CSS-only hero player with play/pause state |
| `app/templates/glass-landing/_components/soundstage.tsx` | The circular soundstage diagram reused on home and features |
| `app/templates/glass-landing/_components/pricing-plans.tsx` | Monthly/yearly toggle, plan cards, and the block the home page renders |
| `app/templates/glass-landing/_components/faq-list.tsx` | Accordion FAQ list |
| `app/templates/glass-landing/_components/contact-form.tsx` | Client-only contact form with a local success panel |
| `app/templates/glass-landing/_components/legal-document.tsx` | Shared shell for the privacy and terms routes |

## Edit content

1. Open `_data.ts`. Every route reads from it, so changing a string there updates every page that renders it.
2. Replace `SITE` with your product name, tagline, inbox addresses, location, and footer status line. The name appears in the header, footer, and page copy.
3. Edit `NAV_LINKS` to rename or repoint the four header links. Each item needs a `key` that matches the `active` prop passed to `TemplateChrome` from each page (`home`, `features`, `pricing`, `contact`, `privacy`, `terms`).
4. `FEATURES` drives both the home grid and the features route. `body` is the short card copy; `detail` and `points` only show on the features route. `icon` is any component from `lucide-react`.
5. `SPACE_PROFILES` and `ENGINE_POINTS` fill the soundstage section, `STAGE_SOURCES` positions the labelled dots on the diagram.
6. `PLANS` holds the three tiers. `monthly` and `yearly` are numbers per month; set both to `null` for a "Custom" price. Plan CTAs point at `ROUTES.pricing` on the home page and `ROUTES.contact` on the pricing route.
7. `FOOTER_COLS`, `CONTACT_OPTIONS`, `PLAN_INCLUDES`, `BILLING_NOTES`, `PRIVACY_SECTIONS`, and `TERMS_SECTIONS` fill the remaining blocks. Footer links use absolute in-project paths such as `/templates/glass-landing/features`.
8. The contact form is local-only: `contact-form.tsx` calls `preventDefault()` and swaps in a success panel. Nothing is sent; wire it to your own endpoint if you need real submissions.

## Colors

The palette lives in Tailwind arbitrary values inside the components. Search and replace these codes across the template folder:

| Color | Hex | Role |
| --- | --- | --- |
| Night | `#050D0F` | Page background |
| Mist | `#E7F2F0` | Body text |
| Glow | `#7DE3E0` | Accent, italics, active nav underline, CTAs |
| Deep | `#04191A` | Text on the bright gradient buttons |

The two glass surfaces are shared constants at the bottom of `_data.ts`: `GLASS` for primary panels and `GLASS_SOFT` for secondary cards. They combine a 10% white border, a white gradient fill, `backdrop-blur-xl`, and an inset highlight. Change them once there and every card across every route follows. The aurora backdrop is the fixed layer near the top of `template-chrome.tsx`; its three radial gradients and three drifting blobs set the overall tint.

## Fonts

`_fonts.ts` loads Cormorant Garamond (display, used for headlines and italics), Albert Sans (body), and JetBrains Mono (labels, prices, metadata). Replace the imports there to change the whole template at once, then keep the exported names `display`, `sans`, and `mono` so the components continue to resolve.

## Motion

All keyframes and helper classes (`noc-rise`, `noc-float`, `noc-drift`, `noc-marquee`, `noc-pulse`, `noc-sonar`, `noc-ping`, `noc-eq`) live in the `<style>` block at the top of `template-chrome.tsx`, including a `prefers-reduced-motion` branch that disables every one of them.

## Routes

Template links are absolute: `/templates/glass-landing` for home, plus `/features`, `/pricing`, `/contact`, `/privacy`, and `/terms`. If you move the folder, update `TEMPLATE_BASE` in `_data.ts`; `ROUTES`, `NAV_LINKS`, and `FOOTER_COLS` derive from it.

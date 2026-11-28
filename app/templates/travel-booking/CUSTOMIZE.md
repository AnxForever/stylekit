# Customize the Wayfare travel booking template

A multi-page booking site: a home page with search tabs and featured stays, a
filterable stay index, a detail page per stay with a live booking panel, and an
about page that carries the trust and support copy.

## File map

| File | What it holds |
| --- | --- |
| `page.tsx` | Home route. Hero, search panel, ticker, featured stays, route map, why-us, journey spotlight, field notes, newsletter. Client component because of the tab, favorite, and newsletter state. |
| `stays/page.tsx` | Stay index with the destination, month, party-size, and saved-only filters. Filter state is local. |
| `stays/[slug]/page.tsx` | Stay detail: gallery crops, amenities, rooms, policies, nearby stays. `generateStaticParams` and `generateMetadata` are derived from `_data.ts`. |
| `about/page.tsx` | How booking works, trust and safety terms, editors, careers and press, desk cards, contact strip. |
| `not-found.tsx` | 404 inside the template chrome, with links home and to the stay index. |
| `layout.tsx` | Segment metadata only. It does not render chrome. |
| `_data.ts` | Every string, stay record, route table, and about-page block. Start here. |
| `_fonts.ts` | The three Google fonts (Fraunces, Work Sans, Space Mono). |
| `_components/template-chrome.tsx` | Sticky header with the mobile menu, skip link, and the four-column footer. Takes `active` so the current nav item gets `aria-current="page"`. |
| `_components/stay-card.tsx` | The stay card used by the home page and the index, including the local favorite toggle. |
| `_components/booking-panel.tsx` | Date and guest pickers, nights and total calculation, and the request confirmation. Client component. |
| `_components/destination-scene.tsx` | The six CSS and SVG destination illustrations. No images to load. |

## Edit the content

1. Add or change a stay in `DESTINATIONS` inside `_data.ts`. The `slug` becomes
   the detail URL (`/templates/travel-booking/stays/<slug>`), and the detail
   page, nearby list, footer country links, and cards all follow it.
2. `bestMonths` must use the labels from `MONTHS` (`March`, `April`, ...) so the
   index filter keeps working. `maxGuests` drives both the filter and the
   booking panel stepper.
3. The gallery has exactly three blocks per stay; `_components` crops the same
   scene three ways, so captions are the only copy you need to write.
4. Home copy lives in `HERO_BODY`, `HERO_TRUST`, `TICKER`, `WHY`, `SPOTLIGHT`,
   `TESTIMONIALS`, and `NEWSLETTER_DONE` in `_data.ts`.
5. About copy lives in `ABOUT_INTRO`, `ABOUT_STATS`, `BOOKING_STEPS`,
   `TRUST_LEDGER`, `EDITORS`, `DESK_CARDS`, and `CONTACT`.
6. Footer link targets are built from `TRAVEL_ROUTES` and `stayHref()`. Keep
   new links pointing at a real route or a section id that exists on the page.

## Change colors

The palette is repeated as arbitrary Tailwind values:

- Paper `#F6F1E7`, card `#FBF8F1`, panel `#F1E8D6` and `#EFE7D6`
- Ink `#2A2018`, muted ink `#6F6151`, hairlines `#A89A85`
- Accent `#C2571B`, hover `#9E4413`, secondary accent `#E08B4C`, dark panel `#2A2018`

A project-wide swap of the hex values across this folder is enough; there is no
theme file and no Tailwind config to touch. Keep the accent pair visible against
the paper tones, because the accent also carries focus and link color.

## Change fonts

Replace the three loaders in `_fonts.ts`; every page and component imports
`display`, `sans`, and `mono` from there. `display` is the italic-friendly
serif, `sans` is the body face, and `mono` is used for labels, coordinates, and
prices. No other file hardcodes a font family.

## Notes

- Favorites are local component state. Nothing is stored, and each page starts
  empty.
- The booking panel is a demo: it computes nights, taxes, and totals, then shows
  a confirmation message. It never calls a backend.
- All links stay inside `/templates/travel-booking`; the only external link is
  the StyleKit Templates credit in the footer.

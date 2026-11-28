# Customize HAUS

A multi-page architectural-brokerage template: a home page with a filterable register,
a full listing index with grid and list views, a property record per listing, and an
agency page. All content lives in one data module; the chrome lives in one component.

## File map

```
real-estate/
  _data.ts                        All copy, listings, agents, palettes, fonts, helpers
  _components/
    template-chrome.tsx           Header, mobile menu, footer, drafting-grid backdrop
    facades.tsx                   Inline SVG architectural elevations + hero illustration
    property-card.tsx             Listing card (grid and list layouts, save toggle)
    listing-explorer.tsx          Filters, grid/list toggle, results (listings index)
    select-field.tsx              Labelled select used by both filter panels
    contact-form.tsx              Local-only demo form with a sent state
  layout.tsx                      Route metadata
  page.tsx                        Home: hero, filters, register, process, agents, CTA
  listings/page.tsx               Full listing index
  listings/[slug]/page.tsx        Property record, gallery, map placeholder, tour form
  about/page.tsx                  Story, services, agents, studio contact
  not-found.tsx                   404 inside the template chrome
```

## Edit content

- Listings, prices, beds, baths, square footage, captions: `PROPERTIES` in `_data.ts`.
  Each entry also carries `slug`, `description`, `features`, `facts`, `gallery`,
  `agent`, `mapNote`, and `coords`. The slug is the detail route, so keep it unique
  and URL-safe.
- Gallery blocks: `gallery` on each property. `facade` picks an elevation drawing
  (`villa`, `gable`, `warehouse`, `courtyard`, `shed`, `colonnade`) and `palette`
  picks a colour set.
- Neighborhoods, process steps, stats, agents, services, and the studio address live
  in the named exports below `PROPERTIES`.
- Footer and navigation labels: `FOOTER_COLS` in `_data.ts` and `NAV_ITEMS` in
  `_components/template-chrome.tsx`.
- Forms are local-only. `contact-form.tsx` stores its sent state in React and never
  posts anywhere; wire it to your own endpoint if you need real delivery.

## Edit colors

The palette is written inline as hex values, matching the drafting-board look:

- Paper `#F7F6F3`, panel `#FBFAF7`, warm band `#F2EFE8`, ink `#1A1712`, footer `#17150F`
- Accent `#B4552D` (hover `#9C4423`), warm highlight `#C9754E`

Change them with a project-wide search for those values. The SVG elevation colors are
separate: `PALETTES` and `HERO` in `_data.ts` hold `sky`, `wall`, `wallShade`,
`window`, `ink`, `glow`, and `ground` per palette. Add a palette by extending the
`PaletteName` union and the `PALETTES` record, then reference it from a property.

## Edit fonts

Fonts are loaded with `next/font/google` at the top of `_data.ts`: `archivo` for
headings and UI, `serif` / `serifItalic` (Libre Caslon Text) for editorial accents,
and `mono` (IBM Plex Mono) for labels and figures. Swap the family imports and the
exports keep working, since every page reads `archivo.className`, `mono.className`,
and so on.

## Add a listing

1. Append an object to `PROPERTIES` with a new `slug`.
2. Give it three `gallery` frames so the detail page fills out.
3. Optionally point `agent` at one of the names in `AGENTS`.

`generateStaticParams` in `listings/[slug]/page.tsx` reads `PROPERTIES`, so the new
detail route is generated on the next build.

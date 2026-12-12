# Mono Goods — Ecommerce Product Template

A multi-page product catalog built with the Next.js App Router. The home page is the
studio landing page, the shop lists every object with a category filter, each product
has its own detail route, and the about page covers the studio plus shipping and
returns. The cart is local UI state only: there is no checkout backend.

## Routes

| Route | File | Purpose |
| --- | --- | --- |
| `/` | `page.tsx` | Landing page: hero, materials marquee, catalog grid, featured object, standards, owner quotes, newsletter |
| `/shop` | `shop/page.tsx` | Full catalog with category filter chips |
| `/shop/[slug]` | `shop/[slug]/page.tsx` | Product page: gallery blocks, size and finish pickers, add to bag, reviews, related objects |
| `/about` | `about/page.tsx` | Studio story, standards, shipping and returns |
| 404 | `not-found.tsx` | Styled fallback with links back to the template home and shop |

## File map

| File | What lives there |
| --- | --- |
| `_data.ts` | Fonts, palette, product types, `PRODUCTS`, navigation, footer, standards, testimonials, about copy, route helpers, `money()` |
| `_components/template-chrome.tsx` | Announcement bar, sticky header with mobile menu, footer, cart badge; wraps every route |
| `_components/cart.tsx` | `CartProvider` and `useCart()`: item count plus the "Added" flash |
| `_components/product-visual.tsx` | Inline SVG product silhouettes (`ProductArt`), the staged frame (`ProductStage`), and `Stars` |
| `_components/product-card.tsx` | Catalog card used on the home page, shop grid, and related products |
| `_components/product-detail.tsx` | Client-side product page body: size, finish, quantity, wishlist, gallery |
| `layout.tsx` | Template metadata (title and description) |
| `CUSTOMIZE.md` | This file |

## Edit content

All copy and product data live in `_data.ts`.

- **Products**: edit or append entries in `PRODUCTS`. `id` doubles as the product URL
  (`/shop/<id>`), so keep it URL-safe and unique. `generateStaticParams` uses the same
  list, so a new entry gets a page automatically. Cards, related products, and the
  featured section update on their own.
- **`kind`**: picks the SVG silhouette in `_components/product-visual.tsx`. It must be
  one of the `ProductKind` values; add a new `case` there for a new silhouette.
- **Sizes and finishes**: `sizes` are the segmented buttons, `finishes` are the color
  chips. The first finish is selected by default and its `swatch` tints the artwork.
- **Home sections**: `MATERIALS_MARQUEE`, `FEATURED_SPECS`, `FEATURED_MATERIALS`,
  `STANDARDS`, `TESTIMONIALS`. The featured object is `PRODUCTS[2]`; change that index
  (or the product order) to feature something else.
- **Navigation and footer**: `NAV_LINKS`, `FOOTER_COLS`, `FOOTER_SOCIALS`. Every link
  points at a real route through the `ROUTES` helpers; keep it that way, or add the
  missing route first. Catalog, Lighting, and Seating all open `/shop`, where the
  category chips do the filtering; add category routes if you want each label to land
  on a prefiltered list.
- **About page**: `STUDIO_FACTS`, `STUDIO_STORY`, `SHIPPING_ROWS`, `RETURNS_ROWS`.
- **Product page commitments**: `PURCHASE_NOTES`.
- **Hero and newsletter copy**: kept inline in `page.tsx` because it is a single block
  of page-specific copy.

## Edit colors

The palette is defined twice on purpose: as constants in `_data.ts` and as Tailwind
arbitrary values in the components. Search for the hex codes and replace them together.

| Token | Hex | Used for |
| --- | --- | --- |
| Page background | `#F5F1E6` | Page and header background |
| Card surface | `#FBF8F0` | Cards, hero stage, newsletter panel |
| Ink | `#1B1712` | Text, buttons, footer announcement bar |
| Saffron | `#E8A317` | Accent dots, eyebrows, primary add-to-bag buttons |
| Muted text | `#6E6656`, `#98907E`, `#7A7266` | Supporting copy and mono labels |
| Hairline | `#E6DFCE`, `#E0D9C6`, `#EAE3D2` | Borders and dividers |
| Success | `#3F6B3A` | "Added" button state |

`SAFFRON`, `INK`, and `SHADOW` in `_data.ts` feed the SVG artwork, so update those
constants too when you change the accent or ink color.

## Edit fonts

`_data.ts` loads two Google fonts through `next/font/google`:

- `display` (Familjen Grotesk) is applied once on the chrome wrapper in
  `_components/template-chrome.tsx`.
- `mono` (Space Mono) is applied to eyebrow labels, prices, SKUs, and small caps text
  via `mono.className`.

To swap a font, change the import and the loader call in `_data.ts` and keep the
exported names (`display`, `mono`) so the rest of the template keeps working. Weights
live in the loader options.

## Cart behavior

`_components/cart.tsx` holds the only cart state: an incrementing count and the product
id that should flash "Added" for 1.3 seconds. `addToCart(id, quantity)` is called from
the hero, the catalog cards, the featured section, and the product page. To connect a
real store, replace the body of `addToCart` with your own mutation; the header badge in
`_components/template-chrome.tsx` reads the same context.

## Notes

- Product imagery is inline SVG, so the template ships without image assets. Replace
  `ProductArt` with `next/image` if you have photography.
- `TemplateBackButton` in `_components/template-chrome.tsx` is StyleKit preview chrome
  and is removed automatically from downloaded projects. Delete the import and the
  single `<TemplateBackButton ... />` line if you copy the folder by hand.

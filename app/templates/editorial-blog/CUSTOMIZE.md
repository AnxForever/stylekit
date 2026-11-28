# Customizing The Editorial

A four-desk magazine template: a masthead home page, a grouped archive, full
article pages with related reading, and an about/masthead page. Every route is
static, all content lives in `_data.ts`, and the shared header and footer live in
`_components/template-chrome.tsx`.

## File map

| File | Purpose |
| --- | --- |
| `page.tsx` | Home: filters, featured story, article grid, newsletter |
| `archive/page.tsx` | Complete archive grouped by desk, with section anchors |
| `posts/[slug]/page.tsx` | Full article: lead, drop-cap body, related, prev/next |
| `about/page.tsx` | Masthead, editorial voice, contributors, pitch details |
| `not-found.tsx` | 404 page in the same chrome |
| `layout.tsx` | Page metadata |
| `_data.ts` | Publication info, articles, category copy and helpers |
| `_components/template-chrome.tsx` | Sticky masthead, footer, template back button |
| `_components/article-parts.tsx` | Badge, avatar, generative cover, card, archive row |
| `_components/article-filters.tsx` | Search field and category tabs (client state) |
| `_components/newsletter-signup.tsx` | Subscribe form with validation and success state |
| `_components/archive-explorer.tsx` | Archive filtering and grouped listing (client state) |

## Edit the content

1. **Publication identity** - `PUBLICATION` in `_data.ts`: name, tagline,
   description, founding year, contact address and newsletter copy. The header,
   footer and about page read from it.
2. **Articles** - append an object to `ARTICLES`. Each entry needs a unique
   `slug` (drives `/posts/<slug>`), `id` (drives the cover artwork variant),
   `category` (one of `ARTICLE_CATEGORIES`), display `date`, machine-readable
   `iso`, `readTime`, `tags` and a two-paragraph `body`. Mark one article with
   `featured: true` to promote it to the home hero.
3. **Categories** - add a name to `ARTICLE_CATEGORIES`, then give it an entry in
   `CATEGORY_COLORS`, `ART_PALETTES` and `CATEGORY_NOTES`. The archive section
   anchor is generated from the lowercase category name, so footer links keep
   working without edits.
4. **Contributors** - the about page derives the masthead list from article
   authors, so a new byline adds a new contributor automatically.
5. **New routes** - every internal link is absolute under
   `/templates/editorial-blog`. If you rename the folder, update those strings in
   `_components/template-chrome.tsx`, `_components/article-parts.tsx`,
   `_components/archive-explorer.tsx`, `not-found.tsx` and the pages.

Copy is intentionally English and editorial in tone; keep that voice if you add
sections. No emoji.

## Change colors

The palette is deliberately restrained: zinc for structure, white for paper, and
four tinted accents for the desks.

- Category badge tints: `CATEGORY_COLORS` in `_data.ts`.
- Author avatar tints: `AUTHOR_BG` in `_data.ts`.
- Generative cover colors: `ART_PALETTES` in `_data.ts` (`paper`, `ink`, `wash`).
- Structural colors are Tailwind utilities (`bg-white`, `text-zinc-900`,
  `border-zinc-200`). Swap them in the component files, or retune the `zinc`
  scale in the global stylesheet.

## Change fonts

Headlines use the app's serif face (`font-serif`, italic) and interface text uses
the sans face.

1. Import a face with `next/font/google` in this folder's `layout.tsx`, expose it
   as a CSS variable, and apply it to the returned wrapper.
2. Replace `font-serif` with your display serif in the headline classes in
   `page.tsx`, `archive/page.tsx`, `about/page.tsx`, `posts/[slug]/page.tsx` and
   `_components/article-parts.tsx`.
3. Keep the italics on headlines: that contrast is the template's signature.

## Notes

- The site is fully static: no API routes, no server actions, no cookies.
  Filtering and the newsletter form are client-side only.
- The covers are CSS only, so there are no image assets to license or replace.

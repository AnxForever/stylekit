# Brutal Blog — Customize

A playful brutalist blog template: thick black borders, hard offset shadows,
mono type, and a single acid accent. Content lives in one data file, so most
edits never touch JSX.

## File map

| Path | What it is |
| --- | --- |
| `_data.ts` | Site metadata, the articles (body, meta, accents), categories, about copy, authors, contact copy. |
| `_components/template-chrome.tsx` | Header/nav, mobile menu, reading progress bar, footer, back button. Mounts every page. |
| `_components/article-card.tsx` | The article card used on the home page and the post index. |
| `page.tsx` | Home: hero, search, category filter, article grid, newsletter form. |
| `posts/page.tsx` | Article index, newest first. |
| `posts/[slug]/page.tsx` | Article page with body, meta, previous/next, and static params. |
| `about/page.tsx` | About, house rules, author cards, contact block (`#contact`). |
| `not-found.tsx` | 404 page in the same shell. |
| `layout.tsx` | Default metadata for the whole template. |

## Edit content

- **Articles** — edit `articles` in `_data.ts`. Each entry needs a unique `slug`
  (used by `/posts/[slug]`), plus `category`, `title`, `excerpt`, `content`,
  `date`, `author`, `readTime`, `likes`, `comments`, and `accentColor`.
  `content` is plain text split on blank lines: a line wrapped in `**` becomes a
  subheading, `**inline**` becomes bold, and lines starting with `- ` become a
  list. New articles automatically appear on the home page, the index, and the
  previous/next navigation.
- **Categories** — update `categories` in `_data.ts`; the home filter and the
  index counters read from it.
- **Site name and tagline** — edit `BLOG_SITE` in `_data.ts`. The logo in the
  header and the label in the footer both read `BLOG_SITE.name`, so one change
  updates the whole shell.
- **About page** — edit `ABOUT` in `_data.ts`: manifesto rules, author cards
  (their names must match article `author` values to show their post links), and
  the contact block. The contact block is copy only — wire it to your own form or
  inbox provider.
- **Newsletter** — the form in `page.tsx` validates and fakes a 1.5s submit.
  Replace the `setTimeout` in `handleSubscribe` with your provider call.

## Change colors

The palette is inline Tailwind arbitrary values, so search and replace works
best:

- Acid accent `#ccff00` — background of the header, newsletter section, active
  nav state, and highlight swashes.
- Ink `#000000` / white `#ffffff` — borders, text, card surfaces.
- Article accents — driven per article by `accentColor` in `_data.ts`
  (also used for the author cards). Change those hex values to recolor cards.

Hard shadows use the literal `rgba(0,0,0,1)` offset pattern
(`shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`); swap the color inside those
arbitrary values if you want a softer or tinted shadow.

## Change fonts

The template sets `font-mono` on the shell in
`_components/template-chrome.tsx`. Either keep the system mono stack or load a
display face: add `next/font/google` in `layout.tsx`, expose it as a CSS variable
on a wrapper, and replace `font-mono` with that variable class. Keep the heavy
`font-black` weights — the design depends on them.

## Routes

- `/templates/brutalist-playful-blog` — home
- `/templates/brutalist-playful-blog/posts` — index
- `/templates/brutalist-playful-blog/posts/<slug>` — article
- `/templates/brutalist-playful-blog/about` (and `#contact`) — about

Rename the `brutalist-playful-blog` segment everywhere if you reuse the template
under a different path; `BLOG_SITE.basePath` in `_data.ts` is the main switch.

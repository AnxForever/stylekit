# Customizing Yohaku

A single-column, paper-textured blog built around the Japanese idea of yohaku:
the empty space left on purpose. The home page reads like a title page, the post
index is grouped by year, article pages keep a quiet table of contents, and the
about page stays as restrained as the rest of the site.

All copy lives in English and in one data file.

## File map

```
app/templates/yohaku-blog/
  _data.ts                     Site identity, posts, short thoughts, about copy, helpers
  layout.tsx                   Route metadata for the whole template
  page.tsx                     Home: hero, recent writing, short thoughts
  posts/page.tsx               Full article index grouped by year
  posts/[slug]/page.tsx        Article route (static params + per-post metadata)
  about/page.tsx               Author page
  not-found.tsx                404 page in the template's own chrome
  _components/
    template-chrome.tsx        Fixed header, footer, paper texture, design tokens, back button
    post-article.tsx           Reading progress, body, table of contents, prev/next (client)
```

Every page renders the same `TemplateChrome`, so the header, footer, texture,
and design tokens only need to be edited once.

## Edit the content

Everything writable is in `_data.ts`.

- **Identity** - `BLOG_SITE` holds the wordmark and footer tagline. The header
  logo and the footer read from it.
- **Posts** - append an object to `POSTS`. Each entry needs a unique `slug`
  (used by the article URL), `title`, `category`, `date` (`YYYY-MM-DD`), `year`
  (the index groups by this string), `excerpt`, `readTime`, a `content` array
  of paragraphs, and a `headings` array.
  - `content` and `headings` are parallel: the heading at index `i` is rendered
    directly before paragraph `i`. Appending paragraphs without headings is
    fine; inserting a paragraph in the middle shifts every later heading, so
    update `headings` alongside it.
  - Heading `id` values are the in-page anchors used by the table of contents.
    Keep them unique inside a post.
- **Short thoughts** - `THOUGHTS` powers the "Thinking" list on the home page.
- **About** - `ABOUT` holds the author intro, the two body paragraphs, the
  "Details" facts, and the principles list.
- **Routes** - `TEMPLATE_BASE_PATH` is the single source of truth for internal
  links. Every `Link` is built from it, so renaming the folder only requires
  changing that one constant.

## Change colors

The palette is five CSS custom properties, set on the chrome wrapper in
`_components/template-chrome.tsx`:

- `--yh-bg` - paper background (`#fefdfa`)
- `--yh-text` - ink (`#1c1c1e`)
- `--yh-muted` - secondary text and meta labels (`#8e8e93`)
- `--yh-border` - hairlines and dividers (`#e5e5e7`)
- `--yh-accent` - the single blue accent (`oklch(0.55 0.15 250)`)

Components consume them through Tailwind arbitrary values such as
`text-[var(--yh-muted)]` and `border-[var(--yh-border)]`, so changing a value
here repaints the whole template. The reading progress bar in
`_components/post-article.tsx` repeats the accent inline; update it too if you
change `--yh-accent`.

The paper grain is `NOISE_SVG` in `template-chrome.tsx`, applied as a fixed
overlay at 40% opacity. Lower the opacity for a cleaner sheet, or remove the
overlay entirely for a flat surface.

## Change fonts

The template inherits the application's default sans stack; it does not load a
font of its own. To use a different face:

- Add a `next/font/google` import in this folder's `layout.tsx`, expose it as a
  CSS variable, and apply the variable to a wrapper `className`.
- The type scale is expressed as Tailwind utilities in the page files
  (`text-4xl`, `text-[15px]`, `leading-[1.8]`). Adjust the body size and
  measure (`max-w-3xl`, `max-w-xl`) there if your face runs wider or narrower.

## Notes

- The site is fully static: no data fetching, no cookies, no server actions.
  The only client state is scroll position, used by the sticky header, the
  reading progress bar, and the active table-of-contents item.
- Posts are static routes generated from `POSTS`; adding a post needs no other
  file changes.

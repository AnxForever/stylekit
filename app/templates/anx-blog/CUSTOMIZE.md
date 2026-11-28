# Customizing DEV_AVANT_GARDE

A brutalist personal-blog template. Every route is static, all content lives in
`_data.ts`, and the shared header / mobile menu / command palette / footer live
in `_components/template-chrome.tsx`.

## File map

| File | Purpose |
| --- | --- |
| `page.tsx` | Home: hero, marquee, lab grid, latest logs, toolkit, contact form |
| `blog/page.tsx` | Article index listing every post |
| `blog/[slug]/page.tsx` | Full article with meta, sections, quote and prev/next |
| `lab/[slug]/page.tsx` | Lab project detail opened from the home lab cards |
| `about/page.tsx` | Author bio, focus list, tech stack and contact links |
| `not-found.tsx` | 404 page in the same chrome |
| `_data.ts` | All copy, navigation, lab projects, posts and skills |
| `_components/template-chrome.tsx` | Sticky nav, mobile menu, Cmd+K palette, footer, chaos toggle |
| `layout.tsx` | Page metadata |

## Edit the content

1. **Site identity** - `BLOG_SITE` in `_data.ts`: brand wordmark, name, role,
   email, GitHub URL, terminal status lines, bio paragraphs and focus list.
2. **Navigation** - `NAV_ITEMS`. Each item has a `label`, an absolute `href`
   inside this template and an optional `page` key that controls which nav item
   receives `aria-current="page"`. Keep hrefs in the
   `/templates/anx-blog/...` form so links keep working in the exported project.
3. **Lab projects** - `LAB_ITEMS`: add or remove entries; `slug` drives
   `/lab/<slug>` and the home grid. `body` is an array of paragraphs.
4. **Posts** - `POST_ITEMS`: `slug`, `category`, `title`, `date` (display
   string), `isoDate` (machine readable), `excerpt`, `lede`, `readingTime`,
   `tags`, `sections` and an optional `quote`. New posts automatically appear on
   the home page, the index, the Cmd+K palette and in prev/next navigation.
5. **Skills** - `SKILLS`: label plus a 0-100 value used by the progress bars.

Copy is intentionally mixed English and code comments; keep the tone if you add
sections. No emoji.

## Edit the colors

The accent palette is a set of CSS variables declared once in
`_components/template-chrome.tsx`:

```ts
const ACCENT_VARIABLES = {
  "--accent-pink": "#ff007d",
  "--accent-green": "#ccff00",
  "--accent-blue": "#00d9ff",
  "--accent-yellow": "#ffd400",
  "--accent-orange": "#ff9800",
  "--accent-violet": "#9b5cff",
};
```

Change a hex value there and every page updates. The base surface is `bg-white`
with `text-black` and hard shadows (`shadow-[6px_6px_0_#000]`). To re-skin the
whole template, also adjust the `bg-black` / white pair in the chrome and the
`bg-[var(--accent-yellow)]` / `bg-[var(--accent-blue)]` usages in the section files.

## Edit the fonts

The template uses the Tailwind default sans stack with `font-mono` for metadata
and code. To use a custom typeface, add `next/font/google` in
`_components/template-chrome.tsx`, apply the generated `className` to the outer
wrapper, and keep `font-mono` for the small labels. The oversized headings rely
on `font-black` plus tight tracking, so pick a family with a heavy weight.

## Notes

- The contact form is client-only: it validates and shows a success state, then
  resets. Wire it to your own endpoint if you need real delivery.
- The Chaos toggle, Cmd+K palette (Ctrl+K on Windows) and mobile menu are all
  keyboard reachable; the palette searches both lab projects and posts.
- `TemplateBackButton` is the only site-level chrome kept in the exported files;
  remove it if you host this project standalone.

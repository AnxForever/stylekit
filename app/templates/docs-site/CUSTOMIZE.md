# Customize DocKit

DocKit is a light documentation template built with the Next.js App Router and Tailwind CSS. The home route is the Introduction article; every sidebar entry is its own static route, and all of them share one header, sidebar, and footer.

## File map

| File | Purpose |
| --- | --- |
| `app/templates/docs-site/page.tsx` | Home route. Renders the Introduction article through the shared chrome |
| `app/templates/docs-site/docs/[slug]/page.tsx` | Article route. Reads one entry from `DOCS` and renders its sections, table of contents, and previous/next links |
| `app/templates/docs-site/changelog/page.tsx` | Versioned release notes list with a jump index |
| `app/templates/docs-site/privacy/page.tsx` | Privacy page for the template demo |
| `app/templates/docs-site/terms/page.tsx` | Terms page for the template demo |
| `app/templates/docs-site/not-found.tsx` | 404 page rendered inside the same chrome, linking home |
| `app/templates/docs-site/layout.tsx` | Metadata shared by every route |
| `app/templates/docs-site/_data.ts` | All content: sidebar sections, the `DOCS` map, release notes, legal copy, version badges |
| `app/templates/docs-site/_components/template-chrome.tsx` | Top bar, version selector, sidebar search, mobile drawer, footer, and the version context |
| `app/templates/docs-site/_components/doc-article.tsx` | Article body, code blocks with copy feedback, table of contents, and previous/next pagination |

## Edit content

1. Open `_data.ts`. Every route reads from it, so a change there updates the whole site.
2. `SIDEBAR_SECTIONS` defines the navigation groups and their order. Adding an item requires a matching entry in `DOCS` whose `slug` is the same string.
3. Each entry in `DOCS` has `title`, `description`, `section`, `toc`, and `sections`. A section has an `id` (the anchor), a `heading`, an optional `level: 3`, and an array of blocks.
4. Blocks are plain data: `paragraph` (backtick spans render as inline code), `code`, `callout`, `checklist`, `bullets`, `table`, `endpoints`, and `cards`. Code blocks render as plain fenced text with a copy button; there is no syntax highlighter.
5. Keep each `toc` entry id equal to the section id it points at, otherwise the "On this page" list scrolls to nothing.
6. Previous and next links are derived from the sidebar order, so reordering `SIDEBAR_SECTIONS` also changes the pagination.
7. Release notes live in `RELEASES`. Each release needs a `version`, an `anchor` (without `#`), a `date`, a `summary`, and grouped bullet lists.
8. Edit `LEGAL_PAGES` to change the privacy and terms copy.

## Colors

The palette uses Tailwind's default gray and indigo scales rather than hex values:

| Role | Classes |
| --- | --- |
| Page and cards | `bg-white`, `border-gray-200`, `bg-gray-50` |
| Body text | `text-gray-600`, `text-gray-500`, muted `text-gray-400` |
| Accent | `indigo-600` for the logo and buttons, `indigo-500` for list dots and the active TOC border |
| Active navigation | `bg-indigo-50 text-indigo-700 border-indigo-600` |
| Code blocks | `bg-gray-900`, chrome `bg-gray-800` |

Sweep the template folder for `indigo-` and replace it with another Tailwind scale to change the accent everywhere.

## Fonts

The template inherits the application font stack and introduces no font files. To set a documentation-specific typeface, add a `next/font/google` import in `layout.tsx` and apply the generated `className` to a wrapper around `{children}` in that same layout.

## Routes

All internal links are absolute and built from `TEMPLATE_BASE` in `_data.ts`. If you move the template folder, update that constant and the `href` values in the introduction "Getting Help" cards; the sidebar, pagination, changelog, and footer links follow automatically.

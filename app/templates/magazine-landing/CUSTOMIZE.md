# Customize this template

An editorial magazine: a front page with featured stories, category filters, and a newsletter block, plus a real multi-page structure for issues and stories. All content lives in TypeScript, so every change is a normal edit and a rebuild.

## File map

| What you change | File |
| --- | --- |
| Site name, tagline, masthead line, subscribe link | `app/templates/magazine-landing/_data.ts` (`SITE`) |
| Navigation and footer links | `app/templates/magazine-landing/_data.ts` (`NAV_ITEMS`, `FOOTER_LINKS`, `FOOTER_META_LINKS`) |
| Breaking-news ticker items | `app/templates/magazine-landing/_data.ts` (`BREAKING_ITEMS`) |
| Stories: title, excerpt, body, byline, art color | `app/templates/magazine-landing/_data.ts` (`ARTICLES`) |
| Issues: cover, summary, editorial note, featured stories | `app/templates/magazine-landing/_data.ts` (`ISSUES`) |
| Editor's note quote | `app/templates/magazine-landing/_data.ts` (`EDITOR_QUOTE`) |
| Masthead, editorial stance, contact channels | `app/templates/magazine-landing/_data.ts` (`MASTHEAD`, `EDITORIAL_STANCE`, `CONTACT`) |
| Header, ticker, masthead, footer | `app/templates/magazine-landing/_components/template-chrome.tsx` |
| Category badge colors | `app/templates/magazine-landing/_components/category-badge.tsx` |
| Issue cover artwork | `app/templates/magazine-landing/_components/issue-cover.tsx` |
| Front page: featured spread, filters, search, article modal, newsletter | `app/templates/magazine-landing/page.tsx` |
| Issue archive | `app/templates/magazine-landing/issues/page.tsx` |
| Single issue | `app/templates/magazine-landing/issues/[slug]/page.tsx` |
| Single story | `app/templates/magazine-landing/articles/[slug]/page.tsx` |
| Masthead, stance, contribute, contact | `app/templates/magazine-landing/about/page.tsx` |
| 404 page | `app/templates/magazine-landing/not-found.tsx` |
| Page title and description | `app/templates/magazine-landing/layout.tsx` |

## Edit stories

Every story is one object in `ARTICLES`:

```ts
{
  id: 9,
  slug: "my-new-story",
  category: "Technology",
  title: "My new story",
  excerpt: "One or two sentences shown on cards and in search results.",
  content: `First paragraph.

Second paragraph.`,
  author: "James Harrington",
  authorRole: "Technology Editor",
  date: "March 3, 2026",
  readTime: "6 min read",
  accentColor: "bg-slate-800",
  isFeatured: false,
}
```

Rules that keep the template consistent:

- `slug` must be unique, lowercase, and URL safe. It becomes `/templates/magazine-landing/articles/<slug>`, and both `generateStaticParams` and the "Most Read" links pick it up automatically.
- `content` is plain text with a blank line between paragraphs. The story page and the front-page modal both split on blank lines; no Markdown is parsed.
- `isFeatured: true` puts the story in the front-page hero. The front page has two featured stories today; adding a third makes a three-up row.
- `id` is used as a React key; keep it unique.
- `category` must be one of `Politics`, `Culture`, `Technology`, `Business`, `Sports`. New categories need an entry in `CATEGORIES` (for the filter row) and in `_components/category-badge.tsx` (for the badge color).

## Edit issues

Each object in `ISSUES` renders an archive card and its own page:

- `number` and `date` show on the cover and in metadata. `kicker` is the label above them.
- `coverAccent` is the Tailwind background class for the cover, for example `bg-slate-800`.
- `coverLines` are the short teasers printed on the cover; keep them under about 40 characters so the cover does not overflow.
- `editorialNote` is an array of paragraphs and renders as the signed note on the issue page.
- `articleSlugs` lists the stories that belong to the issue. Every slug must exist in `ARTICLES`; the issue page resolves them with `getIssueArticles`.
- `briefs` are the short "Also in this issue" notes shown beside the cover.
- Order matters: the first entry in `ISSUES` is treated as the current issue by the archive page, and its neighbours become the newer/older links at the bottom of an issue.

## Edit the site identity

- `SITE` holds the wordmark, the tagline under it, the masthead line, the copyright, the desk email, and the subscribe target.
- `NAV_ITEMS` feeds the top bar and marks the current page with `aria-current="page"`.
- `FOOTER_LINKS` and `FOOTER_META_LINKS` are the only footer link sources; all of them point at routes inside this template.
- `MASTHEAD`, `EDITORIAL_STANCE`, and `CONTACT` fill the about page. Contact addresses are plain `mailto:` links, so replace the `.example` domains before publishing.

## Colors

The template uses Tailwind utility classes only:

- Accent is red (`text-red-600`, `bg-red-600`, `border-red-600`). Swapping `red` for another Tailwind family in `_components/template-chrome.tsx`, `page.tsx`, and the route files restyles the ticker, filters, newsletter button, and links together.
- Story art colors come from each article's `accentColor` (for example `bg-amber-700`). Issue covers use `coverAccent`.
- Category badge colors live in `COLOR_MAP` in `_components/category-badge.tsx`.
- Neutrals are `zinc` (`bg-white`, `border-zinc-200`, `text-zinc-500`).

## Fonts

Headlines use the app's serif stack through `font-serif`; body copy uses the default sans stack. To load a specific pair:

```tsx
import { Inter, Source_Serif_4 } from "next/font/google";
import type { ReactNode } from "react";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" });

export default function MagazineLandingLayout({ children }: { children: ReactNode }) {
  return <div className={`${sans.variable} ${serif.variable}`}>{children}</div>;
}
```

Then map `font-serif` and the default font family to those variables in the app's global CSS, or replace the `font-serif` utility on the wordmark and headlines.

## Before publishing

Replace the sample stories, the masthead names, the contact addresses, and the copyright year. Check the front page at narrow and wide widths, then every route: `/`, `/issues`, each issue, each story, `/about` (including the `#masthead`, `#contribute`, and `#contact` anchors), and an unknown URL for the 404 page. The header's Subscribe link jumps to the `#subscribe` block on the front page.

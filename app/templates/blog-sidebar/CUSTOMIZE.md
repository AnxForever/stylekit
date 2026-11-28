# Customize this template

A two-column blog with an article list, category and tag filters, popular posts, and a newsletter block. All content lives in TypeScript files, so every change is a normal edit plus a rebuild.

## File map

| What you change | File |
| --- | --- |
| Posts, categories, tags, popular picks | `app/templates/blog-sidebar/_data.ts` |
| Site name, navigation, footer links | `app/templates/blog-sidebar/_data.ts` (`SITE`, `NAV_ITEMS`, `FOOTER_LINKS`) |
| Editor profile, stats, focus list | `app/templates/blog-sidebar/_data.ts` (`AUTHOR`) |
| Newsletter copy and validation messages | `app/templates/blog-sidebar/_data.ts` (`NEWSLETTER`) |
| Header, footer, site frame | `app/templates/blog-sidebar/_components/template-chrome.tsx` |
| Article list, search, categories, tags, sidebar | `app/templates/blog-sidebar/_components/article-index.tsx` |
| Article cover art (pure CSS) | `app/templates/blog-sidebar/_components/post-art.tsx` |
| Author initials and avatar colors | `app/templates/blog-sidebar/_components/author-avatar.tsx` |
| Newsletter form | `app/templates/blog-sidebar/_components/newsletter-card.tsx` |
| Home page | `app/templates/blog-sidebar/page.tsx` |
| All-articles page | `app/templates/blog-sidebar/posts/page.tsx` |
| Single article page | `app/templates/blog-sidebar/posts/[slug]/page.tsx` |
| About page and newsletter anchor | `app/templates/blog-sidebar/about/page.tsx` |
| 404 page | `app/templates/blog-sidebar/not-found.tsx` |
| Page title and description | `app/templates/blog-sidebar/layout.tsx` |

## Add or edit an article

Every article is one object in the `POSTS` array in `_data.ts`:

```ts
{
  slug: "my-new-article",
  title: "My new article",
  excerpt: "One or two sentences shown in the list and in search results.",
  category: "Design",
  author: "Lin Zhang",
  date: "2025-02-01",
  readTime: "5 min read",
  featured: false,
  tags: ["Design", "CSS"],
  content: `First paragraph.

Second paragraph.`,
}
```

Rules that keep the template consistent:

- `slug` must be unique, lowercase, and URL safe. It becomes `/templates/blog-sidebar/posts/<slug>`, and `generateStaticParams` picks it up automatically.
- Write `content` as plain text with a blank line between paragraphs. The article page splits on blank lines; Markdown is not parsed.
- Only one post should have `featured: true`; the home page shows it above the list.
- Categories and tags are derived from the posts. Adding a new category also means adding it to the `CATEGORIES` array in `_data.ts`. Tags come from `ALL_TAGS` for the sidebar cloud, so add new tags there too.
- `POPULAR_SLUGS` lists the three posts shown under "Popular"; keep the slugs in sync with `POSTS`.
- `getRelatedPosts` ranks other posts by shared category and tags. No extra wiring is needed.

## Edit the site identity

- `SITE` holds the wordmark text, the accent dot color, the description, the subscribe link, and the copyright line.
- `NAV_ITEMS` and `FOOTER_LINKS` are the only navigation sources; both use in-project routes such as `/templates/blog-sidebar/posts`.
- `AUTHOR` fills the about page. The avatar initials come from the name in `author-avatar.tsx`, so a new name updates them.

## Colors

The template uses Tailwind utility classes only, so colors are edited where they appear:

- Page background `bg-[#fafafa]`, text `text-gray-900`, cards `bg-white` with `border-gray-100` in `template-chrome.tsx` and `article-index.tsx`.
- The accent is emerald: `text-emerald-500`, `bg-emerald-50`, `border-emerald-200`. Replacing `emerald` with another Tailwind color family (for example `sky`) restyles links, badges, filters, and the newsletter button at once.
- Each cover in `post-art.tsx` has its own palette (`emerald`, `cyan`, `slate`, `stone`, `gray`, `sky`). Keep the text inside each cover readable when you change a background.
- Avatar colors are the `AVATAR_COLORS` list in `author-avatar.tsx`.

## Fonts

The template inherits the app font stack and does not load a web font. To use your own, add `next/font/google` in `layout.tsx` and wrap the children:

```tsx
import { Inter } from "next/font/google";
import type { ReactNode } from "react";

const inter = Inter({ subsets: ["latin"] });

export default function BlogSidebarLayout({ children }: { children: ReactNode }) {
  return <div className={inter.className}>{children}</div>;
}
```

Then adjust the heading weights in `article-index.tsx` and on the article page if the new family needs different sizes.

## Before publishing

Replace the sample posts, the editor profile, and the copyright year. Check every route (`/`, `/posts`, each article, `/about`, and an unknown URL for the 404 page) at both narrow and wide widths, and confirm the newsletter anchor from the header still lands on the about page form.

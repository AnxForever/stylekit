# Customize this template

A dark portfolio gallery with grid and list views, category filters, a full work index, and a case study page for every project. All content lives in TypeScript files, so every change is a normal edit plus a rebuild.

## File map

| What you change | File |
| --- | --- |
| Projects, slugs, tags, tech stack, gradients | `app/templates/portfolio-gallery/_data.ts` (`PROJECTS`) |
| Site name, accent, email, availability, hero copy | `app/templates/portfolio-gallery/_data.ts` (`SITE`) |
| Header and footer navigation | `app/templates/portfolio-gallery/_data.ts` (`NAV_ITEMS`) |
| About page biography, facts, services, clients, social channels | `app/templates/portfolio-gallery/_data.ts` (`STUDIO_*`, `SERVICES`, `CLIENTS`, `ELSEWHERE`, `CONTACT`) |
| Filter labels and category badge colors | `app/templates/portfolio-gallery/_data.ts` (`FILTER_CATEGORIES`, `CATEGORY_COLORS`) |
| Header, mobile nav, footer, back button | `app/templates/portfolio-gallery/_components/template-chrome.tsx` |
| Grid card, list row, category badge, CSS cover art | `app/templates/portfolio-gallery/_components/project-card.tsx` |
| Home page (hero, filters, grid/list) | `app/templates/portfolio-gallery/page.tsx` |
| Full work index with category filter | `app/templates/portfolio-gallery/work/page.tsx` |
| Project case study, prev/next, metadata | `app/templates/portfolio-gallery/work/[slug]/page.tsx` |
| About, clients, services, contact | `app/templates/portfolio-gallery/about/page.tsx` |
| 404 page | `app/templates/portfolio-gallery/not-found.tsx` |
| Page title and description | `app/templates/portfolio-gallery/layout.tsx` |

Routes: `/`, `/work`, `/work/<slug>`, `/about`. The footer social links point at anchors on the about page (`/about#elsewhere-dribbble`, `/about#elsewhere-behance`, `/about#elsewhere-instagram`), so the template stays self-contained.

## Add or edit a project

Every project is one object in the `PROJECTS` array in `_data.ts`:

```ts
{
  slug: "my-new-project",
  id: "13",
  title: "My New Project",
  category: "Design",
  year: "2026",
  tags: ["Identity", "Editorial"],
  description: "Two or three sentences used on the case study page and in search results.",
  techStack: ["Figma", "Next.js"],
  color: "bg-gradient-to-br from-violet-500 to-indigo-700",
  role: "Lead Designer",
  client: "Client Name",
}
```

Rules that keep the template consistent:

- `slug` must be unique, lowercase, and URL safe. It becomes `/work/<slug>`, and `generateStaticParams` picks it up automatically.
- `id` is the two-digit label shown on the card and in the case study header. It also seeds the CSS cover art (`ProjectArt`), so keep it numeric.
- `category` must be one of the values in the `Category` type. The filter bar, badge colors, and counts all derive from it.
- `color` is a Tailwind gradient. Keep white overlay art readable: avoid very light gradients.
- Order in `PROJECTS` is the order on the home page, the work index, and the previous/next navigation. The first project has no previous link, the last has no next link.
- Clients on the about page link to a project by `projectSlug`, so update `CLIENTS` when you rename a slug.

## Categories and filters

`Category` and `FilterCategory` are defined at the top of `_data.ts`, then used by `FILTER_CATEGORIES`, `CATEGORY_COLORS`, and the pages.

To add a category:

1. Add it to the `Category` union.
2. Add it to `FILTER_CATEGORIES` after `"All"`.
3. Add a badge style to `CATEGORY_COLORS`.
4. Assign it to at least one project and extend the art branch in `project-card.tsx` if you want a new cover treatment.

## Navigation and links

- `NAV_ITEMS` is the single source for the header and the mobile row. The `key` values must stay in sync with the `NavItemKey` union (`PortfolioPageKey` plus the `contact` anchor); the active page is marked with `aria-current="page"`.
- `Contact` intentionally points at `/about#contact` because the contact block lives on the about page. Rename it there if you split contact into its own route.
- Footer channel links are derived from `ELSEWHERE`. Each channel renders an anchor id `elsewhere-<id>` on the about page. To use real profiles, add an `href` field to each `ELSEWHERE` entry and swap the generated `href` in `template-chrome.tsx` for `channel.href`.
- The logo links to the template home; `StyleKit Templates` in the footer points at `/templates`.

## Colors

The template is styled with Tailwind utilities only, so colors are edited where they appear:

- Background `bg-[#0d0d0d]`, text `text-white`, borders `border-white/10` live in `template-chrome.tsx` and the page sections.
- The accent is violet: `text-violet-400`, `ring-violet-500`, `bg-violet-500/10`, `from-violet-400 to-indigo-400`. Swapping `violet`/`indigo` for another Tailwind pair restyles links, filters, tags, and the hero gradient together.
- Folder-wide project colors are the `color` gradient on each `PROJECTS` entry; the card art reacts to the category, not to the gradient.
- Category badges use `CATEGORY_COLORS` in `_data.ts`.

## Fonts

The template inherits the app font stack and does not load a web font. To use your own, add `next/font/google` in `layout.tsx` and wrap the children:

```tsx
import { Inter } from "next/font/google";
import type { ReactNode } from "react";

const inter = Inter({ subsets: ["latin"] });

export default function PortfolioGalleryLayout({ children }: { children: ReactNode }) {
  return <div className={inter.className}>{children}</div>;
}
```

Then adjust the heading sizes in `page.tsx`, `work/page.tsx`, and `about/page.tsx` if the new family needs different weights. The template relies on `font-black` for display headings and `font-mono` for numbers and labels.

## Before publishing

Replace the sample projects, the studio copy, the clients, the email address, and the copyright year. Work through every route (`/`, `/work`, each project, `/about`, and an unknown URL for the 404 page) at narrow and wide widths, and confirm the mobile nav and the filter buttons still fit.

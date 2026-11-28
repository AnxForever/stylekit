# Customize this template

A minimal portfolio: one accent colour, hairline-free black borders, and typography that does the work. All copy and project data live in source files, so you edit the data, rebuild, and deploy.

## Start

Install Node.js 20 or newer and pnpm. From the project root:

```bash
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000). For a production build run `pnpm build`, then `pnpm start`.

## File map

| Change | File |
| --- | --- |
| Name, role, email, phone, availability, social handles, links | `app/templates/minimalist-portfolio/_data.ts` |
| Projects, case-study sections, outcomes, deliverables, skills, stats, services | `app/templates/minimalist-portfolio/_data.ts` |
| Header navigation, mobile menu, footer, back button | `app/templates/minimalist-portfolio/_components/template-chrome.tsx` |
| Home page sections and hero copy | `app/templates/minimalist-portfolio/page.tsx` |
| Expandable project list on the home page | `app/templates/minimalist-portfolio/_components/project-accordion.tsx` |
| Contact form fields and validation | `app/templates/minimalist-portfolio/_components/contact-form.tsx` |
| Work index (grouped by year) | `app/templates/minimalist-portfolio/work/page.tsx` |
| Case study layout (overview, role, outcomes, previous/next) | `app/templates/minimalist-portfolio/work/[slug]/page.tsx` |
| About page (bio, services, contact details) | `app/templates/minimalist-portfolio/about/page.tsx` |
| 404 page | `app/templates/minimalist-portfolio/not-found.tsx` |
| Page titles and description | `app/templates/minimalist-portfolio/layout.tsx` |

Routes in this template:

- `/templates/minimalist-portfolio` - home
- `/templates/minimalist-portfolio/work` - project index
- `/templates/minimalist-portfolio/work/<slug>` - case study
- `/templates/minimalist-portfolio/about` - bio, services, contact details

If you move the template to another route, update `homeHref` in `_data.ts`. The work, about, and contact links are derived from it, so every page follows.

## Content

Everything duplicated across pages lives in `_data.ts`.

- `PORTFOLIO_SITE` holds the name, monogram, role, email, phone, location, availability line, footer note, and social handles.
- `PORTFOLIO_PROJECTS` is the project list. Each entry has `slug`, `id`, `num`, `title`, `category`, `year`, `color`, `description`, `techStack`, `tags`, `client`, `role`, `timeline`, `outcomes`, `sections`, and `deliverables`.
- `ABOUT_BIO`, `PORTFOLIO_SKILLS`, `PORTFOLIO_STATS`, `PORTFOLIO_SERVICES`, and `CONTACT_DETAILS` feed the about page and the dark about section on the home page.
- `CONTACT_SUBJECTS` is the dropdown in the contact form.

To add a project, append an object to `PORTFOLIO_PROJECTS`:

```ts
{
  slug: "my-new-project",
  id: "p09",
  num: "09",
  title: "My New Project",
  category: "Web Design",
  year: "2026",
  color: "bg-[#ff3366]",
  description: "One paragraph that appears on the home page and opens the case study.",
  techStack: ["Figma", "Next.js"],
  tags: ["Web", "Identity"],
  client: "Client name",
  role: "What you did",
  timeline: "8 weeks, 2026",
  outcomes: [{ value: "2x", label: "What changed" }],
  sections: [{ heading: "The brief", body: "What the project had to solve." }],
  deliverables: ["Deliverable one", "Deliverable two"],
}
```

The slug becomes `/templates/minimalist-portfolio/work/my-new-project`, and `generateStaticParams` builds the page at build time. `num` and `id` must stay unique: they are the display index and the React key. `category` must be one of the `ProjectCategory` values at the top of `_data.ts`; extend that union if you add a new discipline.

The contact form validates input in the browser and shows a success state; it does not send anything. Wire it to your own endpoint before publishing.

## Colors

The palette is deliberately one accent plus black and white:

- Accent: `#ff3366` (hero underline, links, stats, hover fills). Search for `ff3366` and replace it, or define a CSS variable and swap the arbitrary values for it.
- Secondary accent: `#00d4aa` (availability badge only).
- Inks: `black`, `white`, and Tailwind `gray-*` steps for supporting text.

Per-project swatch colours are the `color` field in `PORTFOLIO_PROJECTS`: `bg-[#ff3366]`, `bg-[#00d4aa]`, `bg-[#ffcc00]`, `bg-[#6366f1]`, or `bg-black`. Any `bg-*` class works, as long as it is written as a literal string so Tailwind can see it.

## Fonts

The template uses the default Tailwind sans stack through `font-sans` on the wrapper in `_components/template-chrome.tsx`. To use your own face, load it in `layout.tsx` with `next/font/google` and put the generated `className` on that wrapper, for example:

```tsx
import { Inter } from "next/font/google";

const sans = Inter({ subsets: ["latin"] });
```

Then add `${sans.className} ` before `font-sans`. Keep the heavy weight (900) available: the headlines rely on `font-black` and tight tracking, so a family without a black cut will look lighter than the demo.

## Before publishing

Replace the sample identity, email, phone, projects, and social handles. All projects and outcomes in `_data.ts` are fictional. Update the metadata in `layout.tsx`, connect the contact form to a real endpoint, then check every route on a narrow screen.

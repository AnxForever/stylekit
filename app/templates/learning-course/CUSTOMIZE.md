# LearnHub — Learning Course Template

A multi-page online course platform built with the Next.js App Router. The home
route is the learner dashboard (course cards, achievements, and the lesson player
with notes), the catalog lists every course with search and category filters,
each course has its own detail route with curriculum and enrollment, and the
about page covers the platform story and contact details. All state is local UI
state: there is no backend, auth, or payment.

## Routes

| Route | File | Purpose |
| --- | --- | --- |
| `/` | `page.tsx` | Dashboard: course cards, achievements, lesson player with notes and lesson list |
| `/courses` | `courses/page.tsx` | Course catalog with search, category filters, and an empty state |
| `/courses/[slug]` | `courses/[slug]/page.tsx` | Course page: outcomes, curriculum, instructor, enroll panel, related courses |
| `/about` | `about/page.tsx` | Platform story, stats, teaching approach, contact section (`#contact`) |
| 404 | `not-found.tsx` | Styled fallback built on the template chrome |

Every internal link is an in-project absolute path such as
`/templates/learning-course/courses`; the `TemplateBackButton` in the chrome is
StyleKit preview chrome only.

## File map

| File | What lives there |
| --- | --- |
| `_data.ts` | Site details, course categories, the `Course` and `Lesson` types, `COURSES`, `CURRENT_LESSONS` (the player's lesson list), `NOTES`, `BADGES`, about copy, `getCourse()` |
| `_components/template-chrome.tsx` | Sticky header with logo and navigation, footer, `TemplateBackButton`; wraps every route through the `active` prop |
| `_components/course-thumb.tsx` | Decorative gradient thumbnail art per course category |
| `_components/course-catalog.tsx` | Client-side catalog: search field, category filter chips, result count, course cards |
| `_components/enroll-panel.tsx` | Client-side enrollment card: local `enrolled` state and confirmation link |
| `layout.tsx` | Template metadata (title and description) |
| `CUSTOMIZE.md` | This file |

## Edit content

All copy and course data live in `_data.ts`.

- **Courses**: edit or append entries in `COURSES`. `slug` is the course URL
  (`/courses/<slug>`), so keep it URL-safe and unique. `generateStaticParams`
  reads the same array, so a new course gets a page automatically, and the home
  cards, catalog, and related-course rows all update.
- **Home player**: `CURRENT_LESSONS` is the lesson list shown on the home
  dashboard, including the `current` and `completed` flags. The player's lesson
  heading is the entry at index 3; change that index in `page.tsx` if you
  reorder the list. `COURSES[0]` drives the player header and video block.
- **Course detail**: `summary`, `outcomes`, `curriculum`, `level`, and the
  instructor fields (`instructorTitle`, `instructorBio`) feed the course page.
  The curriculum section labels itself as a sample; the hero still shows the
  full `lessons` count.
- **Notes and achievements**: `NOTES` seeds the notes panel (new notes are added
  to local state), `BADGES` holds the achievement cards. Badge icons are stored
  as `BadgeIcon` keys and mapped to Lucide components in `page.tsx`.
- **About page**: `PLATFORM_STORY`, `PLATFORM_STATS`, `TEACHING_PRINCIPLES`, and
  `CONTACT_CHANNELS`. The contact section uses the `id="contact"` anchor, which
  the footer links to; keep the id if you rename the section.
- **Navigation and footer**: `NAV_ITEMS` in `_components/template-chrome.tsx`.
  Add the matching route folder before adding a link.
- **Catalog filters**: `COURSE_CATEGORIES` in `_data.ts` drives the filter chips
  and the `CourseCategory` type. Adding a category also requires an entry in
  `COURSES` using it.

## Edit colors

The palette uses Tailwind utility classes directly (no CSS variables):

| Token | Class | Used for |
| --- | --- | --- |
| Page background | `bg-[#fafafa]` | Chrome wrapper background |
| Surface | `bg-white` | Header, cards, panels |
| Ink | `text-gray-900` | Headings and primary text |
| Muted text | `text-gray-500`, `text-gray-400` | Secondary copy and metadata |
| Hairline | `border-gray-100`, `border-gray-200` | Card borders and dividers |
| Accent | `indigo-600` / `indigo-500` / `indigo-50` | Buttons, progress bars, active states |
| Success | `emerald-500` / `emerald-600` | Completed lessons and enrollment confirmation |
| Achievement | `amber-400` / `amber-500` / `amber-50` | Stars, badges, certificate panel |

The four course gradients live on each `COURSES` entry (`gradient`), so the card,
player, and detail hero all follow automatically. Replace a gradient string with
another Tailwind gradient pair if you change the palette.

## Edit fonts

The template uses the default Next.js font stack from the global layout, with no
extra font loader. To change it:

1. Add a `next/font/google` loader in `layout.tsx`, for example
   `const inter = Inter({ subsets: ["latin"] })`.
2. Wrap `{children}` in the loader's `className` (or a wrapper div).
3. Use `font-mono` in `course-thumb.tsx` if you also want to change the code
   braces on the programming thumbnail.

## Notes

- The search field and filter chips are controlled by local state only; no
  query string is read, so the catalog page stays fully static.
- The enroll button toggles local state and shows a dashboard link; wire it to a
  real mutation if you add accounts.
- Course thumbnails are decorative CSS shapes, so no image assets are required.
  Replace `CourseThumb` with `next/image` when you have real course artwork.

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  featured: boolean;
  tags: string[];
  content: string;
}

export const POSTS: Post[] = [
  {
    slug: "building-design-systems-at-scale",
    title: "Building Design Systems at Scale",
    excerpt:
      "How to build and maintain a unified design system across large teams — from tokens to components, a complete practice guide.",
    category: "Design",
    author: "Lin Zhang",
    date: "2025-01-20",
    readTime: "8 min read",
    featured: true,
    tags: ["Design", "UI/UX", "CSS"],
    content: `A design system is more than a component library. It is a shared language between designers and engineers — one that encodes decisions about spacing, color, typography, and interaction into reusable, versioned artifacts. At scale, without a design system, teams diverge. Buttons look different across products. Spacing feels inconsistent. Onboarding new engineers takes weeks instead of days.

The foundation of a robust design system is the design token layer. Tokens are named variables that represent raw design decisions: \`color.brand.primary\`, \`spacing.4\`, \`typography.heading.lg\`. These tokens are technology-agnostic — they can be consumed by CSS custom properties, Tailwind theme extensions, or iOS/Android native themes. By defining tokens first, you ensure that a rebrand requires editing a single source of truth rather than hunting down hex values across dozens of files.

Above tokens sit components. Each component should be built with a clear contract: documented props, accessibility requirements (ARIA roles, keyboard navigation, focus management), and visual regression tests. Tools like Storybook allow teams to develop components in isolation and maintain a living catalog. Pair this with Chromatic or Percy for visual diff snapshots, and you gain a safety net that prevents accidental regressions from landing in production. Governance matters as much as tooling — establish an RFC (Request for Comment) process so that new components or breaking changes go through review before they affect consuming teams.`,
  },
  {
    slug: "the-future-of-css",
    title: "The Future of CSS",
    excerpt:
      "CSS Container Queries, Cascade Layers, and a roundup of upcoming CSS features that will reshape how we write styles.",
    category: "Frontend",
    author: "Yuki Tanaka",
    date: "2025-01-18",
    readTime: "6 min read",
    featured: false,
    tags: ["CSS", "Frontend"],
    content: `CSS has evolved faster in the last three years than in the previous decade. Container Queries alone represent a paradigm shift: instead of adapting layouts based on the viewport width, components can now respond to the size of their parent container. This unlocks truly reusable UI components — a card component that reflows its layout whether it appears in a narrow sidebar or a wide content grid, without needing JavaScript or wrapper-specific class overrides.

Cascade Layers (\`@layer\`) solve a problem that has frustrated developers since CSS was invented: specificity wars. By giving authors explicit control over the order in which style layers are applied, you can safely import third-party libraries without worrying that their selectors will overpower your own. Define a base layer, a components layer, and a utilities layer, and the cascade becomes predictable and maintainable.

Looking ahead, CSS Anchor Positioning promises to eliminate nearly all the JavaScript-based tooltip and popover positioning logic that currently ships in every UI library. The \`:has()\` pseudo-class — now supported across all modern browsers — enables parent selection, letting you style a form field differently when it contains an invalid input. Combined with the View Transitions API, which makes page and component transitions declarative and hardware-accelerated, the gap between what CSS can achieve natively and what previously required JavaScript is narrowing rapidly.`,
  },
  {
    slug: "react-server-components-deep-dive",
    title: "React Server Components Deep Dive",
    excerpt:
      "Understanding the internals of React Server Components and how they are reshaping frontend architecture decisions.",
    category: "React",
    author: "Alex Chen",
    date: "2025-01-15",
    readTime: "12 min read",
    featured: false,
    tags: ["React", "Next.js", "Performance"],
    content: `React Server Components (RSC) represent the most significant change to the React programming model since hooks. The core idea is deceptively simple: components that run only on the server can directly access databases, file systems, and secrets without exposing them to the client. The rendered output — not the component code itself — is streamed to the browser as a serialized React tree. This means zero JavaScript is sent to the client for server-only components, which has a direct and measurable impact on bundle size and Time to Interactive.

The mental model shift is real. You no longer think in terms of "where does this data fetching live" — you fetch data where you need it, co-locating the query with the component that renders it. Waterfalls that used to require careful orchestration with React Query or SWR can be eliminated by passing server-fetched data directly as props down the component tree. Client Components, marked with the \`"use client"\` directive, become islands of interactivity embedded within a server-rendered shell.

The boundaries between server and client components require deliberate design. A common mistake is placing large interactive components at the root of the tree, forcing everything below to become a client component. Instead, push interactivity to the leaves: a server component renders the article list, and only the like-button within each article card is a client component. This pattern — sometimes called the "server component wrapper" pattern — maximizes the performance benefits of RSC while preserving rich interactivity where it is genuinely needed.`,
  },
  {
    slug: "typography-in-web-design",
    title: "Typography in Web Design",
    excerpt:
      "Typography is the backbone of good design. Explore font selection, line height, and reading rhythm best practices for the web.",
    category: "Design",
    author: "Mika Sato",
    date: "2025-01-12",
    readTime: "5 min read",
    featured: false,
    tags: ["Design", "UI/UX", "CSS"],
    content: `Typography accounts for roughly 95% of the information on a webpage, yet it is frequently treated as an afterthought. The choice of typeface communicates personality before a single word is read. A geometric sans-serif like Inter signals precision and modernity; a humanist serif like Merriweather conveys authority and long-form readability. Neither is universally correct — the right choice depends on the context, the brand voice, and the reading environment.

Line height (leading) is one of the most impactful and most under-tuned typographic variables. Body copy set at 1.4–1.6 line height provides the breathing room readers need to track from one line to the next without losing their place. Headings, by contrast, benefit from tighter leading (1.1–1.25) since readers scan headings rather than read them word by word. Measure — the number of characters per line — should target 60–75 characters for comfortable long-form reading. Wider measures increase eye-tracking effort; narrower measures fragment thoughts across too many line breaks.

On the web, the fluid typography technique using CSS \`clamp()\` eliminates the need for breakpoint-specific font sizes. A declaration like \`font-size: clamp(1rem, 0.75rem + 1vw, 1.25rem)\` smoothly scales type between a minimum and maximum size based on viewport width. Pair this with a consistent type scale — where each step is a fixed ratio (1.25 or 1.333) above the previous — and you gain typographic hierarchy that feels intentional rather than arbitrary across every screen size.`,
  },
  {
    slug: "core-web-vitals-and-performance-optimization",
    title: "Core Web Vitals and Performance Optimization",
    excerpt:
      "From Largest Contentful Paint to Cumulative Layout Shift — a complete frontend performance optimization guide for 2025.",
    category: "Performance",
    author: "David Kim",
    date: "2025-01-08",
    readTime: "10 min read",
    featured: false,
    tags: ["Performance", "JavaScript", "Next.js"],
    content: `Google's Core Web Vitals have moved from a ranking signal curiosity to a genuine engineering priority. The three metrics — Largest Contentful Paint (LCP), Interaction to Next Paint (INP, which replaced First Input Delay), and Cumulative Layout Shift (CLS) — measure real user experience dimensions: loading, responsiveness, and visual stability. Understanding what drives each metric is the prerequisite for improving them.

LCP is most commonly degraded by unoptimized hero images and render-blocking resources. Serving images in WebP or AVIF format, adding \`fetchpriority="high"\` to the LCP image, and eliminating render-blocking CSS or JavaScript in the \`<head>\` are the highest-leverage interventions. Preloading critical fonts with \`<link rel="preload">\` prevents invisible text during load, which also contributes to perceived LCP. For pages served from edge networks, ensuring aggressive caching headers so the initial HTML response arrives within the first 200ms of navigation is often the single biggest win.

INP measures the worst interaction latency experienced during the entire page visit. Long tasks on the main thread — typically large JavaScript bundles parsed and executed synchronously — are the primary culprit. Code splitting with dynamic \`import()\`, deferring non-critical third-party scripts, and moving expensive computations to Web Workers are all effective strategies. For React applications specifically, using \`React.startTransition()\` to defer non-urgent state updates prevents interaction jank during heavy re-renders. Establish a performance budget early in the project lifecycle and enforce it in CI with tools like Lighthouse CI or Calibre — catching regressions before they ship is exponentially cheaper than diagnosing them in production.`,
  },
  {
    slug: "typescript-generics-in-practice",
    title: "TypeScript Generics in Practice",
    excerpt:
      "Generics are TypeScript's most powerful feature. Learn how to write flexible, type-safe utilities that scale with your codebase.",
    category: "TypeScript",
    author: "Sora Inoue",
    date: "2025-01-05",
    readTime: "9 min read",
    featured: false,
    tags: ["TypeScript", "JavaScript"],
    content: `Generics allow you to write code that works across many types while preserving type safety — the best of both worlds between the permissiveness of \`any\` and the rigidity of concrete types. The simplest way to think about a generic is as a type parameter: a placeholder that gets filled in at the call site. A function like \`function identity<T>(value: T): T\` accepts a value of any type and returns that same type, and TypeScript infers \`T\` automatically from the argument.

Where generics become genuinely powerful is in utility types and higher-order functions. Consider a \`groupBy\` function that groups an array of objects by a key: \`function groupBy<T, K extends keyof T>(items: T[], key: K): Record<T[K] & string, T[]>\`. The constraint \`K extends keyof T\` ensures you can only pass a key that actually exists on the object type, and the return type is fully inferred — no manual type annotations needed at the call site. This pattern forms the basis of most data-transformation utilities in well-typed codebases.

Conditional types and mapped types extend generics further. \`type Partial<T> = { [K in keyof T]?: T[K] }\` — one of TypeScript's built-in utility types — uses a mapped type to make every property of \`T\` optional. Conditional types like \`type NonNullable<T> = T extends null | undefined ? never : T\` allow you to express type-level logic that mirrors runtime behavior. The combination of generics, conditional types, and template literal types enables libraries like tRPC and Zod to provide end-to-end type safety with zero runtime overhead — the types are erased at compilation and leave no trace in the emitted JavaScript.`,
  },
];

export const CATEGORIES: Array<{ name: string; count: number }> = [
  { name: "All", count: POSTS.length },
  { name: "Design", count: POSTS.filter((p) => p.category === "Design").length },
  { name: "Frontend", count: POSTS.filter((p) => p.category === "Frontend").length },
  { name: "React", count: POSTS.filter((p) => p.category === "React").length },
  { name: "Performance", count: POSTS.filter((p) => p.category === "Performance").length },
  { name: "TypeScript", count: POSTS.filter((p) => p.category === "TypeScript").length },
];

export const POPULAR_SLUGS = [
  "building-design-systems-at-scale",
  "core-web-vitals-and-performance-optimization",
  "typescript-generics-in-practice",
];

export const ALL_TAGS: string[] = [
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Design",
  "UI/UX",
  "Performance",
  "Frontend",
];

export type TemplatePageKey = "home" | "posts" | "about";

export const TEMPLATE_BASE = "/templates/blog-sidebar";

export interface NavItem {
  key: Exclude<TemplatePageKey, "home">;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { key: "posts", label: "Articles", href: `${TEMPLATE_BASE}/posts` },
  { key: "about", label: "About", href: `${TEMPLATE_BASE}/about` },
];

export interface FooterLink {
  label: string;
  href: string;
}

export const FOOTER_LINKS: FooterLink[] = [
  { label: "Articles", href: `${TEMPLATE_BASE}/posts` },
  { label: "About", href: `${TEMPLATE_BASE}/about` },
  { label: "Subscribe", href: `${TEMPLATE_BASE}/about#newsletter` },
];

export const SITE = {
  name: "devlog",
  nameAccent: ".",
  tagline: "Notes on design systems, frontend craft, and the web.",
  description:
    "devlog is an independent blog about design systems, CSS, React, and frontend performance. Every article is written by a practitioner who ships this kind of work.",
  subscribeLabel: "Subscribe",
  subscribeHref: `${TEMPLATE_BASE}/about#newsletter`,
  copyright: "Copyright 2025 devlog.",
} as const;

export const AUTHOR = {
  name: "Lin Zhang",
  role: "Editor and writer",
  location: "Berlin, Germany",
  bio: [
    "I am Lin Zhang, a product designer and frontend engineer based in Berlin. I started devlog as a place to write down what I learn while building interface systems for teams of every size.",
    "Most of what appears here comes from working code: design tokens that survived a rebrand, a container query that replaced a breakpoint, a performance budget that finally held. I prefer concrete notes over predictions.",
    "Before devlog I worked on design systems for fintech and publishing products. When I am not writing, I am reading type specimens or rebuilding the same layout one more time.",
  ],
  stats: [
    { label: "Articles published", value: "6" },
    { label: "Topics covered", value: "5" },
    { label: "Writing since", value: "2019" },
  ],
  focuses: [
    "Design systems",
    "CSS architecture",
    "React",
    "Frontend performance",
    "Typography",
  ],
} as const;

export const NEWSLETTER = {
  heading: "Newsletter",
  body: "Get the latest articles delivered to your inbox. No spam, ever.",
  placeholder: "your@email.com",
  buttonLabel: "Subscribe",
  loadingLabel: "Subscribing...",
  successTitle: "You are subscribed!",
  successBody: "Check your inbox for a confirmation email.",
  requiredError: "Email address is required.",
  invalidError: "Please enter a valid email address.",
} as const;

export function getPostHref(slug: string): string {
  return `${TEMPLATE_BASE}/posts/${slug}`;
}

export function getPost(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug);
}

export const POPULAR_POSTS: Post[] = POPULAR_SLUGS.map((slug) => getPost(slug)).filter(
  (post): post is Post => post !== undefined
);

export function getRelatedPosts(post: Post, limit = 2): Post[] {
  const others = POSTS.filter((entry) => entry.slug !== post.slug);
  const ranked = others
    .map((entry) => ({
      entry,
      score:
        (entry.category === post.category ? 2 : 0) +
        entry.tags.filter((tag) => post.tags.includes(tag)).length,
    }))
    .filter((candidate) => candidate.score > 0)
    .sort((left, right) => right.score - left.score)
    .map((candidate) => candidate.entry);
  const remaining = others.filter((entry) => !ranked.includes(entry));
  return [...ranked, ...remaining].slice(0, limit);
}

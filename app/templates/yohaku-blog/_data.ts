// ---------------------------------------------------------------------------
// Site
// ---------------------------------------------------------------------------

export const TEMPLATE_BASE_PATH = "/templates/yohaku-blog";

export const BLOG_SITE = {
  name: "Yohaku",
  tagline: "Stay hungry. Stay foolish.",
} as const;

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface Post {
  slug: string;
  title: string;
  category: string;
  date: string;
  year: string;
  excerpt: string;
  readTime: string;
  content: string[];
  headings: Array<{ id: string; text: string; level: number }>;
}

// ---------------------------------------------------------------------------
// Posts
// ---------------------------------------------------------------------------

export const POSTS: Post[] = [
  {
    slug: "design-system-tokens",
    title: "Design Tokens Are the New Design System",
    category: "Design Engineering",
    date: "2026-03-15",
    year: "2026",
    excerpt:
      "How atomic design tokens replaced monolithic component libraries and why your next project should start with tokens, not components.",
    readTime: "8 min",
    content: [
      "The traditional approach to design systems has always been component-first. We build buttons, cards, modals, and then try to make them consistent. But this approach has a fundamental flaw: it conflates structure with style.",
      "Design tokens solve this by separating the what from the how. A token like --color-primary doesn't care whether it's applied to a button or a heading. It simply defines a value that can be consumed by any element in the system.",
      "At its core, a design token is a named entity that stores a visual design attribute. Think of it as a variable, but with semantic meaning. Instead of #3b82f6, you write --color-action-primary. Instead of 16px, you write --space-4.",
      "The real power emerges when you layer tokens. Primitive tokens define raw values. Semantic tokens reference primitives and add meaning. Component tokens reference semantic tokens and add context.",
      "This layered approach means you can swap entire themes by changing only the primitive layer. Your semantic and component tokens remain stable, which means your components remain stable.",
      "The ecosystem has matured significantly. Tools like Style Dictionary, Figma Variables, and Tailwind CSS v4's design token support make it practical to adopt a token-first approach today.",
    ],
    headings: [
      { id: "problem", text: "The Component-First Problem", level: 2 },
      { id: "tokens", text: "What Are Design Tokens?", level: 2 },
      { id: "layers", text: "The Token Layer Cake", level: 2 },
      { id: "ecosystem", text: "Ecosystem & Tooling", level: 2 },
    ],
  },
  {
    slug: "spring-animations",
    title: "Why Spring Animations Feel Right",
    category: "Motion Design",
    date: "2026-03-08",
    year: "2026",
    excerpt:
      "Linear easing is a lie. Real objects don't move that way. A deep dive into spring physics and why every frame matters.",
    readTime: "6 min",
    content: [
      "Open any native iOS or Android app. Notice how elements don't just slide into place -- they settle. There's an overshoot, a gentle bounce, then rest. This is spring physics at work.",
      "The fundamental equation behind spring animations is Hooke's Law: F = -kx, where F is the restoring force, k is the spring constant (stiffness), and x is the displacement from equilibrium.",
      "When you add damping to this system, you get the critically damped, underdamped, and overdamped behaviors that make interfaces feel alive. Most UI animations use underdamping for that satisfying bounce.",
      "CSS alone can approximate springs with cubic-bezier curves, but true spring animations need JavaScript. Libraries like Motion (formerly Framer Motion) and React Spring compute real physics each frame.",
      "The key parameters are stiffness, damping, and mass. Higher stiffness means snappier motion. Higher damping reduces oscillation. Mass affects how heavy the element feels.",
    ],
    headings: [
      { id: "physics", text: "The Physics Behind Springs", level: 2 },
      { id: "parameters", text: "Stiffness, Damping & Mass", level: 2 },
      { id: "css-vs-js", text: "CSS vs JavaScript Springs", level: 2 },
    ],
  },
  {
    slug: "minimal-css",
    title: "The Art of Writing Less CSS",
    category: "Frontend",
    date: "2026-02-20",
    year: "2026",
    excerpt:
      "Every line of CSS you write is a line you have to maintain. Techniques for achieving more with radically less.",
    readTime: "5 min",
    content: [
      "The best CSS is the CSS you never wrote. Every property you add is a potential source of bugs, specificity conflicts, and maintenance burden. The goal isn't zero CSS -- it's minimal, intentional CSS.",
      "Start by questioning every declaration. Does this margin need to be explicit, or can the parent's gap handle it? Does this color need a custom value, or can it inherit from a design token?",
      "Modern CSS features have eliminated entire categories of hacks. Container queries replace JavaScript-based responsive logic. :has() removes the need for parent-aware JavaScript. Logical properties handle internationalization.",
      "Utility-first frameworks like Tailwind CSS take this further by constraining your design space. When you can only use predefined values, consistency emerges naturally.",
    ],
    headings: [
      { id: "less-is-more", text: "Less Is More", level: 2 },
      { id: "modern-css", text: "Modern CSS Eliminates Hacks", level: 2 },
      { id: "utility-first", text: "The Utility-First Approach", level: 2 },
    ],
  },
  {
    slug: "typography-web",
    title: "Typography on the Web Is Broken",
    category: "Typography",
    date: "2025-12-10",
    year: "2025",
    excerpt:
      "We have beautiful typefaces but terrible defaults. How to fix line-height, measure, and vertical rhythm in your projects.",
    readTime: "7 min",
    content: [
      "The browser's default line-height of 1.2 is too tight for body text. Research suggests 1.5 to 1.7 for optimal readability, yet most websites never change it.",
      "Measure -- the number of characters per line -- is equally neglected. The ideal range is 45 to 75 characters. This is why max-width on prose containers matters so much.",
      "Vertical rhythm creates visual harmony by aligning all elements to a baseline grid. While pixel-perfect baseline grids are impractical on the web, consistent spacing multiples achieve a similar effect.",
      "Font loading is another pain point. FOUT, FOIT, and layout shift from web fonts can destroy the reading experience. The font-display: swap strategy with size-adjust provides the best balance.",
    ],
    headings: [
      { id: "line-height", text: "Line Height Defaults Are Wrong", level: 2 },
      { id: "measure", text: "The 45-75 Character Rule", level: 2 },
      { id: "rhythm", text: "Vertical Rhythm", level: 2 },
      { id: "loading", text: "Font Loading Strategy", level: 2 },
    ],
  },
  {
    slug: "color-spaces",
    title: "Beyond RGB: oklch and the Future of Color",
    category: "Color Theory",
    date: "2025-11-28",
    year: "2025",
    excerpt:
      "Why perceptual uniformity matters and how oklch changes the way we think about color palettes.",
    readTime: "9 min",
    content: [
      "RGB is a hardware color model. It describes how screens emit light, not how humans perceive color. This disconnect means that mathematically equidistant RGB colors don't look equidistant to our eyes.",
      "oklch fixes this by operating in a perceptually uniform color space. Equal numeric steps produce equal perceptual steps. This means you can generate consistent color palettes algorithmically.",
      "The three channels -- lightness (L), chroma (C), and hue (H) -- map directly to how we think about color. Want a darker shade? Reduce L. Want it more vivid? Increase C. Want a different hue? Change H.",
      "CSS now supports oklch() natively. Combined with CSS custom properties and color-mix(), you can build entire theme systems with just a few base values.",
    ],
    headings: [
      { id: "rgb-problem", text: "The RGB Problem", level: 2 },
      { id: "oklch", text: "How oklch Works", level: 2 },
      { id: "css-native", text: "Native CSS Support", level: 2 },
    ],
  },
];

// ---------------------------------------------------------------------------
// Short thoughts
// ---------------------------------------------------------------------------

export const THOUGHTS: Array<{ text: string; time: string }> = [
  {
    text: "The best interfaces are the ones where you don't notice the interface.",
    time: "3 hours ago",
  },
  {
    text: "Just realized that 90% of CSS complexity comes from fighting the defaults instead of understanding them.",
    time: "2 days ago",
  },
  {
    text: "Reading Dieter Rams again. 'Good design is as little design as possible' hits different after shipping 100+ components.",
    time: "5 days ago",
  },
];

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------

export const ABOUT = {
  eyebrow: "About",
  title: "Hi, I'm Yohaku",
  intro:
    "A developer who cares about the spaces between things. Writing about design engineering, typography, and the craft of building for the web.",
  paragraphs: [
    "Yohaku is the Japanese word for the empty space left on purpose: the pause in a sentence, the margin around a photograph, the part of the page that is not doing anything at all. This site is built the same way.",
    "Short posts, generous margins, and no inventory to keep up with. Most pieces start as a note to myself and end after one honest revision, which is why the archive is small and the reading is slow.",
  ],
  facts: [
    {
      label: "Writing about",
      value:
        "Design engineering, typography, motion, and the craft of building for the web.",
    },
    {
      label: "Currently",
      value:
        "Keeping a small library of references and shipping interfaces that stay quiet.",
    },
    {
      label: "Off screen",
      value: "Reading, sketching, and taking the long way home.",
    },
  ],
  principles: [
    {
      title: "Write less, mean more",
      body: "A shorter piece that respects the reader is worth more than a longer one that fills space. Every paragraph has to earn the next.",
    },
    {
      title: "Leave the margins alone",
      body: "Whitespace is not empty. It is the pause that gives the writing its pace, so the layout never competes with the sentence.",
    },
    {
      title: "Keep the archive honest",
      body: "No engagement counters, no feeds to feed. Posts are dated, grouped by year, and left where they were published.",
    },
  ],
} as const;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export function groupByYear(items: Post[]): Partial<Record<string, Post[]>> {
  const groups = Object.create(null) as Partial<Record<string, Post[]>>;
  for (const post of items) {
    (groups[post.year] ??= []).push(post);
  }
  return groups;
}

export function formatDate(dateStr: string): string {
  // Parse the literal calendar date in UTC so the server build and the browser
  // never disagree on the day (and never trigger a hydration mismatch).
  const date = new Date(`${dateStr}T00:00:00Z`);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function getPost(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug);
}

export function getPostNeighbours(slug: string): {
  previous?: Post;
  next?: Post;
} {
  const index = POSTS.findIndex((post) => post.slug === slug);
  if (index === -1) return {};
  return {
    previous: index < POSTS.length - 1 ? POSTS[index + 1] : undefined,
    next: index > 0 ? POSTS[index - 1] : undefined,
  };
}

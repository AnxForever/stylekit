// ---------------------------------------------------------------------------
// Publication
// ---------------------------------------------------------------------------

export const PUBLICATION = {
  name: "The Editorial",
  tagline: "Design & Technology",
  description:
    "Independent writing on design, technology, and culture. Published weekly since 2023.",
  since: 2023,
  email: "editorial@example.com",
  newsletter: {
    title: "Subscribe to The Editorial",
    body: "Thoughtful writing on design, technology, and the ideas shaping how we work — delivered to your inbox every week.",
    note: "No spam. Unsubscribe at any time. We respect your privacy.",
    successTitle: "You are subscribed.",
    successBody:
      "Welcome to The Editorial. Your first issue arrives next week.",
  },
} as const;

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export const ARTICLE_CATEGORIES = [
  "Design",
  "Technology",
  "Business",
  "Culture",
] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];

export type CategoryFilter = "All" | ArticleCategory;

export const CATEGORY_FILTERS: CategoryFilter[] = ["All", ...ARTICLE_CATEGORIES];

export interface Article {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  author: string;
  authorInitial: string;
  date: string;
  iso: string;
  readTime: string;
  featured?: boolean;
  tags: string[];
  body: [string, string];
}

// ---------------------------------------------------------------------------
// Article Data
// ---------------------------------------------------------------------------

export const ARTICLES: Article[] = [
  {
    id: 1,
    slug: "design-thinking-in-the-age-of-complexity",
    title: "Design Thinking in the Age of Complexity",
    excerpt:
      "Design thinking is no longer just a methodology — it is the operating system for navigating ambiguity. As systems grow more entangled, the ability to frame problems before solving them has become the most valuable skill in any organization. The best designers are not those who draw the best, but those who ask the right questions.",
    category: "Design",
    author: "Marcus Ellison",
    authorInitial: "M",
    date: "Feb 10, 2026",
    iso: "2026-02-10",
    readTime: "9 min read",
    featured: true,
    tags: ["Design Thinking", "Strategy", "Problem Framing"],
    body: [
      "The design thinking process was originally popularized in academic and consulting circles as a five-step framework. But practitioners who use it daily will tell you that the steps are less important than the posture — a fundamental willingness to hold your assumptions lightly and remain curious longer than feels comfortable. Most failed design projects fail in the problem definition stage, not the execution stage.",
      "The organizations that internalize design thinking do not just produce better products — they make faster decisions, because the team shares a common language for evaluating trade-offs. When everyone understands that a prototype is a question, not an answer, the cycle time from idea to learning collapses dramatically. That is the real return on investment.",
    ],
  },
  {
    id: 2,
    slug: "the-typography-renaissance-why-serifs-are-back",
    title: "The Typography Renaissance: Why Serifs Are Back",
    excerpt:
      "After a decade of sans-serif minimalism dominating the web, editorial designers are returning to the warmth and authority of serif typefaces. Digital screens have become sharp enough that serifs render beautifully, and readers have begun associating them with credibility and depth. The shift signals something deeper: audiences want substance.",
    category: "Design",
    author: "Clara Whitfield",
    authorInitial: "C",
    date: "Feb 6, 2026",
    iso: "2026-02-06",
    readTime: "6 min read",
    tags: ["Typography", "Serifs", "Editorial Design"],
    body: [
      "The revival of serif type on screen is partly technical. Sub-pixel rendering, high-DPI displays, and variable fonts have removed the historical objection that serifs 'bleed' at small sizes. But the deeper driver is cultural. In an era of viral content and fragmented attention, serif type signals that what follows is worth your time — it is the typographic equivalent of a firm handshake.",
      "Editorial publications that made the shift early — from Georgia to more expressive faces like Freight, Canela, or Lyon — report measurably longer session times and lower bounce rates. Readers stay when they feel they have entered a considered space. Typography sets the first impression before a single word is processed semantically.",
    ],
  },
  {
    id: 3,
    slug: "color-theory-for-interface-designers",
    title: "Color Theory for Interface Designers",
    excerpt:
      "Color is the most immediate communication channel a designer has, and the most misunderstood. Picking a palette is not about personal preference — it is about the psychological and cultural associations that colors carry into every context. Getting color right means understanding your users before you open the color picker.",
    category: "Design",
    author: "Yuki Tanaka",
    authorInitial: "Y",
    date: "Jan 28, 2026",
    iso: "2026-01-28",
    readTime: "7 min read",
    tags: ["Color Theory", "UI Design", "Psychology"],
    body: [
      "The most common color mistake in interface design is treating a palette as a set of decorative choices rather than a communication system. Every color in your UI should earn its place by doing a specific job: directing attention, signaling state, grouping related elements, or establishing hierarchy. When you audit an interface and find a color with no job, cut it.",
      "Cultural context multiplies in global products. Red means danger in most Western contexts, but prosperity in Chinese culture. White is associated with purity in the West and mourning in parts of Asia. There is no universal color language, which means international products need a systematic approach to color semantics rather than relying on intuition alone.",
    ],
  },
  {
    id: 4,
    slug: "ai-assisted-design-augmentation-not-replacement",
    title: "AI-Assisted Design: Augmentation, Not Replacement",
    excerpt:
      "The conversation around AI in design has been hijacked by fear. Generative tools are not here to replace designers — they are here to compress the distance between intention and execution. The designers who will thrive are those who treat AI as a collaborator and maintain editorial control over every output.",
    category: "Technology",
    author: "Devon Park",
    authorInitial: "D",
    date: "Jan 22, 2026",
    iso: "2026-01-22",
    readTime: "10 min read",
    tags: ["AI", "Generative Design", "Tools"],
    body: [
      "The practical reality of AI tools in design workflows is far more nuanced than either the utopian or dystopian narratives suggest. Generative tools excel at exploration — producing fifty directions in the time it would take a human to sketch three. But exploration without editorial judgment produces noise. The designer's role shifts toward curation, critique, and the articulation of taste.",
      "What AI cannot currently replicate is the understanding of context that comes from working closely with users and stakeholders over time. A language model can generate a plausible-sounding rationale for any design decision. A designer who has sat in user research sessions, who has seen people struggle with an interface in real time, has a different kind of knowledge — one that is embodied and hard-won.",
    ],
  },
  {
    id: 5,
    slug: "the-architecture-of-remote-culture",
    title: "The Architecture of Remote Culture",
    excerpt:
      "Remote work did not create the trust deficit in organizations — it revealed it. Companies that thrived through the distributed shift were those that had already built cultures of clarity, written communication, and outcome-based accountability. Distance is not the variable; intentionality is.",
    category: "Culture",
    author: "Renata Melo",
    authorInitial: "R",
    date: "Jan 17, 2026",
    iso: "2026-01-17",
    readTime: "8 min read",
    tags: ["Remote Work", "Organizational Culture", "Leadership"],
    body: [
      "The companies that handled the pandemic-era transition to remote work best shared a common trait: they already had strong documentation cultures. Teams that wrote things down — decisions, context, rationale — found that distributed work simply extended a practice already in place. Teams that had relied on informal hallway knowledge suddenly found themselves operating with critical gaps.",
      "Building culture at a distance requires replacing ambient signals with explicit ones. The casual lunch where a senior engineer shares her mental model of the codebase does not happen accidentally on a remote team. It must be engineered: structured onboarding documents, recorded architecture discussions, asynchronous forums where questions are welcomed. Remote culture is documentation culture.",
    ],
  },
  {
    id: 6,
    slug: "product-strategy-is-not-a-roadmap",
    title: "Product Strategy Is Not a Roadmap",
    excerpt:
      "A roadmap is a sequence of deliverables. A strategy is a theory of how your product will win. Most product organizations confuse the two, spending enormous energy shipping features while never interrogating whether the underlying bets are correct. Real product strategy means being willing to say no to good ideas.",
    category: "Business",
    author: "James Okafor",
    authorInitial: "J",
    date: "Jan 12, 2026",
    iso: "2026-01-12",
    readTime: "11 min read",
    tags: ["Product Strategy", "Roadmaps", "Decision Making"],
    body: [
      "The confusion between strategy and roadmap is perpetuated by the tools we use. Project management software is built around deliverables, timelines, and assignees — all of which are tactical categories. When product teams do their planning exclusively inside these tools, they unconsciously frame every conversation in tactical terms. Strategy conversations require a different kind of space.",
      "A useful test for whether you have a strategy or just a plan: can you articulate what you have decided not to do, and why? Strategy is as much about exclusion as inclusion. A roadmap that contains every reasonable idea is not a strategy — it is a wish list with dates attached. Real strategic choices create tension, and that tension should be visible and owned.",
    ],
  },
  {
    id: 7,
    slug: "the-slow-web-reclaiming-depth-online",
    title: "The Slow Web: Reclaiming Depth Online",
    excerpt:
      "The web optimized for engagement has made us excellent at skimming and terrible at thinking. A growing counter-movement — the slow web — is pushing back, building experiences designed for reading, reflection, and retention rather than clicks and shares. Long-form content is not dead; it is consolidating into more intentional spaces.",
    category: "Culture",
    author: "Nina Bergstrom",
    authorInitial: "N",
    date: "Jan 5, 2026",
    iso: "2026-01-05",
    readTime: "7 min read",
    tags: ["Slow Web", "Long-Form", "Digital Culture"],
    body: [
      "The slow web is not anti-technology — it is a critique of a specific set of design incentives. Platforms optimized for engagement metrics have converged on a common set of patterns: infinite scroll, notification badges, algorithmic feeds calibrated to outrage. These patterns are technically choices, not laws of physics. Different incentives produce different designs.",
      "Some of the most interesting publishing experiments of the past few years have explicitly rejected engagement as a success metric. Newsletters, audio essays, and curated link digests are growing precisely because they offer readers something the engagement economy cannot: the feeling of completion. Finishing a long essay is a different cognitive experience than refreshing a feed.",
    ],
  },
  {
    id: 8,
    slug: "accessibility-as-creative-constraint",
    title: "Accessibility as Creative Constraint",
    excerpt:
      "The most common objection to accessibility in design is that it limits creativity. The evidence suggests the opposite. Constraints force clarity, and the discipline of designing for all users produces interfaces that are cleaner, more logical, and more usable for everyone. Inclusive design is good design.",
    category: "Technology",
    author: "Priya Nair",
    authorInitial: "P",
    date: "Dec 29, 2025",
    iso: "2025-12-29",
    readTime: "6 min read",
    tags: ["Accessibility", "Inclusive Design", "UX"],
    body: [
      "The Web Content Accessibility Guidelines exist not as a ceiling but as a floor. Meeting WCAG 2.1 AA does not mean your product is maximally accessible — it means you have cleared the baseline. The designers and teams doing genuinely inclusive work are going beyond checklists, involving disabled users in research, and treating accessibility as a design quality dimension rather than a compliance exercise.",
      "The creative constraint argument for accessibility holds up under scrutiny. Consider focus states: designing clear, visible focus indicators for keyboard navigation requires thinking carefully about color contrast, size, and placement. That discipline produces interfaces where the visual hierarchy is clearer for all users, not just keyboard users. Constraints applied thoughtfully do not limit expression — they clarify it.",
    ],
  },
];

// ---------------------------------------------------------------------------
// Category presentation
// ---------------------------------------------------------------------------

export const CATEGORY_COLORS: Record<ArticleCategory, string> = {
  Design: "bg-rose-50 text-rose-700 border border-rose-200",
  Technology: "bg-blue-50 text-blue-700 border border-blue-200",
  Business: "bg-amber-50 text-amber-700 border border-amber-200",
  Culture: "bg-emerald-50 text-emerald-700 border border-emerald-200",
};

export const AUTHOR_BG: Record<string, string> = {
  M: "bg-rose-100 text-rose-700",
  C: "bg-violet-100 text-violet-700",
  Y: "bg-amber-100 text-amber-700",
  D: "bg-blue-100 text-blue-700",
  R: "bg-emerald-100 text-emerald-700",
  J: "bg-orange-100 text-orange-700",
  N: "bg-teal-100 text-teal-700",
  P: "bg-pink-100 text-pink-700",
};

export const ART_PALETTES: Record<
  ArticleCategory,
  { paper: string; ink: string; wash: string }
> = {
  Design: { paper: "#FAF7F2", ink: "#9F1239", wash: "#FBE3E8" },
  Technology: { paper: "#F4F7FA", ink: "#1D4ED8", wash: "#DBEAFE" },
  Business: { paper: "#FAF6EE", ink: "#B45309", wash: "#FDE9C8" },
  Culture: { paper: "#F2F8F4", ink: "#047857", wash: "#D1FAE5" },
};

export const CATEGORY_NOTES: Record<ArticleCategory, string> = {
  Design:
    "Craft, typography, color, and the decisions that make an interface feel considered rather than decorated.",
  Technology:
    "The tools and systems behind the work — from generative models to accessibility standards and the web itself.",
  Business:
    "Strategy, product judgment, and how organizations choose what to build, what to skip, and how to decide.",
  Culture:
    "How we work, read, and pay attention online, and what those habits ask of the people building the web.",
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function getAdjacentArticles(slug: string): {
  previous: Article | undefined;
  next: Article | undefined;
} {
  const index = ARTICLES.findIndex((article) => article.slug === slug);
  if (index === -1) return { previous: undefined, next: undefined };
  return {
    previous: index > 0 ? ARTICLES[index - 1] : undefined,
    next: index < ARTICLES.length - 1 ? ARTICLES[index + 1] : undefined,
  };
}

export function getRelatedArticles(article: Article, limit = 2): Article[] {
  const sameCategory = ARTICLES.filter(
    (entry) => entry.slug !== article.slug && entry.category === article.category,
  );
  const others = ARTICLES.filter(
    (entry) => entry.slug !== article.slug && entry.category !== article.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export interface Contributor {
  name: string;
  initial: string;
  categories: ArticleCategory[];
  articles: Article[];
}

export function getContributors(): Contributor[] {
  const contributors = new Map<string, Contributor>();
  for (const article of ARTICLES) {
    const existing = contributors.get(article.author);
    if (existing) {
      existing.articles.push(article);
      if (!existing.categories.includes(article.category)) {
        existing.categories.push(article.category);
      }
      continue;
    }
    contributors.set(article.author, {
      name: article.author,
      initial: article.authorInitial,
      categories: [article.category],
      articles: [article],
    });
  }
  return Array.from(contributors.values());
}

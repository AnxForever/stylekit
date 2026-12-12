export const BLOG_SITE = {
  name: "BRUTAL BLOG",
  basePath: "/templates/brutalist-playful-blog",
  tagline:
    "Hot takes, honest opinions, and technical writing for developers and designers who are tired of playing it safe. No gatekeeping. No hedging. Just ideas.",
  copyright: "Copyright 2026",
} as const;

export interface Article {
  id: number;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  readTime: string;
  likes: number;
  comments: number;
  accentColor: string;
}

export const articles: Article[] = [
  {
    id: 1,
    slug: "css-is-fine-actually",
    category: "Code",
    title: "CSS is Fine, Actually",
    excerpt:
      "Everyone hates CSS until they finally understand it. Then they love it. Here's why the most mocked language on the web is secretly a masterpiece.",
    content: `CSS gets a bad reputation. Developers joke about it at conferences, tweet memes about it, and treat it like the weird cousin no one talks about at family reunions. But here's the thing: they're wrong.

CSS is a constraint-based layout engine with a cascade model so elegantly designed that it still surprises people after 25 years. The specificity system? Pure genius. The cascade? Genius disguised as chaos.

Let me prove it.

**The Cascade is a Feature**

When a junior dev says "CSS is broken because my styles don't apply," what they really mean is "I don't understand specificity." The cascade is deterministic. Every conflict resolves predictably. Learn the rules and you have superpowers.

**Modern CSS is Unrecognizable (In a Good Way)**

We have container queries. We have :has(). We have logical properties. We have subgrid. The CSS of 2026 is not the CSS of 2009 — and it was never as bad as people claimed even then.

**The Real Problem**

The real problem isn't CSS. It's that people try to write CSS the same way they write Python or Java. CSS is declarative. Embrace it. Stop fighting the spec. Read it instead.

So next time someone tells you CSS is broken, ask them if they've read MDN lately. The answer will tell you everything.`,
    date: "2026.02.10",
    author: "Morgan Blake",
    readTime: "4 min",
    likes: 142,
    comments: 38,
    accentColor: "#ccff00",
  },
  {
    id: 2,
    slug: "stop-over-engineering-side-projects",
    category: "Opinion",
    title: "Stop Over-Engineering Your Side Projects",
    excerpt:
      "You do not need Kubernetes for a blog. You do not need a microservices architecture for a to-do app. Let us have an honest talk about scope creep.",
    content: `I have seen it happen a hundred times. Someone starts a side project. A simple blog. A recipe manager. A habit tracker. Two weeks later, they are designing a distributed event-driven architecture with a Kafka cluster.

The project never ships.

**Why We Over-Engineer**

Part of it is ego. We want to build something impressive. Part of it is anxiety — if we keep adding complexity, we never have to confront whether the actual idea is good. Part of it is that architecture is fun in ways that writing content or doing the boring parts isn't.

**The Math Never Works Out**

Let's be real. Your side project will have:
- 12 users (all of them you)
- 47 uncommitted GitHub issues
- A README that says "Coming soon"
- A Notion board with 200 cards in "Backlog"

Does this need Redis? No. Does this need three separate services? No. Does this need anything beyond a SQLite database and a single process? Probably not.

**The Cure**

Ship. Ship ugly. Ship incomplete. Ship with a single file of JavaScript if that's what it takes. The most impressive thing a side project can do is exist.

Start with the simplest possible stack. Add complexity only when you feel the actual pain of not having it. Not the imagined pain. The actual, this-is-breaking-in-production pain.

Your users do not care about your architecture. They care about whether the thing works.`,
    date: "2026.02.05",
    author: "Alex Rivera",
    readTime: "5 min",
    likes: 89,
    comments: 51,
    accentColor: "#ff6b6b",
  },
  {
    id: 3,
    slug: "design-trends-2026",
    category: "Design",
    title: "Hot Takes: Design Trends in 2026",
    excerpt:
      "Glassmorphism is out. Brutalism is in. Or is it? Let us sort the actual trends from the Twitter discourse and figure out what actually matters.",
    content: `Every January, design Twitter explodes with predictions. Every December, most of those predictions were wrong. Let me give you the actual lay of the land as we move through 2026.

**What's Actually Happening**

Anti-design is having a moment — and not just as an aesthetic. Websites that deliberately reject polish are resonating with audiences exhausted by the same Figma-template sameness. Brutalism is not new, but its current iteration is more playful, more interactive, less architectural-magazine and more zine.

**The Figma-ification Problem**

Every design tool makes it easy to produce the same defaults. Rounded corners. Subtle shadows. System fonts. Carefully balanced whitespace. These are not bad choices — but when everyone makes them by default, the web starts to look like one enormous product.

The designers pushing back against this are finding audiences hungry for something different.

**What Is Actually Fading**

Glassmorphism: gone. It was beautiful for six months and then everyone did it for two years past when it was interesting.

Neumorphism: still not back. It was always too subtle for accessibility. Good riddance.

Dark mode as a personality: also fading. Light mode is having a quiet comeback.

**What Matters More Than Trends**

Clarity. Accessibility. Speed. These are not trends — they are standards. The best design work being done in 2026 is not interesting because it follows a trend. It is interesting because it makes a bold choice and executes it with discipline.

Pick an aesthetic. Own it. Make it work.`,
    date: "2026.01.28",
    author: "Jordan Park",
    readTime: "6 min",
    likes: 203,
    comments: 67,
    accentColor: "#4ecdc4",
  },
  {
    id: 4,
    slug: "the-web-was-better-when-it-was-weird",
    category: "Culture",
    title: "The Web Was Better When It Was Weird",
    excerpt:
      "Geocities, Flash intros, visitor counters, and tiled backgrounds. We lost something when we standardized the internet. Here is what I miss.",
    content: `I remember the first website I built. It had a tiled background of tiny stars. It had a visitor counter. It had marquee text. It was, by any modern metric, a disaster.

It was also completely, uniquely mine.

**What Standardization Costs**

The modern web is objectively better in almost every measurable way. Faster. More accessible. Works on phones. Doesn't require Flash. But something got lost in the professionalization.

The old web was authored. You could look at a site and know something about the person who made it. The color choices, the layout quirks, the random animated GIF — all of it was information about a human being.

The modern web is often managed. Templates selected from a Shopify theme store. Wordpress themes. Webflow templates. Squarespace. These tools are not evil — they let people build things — but they tend toward a sameness.

**The Indie Web Response**

There is a quiet movement of people building personal websites again. Hand-coded HTML. Deliberate weirdness. Web rings. Guestbooks. These people are not Luddites — they are making a conscious choice to author something rather than manage a template.

I think that is admirable. I think it is worth doing.

**What I Want**

I want the web to be weirder. I want to encounter a site that surprises me, that makes a choice I would never have made, that tells me something about the person behind it.

Corporate sameness is not the only option. Make your corner of the web yours.`,
    date: "2026.01.20",
    author: "Sam Chen",
    readTime: "5 min",
    likes: 176,
    comments: 43,
    accentColor: "#ffe66d",
  },
  {
    id: 5,
    slug: "typescript-strict-mode",
    category: "Code",
    title: "TypeScript Strict Mode or You Are Doing It Wrong",
    excerpt:
      "If your tsconfig.json has strict: false, we need to have a serious conversation. Here is what you are missing and why it matters.",
    content: `I will keep this short because it is not complicated.

If you are using TypeScript without strict mode, you are using TypeScript wrong. You are getting a fraction of the benefit at the same cost in setup and tooling.

**What Strict Mode Actually Does**

Strict mode is not one flag. It is a set of flags bundled together:
- strictNullChecks: null and undefined are not assignable to everything
- noImplicitAny: you have to annotate things when TypeScript cannot infer them
- strictFunctionTypes: function type checking is more rigorous
- And several others

Each of these catches real bugs. Not theoretical bugs. Bugs that ship to production. Bugs that cause runtime errors. Bugs that wake you up at 2am.

**The Common Objection**

"But it generates so many errors when I turn it on."

Yes. That is the point. Those are bugs. Errors in strict mode are TypeScript telling you that your assumptions about your own code are wrong. That is valuable information.

**How to Turn It On Safely**

If you have a large existing codebase, turn on each flag incrementally. Start with strictNullChecks. Fix the errors. Ship it. Then add the next flag. It takes time. The result is a codebase that is actually correct.

For new projects: strict: true from day one. No excuses.

TypeScript without strict mode is a type-annotated JavaScript with extra steps. With strict mode, it is a proper type system. The choice is yours.`,
    date: "2026.01.12",
    author: "Morgan Blake",
    readTime: "4 min",
    likes: 118,
    comments: 29,
    accentColor: "#95e1d3",
  },
  {
    id: 6,
    slug: "portfolio-does-not-need-50-projects",
    category: "Opinion",
    title: "Your Portfolio Does Not Need 50 Projects",
    excerpt:
      "One excellent project beats twenty mediocre ones every time. Quality is a strategy, not a cop-out. Here is how to think about your portfolio.",
    content: `I review portfolios. A lot of them. And I notice a pattern: the developers who seem the most junior have the most projects. The developers who get hired fast have fewer, better ones.

This is not a coincidence.

**The Logic of Depth**

When you build 50 small projects, you demonstrate breadth. You know a lot of things shallowly. When you build 3 excellent projects, you demonstrate that you can take something from idea to polished, production-quality reality. That is the skill employers actually want.

**What Makes a Portfolio Project Excellent**

It solves a real problem. It is deployed and running. It handles edge cases. It has decent error states. It looks intentional, not like a tutorial. It has a README that explains what problem it solves and why.

**The Tutorial Trap**

Most portfolio projects are tutorials. Clone a course. Build the thing the instructor built. Congratulations — you have a Netflix clone that works exactly like every other Netflix clone on every other junior developer's portfolio.

Do the tutorial to learn the concept. Then immediately apply it to something you actually care about. Something you would use. Something your friends might use.

**Quality Is Compounding**

A project you keep improving gets better over time. A project you ship and abandon stays exactly as broken as when you left it. Pick a few things worth your sustained attention.

Then make them excellent.`,
    date: "2025.12.30",
    author: "Alex Rivera",
    readTime: "5 min",
    likes: 234,
    comments: 72,
    accentColor: "#f38181",
  },
];

export const categories = ["All", "Design", "Code", "Culture", "Opinion"];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getArticleNeighbours(slug: string): {
  newer: Article | undefined;
  older: Article | undefined;
} {
  const index = articles.findIndex((article) => article.slug === slug);
  return {
    newer: index > 0 ? articles[index - 1] : undefined,
    older: index >= 0 && index < articles.length - 1 ? articles[index + 1] : undefined,
  };
}

export const ABOUT = {
  eyebrow: "ABOUT / WHO IS YELLING",
  intro:
    "Brutal Blog started as a group chat where we sent each other the takes we were too polite to publish. Then we published them. The design is loud because the arguments are loud, and the writing is blunt because hedging is how good ideas go to die.",
  manifesto: [
    {
      number: "01",
      title: "Say the thing",
      body: "If an opinion needs three paragraphs of throat-clearing before it arrives, it is not ready. Lead with the claim. Defend it after.",
    },
    {
      number: "02",
      title: "Show the work",
      body: "Hot takes are cheap. We publish the reasoning, the counterargument, and the part where we were wrong two years ago.",
    },
    {
      number: "03",
      title: "No gatekeeping",
      body: "Nobody here invented CSS, TypeScript, or the web. We are just people who read the spec and want you to read it too.",
    },
    {
      number: "04",
      title: "Ship weird",
      body: "Taste is a practice, not a purchase. Build the ugly version, put it online, and let real people tell you what is broken.",
    },
  ],
  authors: [
    {
      name: "Morgan Blake",
      role: "CSS apologist",
      bio: "Writes about the cascade, reads specs for fun, and has strong opinions about logical properties. Believes most CSS complaints are specificity complaints in disguise.",
      accentColor: "#ccff00",
    },
    {
      name: "Alex Rivera",
      role: "Scope police",
      bio: "Reviews side projects and portfolios, then asks the only question that matters: does it ship? Owns a SQLite database and no Kubernetes cluster.",
      accentColor: "#ff6b6b",
    },
    {
      name: "Jordan Park",
      role: "Trend watcher",
      bio: "Sorts design discourse into what is actually happening and what is just January. Will tell you, kindly, that glassmorphism is over.",
      accentColor: "#4ecdc4",
    },
    {
      name: "Sam Chen",
      role: "Web archivist",
      bio: "Collects dead personal sites, visitor counters, and web rings. Argues that the weird web was never a phase — it was the point.",
      accentColor: "#ffe66d",
    },
  ],
  contact: {
    heading: "Pitch us something uncomfortable.",
    body: "We read every pitch. Send a claim, two paragraphs of evidence, and the strongest argument against yourself. If it survives that, we will publish it. No press releases, no SEO guest posts, no AI-generated listicles.",
    note: "This template ships without a backend. Wire this block to your own form, inbox, or newsletter provider.",
  },
} as const;

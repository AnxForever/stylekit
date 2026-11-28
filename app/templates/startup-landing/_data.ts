import {
  Boxes,
  Gauge,
  GitPullRequest,
  KeyRound,
  LineChart,
  RotateCcw,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Routing                                                             */
/* ------------------------------------------------------------------ */

export const TEMPLATE_BASE = "/templates/startup-landing";

export type PageKey = "home" | "pricing" | "about" | "contact";

export interface NavItem {
  label: string;
  href: string;
  key?: PageKey;
}

export const NAV_ITEMS: NavItem[] = [
  { key: "home", label: "Platform", href: `${TEMPLATE_BASE}#platform` },
  { label: "How it works", href: `${TEMPLATE_BASE}#how` },
  { key: "pricing", label: "Pricing", href: `${TEMPLATE_BASE}/pricing` },
  { key: "about", label: "Company", href: `${TEMPLATE_BASE}/about` },
  { key: "contact", label: "Contact", href: `${TEMPLATE_BASE}/contact` },
];

export const SITE = {
  name: "Foundry",
  email: "hello@foundry.example",
  legal: "legal@foundry.example",
  tagline:
    "The build platform for teams that ship on every push. Parallel runners, a warm cache, and previews on every pull request.",
  status: "ALL RUNNERS OPERATIONAL",
} as const;

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

export const LOGOS = ["Halcyon", "Northgate", "Corvus", "Basalt", "Fathom", "Ironclad"];

export interface Stage {
  name: string;
  note: string | null;
  time: string;
}

export const STAGES: Stage[] = [
  { name: "Resolve cache", note: "HIT", time: "0.4s" },
  { name: "Install dependencies", note: null, time: "2.1s" },
  { name: "Typecheck", note: null, time: "3.8s" },
  { name: "Unit tests · 1,284", note: null, time: "6.2s" },
  { name: "Build bundle", note: null, time: "4.7s" },
  { name: "Deploy preview", note: "URL", time: "1.3s" },
];

export interface Step {
  n: string;
  title: string;
  body: string;
}

export const STEPS: Step[] = [
  {
    n: "01",
    title: "Connect your repository",
    body: "Point Foundry at any GitHub, GitLab, or Bitbucket repo. It reads your existing config and proposes a working pipeline in under a minute — no starting from a blank YAML file.",
  },
  {
    n: "02",
    title: "Foundry warms the cache",
    body: "Dependencies, compiled artifacts, and test results are fingerprinted and shared across every branch. From the second build onward, up to 94% of the work is simply reused.",
  },
  {
    n: "03",
    title: "Ship on every push",
    body: "Each commit fans out across the runner fleet in parallel. Green checks and a live preview URL land back in the pull request before you have finished reading the diff.",
  },
];

export interface Feature {
  icon: LucideIcon;
  tag: string;
  title: string;
  body: string;
}

export const FEATURES: Feature[] = [
  {
    icon: Gauge,
    tag: "PARALLEL",
    title: "Parallel by default",
    body: "Every job fans out across up to 80 runners at once. A suite that ran twelve minutes end to end comes back in ninety seconds, with no config to write.",
  },
  {
    icon: Boxes,
    tag: "CACHE",
    title: "Remote caching",
    body: "A content-addressed cache shared across your whole team. Change one file and Foundry rebuilds one file, never the other nine hundred it already knows.",
  },
  {
    icon: GitPullRequest,
    tag: "PREVIEW",
    title: "Preview environments",
    body: "Every pull request gets its own fully deployed URL that tears itself down on merge. Reviewers stop queueing for the single shared staging box.",
  },
  {
    icon: RotateCcw,
    tag: "ROLLBACK",
    title: "One-command rollback",
    body: "Each build is immutable and addressable. Promote or roll back to any previous green build in one command — no rebuild, no guessing which commit was good.",
  },
  {
    icon: LineChart,
    tag: "INSIGHTS",
    title: "Build insights",
    body: "See which step is slow, which test flakes, and which dependency bloated the bundle — trended across every run, not just the one that happened to break.",
  },
  {
    icon: KeyRound,
    tag: "SECRETS",
    title: "Scoped secrets",
    body: "Encrypted secrets are injected at runtime, scoped per environment, and never written to disk or printed to a log. Every access lands in one audit timeline.",
  },
];

export interface Metric {
  value: string;
  suffix: string;
  label: string;
}

export const METRICS: Metric[] = [
  {
    value: "18",
    suffix: "s",
    label: "median pipeline from cold cache to green check, measured across every customer build",
  },
  {
    value: "94",
    suffix: "%",
    label: "average cache reuse once a repository is warm, so most work never runs a second time",
  },
  {
    value: "80",
    suffix: "×",
    label: "runners a single build can fan out to on demand, with no reserved capacity to plan",
  },
  {
    value: "99.98",
    suffix: "%",
    label: "control-plane uptime over the trailing twelve months, public status page included",
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Our CI went from a fourteen-minute wait to under a minute. People stopped drifting into Slack while builds ran, and our merge throughput nearly doubled in a quarter.",
    name: "Dana Whitfield",
    role: "Staff Engineer, Halcyon",
    initials: "DW",
  },
  {
    quote:
      "The remote cache paid for the plan by itself. We were rebuilding the whole monorepo on every pull request; now the second build is basically free.",
    name: "Marcus Bello",
    role: "Platform Lead, Northgate",
    initials: "MB",
  },
  {
    quote:
      "Preview environments ended our staging queue for good. Every PR ships to its own URL, reviewers click through in seconds, and nothing collides anymore.",
    name: "Sofia Krause",
    role: "Head of Engineering, Corvus",
    initials: "SK",
  },
];

/* ------------------------------------------------------------------ */
/* Pricing                                                             */
/* ------------------------------------------------------------------ */

export interface Plan {
  name: string;
  monthly: number | null;
  yearly: number | null;
  blurb: string;
  features: string[];
  cta: string;
  ctaHref: string;
  featured: boolean;
}

export const PLANS: Plan[] = [
  {
    name: "Hobby",
    monthly: 0,
    yearly: 0,
    blurb: "For solo projects and open source. Free forever, no card.",
    features: [
      "1 concurrent build",
      "3,000 build minutes / mo",
      "7-day build history",
      "Community support",
      "Unlimited public repos",
    ],
    cta: "Start free",
    ctaHref: `${TEMPLATE_BASE}/contact#request`,
    featured: false,
  },
  {
    name: "Team",
    monthly: 40,
    yearly: 32,
    blurb: "For teams shipping to production every day of the week.",
    features: [
      "Up to 80 concurrent runners",
      "50,000 build minutes / mo",
      "Remote caching across branches",
      "Preview environments",
      "90-day build history",
      "Slack and email support",
    ],
    cta: "Start 14-day trial",
    ctaHref: `${TEMPLATE_BASE}/contact#request`,
    featured: true,
  },
  {
    name: "Enterprise",
    monthly: null,
    yearly: null,
    blurb: "For fleets with scale, compliance, and SLA requirements.",
    features: [
      "Unlimited concurrency",
      "Self-hosted runners",
      "SSO, SCIM, and audit log",
      "Single-tenant option",
      "Dedicated support engineer",
      "99.99% uptime SLA",
    ],
    cta: "Contact sales",
    ctaHref: `${TEMPLATE_BASE}/contact#sales`,
    featured: false,
  },
];

export interface ComparisonRow {
  label: string;
  values: [string, string, string];
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  { label: "Concurrent runners", values: ["1", "Up to 80", "Unlimited"] },
  { label: "Build minutes / month", values: ["3,000", "50,000", "Custom"] },
  { label: "Remote cache", values: ["—", "Across branches", "Across branches"] },
  { label: "Preview environments", values: ["—", "Included", "Included"] },
  { label: "Build history", values: ["7 days", "90 days", "Custom"] },
  { label: "Self-hosted runners", values: ["—", "Included", "Included"] },
  { label: "SSO, SCIM, audit log", values: ["—", "—", "Included"] },
  { label: "Support", values: ["Community", "Slack and email", "Dedicated engineer"] },
  { label: "Uptime SLA", values: ["—", "—", "99.99%"] },
];

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: "How is Foundry faster than the CI I run today?",
    a: "Two levers. Every job fans out across up to 80 runners in parallel, and build artifacts and test results are cached content-addressably across branches. Most teams see cold builds drop three to four times and warm builds drop ten times or more.",
  },
  {
    q: "Do I have to rewrite my pipeline to switch?",
    a: "No. Foundry reads your existing GitHub Actions, CircleCI, or GitLab config and runs it as-is on day one. You opt into native caching and parallelism incrementally, one job at a time, whenever you are ready.",
  },
  {
    q: "What exactly is a build minute?",
    a: "One minute of one runner. A pipeline that fans out to twenty runners for thirty seconds spends ten build minutes. Steps that hit the cache and get skipped cost nothing at all.",
  },
  {
    q: "Can I run builds on my own hardware?",
    a: "Yes. Team and Enterprise plans support self-hosted runners registered to your account, so jobs execute inside your network while the control plane, caching, and dashboards stay fully managed.",
  },
  {
    q: "How are secrets and credentials handled?",
    a: "Secrets are encrypted at rest, scoped per environment, and injected into a job only when it declares them. They are never written to disk or printed to a log, and every access is recorded in an audit timeline.",
  },
  {
    q: "Is there really a free tier for open source?",
    a: "Yes. Public repositories get unlimited build minutes on the Hobby plan, permanently. Fast CI should be table stakes for the commons, not a line item on an invoice.",
  },
];

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const ABOUT_STORY = {
  kicker: "WHY FOUNDRY EXISTS",
  title: "We were tired of",
  titleAccent: "waiting on green.",
  paragraphs: [
    "Foundry started in 2019 as an internal runner for a four-person platform team. The problem was ordinary: every push queued behind a single shared build box, and half the day disappeared into a spinner that never explained itself.",
    "Six months later the same system ran every branch in parallel while a content-addressed cache remembered what had already passed. A fourteen-minute pipeline became a minute and a half, and nobody rewrote a line of YAML.",
    "It became a product in 2021 because the fix was never clever. It was infrastructure that refused to make teams wait for work it had already done.",
  ],
} as const;

export interface Milestone {
  year: string;
  title: string;
  body: string;
}

export const MILESTONES: Milestone[] = [
  {
    year: "2019",
    title: "The internal runner",
    body: "A four-person platform team writes the first Foundry runner to stop queueing twenty engineers behind one build box.",
  },
  {
    year: "2020",
    title: "The cache goes remote",
    body: "Build artifacts and test results become content-addressed and shared across branches. Warm builds drop below two minutes for the first time.",
  },
  {
    year: "2021",
    title: "Foundry opens up",
    body: "The internal tool becomes a product. The Hobby plan launches free for open source, permanently, with 3,000 build minutes a month.",
  },
  {
    year: "2022",
    title: "Preview environments",
    body: "Every pull request gets its own URL that tears itself down on merge, and the shared staging queue retires.",
  },
  {
    year: "2023",
    title: "Eighty runners",
    body: "Concurrency is raised to 80 runners per build with no reserved capacity to plan for and no config to write.",
  },
  {
    year: "2024",
    title: "SOC 2 Type II",
    body: "The control plane completes its second SOC 2 Type II audit, and self-hosted runners ship for Team and Enterprise.",
  },
  {
    year: "2026",
    title: "Eighteen seconds",
    body: "Median pipeline from cold cache to green check crosses eighteen seconds across every customer build.",
  },
];

export interface TeamMember {
  name: string;
  role: string;
  initials: string;
  note: string;
}

export const TEAM: TeamMember[] = [
  {
    name: "Iris Kaminski",
    role: "Co-founder / CEO",
    initials: "IK",
    note: "Ran platform at a payments company and kept a spreadsheet of every build that broke production.",
  },
  {
    name: "Theo Almeida",
    role: "Co-founder / CTO",
    initials: "TA",
    note: "Wrote the first runner on a train. Still reviews the cache invalidation code personally.",
  },
  {
    name: "Priya Raghunathan",
    role: "Head of Product",
    initials: "PR",
    note: "Turns support threads into primitives, then deletes the ones nobody uses.",
  },
  {
    name: "Jonas Feld",
    role: "Staff Engineer, Runners",
    initials: "JF",
    note: "Owns the scheduler and the 99.98% number. Believes most YAML should not exist.",
  },
  {
    name: "Amara Okonjo",
    role: "Head of Security",
    initials: "AO",
    note: "Keeps the audit log readable and the secrets off disk.",
  },
  {
    name: "Luis Ferreira",
    role: "Head of Support",
    initials: "LF",
    note: "Answers the shared inbox and writes the docs that make the answer unnecessary.",
  },
];

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const CONTACT_TOPICS = [
  "New pipeline",
  "Migration",
  "Enterprise / SSO",
  "Security review",
] as const;

export interface ContactOption {
  label: string;
  title: string;
  body: string;
  meta: string;
}

export const CONTACT_OPTIONS: ContactOption[] = [
  {
    label: "EVALUATION",
    title: "Ten minutes to a green check",
    body: "Point Foundry at one repository and it reads your existing config, proposes a pipeline, and runs it. No card, 3,000 minutes on the Hobby plan.",
    meta: "REPLY WITHIN ONE BUSINESS DAY",
  },
  {
    label: "MIGRATION",
    title: "Switch without a weekend",
    body: "Send the config you run today and we map every job, secret, and cache key before you cut a single branch over.",
    meta: "MIGRATION PLAN IN 48 HOURS",
  },
  {
    label: "ENTERPRISE",
    title: "Fleet, compliance, SLA",
    body: "Self-hosted runners, SSO and SCIM, a single-tenant control plane, and an engineer who learns your repo layout.",
    meta: "PAPERWORK READY BEFORE THE CALL",
  },
];

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export const FOOTER_COLS: FooterColumn[] = [
  {
    title: "Platform",
    links: [
      { label: "Pipelines", href: `${TEMPLATE_BASE}#how` },
      { label: "Remote cache", href: `${TEMPLATE_BASE}#platform` },
      { label: "Preview envs", href: `${TEMPLATE_BASE}#platform` },
      { label: "Runners", href: `${TEMPLATE_BASE}/pricing` },
      { label: "Insights", href: `${TEMPLATE_BASE}#platform` },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Docs", href: `${TEMPLATE_BASE}#faq` },
      { label: "API reference", href: `${TEMPLATE_BASE}#platform` },
      { label: "CLI", href: `${TEMPLATE_BASE}#how` },
      { label: "Status", href: `${TEMPLATE_BASE}#status` },
      { label: "Changelog", href: `${TEMPLATE_BASE}/about#milestones` },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: `${TEMPLATE_BASE}/about` },
      { label: "Customers", href: `${TEMPLATE_BASE}#customers` },
      { label: "Careers", href: `${TEMPLATE_BASE}/about#team` },
      { label: "Blog", href: `${TEMPLATE_BASE}/about#milestones` },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: `${TEMPLATE_BASE}/contact#legal` },
      { label: "Terms", href: `${TEMPLATE_BASE}/contact#legal` },
      { label: "Security", href: `${TEMPLATE_BASE}/about#team` },
      { label: "DPA", href: `${TEMPLATE_BASE}/contact#legal` },
    ],
  },
];

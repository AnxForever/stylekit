import {
  BellRing,
  GitBranch,
  Globe2,
  Radar,
  ShieldCheck,
  Terminal,
  Waypoints,
  type LucideIcon,
} from "lucide-react";

export const TEMPLATE_BASE = "/templates/saas-landing";

export type PageKey = "home" | "pricing" | "about" | "contact";

export interface NavItem {
  key: PageKey;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { key: "home", label: "Home", href: TEMPLATE_BASE },
  { key: "pricing", label: "Pricing", href: `${TEMPLATE_BASE}/pricing` },
  { key: "about", label: "About", href: `${TEMPLATE_BASE}/about` },
  { key: "contact", label: "Contact", href: `${TEMPLATE_BASE}/contact` },
];

export const SITE = {
  name: "MERIDIAN",
  tagline: "Instrument-grade observability for teams who treat production like a promise.",
  email: "hello@meridian.systems",
  legal: "legal@meridian.systems",
} as const;

export const LOGOS = ["Northwind", "Ferrostack", "Opaline", "Kessler & Co", "Bidwell", "Tectonic", "Mireille"];

export type LogLevel = "ok" | "warn";

export interface LogLine {
  time: string;
  level: LogLevel;
  text: string;
}

export const LOG_LINES: LogLine[] = [
  { time: "14:02:11", level: "ok", text: "deploy prod-eu-1 · 214ms · healthy" },
  { time: "14:02:14", level: "ok", text: "edge cache warmed · 41 regions" },
  { time: "14:02:19", level: "warn", text: "p99 latency +12ms · api/checkout" },
  { time: "14:02:23", level: "ok", text: "auto-rollback armed · threshold 0.5%" },
  { time: "14:02:31", level: "ok", text: "traffic shift 10% -> 100% complete" },
];

export const SPARK = [42, 38, 51, 44, 62, 58, 71, 66, 54, 47, 52, 45, 41, 39, 44, 40];

export interface Feature {
  id: string;
  icon: LucideIcon;
  title: string;
  body: string;
  tag: string;
}

export const FEATURES: Feature[] = [
  {
    id: "trace",
    icon: Radar,
    title: "Latency cartography",
    body: "Every request traced across regions and plotted before your coffee cools. p50 to p99.9, no sampling excuses.",
    tag: "TRACE",
  },
  {
    id: "deploy",
    icon: GitBranch,
    title: "Deploys that watch themselves",
    body: "Ship behind an automatic canary. Meridian compares error budgets in real time and rolls back before users notice.",
    tag: "DEPLOY",
  },
  {
    id: "alert",
    icon: BellRing,
    title: "Alerts with taste",
    body: "One page per incident, grouped by cause — not forty duplicate pings at 3 a.m. Your on-call will send flowers.",
    tag: "ALERT",
  },
  {
    id: "probe",
    icon: Globe2,
    title: "41 regions, one clock",
    body: "Synthetic probes from every continent, reconciled to a single timeline so 'slow in Sydney' is a fact, not a vibe.",
    tag: "PROBE",
  },
  {
    id: "query",
    icon: Terminal,
    title: "Query like you mean it",
    body: "A real query language over logs, traces, and metrics together. Pipe, filter, aggregate — answers in milliseconds.",
    tag: "QUERY",
  },
  {
    id: "audit",
    icon: ShieldCheck,
    title: "Audit-grade history",
    body: "Every deploy, alert, and config change is immutable and exportable. SOC 2 auditors leave early.",
    tag: "AUDIT",
  },
];

export interface Metric {
  value: string;
  label: string;
}

export const METRICS: Metric[] = [
  { value: "99.995%", label: "uptime measured across customer fleet, trailing 12 months" },
  { value: "38ms", label: "median query response over 1.2 trillion indexed events" },
  { value: "4min", label: "average time from regression to automatic rollback" },
  { value: "12,400+", label: "production services reporting into Meridian today" },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "We replaced three dashboards and an entire pager rotation spreadsheet. Incidents feel boring now, which is the highest compliment I can give.",
    name: "Ana Reyes",
    role: "VP Infrastructure, Ferrostack",
  },
  {
    quote:
      "The canary rollbacks paid for the contract in the first month. One bad deploy caught at 0.4% traffic — that would have been our worst outage of the year.",
    name: "Tobias Lindqvist",
    role: "Staff SRE, Northwind",
  },
  {
    quote:
      "Finally a vendor whose query language doesn't fight back. Our juniors were productive on day one.",
    name: "Priya Natarajan",
    role: "Head of Platform, Opaline",
  },
];

export interface Plan {
  name: string;
  monthly: number | null;
  yearly: number | null;
  blurb: string;
  features: string[];
  cta: string;
  featured: boolean;
}

export const PLANS: Plan[] = [
  {
    name: "Instrument",
    monthly: 0,
    yearly: 0,
    blurb: "For side projects and small services finding their pulse.",
    features: ["3 services", "7-day retention", "Community support", "2 synthetic probes"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Observatory",
    monthly: 89,
    yearly: 74,
    blurb: "For teams running production and sleeping at night.",
    features: [
      "Unlimited services",
      "13-month retention",
      "Canary deploys + auto-rollback",
      "41-region probes",
      "Incident timeline & postmortems",
    ],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    name: "Meridian Line",
    monthly: null,
    yearly: null,
    blurb: "For fleets with compliance teeth and single-tenant needs.",
    features: ["Single-tenant deployment", "Custom retention", "SSO / SCIM / audit export", "Dedicated engineer"],
    cta: "Talk to us",
    featured: false,
  },
];

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: "How long does instrumentation take?",
    a: "Most teams see first traces in under ten minutes. We ship OpenTelemetry-native SDKs and an agent that auto-discovers common runtimes — no code changes for the standard path.",
  },
  {
    q: "What happens to my data if I leave?",
    a: "Full export in open formats (OTLP, Parquet) at any time, on any plan, including free. Retention is your contract, not our leverage.",
  },
  {
    q: "Do you charge per seat?",
    a: "No. Observability read access should be universal — engineers, support, product. Pricing scales with ingested volume only.",
  },
  {
    q: "Can Meridian run in our VPC?",
    a: "The Meridian Line plan deploys single-tenant into your cloud account with the same feature set and our team operating it under your controls.",
  },
];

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
      { label: "Tracing", href: `${TEMPLATE_BASE}#trace` },
      { label: "Deploys", href: `${TEMPLATE_BASE}#deploy` },
      { label: "Alerting", href: `${TEMPLATE_BASE}#alert` },
      { label: "Probes", href: `${TEMPLATE_BASE}#probe` },
      { label: "Query", href: `${TEMPLATE_BASE}#query` },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: `${TEMPLATE_BASE}/about` },
      { label: "Customers", href: `${TEMPLATE_BASE}#customers` },
      { label: "Careers", href: `${TEMPLATE_BASE}/about#team` },
      { label: "Press kit", href: `${TEMPLATE_BASE}/contact` },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Docs", href: `${TEMPLATE_BASE}#platform` },
      { label: "API reference", href: `${TEMPLATE_BASE}#query` },
      { label: "Status", href: `${TEMPLATE_BASE}#status` },
      { label: "Changelog", href: `${TEMPLATE_BASE}/about` },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: `${TEMPLATE_BASE}/contact#legal` },
      { label: "Terms", href: `${TEMPLATE_BASE}/contact#legal` },
      { label: "DPA", href: `${TEMPLATE_BASE}/contact#legal` },
      { label: "Subprocessors", href: `${TEMPLATE_BASE}/contact#legal` },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const ABOUT_MISSION = {
  kicker: "01 / WHY MERIDIAN",
  title: "Production is a promise.",
  titleAccent: "We instrument it.",
  body: [
    "Meridian started with a familiar annoyance: the answers were always somewhere, just never on the same clock. Traces in one tool, deploys in another, alerts in a pager nobody trusted at 3 a.m.",
    "So we built one timeline. Every request, deploy, probe, and alert reconciled to the same second, so cause and effect stop playing hide and seek and a regression becomes a fact instead of an argument.",
  ],
} as const;

export interface TeamValue {
  number: string;
  title: string;
  body: string;
}

export const TEAM_VALUES: TeamValue[] = [
  {
    number: "01",
    title: "Measurement over vibes",
    body: "A number with a source beats a strong opinion. When we cannot measure something, we say so instead of drawing a nicer chart.",
  },
  {
    number: "02",
    title: "Boring on-call",
    body: "Alerts with taste: one page per incident, grouped by cause. Sleep is part of reliability, not a perk.",
  },
  {
    number: "03",
    title: "Read access for everyone",
    body: "Pricing scales with volume, never with seats. Engineers, support, and product all see the same truth at the same time.",
  },
  {
    number: "04",
    title: "Exit-friendly by default",
    body: "Open formats, full export, no retention hostage. A subscription should be renewed on merit every single month.",
  },
];

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export interface ContactOption {
  icon: LucideIcon;
  label: string;
  title: string;
  body: string;
  meta: string;
}

export const CONTACT_OPTIONS: ContactOption[] = [
  {
    icon: Waypoints,
    label: "EVALUATION",
    title: "Point us at one service",
    body: "Send a repo or a runtime and we will wire the first traces with you. Most teams see real data in under ten minutes.",
    meta: "REPLY WITHIN ONE BUSINESS DAY",
  },
  {
    icon: ShieldCheck,
    label: "SECURITY & LEGAL",
    title: "Reviews without the theatre",
    body: "SOC 2 report, DPA, subprocessor list, and single-tenant architecture notes, ready before your first call.",
    meta: "SECURITY PACKET ON REQUEST",
  },
  {
    icon: Globe2,
    label: "MERIDIAN LINE",
    title: "Deploy inside your VPC",
    body: "Single-tenant into your cloud account, operated by our team under your controls, with a dedicated engineer attached.",
    meta: "CUSTOM SCOPING CALL",
  },
];

export const CONTACT_VOLUMES = ["Under 1B events / mo", "1–10B events / mo", "Over 10B events / mo"] as const;

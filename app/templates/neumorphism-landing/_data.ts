import { BarChart2, Cloud, Lock, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// ─── Template routes ───────────────────────────────────────────────────────────
export const TEMPLATE_BASE = "/templates/neumorphism-landing";

export type NeuPageKey =
  | "home"
  | "features"
  | "pricing"
  | "testimonials"
  | "contact"
  | "legal"
  | "not-found";

export interface NeuNavLink {
  key: NeuPageKey;
  label: string;
  href: string;
}

export const NAV_LINKS: NeuNavLink[] = [
  { key: "features", label: "Features", href: `${TEMPLATE_BASE}/features` },
  { key: "pricing", label: "Pricing", href: `${TEMPLATE_BASE}/pricing` },
  { key: "testimonials", label: "Testimonials", href: `${TEMPLATE_BASE}#testimonials` },
  { key: "contact", label: "Contact", href: `${TEMPLATE_BASE}/contact` },
];

export const FOOTER_LINKS: NeuNavLink[] = [
  { key: "legal", label: "Privacy", href: `${TEMPLATE_BASE}/legal#privacy` },
  { key: "legal", label: "Terms", href: `${TEMPLATE_BASE}/legal#terms` },
  { key: "legal", label: "Security", href: `${TEMPLATE_BASE}/legal#security` },
  { key: "contact", label: "Contact", href: `${TEMPLATE_BASE}/contact` },
];

// ─── Shadow constants ──────────────────────────────────────────────────────────
export const neuOut = "shadow-[6px_6px_12px_#b8bcc2,-6px_-6px_12px_#ffffff]";
export const neuOutLg = "shadow-[8px_8px_16px_#b8bcc2,-8px_-8px_16px_#ffffff]";
export const neuIn = "shadow-[inset_4px_4px_8px_#b8bcc2,inset_-4px_-4px_8px_#ffffff]";
export const neuSubtle = "shadow-[4px_4px_8px_#b8bcc2,-4px_-4px_8px_#ffffff]";

// ─── Site ──────────────────────────────────────────────────────────────────────
export const SITE = {
  name: "SoftFlow",
  email: "hello@softflow.app",
} as const;

export const STATS = [
  { value: "50,000+", label: "Active Teams" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "4.9 / 5", label: "User Rating" },
  { value: "120+", label: "Countries" },
];

// ─── Features ──────────────────────────────────────────────────────────────────
export interface NeuFeature {
  icon: LucideIcon;
  title: string;
  shortDesc: string;
  detail: string;
  highlights: string[];
  metric: { value: string; label: string };
}

export const FEATURES: NeuFeature[] = [
  {
    icon: Zap,
    title: "Real-Time Collaboration",
    shortDesc: "Work together, seamlessly.",
    detail:
      "SoftFlow's live collaboration engine lets every team member see changes the moment they happen. Cursors, edits, and comments sync in under 50 ms — so your team stays perfectly aligned, whether they're in the same office or across twelve time zones.",
    highlights: [
      "Live cursors and presence on every board",
      "Sub-50 ms edit sync over a global network",
      "Threaded comments with mentions and resolution",
    ],
    metric: { value: "<50 ms", label: "Sync latency" },
  },
  {
    icon: BarChart2,
    title: "Intelligent Analytics",
    shortDesc: "Decisions backed by data.",
    detail:
      "Get actionable insight into sprint velocity, blockers, and team workload with our built-in analytics dashboard. Custom reports, exportable charts, and AI-powered forecasting help you ship on time, every time.",
    highlights: [
      "Sprint velocity, burndown, and cycle time",
      "Custom reports you can export or schedule",
      "Forecasting that flags delivery risk early",
    ],
    metric: { value: "12+", label: "Report templates" },
  },
  {
    icon: Lock,
    title: "Enterprise-Grade Security",
    shortDesc: "Your data, always safe.",
    detail:
      "End-to-end encryption, SOC 2 Type II compliance, SSO/SAML support, and fine-grained permission controls keep your most sensitive projects protected. Regular third-party audits and a dedicated security team have you covered.",
    highlights: [
      "Encryption in transit and at rest",
      "SOC 2 Type II, independently audited",
      "SSO / SAML, SCIM, and role-based access",
    ],
    metric: { value: "99.9%", label: "Uptime SLA" },
  },
  {
    icon: Cloud,
    title: "Cloud Sync & Offline Mode",
    shortDesc: "Access anywhere, anytime.",
    detail:
      "A global CDN ensures lightning-fast load times regardless of location. Our offline-first architecture means your team keeps working even without internet — every change is queued and synced automatically once reconnected.",
    highlights: [
      "Global CDN with edge caching",
      "Offline-first editing on web and mobile",
      "Automatic merge when you reconnect",
    ],
    metric: { value: "28", label: "Edge regions" },
  },
];

export interface NeuCapability {
  title: string;
  description: string;
}

export const PLATFORM_CAPABILITIES: NeuCapability[] = [
  {
    title: "Unified workspace",
    description:
      "Projects, docs, and decisions live in one place, so context never gets lost between tools.",
  },
  {
    title: "Granular permissions",
    description:
      "Set access at the workspace, project, or field level with roles that match how your team works.",
  },
  {
    title: "Automations",
    description:
      "Trigger updates, approvals, and notifications from a visual builder, with no scripting required.",
  },
  {
    title: "Integrations",
    description:
      "Connect the tools your team already uses through native connectors and a documented REST API.",
  },
  {
    title: "Mobile parity",
    description:
      "The full workspace travels with you, including offline edits that merge cleanly on reconnect.",
  },
  {
    title: "Audit and recovery",
    description:
      "Every change is versioned and searchable, with point-in-time restore for the last ninety days.",
  },
];

// ─── Pricing ───────────────────────────────────────────────────────────────────
export interface NeuPlan {
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export const PRICING: NeuPlan[] = [
  {
    name: "Starter",
    monthlyPrice: 49,
    yearlyPrice: 37,
    description: "Perfect for individuals and small teams getting started.",
    features: [
      "Up to 5 projects",
      "2 GB storage",
      "Basic analytics",
      "Community support",
      "Mobile app access",
    ],
    highlighted: false,
    cta: "Get started free",
  },
  {
    name: "Pro",
    monthlyPrice: 149,
    yearlyPrice: 112,
    description: "For growing teams that need advanced tools and integrations.",
    features: [
      "Unlimited projects",
      "50 GB storage",
      "Advanced analytics",
      "Priority support",
      "API access",
      "Team collaboration",
      "Custom workflows",
    ],
    highlighted: true,
    cta: "Start Pro trial",
  },
  {
    name: "Enterprise",
    monthlyPrice: 499,
    yearlyPrice: 374,
    description: "Full power for large organizations with custom requirements.",
    features: [
      "Everything in Pro",
      "Unlimited storage",
      "Dedicated account manager",
      "SLA guarantee",
      "Private deployment",
      "SSO / SAML",
      "Audit logs",
    ],
    highlighted: false,
    cta: "Contact sales",
  },
];

export const PLAN_INCLUDES = [
  "14-day trial on every plan",
  "Unlimited guests",
  "Free data export",
  "Cancel anytime",
];

export const PRICING_FAQ: NeuCapability[] = [
  {
    title: "Can I switch plans later?",
    description:
      "Yes. Upgrades apply immediately and downgrades take effect at the end of the current billing period. Nothing is deleted when you move down a tier.",
  },
  {
    title: "What happens after the 14-day trial?",
    description:
      "You keep read-only access to everything you created. Add a payment method whenever you are ready and your workspace unlocks instantly.",
  },
  {
    title: "Do you offer discounts for nonprofits?",
    description:
      "Registered nonprofits and accredited educational teams receive 40% off every plan. Write to our team and we will set it up.",
  },
  {
    title: "Is there a limit on collaborators?",
    description:
      "Starter includes up to ten collaborators. Pro and Enterprise include unlimited seats, and invited guests are always free.",
  },
];

// ─── Testimonials ──────────────────────────────────────────────────────────────
export interface NeuTestimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
}

export const TESTIMONIALS: NeuTestimonial[] = [
  {
    quote:
      "SoftFlow completely changed how our engineering team handles sprint planning. The real-time collaboration alone saved us at least three hours of sync meetings every week. I can't imagine going back to our old tools.",
    author: "Zhang Mingyuan",
    role: "CTO",
    company: "TechStart",
    rating: 5,
  },
  {
    quote:
      "We evaluated six project management platforms before choosing SoftFlow. The neumorphic UI looks stunning in demos, but what sold us was the depth of the analytics. Our product leads now have the data they need to make confident decisions.",
    author: "Li Siran",
    role: "Head of Product",
    company: "DesignCo",
    rating: 5,
  },
  {
    quote:
      "Migrating a 200-person organization to a new tool is never easy, but the SoftFlow team made it painless. Onboarding, SSO setup, and custom workflow configuration were handled in under a week. Exceptional support.",
    author: "Maria Reyes",
    role: "VP Engineering",
    company: "Globex Systems",
    rating: 5,
  },
];

// ─── Contact ───────────────────────────────────────────────────────────────────
export interface NeuContactChannel {
  label: string;
  value: string;
  note: string;
}

export const CONTACT_TOPICS = ["Sales", "Support", "Partnership"] as const;

export type NeuContactTopic = (typeof CONTACT_TOPICS)[number];

export const CONTACT_CHANNELS: NeuContactChannel[] = [
  {
    label: "Email",
    value: "hello@softflow.app",
    note: "Replies within one business day.",
  },
  {
    label: "Support hours",
    value: "Mon-Fri, 09:00-18:00 (GMT+8)",
    note: "Priority support answers in under two hours.",
  },
  {
    label: "Studio",
    value: "17 Jing'an Lane, Shanghai",
    note: "Visits by appointment only.",
  },
];

// ─── Legal ─────────────────────────────────────────────────────────────────────
export interface NeuLegalSection {
  id: string;
  title: string;
  updated: string;
  paragraphs: string[];
}

export const LEGAL_SECTIONS: NeuLegalSection[] = [
  {
    id: "privacy",
    title: "Privacy Policy",
    updated: "November 2026",
    paragraphs: [
      "SoftFlow stores the workspace content you create, the account details you provide, and the technical records needed to keep the service secure. We do not sell personal data, and we do not share it with advertisers.",
      "Analytics are aggregated. Product telemetry is used to understand which features are working, never to profile individual collaborators. You can turn off optional telemetry from the workspace settings at any time.",
      "Data is processed in the regions you select during setup. Deleting a workspace removes its content from primary storage immediately and from encrypted backups within thirty days.",
      "Write to hello@softflow.app to request an export, correct your details, or close your account. Privacy requests are answered within thirty days.",
    ],
  },
  {
    id: "terms",
    title: "Terms of Service",
    updated: "November 2026",
    paragraphs: [
      "SoftFlow is provided as a subscription service. Prices are listed per workspace, per month, and exclude applicable taxes. The 14-day trial does not require a payment method.",
      "You are responsible for the accounts you invite and for the content your workspace stores. Do not use the service to distribute malware, infringe copyright, or process data you are not authorised to hold.",
      "Subscriptions renew automatically until cancelled. Cancellation stops the next renewal, and the workspace remains available until the end of the paid period.",
      "We may update these terms as the product changes. Material changes are announced by email at least thirty days before they take effect.",
    ],
  },
  {
    id: "security",
    title: "Security",
    updated: "November 2026",
    paragraphs: [
      "Traffic is encrypted with TLS 1.3 and stored data is encrypted with AES-256. Keys are rotated on a fixed schedule and managed in a dedicated key service.",
      "Access to production systems requires hardware-backed multi-factor authentication, and every administrative action is logged and reviewed.",
      "Independent auditors assess our controls annually against SOC 2 Type II. Penetration tests are run twice a year by an external firm.",
      "Report a suspected vulnerability to security@softflow.app. We acknowledge reports within one business day and never pursue good-faith researchers.",
    ],
  },
];

// ─── Helpers ───────────────────────────────────────────────────────────────────
export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function planPrice(plan: NeuPlan, cycle: "monthly" | "yearly"): number {
  return cycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
}

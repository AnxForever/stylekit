// Shared content and types for the Pricing Page template.
// Every route reads from this file, so copy edits happen in one place.

export const TEMPLATE_BASE = "/templates/pricing-page";
export const COMPARE_HREF = `${TEMPLATE_BASE}/compare`;
export const FAQ_HREF = `${TEMPLATE_BASE}/faq`;
export const CONTACT_HREF = `${TEMPLATE_BASE}/contact`;

export type PageKey = "home" | "compare" | "faq" | "contact" | "not-found";

export type BillingCycle = "monthly" | "yearly";

export interface PlanFeatures {
  projects: string;
  storage: string;
  members: string;
  api: boolean;
  support: string;
  analytics: boolean;
  customDomain: boolean;
  sla: boolean;
}

export interface Plan {
  id: string;
  name: string;
  desc: string;
  cta: string;
  badge?: string;
  monthlyPrice: number | null;
  yearlyPrice: number | null;
  yearlyBilled?: number;
  features: PlanFeatures;
}

export interface FeatureLabel {
  key: keyof PlanFeatures;
  label: string;
  tooltip?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const SITE = {
  name: "StyleKit",
  salesEmail: "sales@stylekit.dev",
  supportEmail: "support@stylekit.dev",
  responseTime: "Within one business day",
  hours: "Monday to Friday, 9:00-18:00 (GMT+8)",
} as const;

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    desc: "Perfect for side projects and experiments.",
    cta: "Get Started",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: {
      projects: "3",
      storage: "1 GB",
      members: "1",
      api: false,
      support: "Community",
      analytics: false,
      customDomain: false,
      sla: false,
    },
  },
  {
    id: "pro",
    name: "Pro",
    desc: "For growing teams that need more power.",
    cta: "Start Free Trial",
    badge: "Most Popular",
    monthlyPrice: 99,
    yearlyPrice: 79,
    yearlyBilled: 948,
    features: {
      projects: "Unlimited",
      storage: "100 GB",
      members: "10",
      api: true,
      support: "Priority Email",
      analytics: true,
      customDomain: true,
      sla: false,
    },
  },
  {
    id: "business",
    name: "Business",
    desc: "For scaling organizations with advanced needs.",
    cta: "Contact Sales",
    monthlyPrice: 299,
    yearlyPrice: 239,
    yearlyBilled: 2868,
    features: {
      projects: "Unlimited",
      storage: "1 TB",
      members: "50",
      api: true,
      support: "24/7 Dedicated",
      analytics: true,
      customDomain: true,
      sla: true,
    },
  },
];

export const FEATURE_LABELS: FeatureLabel[] = [
  { key: "projects", label: "Projects" },
  { key: "storage", label: "Storage" },
  { key: "members", label: "Team Members" },
  {
    key: "api",
    label: "API Access",
    tooltip: "Full RESTful API with CRUD operations and webhooks",
  },
  { key: "support", label: "Support Level" },
  {
    key: "analytics",
    label: "Analytics",
    tooltip: "Detailed usage analytics and exportable reports",
  },
  { key: "customDomain", label: "Custom Domain" },
  {
    key: "sla",
    label: "SLA Guarantee",
    tooltip: "99.99% uptime with contractual SLA and credits",
  },
];

export const FAQS: FaqItem[] = [
  {
    q: "Can I change plans at any time?",
    a: "Yes, you can upgrade or downgrade your plan at any time from your account settings. Upgrades take effect immediately and are prorated. Downgrades apply at the start of your next billing cycle.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit cards (Visa, Mastercard, UnionPay), Alipay, WeChat Pay, and bank transfers for Business and Enterprise plans. All payments are processed securely via Stripe.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes, all paid plans come with a 14-day free trial. No credit card is required to start. You will only be billed after the trial ends if you decide to continue.",
  },
  {
    q: "What happens when I exceed my storage limit?",
    a: "We will send you an email notification when you reach 80% of your storage quota. You can either upgrade your plan or remove unused files. We will never automatically delete your data.",
  },
  {
    q: "Do you offer refunds?",
    a: "We offer a 30-day money-back guarantee on all paid plans. If you are not satisfied for any reason within the first 30 days, contact our support team and we will issue a full refund, no questions asked.",
  },
];

export const TRUST_STATS = [
  { stat: "10,000+", label: "Teams using StyleKit" },
  { stat: "99.99%", label: "Uptime SLA (Business)" },
  { stat: "14-day", label: "Free trial, no card needed" },
  { stat: "30-day", label: "Money-back guarantee" },
] as const;

export const TEAM_SIZES = ["1-10", "11-50", "51-200", "201-1000", "1000+"] as const;

export const PLAN_OPTIONS = ["Free", "Pro", "Business", "Enterprise"] as const;

export function formatPrice(plan: Plan, cycle: BillingCycle): string {
  if (plan.monthlyPrice === 0) return "¥0";
  const price = cycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
  return `¥${price}`;
}

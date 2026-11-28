export const CRM_BASE_PATH = "/templates/crm-frosted-glass";

export const CRM_COLORS = {
  ink: "#16150F",
  paper: "#F4F2EC",
  card: "#FBFAF6",
  line: "#DAD5C8",
  green: "#1E5C42",
  amber: "#B7791F",
} as const;

export const CRM_SITE = {
  name: "KONTUR",
  wordmarkSuffix: ".",
  tagline: "CRM Ledger",
  version: "KONTUR v2.4",
  sync: "ledger synced 2 min ago",
} as const;

export const CRM_OWNER = {
  initials: "LR",
  name: "Lena Reuter",
  role: "Head of Sales",
} as const;

export type CrmStage = "Qualified" | "Proposal" | "Negotiation" | "Closing";

export const CRM_STAGES: CrmStage[] = ["Qualified", "Proposal", "Negotiation", "Closing"];

export type CrmRouteKey =
  | "dashboard"
  | "deals"
  | "contacts"
  | "companies"
  | "invoices"
  | "documents"
  | "reports"
  | "automations"
  | "settings";

export const CRM_ROUTES: Record<CrmRouteKey, string> = {
  dashboard: CRM_BASE_PATH,
  deals: `${CRM_BASE_PATH}/deals`,
  contacts: `${CRM_BASE_PATH}/contacts`,
  companies: `${CRM_BASE_PATH}/companies`,
  invoices: `${CRM_BASE_PATH}/invoices`,
  documents: `${CRM_BASE_PATH}/documents`,
  reports: `${CRM_BASE_PATH}/reports`,
  automations: `${CRM_BASE_PATH}/automations`,
  settings: `${CRM_BASE_PATH}/settings`,
};

export interface CrmPageMeta {
  title: string;
  summary: string;
  breadcrumb: string;
}

export const CRM_PAGE_META: Record<CrmRouteKey, CrmPageMeta> = {
  dashboard: {
    title: "Dashboard",
    summary: "Pipeline value, closed revenue, and every touch on the Q3 ledger.",
    breadcrumb: "Overview / Q3 Ledger",
  },
  deals: {
    title: "Pipeline",
    summary: "Every open deal in the Q3 ledger, staged from qualified to closing.",
    breadcrumb: "Overview / Pipeline",
  },
  contacts: {
    title: "Contacts",
    summary: "Every person attached to an open deal, with the last touch on the record.",
    breadcrumb: "Records / Contacts",
  },
  companies: {
    title: "Companies",
    summary: "The account book behind the pipeline: contacts, open deals, and value by company.",
    breadcrumb: "Overview / Companies",
  },
  invoices: {
    title: "Invoices",
    summary: "Billing against signed and in-flight deals, from draft to paid.",
    breadcrumb: "Records / Invoices",
  },
  documents: {
    title: "Documents",
    summary: "Proposals, contracts, and reviews filed against the Q3 ledger.",
    breadcrumb: "Records / Documents",
  },
  reports: {
    title: "Reports",
    summary: "The whole Q3 ledger as plain CSS charts: revenue, win rate, stage mix, and cycle time.",
    breadcrumb: "Records / Reports",
  },
  automations: {
    title: "Automations",
    summary: "Rules that keep the ledger current: flagging, nudging, and filing.",
    breadcrumb: "System / Automations",
  },
  settings: {
    title: "Settings",
    summary: "Workspace, currency, and notification preferences for the sales ledger.",
    breadcrumb: "System / Settings",
  },
};

export interface CrmNavItem {
  key: CrmRouteKey;
  name: string;
  href: string;
  count: string | null;
}

export const CRM_NAV_GROUPS: Array<{ label: string; items: CrmNavItem[] }> = [
  {
    label: "Overview",
    items: [
      { key: "dashboard", name: "Dashboard", href: CRM_ROUTES.dashboard, count: null },
      { key: "deals", name: "Pipeline", href: CRM_ROUTES.deals, count: "47" },
      { key: "contacts", name: "Contacts", href: CRM_ROUTES.contacts, count: "312" },
      { key: "companies", name: "Companies", href: CRM_ROUTES.companies, count: "86" },
    ],
  },
  {
    label: "Records",
    items: [
      { key: "invoices", name: "Invoices", href: CRM_ROUTES.invoices, count: "12" },
      { key: "documents", name: "Documents", href: CRM_ROUTES.documents, count: null },
      { key: "reports", name: "Reports", href: CRM_ROUTES.reports, count: null },
    ],
  },
  {
    label: "System",
    items: [
      { key: "automations", name: "Automations", href: CRM_ROUTES.automations, count: "3" },
      { key: "settings", name: "Settings", href: CRM_ROUTES.settings, count: null },
    ],
  },
];

export interface CrmKpi {
  label: string;
  value: string;
  delta: string;
  up: boolean;
  note: string;
}

export const CRM_KPIS: CrmKpi[] = [
  { label: "Pipeline value", value: "$1,842,400", delta: "+12.4%", up: true, note: "vs. last quarter" },
  { label: "Won this month", value: "$286,000", delta: "+8.1%", up: true, note: "9 deals closed" },
  { label: "Active deals", value: "47", delta: "+5", up: true, note: "across 4 stages" },
  { label: "Win rate", value: "31.2%", delta: "-2.1pt", up: false, note: "rolling 90 days" },
];

export interface CrmRevenueMonth {
  month: string;
  value: number;
}

export const CRM_REVENUE: CrmRevenueMonth[] = [
  { month: "Aug", value: 42 },
  { month: "Sep", value: 58 },
  { month: "Oct", value: 51 },
  { month: "Nov", value: 66 },
  { month: "Dec", value: 74 },
  { month: "Jan", value: 62 },
  { month: "Feb", value: 71 },
  { month: "Mar", value: 83 },
  { month: "Apr", value: 78 },
  { month: "May", value: 91 },
  { month: "Jun", value: 86 },
  { month: "Jul", value: 100 },
];

export interface CrmDeal {
  company: string;
  value: string;
  owner: string;
  days: string;
  hot?: boolean;
}

export interface CrmPipelineStage {
  stage: CrmStage;
  total: string;
  totalValue: number;
  avgDays: number;
  targetDays: number;
  deals: CrmDeal[];
}

export const CRM_PIPELINE: CrmPipelineStage[] = [
  {
    stage: "Qualified",
    total: "$412K",
    totalValue: 412,
    avgDays: 12,
    targetDays: 14,
    deals: [
      { company: "Hafen Logistics", value: "$96,000", owner: "LR", days: "3d" },
      { company: "Norra Textiles", value: "$54,500", owner: "MK", days: "6d" },
      { company: "Juniper Health", value: "$128,000", owner: "AS", days: "1d", hot: true },
    ],
  },
  {
    stage: "Proposal",
    total: "$518K",
    totalValue: 518,
    avgDays: 18,
    targetDays: 21,
    deals: [
      { company: "Atlas Foundry", value: "$210,000", owner: "LR", days: "9d", hot: true },
      { company: "Bergman & Co.", value: "$88,400", owner: "TW", days: "4d" },
      { company: "Cobalt Analytics", value: "$76,000", owner: "MK", days: "12d" },
    ],
  },
  {
    stage: "Negotiation",
    total: "$629K",
    totalValue: 629,
    avgDays: 26,
    targetDays: 21,
    deals: [
      { company: "Meridian Systems", value: "$340,000", owner: "AS", days: "7d", hot: true },
      { company: "Field & Furrow", value: "$112,000", owner: "TW", days: "15d" },
    ],
  },
  {
    stage: "Closing",
    total: "$283K",
    totalValue: 283,
    avgDays: 9,
    targetDays: 7,
    deals: [
      { company: "Lindqvist Marine", value: "$164,000", owner: "LR", days: "2d" },
      { company: "Oro Coffee Group", value: "$119,000", owner: "MK", days: "5d" },
    ],
  },
];

export const CRM_PIPELINE_TOTAL = {
  deals: 47,
  value: "$1,842,400",
} as const;

export interface CrmContact {
  name: string;
  company: string;
  stage: CrmStage;
  activity: string;
  value: string;
  initials: string;
}

export const CRM_CONTACTS: CrmContact[] = [
  { name: "Astrid Sundin", company: "Meridian Systems", stage: "Negotiation", activity: "Call, 2h ago", value: "$340,000", initials: "AS" },
  { name: "Piet Verhoeven", company: "Atlas Foundry", stage: "Proposal", activity: "Email, 5h ago", value: "$210,000", initials: "PV" },
  { name: "Greta Lindqvist", company: "Lindqvist Marine", stage: "Closing", activity: "Contract sent, 1d ago", value: "$164,000", initials: "GL" },
  { name: "Tomas Marek", company: "Juniper Health", stage: "Qualified", activity: "Demo booked, 1d ago", value: "$128,000", initials: "TM" },
  { name: "Ines Barros", company: "Oro Coffee Group", stage: "Closing", activity: "Pricing review, 2d ago", value: "$119,000", initials: "IB" },
  { name: "Henrik Dahl", company: "Field & Furrow", stage: "Negotiation", activity: "Note added, 3d ago", value: "$112,000", initials: "HD" },
  { name: "Clara Moreau", company: "Hafen Logistics", stage: "Qualified", activity: "Call, 4d ago", value: "$96,000", initials: "CM" },
];

export function formatCrmAmount(value: number): string {
  return `$${value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

export interface CrmCompany {
  name: string;
  industry: string;
  location: string;
  since: string;
  owner: string;
  stage: CrmStage;
  contacts: CrmContact[];
  openDeals: number;
  value: string;
  valueNumber: number;
}

const COMPANY_PROFILES: Record<string, { industry: string; location: string; since: string }> = {
  "Hafen Logistics": { industry: "Logistics", location: "Hamburg", since: "2016" },
  "Norra Textiles": { industry: "Textiles", location: "Boras", since: "2023" },
  "Juniper Health": { industry: "Healthcare", location: "Uppsala", since: "2020" },
  "Atlas Foundry": { industry: "Manufacturing", location: "Gothenburg", since: "2017" },
  "Bergman & Co.": { industry: "Professional services", location: "Stockholm", since: "2015" },
  "Cobalt Analytics": { industry: "Data & analytics", location: "Copenhagen", since: "2022" },
  "Meridian Systems": { industry: "Software", location: "Stockholm", since: "2019" },
  "Field & Furrow": { industry: "Agritech", location: "Lund", since: "2022" },
  "Lindqvist Marine": { industry: "Shipping", location: "Malmo", since: "2021" },
  "Oro Coffee Group": { industry: "Food & beverage", location: "Oslo", since: "2018" },
};

const PIPELINE_DEALS = CRM_PIPELINE.flatMap((column) =>
  column.deals.map((deal) => ({ ...deal, stage: column.stage })),
);

export const CRM_COMPANIES: CrmCompany[] = PIPELINE_DEALS.map((deal) => {
  const profile = COMPANY_PROFILES[deal.company] ?? {
    industry: "Unassigned",
    location: "Unknown",
    since: "2026",
  };

  return {
    name: deal.company,
    industry: profile.industry,
    location: profile.location,
    since: profile.since,
    owner: deal.owner,
    stage: deal.stage,
    contacts: CRM_CONTACTS.filter((contact) => contact.company === deal.company),
    openDeals: 1,
    value: deal.value,
    valueNumber: Number(deal.value.replace(/[^0-9]/g, "")),
  };
});

export type CrmInvoiceStatus = "Paid" | "Sent" | "Due" | "Overdue" | "Draft";

export const CRM_INVOICE_STATUSES: CrmInvoiceStatus[] = ["Paid", "Sent", "Due", "Overdue", "Draft"];

export interface CrmInvoice {
  number: string;
  client: string;
  scope: string;
  amount: string;
  amountValue: number;
  status: CrmInvoiceStatus;
  issued: string;
  due: string;
  owner: string;
}

const INVOICE_SEEDS: Record<string, { number: string; status: CrmInvoiceStatus; issued: string; due: string; scope: string }> = {
  "Hafen Logistics": { number: "#2044", status: "Sent", issued: "02 Jul", due: "01 Aug", scope: "Warehouse routing rollout" },
  "Norra Textiles": { number: "#2045", status: "Draft", issued: "09 Jul", due: "08 Aug", scope: "Trial workspace, 12 seats" },
  "Juniper Health": { number: "#2046", status: "Sent", issued: "11 Jul", due: "10 Aug", scope: "Discovery and pilot design" },
  "Atlas Foundry": { number: "#2047", status: "Overdue", issued: "18 Jun", due: "18 Jul", scope: "Foundry line integration" },
  "Bergman & Co.": { number: "#2048", status: "Paid", issued: "20 Jun", due: "20 Jul", scope: "Advisory retainer, Q3" },
  "Cobalt Analytics": { number: "#2049", status: "Sent", issued: "24 Jul", due: "23 Aug", scope: "Analytics workspace build" },
  "Meridian Systems": { number: "#2050", status: "Overdue", issued: "26 Jun", due: "26 Jul", scope: "Ledger migration, phase 2" },
  "Field & Furrow": { number: "#2051", status: "Sent", issued: "28 Jul", due: "27 Aug", scope: "Field operations pilot" },
  "Lindqvist Marine": { number: "#2052", status: "Due", issued: "30 Jul", due: "29 Aug", scope: "Fleet contract, annual" },
  "Oro Coffee Group": { number: "#2041", status: "Paid", issued: "27 Jun", due: "27 Jul", scope: "Coffee program retainer" },
};

const PIPELINE_INVOICES: CrmInvoice[] = PIPELINE_DEALS.map((deal) => {
  const seed = INVOICE_SEEDS[deal.company];

  return {
    number: seed.number,
    client: deal.company,
    scope: seed.scope,
    amount: deal.value,
    amountValue: Number(deal.value.replace(/[^0-9]/g, "")),
    status: seed.status,
    issued: seed.issued,
    due: seed.due,
    owner: deal.owner,
  };
});

const ARCHIVE_INVOICES: CrmInvoice[] = [
  {
    number: "#2038",
    client: "Bergman & Co.",
    scope: "Implementation milestone 1",
    amount: "$44,200",
    amountValue: 44200,
    status: "Paid",
    issued: "02 Jun",
    due: "02 Jul",
    owner: "TW",
  },
  {
    number: "#2039",
    client: "Hafen Logistics",
    scope: "Onboarding retainer",
    amount: "$48,000",
    amountValue: 48000,
    status: "Paid",
    issued: "05 Jun",
    due: "05 Jul",
    owner: "LR",
  },
];

export const CRM_INVOICES: CrmInvoice[] = [...PIPELINE_INVOICES, ...ARCHIVE_INVOICES].sort((a, b) =>
  a.number < b.number ? 1 : -1,
);

export type CrmDocumentType = "Proposal" | "Contract" | "Security review" | "Invoice" | "Report" | "Notes";

export const CRM_DOCUMENT_TYPES: CrmDocumentType[] = [
  "Proposal",
  "Contract",
  "Security review",
  "Invoice",
  "Report",
  "Notes",
];

export type CrmDocumentStatus = "Draft" | "In review" | "Sent" | "Signed" | "Filed";

export interface CrmDocument {
  id: string;
  name: string;
  type: CrmDocumentType;
  company: string;
  size: string;
  owner: string;
  updated: string;
  status: CrmDocumentStatus;
}

export const CRM_DOCUMENTS: CrmDocument[] = [
  {
    id: "doc-msa-meridian",
    name: "Meridian Systems - Master services agreement",
    type: "Contract",
    company: "Meridian Systems",
    size: "486 KB",
    owner: "AS",
    updated: "2h ago",
    status: "Signed",
  },
  {
    id: "doc-q3-atlas",
    name: "Atlas Foundry - Q3 proposal",
    type: "Proposal",
    company: "Atlas Foundry",
    size: "1.2 MB",
    owner: "LR",
    updated: "5h ago",
    status: "In review",
  },
  {
    id: "doc-security-juniper",
    name: "Juniper Health - Security review pack",
    type: "Security review",
    company: "Juniper Health",
    size: "3.4 MB",
    owner: "AS",
    updated: "1d ago",
    status: "In review",
  },
  {
    id: "doc-redline-lindqvist",
    name: "Lindqvist Marine - Redlined contract",
    type: "Contract",
    company: "Lindqvist Marine",
    size: "512 KB",
    owner: "GL",
    updated: "1d ago",
    status: "Draft",
  },
  {
    id: "doc-invoice-2041",
    name: "Oro Coffee Group - Invoice #2041",
    type: "Invoice",
    company: "Oro Coffee Group",
    size: "88 KB",
    owner: "MK",
    updated: "1d ago",
    status: "Filed",
  },
  {
    id: "doc-notes-cobalt",
    name: "Cobalt Analytics - Discovery notes",
    type: "Notes",
    company: "Cobalt Analytics",
    size: "46 KB",
    owner: "MK",
    updated: "2d ago",
    status: "Filed",
  },
  {
    id: "doc-proposal-field",
    name: "Field & Furrow - Pilot scope",
    type: "Proposal",
    company: "Field & Furrow",
    size: "640 KB",
    owner: "TW",
    updated: "3d ago",
    status: "Sent",
  },
  {
    id: "doc-annex-hafen",
    name: "Hafen Logistics - Routing annex",
    type: "Contract",
    company: "Hafen Logistics",
    size: "220 KB",
    owner: "CM",
    updated: "3d ago",
    status: "Draft",
  },
  {
    id: "doc-trial-norra",
    name: "Norra Textiles - Trial summary",
    type: "Report",
    company: "Norra Textiles",
    size: "310 KB",
    owner: "MK",
    updated: "4d ago",
    status: "Filed",
  },
  {
    id: "doc-renewal-bergman",
    name: "Bergman & Co. - Renewal order form",
    type: "Contract",
    company: "Bergman & Co.",
    size: "128 KB",
    owner: "TW",
    updated: "5d ago",
    status: "Sent",
  },
  {
    id: "doc-digest-q3",
    name: "Q3 weekly ledger digest",
    type: "Report",
    company: "Internal",
    size: "2.1 MB",
    owner: "LR",
    updated: "6d ago",
    status: "Filed",
  },
  {
    id: "doc-residency",
    name: "Security addendum - Data residency",
    type: "Security review",
    company: "Internal",
    size: "740 KB",
    owner: "AS",
    updated: "1w ago",
    status: "Signed",
  },
];

export interface CrmAutomation {
  id: string;
  name: string;
  description: string;
  trigger: string;
  action: string;
  enabled: boolean;
  lastRun: string;
  lastResult: string;
  owner: string;
}

export const CRM_AUTOMATIONS: CrmAutomation[] = [
  {
    id: "stale-deals",
    name: "Stale deal flagging",
    description: "Surfaces deals that have gone quiet so nothing rots in the pipeline.",
    trigger: "No activity for 14 days",
    action: "Flag deal, notify owner, add review task",
    enabled: true,
    lastRun: "Today, 07:58",
    lastResult: "6 deals flagged",
    owner: "LR",
  },
  {
    id: "invoice-chase",
    name: "Overdue invoice nudge",
    description: "Sends a finance-approved reminder before an invoice slips into collections.",
    trigger: "Invoice 3 days past due",
    action: "Email finance, log reminder on the account",
    enabled: true,
    lastRun: "Today, 06:30",
    lastResult: "2 nudges sent",
    owner: "MK",
  },
  {
    id: "contract-archive",
    name: "Signed contract filing",
    description: "Files executed contracts automatically and records the win in the ledger.",
    trigger: "Contract status changes to Signed",
    action: "File to Documents, log activity, update stage",
    enabled: false,
    lastRun: "Yesterday, 17:12",
    lastResult: "1 contract filed",
    owner: "AS",
  },
];

export interface CrmAutomationRun {
  id: string;
  automationId: string;
  time: string;
  result: string;
  detail: string;
}

export const CRM_AUTOMATION_RUNS: CrmAutomationRun[] = [
  {
    id: "run-1",
    automationId: "stale-deals",
    time: "Today, 07:58",
    result: "6 deals flagged",
    detail: "Negotiation: Meridian Systems, Field & Furrow. Proposal: Cobalt Analytics.",
  },
  {
    id: "run-2",
    automationId: "invoice-chase",
    time: "Today, 06:30",
    result: "2 nudges sent",
    detail: "Overdue invoices #2047 Atlas Foundry and #2050 Meridian Systems.",
  },
  {
    id: "run-3",
    automationId: "invoice-chase",
    time: "Yesterday, 06:30",
    result: "No action",
    detail: "No invoices crossed the three-day overdue threshold.",
  },
  {
    id: "run-4",
    automationId: "contract-archive",
    time: "Yesterday, 17:12",
    result: "1 contract filed",
    detail: "Meridian Systems master services agreement moved to Signed.",
  },
  {
    id: "run-5",
    automationId: "stale-deals",
    time: "Yesterday, 07:58",
    result: "2 deals flagged",
    detail: "Qualified: Norra Textiles. Proposal: Bergman & Co.",
  },
  {
    id: "run-6",
    automationId: "contract-archive",
    time: "22 Jul, 16:40",
    result: "Run skipped",
    detail: "Rule was paused by Lena Reuter during the contract template review.",
  },
];

export const CRM_SETTINGS_DEFAULTS = {
  workspace: "Kontur Sales",
  ledgerPrefix: "KON",
  currency: "USD",
  weekStart: "Monday",
  signature: "Lena Reuter",
} as const;

export const CRM_CURRENCIES = ["USD", "EUR", "SEK"] as const;

export type CrmCurrency = (typeof CRM_CURRENCIES)[number];

export const CRM_WEEK_STARTS = ["Monday", "Sunday"] as const;

export type CrmWeekStart = (typeof CRM_WEEK_STARTS)[number];

export interface CrmNotificationSetting {
  id: string;
  label: string;
  detail: string;
  enabled: boolean;
}

export const CRM_NOTIFICATIONS: CrmNotificationSetting[] = [
  {
    id: "deal-won",
    label: "Deal won",
    detail: "Ping the sales channel whenever a deal moves to Closing won.",
    enabled: true,
  },
  {
    id: "invoice-overdue",
    label: "Invoice overdue",
    detail: "Daily digest of invoices past their due date.",
    enabled: true,
  },
  {
    id: "weekly-digest",
    label: "Weekly ledger digest",
    detail: "Monday morning summary of pipeline movement and win rate.",
    enabled: false,
  },
];

export type CrmActivityKind = "win" | "doc" | "note" | "flag";

export interface CrmActivityEntry {
  time: string;
  text: string;
  kind: CrmActivityKind;
}

export const CRM_ACTIVITY: CrmActivityEntry[] = [
  { time: "09:42", text: "Astrid Sundin accepted the revised terms for Meridian Systems.", kind: "win" },
  { time: "09:10", text: "Proposal PDF sent to Atlas Foundry - awaiting signature block.", kind: "doc" },
  { time: "08:55", text: "Lena added 3 notes from the Juniper Health discovery call.", kind: "note" },
  { time: "08:30", text: "Invoice #2041 for Oro Coffee Group marked as paid.", kind: "win" },
  { time: "07:58", text: "Automation: 6 stale deals flagged for review in Negotiation.", kind: "flag" },
  { time: "07:40", text: "Weekly ledger digest exported to reports archive.", kind: "doc" },
];

export interface CrmTask {
  text: string;
  due: string;
  urgent: boolean;
}

export const CRM_TASKS: CrmTask[] = [
  { text: "Send contract redlines to Lindqvist Marine", due: "Today", urgent: true },
  { text: "Prep QBR deck for Meridian Systems", due: "Tomorrow", urgent: false },
  { text: "Follow up: Norra Textiles trial feedback", due: "Wed", urgent: false },
  { text: "Update win-rate forecast for board memo", due: "Fri", urgent: false },
];

export const CRM_WIN_RATE = {
  rate: 31.2,
  won: 34,
  lost: 75,
  closed: 109,
  window: "Rolling 90 days",
} as const;

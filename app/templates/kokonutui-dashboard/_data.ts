import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  BarChart2,
  Building2,
  CheckCircle2,
  CreditCard,
  FileText,
  Folder,
  Home,
  MessagesSquare,
  PiggyBank,
  Receipt,
  Settings,
  Shield,
  ShoppingCart,
  Timer,
  TrendingUp,
  Users2,
  Video,
  Wallet,
  type LucideIcon,
} from "lucide-react";

/* ── Routes ── */
export const KOKONUT_BASE = "/templates/kokonutui-dashboard";

export type KokonutPageKey =
  | "dashboard"
  | "analytics"
  | "organization"
  | "projects"
  | "activity"
  | "transactions"
  | "invoices"
  | "payments"
  | "members"
  | "permissions"
  | "chat"
  | "meetings"
  | "settings";

export const KOKONUT_ROUTES: Record<KokonutPageKey, string> = {
  dashboard: KOKONUT_BASE,
  analytics: `${KOKONUT_BASE}/analytics`,
  organization: `${KOKONUT_BASE}/organization`,
  projects: `${KOKONUT_BASE}/projects`,
  activity: `${KOKONUT_BASE}/activity`,
  transactions: `${KOKONUT_BASE}/transactions`,
  invoices: `${KOKONUT_BASE}/invoices`,
  payments: `${KOKONUT_BASE}/payments`,
  members: `${KOKONUT_BASE}/members`,
  permissions: `${KOKONUT_BASE}/permissions`,
  chat: `${KOKONUT_BASE}/chat`,
  meetings: `${KOKONUT_BASE}/meetings`,
  settings: `${KOKONUT_BASE}/settings`,
};

export const KOKONUT_META: Record<KokonutPageKey, { label: string; summary: string }> = {
  dashboard: {
    label: "Dashboard",
    summary: "Overview of account balances, recent activity, and upcoming financial milestones.",
  },
  analytics: {
    label: "Analytics",
    summary: "Track trends, category performance, and month-over-month financial movement.",
  },
  organization: {
    label: "Organization",
    summary: "Manage teams, roles, and workspace-level finance permissions.",
  },
  projects: {
    label: "Projects",
    summary: "Review budget usage and expense allocation by active projects.",
  },
  activity: {
    label: "Activity",
    summary: "Every movement, status change, and account event collected into one reviewable feed.",
  },
  transactions: {
    label: "Transactions",
    summary: "Inspect transaction streams, statuses, and reconciliations.",
  },
  invoices: {
    label: "Invoices",
    summary: "Review outgoing invoices, payment status, and due schedules.",
  },
  payments: {
    label: "Payments",
    summary: "Manage payment methods, payout flows, and transfer history.",
  },
  members: {
    label: "Members",
    summary: "View team members, access levels, and finance responsibilities.",
  },
  permissions: {
    label: "Permissions",
    summary: "Control security policy and role-based permission settings.",
  },
  chat: {
    label: "Chat",
    summary: "Collaborate with team members on approvals and financial decisions.",
  },
  meetings: {
    label: "Meetings",
    summary: "Track upcoming finance reviews and planning sessions.",
  },
  settings: {
    label: "Settings",
    summary: "Configure workspace preferences, billing settings, and notifications.",
  },
};

export const KOKONUT_USER = {
  name: "Eugene An",
  role: "Prompt Engineer",
  initials: "EA",
  status: "Online",
} as const;

/* ── Sidebar Data ── */
export interface KokonutNavItem {
  key: KokonutPageKey;
  label: string;
  href: string;
  icon: LucideIcon;
}

export const KOKONUT_NAV_SECTIONS: Array<{ title: string; items: KokonutNavItem[] }> = [
  {
    title: "Overview",
    items: [
      { key: "dashboard", label: "Dashboard", href: KOKONUT_ROUTES.dashboard, icon: Home },
      { key: "analytics", label: "Analytics", href: KOKONUT_ROUTES.analytics, icon: BarChart2 },
      { key: "organization", label: "Organization", href: KOKONUT_ROUTES.organization, icon: Building2 },
      { key: "projects", label: "Projects", href: KOKONUT_ROUTES.projects, icon: Folder },
      { key: "activity", label: "Activity", href: KOKONUT_ROUTES.activity, icon: Activity },
    ],
  },
  {
    title: "Finance",
    items: [
      { key: "transactions", label: "Transactions", href: KOKONUT_ROUTES.transactions, icon: Wallet },
      { key: "invoices", label: "Invoices", href: KOKONUT_ROUTES.invoices, icon: Receipt },
      { key: "payments", label: "Payments", href: KOKONUT_ROUTES.payments, icon: CreditCard },
    ],
  },
  {
    title: "Team",
    items: [
      { key: "members", label: "Members", href: KOKONUT_ROUTES.members, icon: Users2 },
      { key: "permissions", label: "Permissions", href: KOKONUT_ROUTES.permissions, icon: Shield },
      { key: "chat", label: "Chat", href: KOKONUT_ROUTES.chat, icon: MessagesSquare },
      { key: "meetings", label: "Meetings", href: KOKONUT_ROUTES.meetings, icon: Video },
    ],
  },
];

export const KOKONUT_NAV: KokonutNavItem[] = KOKONUT_NAV_SECTIONS.flatMap((section) => section.items);

/* ── Profile Menu ── */
export interface KokonutProfileItem {
  label: string;
  icon: LucideIcon;
  href?: string;
  value?: string;
  external?: boolean;
}

export const KOKONUT_PROFILE_ITEMS: KokonutProfileItem[] = [
  { label: "Subscription", value: "Free Trial", icon: CreditCard },
  { label: "Settings", icon: Settings, href: KOKONUT_ROUTES.settings },
  { label: "Activity", icon: Activity, href: KOKONUT_ROUTES.activity },
  { label: "Terms & Policies", icon: FileText, href: `${KOKONUT_ROUTES.settings}#policies`, external: true },
];

/* ── Accounts (List01) ── */
export interface KokonutAccount {
  id: string;
  title: string;
  description: string;
  balance: string;
  type: "savings" | "checking" | "investment" | "debt";
}

export const KOKONUT_ACCOUNTS: KokonutAccount[] = [
  { id: "1", title: "Main Savings", description: "Personal savings", balance: "$8,459.45", type: "savings" },
  { id: "2", title: "Checking Account", description: "Daily expenses", balance: "$2,850.00", type: "checking" },
  { id: "3", title: "Investment Portfolio", description: "Stock & ETFs", balance: "$15,230.80", type: "investment" },
  { id: "4", title: "Credit Card", description: "Pending charges", balance: "$1,200.00", type: "debt" },
  { id: "5", title: "Savings Account", description: "Emergency fund", balance: "$3,000.00", type: "savings" },
];

/* ── Transactions (List02) ── */
export type KokonutTransactionStatus = "pending" | "completed";
export type KokonutDirection = "incoming" | "outgoing";

export interface KokonutTransaction {
  id: string;
  title: string;
  amount: string;
  type: KokonutDirection;
  icon: LucideIcon;
  timestamp: string;
  status: KokonutTransactionStatus;
  category: string;
}

export const KOKONUT_TRANSACTIONS: KokonutTransaction[] = [
  { id: "1", title: "Apple Store Purchase", amount: "$999.00", type: "outgoing", icon: ShoppingCart, timestamp: "Today, 2:45 PM", status: "completed", category: "Shopping" },
  { id: "2", title: "Salary Deposit", amount: "$4,500.00", type: "incoming", icon: Wallet, timestamp: "Today, 9:00 AM", status: "completed", category: "Income" },
  { id: "3", title: "Netflix Subscription", amount: "$15.99", type: "outgoing", icon: CreditCard, timestamp: "Yesterday", status: "pending", category: "Subscriptions" },
  { id: "4", title: "Apple Store Purchase", amount: "$999.00", type: "outgoing", icon: ShoppingCart, timestamp: "Today, 2:45 PM", status: "completed", category: "Shopping" },
  { id: "5", title: "Supabase Subscription", amount: "$15.99", type: "outgoing", icon: CreditCard, timestamp: "Yesterday", status: "pending", category: "Subscriptions" },
  { id: "6", title: "Vercel Subscription", amount: "$15.99", type: "outgoing", icon: CreditCard, timestamp: "Yesterday", status: "pending", category: "Subscriptions" },
];

/* ── Events (List03) ── */
export type KokonutEventStatus = "pending" | "in-progress" | "completed";

export interface KokonutEvent {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  date: string;
  amount: string;
  status: KokonutEventStatus;
  progress: number;
}

export const KOKONUT_EVENTS: KokonutEvent[] = [
  { id: "1", title: "Emergency Fund", subtitle: "3 months of expenses saved", icon: PiggyBank, date: "Target: Dec 2024", amount: "$15,000", status: "in-progress", progress: 65 },
  { id: "2", title: "Stock Portfolio", subtitle: "Tech sector investment plan", icon: TrendingUp, date: "Target: Jun 2024", amount: "$50,000", status: "pending", progress: 30 },
  { id: "3", title: "Debt Repayment", subtitle: "Student loan payoff plan", icon: CreditCard, date: "Target: Mar 2025", amount: "$25,000", status: "in-progress", progress: 45 },
];

export const KOKONUT_STATUS_CONFIG = {
  pending: { icon: Timer, class: "text-amber-600 dark:text-amber-400", bg: "bg-amber-100 dark:bg-amber-900/30" },
  "in-progress": { icon: AlertCircle, class: "text-blue-600 dark:text-blue-400", bg: "bg-blue-100 dark:bg-blue-900/30" },
  completed: { icon: CheckCircle2, class: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-100 dark:bg-emerald-900/30" },
} as const;

/* ── Activity Feed ── */
export interface KokonutActivityEntry {
  id: string;
  title: string;
  description: string;
  amount: string;
  amountValue: number;
  direction: KokonutDirection;
  status: KokonutTransactionStatus;
  category: string;
  timestamp: string;
  icon: LucideIcon;
}

export const KOKONUT_ACTIVITY: KokonutActivityEntry[] = [
  { id: "a1", title: "Apple Store Purchase", description: "Credit Card", amount: "$999.00", amountValue: 999, direction: "outgoing", status: "completed", category: "Shopping", timestamp: "Today, 2:45 PM", icon: ShoppingCart },
  { id: "a2", title: "Salary Deposit", description: "Checking Account", amount: "$4,500.00", amountValue: 4500, direction: "incoming", status: "completed", category: "Income", timestamp: "Today, 9:00 AM", icon: Wallet },
  { id: "a3", title: "Netflix Subscription", description: "Credit Card", amount: "$15.99", amountValue: 15.99, direction: "outgoing", status: "pending", category: "Subscriptions", timestamp: "Yesterday", icon: CreditCard },
  { id: "a4", title: "Transfer to Main Savings", description: "Checking Account to Main Savings", amount: "$600.00", amountValue: 600, direction: "outgoing", status: "completed", category: "Transfer", timestamp: "Yesterday, 6:10 PM", icon: ArrowUpRight },
  { id: "a5", title: "Supabase Subscription", description: "Credit Card", amount: "$15.99", amountValue: 15.99, direction: "outgoing", status: "pending", category: "Subscriptions", timestamp: "Yesterday", icon: CreditCard },
  { id: "a6", title: "Vercel Subscription", description: "Credit Card", amount: "$15.99", amountValue: 15.99, direction: "outgoing", status: "pending", category: "Subscriptions", timestamp: "Yesterday", icon: CreditCard },
  { id: "a7", title: "Emergency Fund Top-up", description: "Main Savings", amount: "$250.00", amountValue: 250, direction: "incoming", status: "completed", category: "Savings", timestamp: "Mon, 8:20 AM", icon: PiggyBank },
  { id: "a8", title: "Investment Dividend", description: "Investment Portfolio", amount: "$128.40", amountValue: 128.4, direction: "incoming", status: "completed", category: "Income", timestamp: "Nov 21", icon: TrendingUp },
];

export type KokonutActivityFilter = "all" | "incoming" | "outgoing" | "pending";

export const KOKONUT_ACTIVITY_FILTERS: Array<{ key: KokonutActivityFilter; label: string }> = [
  { key: "all", label: "All" },
  { key: "incoming", label: "Incoming" },
  { key: "outgoing", label: "Outgoing" },
  { key: "pending", label: "Pending" },
];

/* ── Analytics ── */
export type KokonutRange = "7d" | "30d" | "90d";

export const KOKONUT_RANGES: Array<{ key: KokonutRange; label: string; caption: string }> = [
  { key: "7d", label: "7D", caption: "Last 7 days" },
  { key: "30d", label: "30D", caption: "Last 30 days" },
  { key: "90d", label: "90D", caption: "Last 90 days" },
];

export interface KokonutStat {
  label: string;
  value: string;
  trend: string;
  positive: boolean;
}

export const KOKONUT_ANALYTICS_STATS: Record<KokonutRange, KokonutStat[]> = {
  "7d": [
    { label: "Net Cash Flow", value: "+$3,120", trend: "+2.6%", positive: true },
    { label: "Expense Ratio", value: "31.8%", trend: "-0.7%", positive: true },
    { label: "Forecast Accuracy", value: "94.1%", trend: "+0.4%", positive: true },
  ],
  "30d": [
    { label: "Net Cash Flow", value: "+$12,430", trend: "+8.4%", positive: true },
    { label: "Expense Ratio", value: "34.2%", trend: "-2.1%", positive: true },
    { label: "Forecast Accuracy", value: "92.6%", trend: "+1.7%", positive: true },
  ],
  "90d": [
    { label: "Net Cash Flow", value: "+$31,860", trend: "+11.3%", positive: true },
    { label: "Expense Ratio", value: "36.5%", trend: "+1.2%", positive: false },
    { label: "Forecast Accuracy", value: "90.8%", trend: "-0.9%", positive: false },
  ],
};

export const KOKONUT_CASH_FLOW: Record<KokonutRange, number[]> = {
  "7d": [45, 58, 52, 68, 74, 61, 82],
  "30d": [38, 55, 62, 49, 71, 66, 82, 76, 88, 73, 92, 85],
  "90d": [52, 48, 61, 57, 64, 72, 69, 78, 74, 81, 86, 90],
};

export interface KokonutCategoryRow {
  name: string;
  spend: string;
  share: number;
  delta: string;
  positive: boolean;
}

export const KOKONUT_CATEGORIES: KokonutCategoryRow[] = [
  { name: "Shopping", spend: "$2,410.00", share: 34, delta: "+12.5%", positive: false },
  { name: "Subscriptions", spend: "$1,284.40", share: 26, delta: "+4.2%", positive: false },
  { name: "Transfers", spend: "$1,850.00", share: 21, delta: "-3.1%", positive: true },
  { name: "Utilities", spend: "$640.20", share: 12, delta: "+1.8%", positive: false },
  { name: "Travel", spend: "$420.00", share: 7, delta: "-6.4%", positive: true },
];

export interface KokonutMonthlyRow {
  month: string;
  inflow: string;
  outflow: string;
  net: string;
  positive: boolean;
}

export const KOKONUT_MONTHLY: KokonutMonthlyRow[] = [
  { month: "Nov 2026", inflow: "$9,840", outflow: "$6,120", net: "+$3,720", positive: true },
  { month: "Oct 2026", inflow: "$8,960", outflow: "$6,480", net: "+$2,480", positive: true },
  { month: "Sep 2026", inflow: "$8,410", outflow: "$8,930", net: "-$520", positive: false },
  { month: "Aug 2026", inflow: "$9,120", outflow: "$7,240", net: "+$1,880", positive: true },
  { month: "Jul 2026", inflow: "$8,780", outflow: "$6,010", net: "+$2,770", positive: true },
  { month: "Jun 2026", inflow: "$8,300", outflow: "$7,860", net: "+$440", positive: true },
];

/* ── Settings ── */
export interface KokonutPreference {
  id: string;
  label: string;
  description: string;
  defaultValue: boolean;
}

export const KOKONUT_NOTIFICATION_PREFERENCES: KokonutPreference[] = [
  {
    id: "payout-notifications",
    label: "Enable payout notifications",
    description: "Send a push alert whenever a payout settles or fails.",
    defaultValue: true,
  },
  {
    id: "weekly-digest",
    label: "Weekly analytics digest by email",
    description: "A Monday summary of balances, spend, and forecast accuracy.",
    defaultValue: true,
  },
];

export const KOKONUT_POLICY_PREFERENCES: KokonutPreference[] = [
  {
    id: "double-approval",
    label: "Require double approval for transfers",
    description: "Any transfer above $2,500 needs a second reviewer before it is released.",
    defaultValue: true,
  },
];

export const KOKONUT_CURRENCIES = ["USD", "EUR", "GBP"] as const;
export type KokonutCurrency = (typeof KOKONUT_CURRENCIES)[number];

export const KOKONUT_CADENCES = ["Weekly", "Monthly", "Quarterly"] as const;
export type KokonutCadence = (typeof KOKONUT_CADENCES)[number];

export const KOKONUT_LANDING_VIEWS: Array<{ key: KokonutPageKey; label: string }> = [
  { key: "dashboard", label: "Dashboard" },
  { key: "analytics", label: "Analytics" },
  { key: "activity", label: "Activity" },
];

/* ── Organization ── */
export interface KokonutDepartment {
  id: string;
  name: string;
  owner: string;
  members: number;
  budget: string;
  share: number;
  spend: number;
  focus: string;
}

export const KOKONUT_DEPARTMENTS: KokonutDepartment[] = [
  {
    id: "finance-ops",
    name: "Finance Ops",
    owner: "Eugene An",
    members: 8,
    budget: "$320K",
    share: 26,
    spend: 68,
    focus: "Reconciliation, payout approvals, and ledger hygiene.",
  },
  {
    id: "revenue",
    name: "Revenue Team",
    owner: "Maria Garcia",
    members: 12,
    budget: "$540K",
    share: 43,
    spend: 74,
    focus: "Billing, collections, and revenue forecasting.",
  },
  {
    id: "compliance",
    name: "Compliance",
    owner: "Alex Smith",
    members: 5,
    budget: "$180K",
    share: 14,
    spend: 52,
    focus: "Audit trails, policy reviews, and access recertification.",
  },
  {
    id: "procurement",
    name: "Procurement",
    owner: "Luna Park",
    members: 7,
    budget: "$210K",
    share: 17,
    spend: 41,
    focus: "Vendor onboarding, contracts, and purchase orders.",
  },
];

export const KOKONUT_ORG_TOTALS = {
  departments: 4,
  members: 32,
  budget: "$1.25M",
  utilization: 64,
} as const;

/* ── Projects ── */
export type KokonutProjectStatus = "on-track" | "at-risk" | "completed";

export interface KokonutProject {
  id: string;
  name: string;
  budget: string;
  spent: number;
  owner: string;
  team: string;
  due: string;
  status: KokonutProjectStatus;
  summary: string;
}

export const KOKONUT_PROJECTS: KokonutProject[] = [
  {
    id: "erp",
    name: "ERP Migration",
    budget: "$420K",
    spent: 74,
    owner: "Eugene An",
    team: "Finance Ops",
    due: "Mar 2027",
    status: "on-track",
    summary: "Consolidate ledgers and reporting onto a single ERP stack.",
  },
  {
    id: "ap",
    name: "AP Automation",
    budget: "$180K",
    spent: 48,
    owner: "Maria Garcia",
    team: "Revenue Team",
    due: "Jan 2027",
    status: "on-track",
    summary: "Automate invoice capture, routing, and supplier payouts.",
  },
  {
    id: "risk",
    name: "Risk Dashboard",
    budget: "$95K",
    spent: 63,
    owner: "Alex Smith",
    team: "Compliance",
    due: "Dec 2026",
    status: "at-risk",
    summary: "Surface exposure limits and policy breaches in one console.",
  },
  {
    id: "vendor",
    name: "Vendor Portal",
    budget: "$150K",
    spent: 29,
    owner: "Luna Park",
    team: "Procurement",
    due: "Jun 2027",
    status: "on-track",
    summary: "Give suppliers self-serve onboarding and document upload.",
  },
];

export const KOKONUT_PROJECT_STATUS: Record<
  KokonutProjectStatus,
  { label: string; className: string; bg: string }
> = {
  "on-track": {
    label: "On track",
    className: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-100 dark:bg-emerald-900/30",
  },
  "at-risk": {
    label: "At risk",
    className: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-100 dark:bg-amber-900/30",
  },
  completed: {
    label: "Completed",
    className: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-100 dark:bg-blue-900/30",
  },
};

/* ── Invoices ── */
export type KokonutInvoiceStatus = "paid" | "pending" | "overdue" | "draft";

export interface KokonutInvoice {
  id: string;
  number: string;
  client: string;
  project: string;
  amount: string;
  amountValue: number;
  status: KokonutInvoiceStatus;
  issued: string;
  due: string;
}

export const KOKONUT_INVOICES: KokonutInvoice[] = [
  { id: "i1", number: "INV-2041", client: "Acme Corp", project: "ERP Migration", amount: "$42,000.00", amountValue: 42000, status: "paid", issued: "Nov 2", due: "Nov 16" },
  { id: "i2", number: "INV-2042", client: "Northwind Traders", project: "AP Automation", amount: "$18,500.00", amountValue: 18500, status: "pending", issued: "Nov 5", due: "Nov 19" },
  { id: "i3", number: "INV-2043", client: "Globex Industries", project: "Risk Dashboard", amount: "$9,750.00", amountValue: 9750, status: "overdue", issued: "Oct 24", due: "Nov 7" },
  { id: "i4", number: "INV-2044", client: "Initech", project: "Vendor Portal", amount: "$15,200.00", amountValue: 15200, status: "paid", issued: "Nov 8", due: "Nov 22" },
  { id: "i5", number: "INV-2045", client: "Umbrella Group", project: "ERP Migration", amount: "$27,400.00", amountValue: 27400, status: "pending", issued: "Nov 12", due: "Nov 26" },
  { id: "i6", number: "INV-2046", client: "Vandelay Imports", project: "AP Automation", amount: "$6,300.00", amountValue: 6300, status: "draft", issued: "Nov 18", due: "Dec 2" },
  { id: "i7", number: "INV-2047", client: "Soylent Foods", project: "Risk Dashboard", amount: "$11,850.00", amountValue: 11850, status: "overdue", issued: "Oct 29", due: "Nov 12" },
  { id: "i8", number: "INV-2048", client: "Hooli Labs", project: "Vendor Portal", amount: "$22,900.00", amountValue: 22900, status: "paid", issued: "Nov 20", due: "Dec 4" },
];

export type KokonutInvoiceFilter = "all" | KokonutInvoiceStatus;

export const KOKONUT_INVOICE_FILTERS: Array<{ key: KokonutInvoiceFilter; label: string }> = [
  { key: "all", label: "All" },
  { key: "paid", label: "Paid" },
  { key: "pending", label: "Pending" },
  { key: "overdue", label: "Overdue" },
  { key: "draft", label: "Draft" },
];

export const KOKONUT_INVOICE_STATUS: Record<
  KokonutInvoiceStatus,
  { label: string; className: string; bg: string }
> = {
  paid: {
    label: "Paid",
    className: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-100 dark:bg-emerald-900/30",
  },
  pending: {
    label: "Pending",
    className: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-100 dark:bg-amber-900/30",
  },
  overdue: {
    label: "Overdue",
    className: "text-red-600 dark:text-red-400",
    bg: "bg-red-100 dark:bg-red-900/30",
  },
  draft: {
    label: "Draft",
    className: "text-zinc-600 dark:text-zinc-400",
    bg: "bg-zinc-100 dark:bg-zinc-800",
  },
};

/* ── Payments ── */
export type KokonutPaymentMethodKind = "card" | "bank" | "wallet";

export interface KokonutPaymentMethod {
  id: string;
  label: string;
  detail: string;
  kind: KokonutPaymentMethodKind;
  isDefault: boolean;
}

export const KOKONUT_PAYMENT_METHODS: KokonutPaymentMethod[] = [
  { id: "pm1", label: "Visa ending 4242", detail: "Corporate card - expires 08/28", kind: "card", isDefault: true },
  { id: "pm2", label: "Amex ending 1005", detail: "Travel card - expires 03/27", kind: "card", isDefault: false },
  { id: "pm3", label: "Mercury Checking", detail: "Bank transfer - account 8821", kind: "bank", isDefault: false },
  { id: "pm4", label: "PayPal Business", detail: "Wallet - billing@kokonut.studio", kind: "wallet", isDefault: false },
];

export type KokonutScheduledPaymentStatus = "scheduled" | "processing" | "completed";

export interface KokonutScheduledPayment {
  id: string;
  recipient: string;
  amount: string;
  date: string;
  method: string;
  reference: string;
  status: KokonutScheduledPaymentStatus;
}

export const KOKONUT_SCHEDULED_PAYMENTS: KokonutScheduledPayment[] = [
  { id: "sp1", recipient: "Northwind Traders", amount: "$18,500.00", date: "Dec 1", method: "Mercury Checking", reference: "INV-2042", status: "scheduled" },
  { id: "sp2", recipient: "Umbrella Group", amount: "$27,400.00", date: "Dec 2", method: "Visa ending 4242", reference: "INV-2045", status: "processing" },
  { id: "sp3", recipient: "Payroll Run", amount: "$64,200.00", date: "Dec 3", method: "Mercury Checking", reference: "PAY-DEC", status: "scheduled" },
  { id: "sp4", recipient: "Vercel Subscription", amount: "$15.99", date: "Dec 4", method: "Visa ending 4242", reference: "SUB-VERCEL", status: "scheduled" },
  { id: "sp5", recipient: "Soylent Foods", amount: "$11,850.00", date: "Nov 28", method: "Amex ending 1005", reference: "INV-2047", status: "completed" },
  { id: "sp6", recipient: "Figma Annual", amount: "$1,440.00", date: "Nov 26", method: "PayPal Business", reference: "SUB-FIGMA", status: "completed" },
];

export const KOKONUT_SCHEDULED_STATUS: Record<
  KokonutScheduledPaymentStatus,
  { label: string; className: string; bg: string }
> = {
  scheduled: {
    label: "Scheduled",
    className: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-100 dark:bg-blue-900/30",
  },
  processing: {
    label: "Processing",
    className: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-100 dark:bg-amber-900/30",
  },
  completed: {
    label: "Completed",
    className: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-100 dark:bg-emerald-900/30",
  },
};

/* ── Members ── */
export type KokonutAccessLevel = "Owner" | "Admin" | "Member" | "Viewer";
export type KokonutMemberStatus = "online" | "away" | "offline";

export interface KokonutMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  team: string;
  email: string;
  access: KokonutAccessLevel;
  status: KokonutMemberStatus;
}

export const KOKONUT_MEMBERS: KokonutMember[] = [
  { id: "m1", name: "Eugene An", initials: "EA", role: "Finance Lead", team: "Finance Ops", email: "eugene.an@kokonut.studio", access: "Owner", status: "online" },
  { id: "m2", name: "Maria Garcia", initials: "MG", role: "Ops Manager", team: "Revenue Team", email: "maria.garcia@kokonut.studio", access: "Admin", status: "online" },
  { id: "m3", name: "Alex Smith", initials: "AS", role: "Compliance Analyst", team: "Compliance", email: "alex.smith@kokonut.studio", access: "Admin", status: "away" },
  { id: "m4", name: "Luna Park", initials: "LP", role: "Procurement Coordinator", team: "Procurement", email: "luna.park@kokonut.studio", access: "Member", status: "online" },
  { id: "m5", name: "John Doe", initials: "JD", role: "Financial Analyst", team: "Finance Ops", email: "john.doe@kokonut.studio", access: "Member", status: "offline" },
  { id: "m6", name: "Priya Raman", initials: "PR", role: "Billing Specialist", team: "Revenue Team", email: "priya.raman@kokonut.studio", access: "Member", status: "online" },
  { id: "m7", name: "Marcus Lee", initials: "ML", role: "AP Clerk", team: "Finance Ops", email: "marcus.lee@kokonut.studio", access: "Viewer", status: "away" },
  { id: "m8", name: "Sofia Rossi", initials: "SR", role: "Vendor Manager", team: "Procurement", email: "sofia.rossi@kokonut.studio", access: "Member", status: "offline" },
];

export const KOKONUT_ACCESS_BADGE: Record<KokonutAccessLevel, string> = {
  Owner: "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900",
  Admin: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Member: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  Viewer: "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400",
};

export const KOKONUT_MEMBER_STATUS: Record<KokonutMemberStatus, { label: string; dot: string }> = {
  online: { label: "Online", dot: "bg-emerald-500" },
  away: { label: "Away", dot: "bg-amber-500" },
  offline: { label: "Offline", dot: "bg-zinc-400 dark:bg-zinc-600" },
};

/* ── Permissions ── */
export const KOKONUT_PERMISSION_ROLES = ["Owner", "Admin", "Member", "Viewer"] as const;
export type KokonutPermissionRole = (typeof KOKONUT_PERMISSION_ROLES)[number];

export interface KokonutPermission {
  id: string;
  label: string;
  description: string;
  defaults: Record<KokonutPermissionRole, boolean>;
}

export const KOKONUT_PERMISSIONS: KokonutPermission[] = [
  {
    id: "view-dashboard",
    label: "View dashboard",
    description: "See balances, recent transactions, and the activity feed.",
    defaults: { Owner: true, Admin: true, Member: true, Viewer: true },
  },
  {
    id: "approve-transfers",
    label: "Approve transfers",
    description: "Release outgoing payments above the review threshold.",
    defaults: { Owner: true, Admin: true, Member: false, Viewer: false },
  },
  {
    id: "manage-invoices",
    label: "Manage invoices",
    description: "Create, edit, and void outgoing invoices.",
    defaults: { Owner: true, Admin: true, Member: true, Viewer: false },
  },
  {
    id: "invite-members",
    label: "Invite members",
    description: "Add new people to the workspace and assign a team.",
    defaults: { Owner: true, Admin: true, Member: false, Viewer: false },
  },
  {
    id: "edit-permissions",
    label: "Edit permissions",
    description: "Change role-based access for the whole workspace.",
    defaults: { Owner: true, Admin: false, Member: false, Viewer: false },
  },
  {
    id: "manage-payment-methods",
    label: "Manage payment methods",
    description: "Add or remove cards, bank accounts, and wallets.",
    defaults: { Owner: true, Admin: false, Member: false, Viewer: false },
  },
  {
    id: "export-reports",
    label: "Export reports",
    description: "Download monthly statements and audit packs.",
    defaults: { Owner: true, Admin: true, Member: true, Viewer: true },
  },
];

/* ── Chat ── */
export interface KokonutConversation {
  id: string;
  name: string;
  initials: string;
  role: string;
  lastMessage: string;
  time: string;
  unread: number;
}

export const KOKONUT_CONVERSATIONS: KokonutConversation[] = [
  { id: "c1", name: "Finance Ops", initials: "FO", role: "Team channel", lastMessage: "Reconciled the Apple Store charge.", time: "2:45 PM", unread: 0 },
  { id: "c2", name: "Maria Garcia", initials: "MG", role: "Revenue Team", lastMessage: "Can you approve the Northwind invoice?", time: "1:12 PM", unread: 2 },
  { id: "c3", name: "Luna Park", initials: "LP", role: "Procurement", lastMessage: "Vendor portal demo is scheduled for Friday.", time: "Yesterday", unread: 0 },
];

export interface KokonutChatMessage {
  id: string;
  conversationId: string;
  author: string;
  direction: KokonutDirection;
  text: string;
  time: string;
}

export const KOKONUT_CHAT_MESSAGES: KokonutChatMessage[] = [
  { id: "cm1", conversationId: "c1", author: "Eugene An", direction: "incoming", text: "Morning all, the November close is on track for Friday.", time: "9:02 AM" },
  { id: "cm2", conversationId: "c1", author: "John Doe", direction: "incoming", text: "Reconciled the Apple Store charge. It was a duplicate, so I refunded it.", time: "9:14 AM" },
  { id: "cm3", conversationId: "c1", author: "You", direction: "outgoing", text: "Perfect. Let us keep the pending subscriptions in the review queue.", time: "9:20 AM" },
  { id: "cm4", conversationId: "c1", author: "Eugene An", direction: "incoming", text: "Reconciled the Apple Store charge.", time: "2:45 PM" },
  { id: "cm5", conversationId: "c2", author: "Maria Garcia", direction: "incoming", text: "Can you approve the Northwind invoice before the payout window closes?", time: "12:58 PM" },
  { id: "cm6", conversationId: "c2", author: "You", direction: "outgoing", text: "Checking the supporting documents now. I will release it today.", time: "1:05 PM" },
  { id: "cm7", conversationId: "c2", author: "Maria Garcia", direction: "incoming", text: "Thank you. I attached the signed statement to INV-2042.", time: "1:12 PM" },
  { id: "cm8", conversationId: "c3", author: "Luna Park", direction: "incoming", text: "Vendor portal demo is scheduled for Friday at 4 PM.", time: "Yesterday, 4:30 PM" },
  { id: "cm9", conversationId: "c3", author: "You", direction: "outgoing", text: "Added it to the meetings list. I will bring the treasury checklist.", time: "Yesterday, 4:38 PM" },
];

/* ── Meetings ── */
export type KokonutMeetingStatus = "upcoming" | "past";
export type KokonutRsvp = "accepted" | "pending" | "declined";

export interface KokonutMeeting {
  id: string;
  title: string;
  agenda: string;
  date: string;
  time: string;
  duration: string;
  host: string;
  location: string;
  attendees: number;
  status: KokonutMeetingStatus;
  rsvp: KokonutRsvp;
}

export const KOKONUT_MEETINGS: KokonutMeeting[] = [
  { id: "mtg1", title: "Weekly finance review", agenda: "Reconcile pending transfers and review the cash flow forecast.", date: "Mon, Dec 1", time: "10:00 AM", duration: "45 min", host: "Eugene An", location: "Google Meet", attendees: 8, status: "upcoming", rsvp: "accepted" },
  { id: "mtg2", title: "Invoice approval sync", agenda: "Walk through overdue invoices and release the Northwind batch.", date: "Tue, Dec 2", time: "2:00 PM", duration: "30 min", host: "Maria Garcia", location: "Zoom", attendees: 5, status: "upcoming", rsvp: "pending" },
  { id: "mtg3", title: "Q1 budget planning", agenda: "Set department budgets and lock the procurement forecast.", date: "Thu, Dec 4", time: "9:30 AM", duration: "60 min", host: "Alex Smith", location: "Boardroom 2", attendees: 11, status: "upcoming", rsvp: "pending" },
  { id: "mtg4", title: "Vendor portal walkthrough", agenda: "Demo onboarding flow and collect treasury feedback.", date: "Fri, Dec 5", time: "4:00 PM", duration: "45 min", host: "Luna Park", location: "Google Meet", attendees: 6, status: "upcoming", rsvp: "declined" },
  { id: "mtg5", title: "November close", agenda: "Signed off the November ledger and archived the audit pack.", date: "Fri, Nov 21", time: "3:00 PM", duration: "50 min", host: "Eugene An", location: "Google Meet", attendees: 9, status: "past", rsvp: "accepted" },
  { id: "mtg6", title: "Payout policy review", agenda: "Updated the double approval threshold for outgoing transfers.", date: "Wed, Nov 19", time: "11:00 AM", duration: "30 min", host: "Alex Smith", location: "Zoom", attendees: 4, status: "past", rsvp: "accepted" },
  { id: "mtg7", title: "Revenue forecast workshop", agenda: "Rebuilt the collection curve for the Q1 forecast.", date: "Mon, Nov 17", time: "1:30 PM", duration: "60 min", host: "Maria Garcia", location: "Boardroom 2", attendees: 7, status: "past", rsvp: "declined" },
];

export const KOKONUT_RSVP_CONFIG: Record<KokonutRsvp, { label: string; className: string; bg: string }> = {
  accepted: {
    label: "Accepted",
    className: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-100 dark:bg-emerald-900/30",
  },
  pending: {
    label: "Awaiting reply",
    className: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-100 dark:bg-amber-900/30",
  },
  declined: {
    label: "Declined",
    className: "text-red-600 dark:text-red-400",
    bg: "bg-red-100 dark:bg-red-900/30",
  },
};

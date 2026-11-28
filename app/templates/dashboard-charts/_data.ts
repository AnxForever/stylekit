import {
  Activity,
  BarChart2,
  DollarSign,
  FileText,
  LayoutDashboard,
  Layers,
  Repeat,
  Settings,
  ShoppingCart,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------

export const DASHBOARD_BASE = "/templates/dashboard-charts";

export type DashboardPageKey = "dashboard" | "analytics" | "reports" | "users" | "settings";

export const DASHBOARD_ROUTES: Record<DashboardPageKey, string> = {
  dashboard: DASHBOARD_BASE,
  analytics: `${DASHBOARD_BASE}/analytics`,
  reports: `${DASHBOARD_BASE}/reports`,
  users: `${DASHBOARD_BASE}/users`,
  settings: `${DASHBOARD_BASE}/settings`,
};

export interface DashboardNavItem {
  key: DashboardPageKey;
  label: string;
  href: string;
  icon: LucideIcon;
}

export const DASHBOARD_NAV: DashboardNavItem[] = [
  { key: "dashboard", label: "Dashboard", href: DASHBOARD_ROUTES.dashboard, icon: LayoutDashboard },
  { key: "analytics", label: "Analytics", href: DASHBOARD_ROUTES.analytics, icon: BarChart2 },
  { key: "reports", label: "Reports", href: DASHBOARD_ROUTES.reports, icon: FileText },
  { key: "users", label: "Users", href: DASHBOARD_ROUTES.users, icon: Users },
  { key: "settings", label: "Settings", href: DASHBOARD_ROUTES.settings, icon: Settings },
];

export const DASHBOARD_META: Record<DashboardPageKey, { title: string; subtitle: string }> = {
  dashboard: { title: "Dashboard", subtitle: "All channels overview" },
  analytics: { title: "Analytics", subtitle: "Traffic, conversion, and audience breakdown" },
  reports: { title: "Reports", subtitle: "Scheduled and on-demand exports" },
  users: { title: "Users", subtitle: "Contributor directory and activity" },
  settings: { title: "Settings", subtitle: "Workspace preferences" },
};

export const ADMIN_USER = {
  name: "Admin User",
  email: "admin@insight.io",
  initial: "A",
  href: DASHBOARD_ROUTES.settings,
};

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  href: string;
}

export const NOTIFICATIONS: NotificationItem[] = [
  {
    id: "ntf-revenue",
    title: "Revenue target reached",
    detail: "The 30-day target passed its threshold this morning.",
    href: DASHBOARD_ROUTES.analytics,
  },
  {
    id: "ntf-report",
    title: "Weekly report ready",
    detail: "Revenue summary for the last 7 days is available.",
    href: DASHBOARD_ROUTES.reports,
  },
  {
    id: "ntf-users",
    title: "Two contributors pending",
    detail: "New contributors are waiting for access approval.",
    href: DASHBOARD_ROUTES.users,
  },
];

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type DateRange = "7d" | "30d" | "90d" | "1y";
export type SortDir = "asc" | "desc";

export const DATE_RANGES: DateRange[] = ["7d", "30d", "90d", "1y"];

export const DATE_RANGE_LABELS: Record<DateRange, string> = {
  "7d": "Last 7 days",
  "30d": "Last 30 days",
  "90d": "Last 90 days",
  "1y": "Last 12 months",
};

export interface StatCard {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: LucideIcon;
}

export interface BarDatum {
  label: string;
  value: number;
}

export interface LineDatum {
  label: string;
  value: number;
}

export interface TableRow {
  id: string;
  user: string;
  region: string;
  revenue: number;
  sessions: number;
  conversion: number;
  status: "Active" | "Inactive" | "Pending";
}

// ---------------------------------------------------------------------------
// Data by dateRange
// ---------------------------------------------------------------------------

export const statsByRange: Record<DateRange, StatCard[]> = {
  "7d": [
    { label: "Total Revenue", value: "¥24K", change: "+4.2%", positive: true, icon: DollarSign },
    { label: "Active Users", value: "1,847", change: "+2.1%", positive: true, icon: Users },
    { label: "Conversion Rate", value: "3.2%", change: "-0.3%", positive: false, icon: TrendingUp },
    { label: "Avg. Session", value: "4m 12s", change: "+0.5%", positive: true, icon: BarChart2 },
  ],
  "30d": [
    { label: "Total Revenue", value: "¥98K", change: "+11.4%", positive: true, icon: DollarSign },
    { label: "Active Users", value: "8,234", change: "+7.8%", positive: true, icon: Users },
    { label: "Conversion Rate", value: "3.8%", change: "+0.4%", positive: true, icon: TrendingUp },
    { label: "Avg. Session", value: "4m 38s", change: "+1.2%", positive: true, icon: BarChart2 },
  ],
  "90d": [
    { label: "Total Revenue", value: "¥284K", change: "+18.7%", positive: true, icon: DollarSign },
    { label: "Active Users", value: "24,100", change: "+14.3%", positive: true, icon: Users },
    { label: "Conversion Rate", value: "4.1%", change: "+0.7%", positive: true, icon: TrendingUp },
    { label: "Avg. Session", value: "5m 02s", change: "+3.4%", positive: true, icon: BarChart2 },
  ],
  "1y": [
    { label: "Total Revenue", value: "¥1.2M", change: "+32.1%", positive: true, icon: DollarSign },
    { label: "Active Users", value: "98,500", change: "+28.6%", positive: true, icon: Users },
    { label: "Conversion Rate", value: "4.5%", change: "+1.1%", positive: true, icon: TrendingUp },
    { label: "Avg. Session", value: "5m 47s", change: "+8.9%", positive: true, icon: BarChart2 },
  ],
};

export const barDataByRange: Record<DateRange, BarDatum[]> = {
  "7d": [
    { label: "Mon", value: 38 },
    { label: "Tue", value: 52 },
    { label: "Wed", value: 45 },
    { label: "Thu", value: 60 },
    { label: "Fri", value: 72 },
    { label: "Sat", value: 55 },
    { label: "Sun", value: 41 },
    { label: "", value: 0 },
    { label: "", value: 0 },
    { label: "", value: 0 },
    { label: "", value: 0 },
    { label: "", value: 0 },
  ],
  "30d": [
    { label: "W1", value: 42 },
    { label: "W2", value: 58 },
    { label: "W3", value: 51 },
    { label: "W4", value: 67 },
    { label: "W5", value: 74 },
    { label: "W6", value: 63 },
    { label: "W7", value: 55 },
    { label: "W8", value: 70 },
    { label: "W9", value: 79 },
    { label: "W10", value: 68 },
    { label: "W11", value: 82 },
    { label: "W12", value: 88 },
  ],
  "90d": [
    { label: "Jan", value: 32 },
    { label: "Feb", value: 45 },
    { label: "Mar", value: 38 },
    { label: "Apr", value: 52 },
    { label: "May", value: 48 },
    { label: "Jun", value: 62 },
    { label: "Jul", value: 55 },
    { label: "Aug", value: 71 },
    { label: "Sep", value: 68 },
    { label: "Oct", value: 75 },
    { label: "Nov", value: 69 },
    { label: "Dec", value: 82 },
  ],
  "1y": [
    { label: "Q1'23", value: 28 },
    { label: "Q2'23", value: 41 },
    { label: "Q3'23", value: 37 },
    { label: "Q4'23", value: 56 },
    { label: "Q1'24", value: 49 },
    { label: "Q2'24", value: 65 },
    { label: "Q3'24", value: 72 },
    { label: "Q4'24", value: 84 },
    { label: "Q1'25", value: 78 },
    { label: "Q2'25", value: 88 },
    { label: "Q3'25", value: 93 },
    { label: "Q4'25", value: 100 },
  ],
};

export const lineDataByRange: Record<DateRange, LineDatum[]> = {
  "7d": [
    { label: "Mon", value: 40 },
    { label: "Tue", value: 55 },
    { label: "Wed", value: 48 },
    { label: "Thu", value: 62 },
    { label: "Fri", value: 70 },
    { label: "Sat", value: 58 },
    { label: "Sun", value: 45 },
  ],
  "30d": [
    { label: "Wk1", value: 35 },
    { label: "Wk2", value: 50 },
    { label: "Wk3", value: 44 },
    { label: "Wk4", value: 60 },
    { label: "Wk5", value: 68 },
    { label: "Wk6", value: 57 },
    { label: "Wk7", value: 72 },
  ],
  "90d": [
    { label: "Jan", value: 30 },
    { label: "Feb", value: 42 },
    { label: "Mar", value: 36 },
    { label: "Apr", value: 50 },
    { label: "May", value: 46 },
    { label: "Jun", value: 60 },
    { label: "Jul", value: 53 },
  ],
  "1y": [
    { label: "Q1", value: 25 },
    { label: "Q2", value: 48 },
    { label: "Q3", value: 62 },
    { label: "Q4", value: 78 },
    { label: "Q5", value: 70 },
    { label: "Q6", value: 85 },
    { label: "Q7", value: 92 },
  ],
};

export const TABLE_ROWS: TableRow[] = [
  { id: "USR-001", user: "Alex Chen", region: "Asia Pacific", revenue: 42800, sessions: 384, conversion: 4.8, status: "Active" },
  { id: "USR-002", user: "Lisa Wang", region: "North America", revenue: 38200, sessions: 312, conversion: 3.9, status: "Active" },
  { id: "USR-003", user: "Mark Kim", region: "Europe", revenue: 29700, sessions: 276, conversion: 3.2, status: "Pending" },
  { id: "USR-004", user: "Sarah Liu", region: "South America", revenue: 18400, sessions: 198, conversion: 2.7, status: "Inactive" },
  { id: "USR-005", user: "David Zhang", region: "Asia Pacific", revenue: 55100, sessions: 441, conversion: 5.1, status: "Active" },
  { id: "USR-006", user: "Emma Park", region: "Europe", revenue: 33600, sessions: 290, conversion: 4.1, status: "Active" },
  { id: "USR-007", user: "James Wu", region: "North America", revenue: 47300, sessions: 360, conversion: 4.5, status: "Pending" },
];

// ---------------------------------------------------------------------------
// Analytics page data
// ---------------------------------------------------------------------------

export const analyticsStatsByRange: Record<DateRange, StatCard[]> = {
  "7d": [
    { label: "Sessions", value: "18.4K", change: "+5.6%", positive: true, icon: Activity },
    { label: "Avg. Order Value", value: "¥412", change: "+2.8%", positive: true, icon: ShoppingCart },
    { label: "Returning Users", value: "2,940", change: "+3.4%", positive: true, icon: Repeat },
    { label: "Pages / Session", value: "3.6", change: "+0.9%", positive: true, icon: Layers },
  ],
  "30d": [
    { label: "Sessions", value: "82.1K", change: "+8.2%", positive: true, icon: Activity },
    { label: "Avg. Order Value", value: "¥438", change: "+4.1%", positive: true, icon: ShoppingCart },
    { label: "Returning Users", value: "12,680", change: "+6.5%", positive: true, icon: Repeat },
    { label: "Pages / Session", value: "3.9", change: "+1.2%", positive: true, icon: Layers },
  ],
  "90d": [
    { label: "Sessions", value: "241K", change: "+12.4%", positive: true, icon: Activity },
    { label: "Avg. Order Value", value: "¥461", change: "+7.3%", positive: true, icon: ShoppingCart },
    { label: "Returning Users", value: "38,420", change: "+11.8%", positive: true, icon: Repeat },
    { label: "Pages / Session", value: "4.1", change: "+2.0%", positive: true, icon: Layers },
  ],
  "1y": [
    { label: "Sessions", value: "1.02M", change: "+24.6%", positive: true, icon: Activity },
    { label: "Avg. Order Value", value: "¥487", change: "+12.9%", positive: true, icon: ShoppingCart },
    { label: "Returning Users", value: "164,800", change: "+19.4%", positive: true, icon: Repeat },
    { label: "Pages / Session", value: "4.4", change: "+3.1%", positive: true, icon: Layers },
  ],
};

export const sessionDataByRange: Record<DateRange, BarDatum[]> = {
  "7d": [
    { label: "Mon", value: 2100 },
    { label: "Tue", value: 2400 },
    { label: "Wed", value: 1980 },
    { label: "Thu", value: 2620 },
    { label: "Fri", value: 3100 },
    { label: "Sat", value: 2860 },
    { label: "Sun", value: 2340 },
  ],
  "30d": [
    { label: "W1", value: 5960 },
    { label: "W2", value: 6420 },
    { label: "W3", value: 6180 },
    { label: "W4", value: 7040 },
    { label: "W5", value: 7480 },
    { label: "W6", value: 6820 },
    { label: "W7", value: 7150 },
    { label: "W8", value: 7640 },
    { label: "W9", value: 7210 },
    { label: "W10", value: 8060 },
    { label: "W11", value: 8320 },
    { label: "W12", value: 8480 },
  ],
  "90d": [
    { label: "Jan", value: 16800 },
    { label: "Feb", value: 17400 },
    { label: "Mar", value: 18100 },
    { label: "Apr", value: 19200 },
    { label: "May", value: 19800 },
    { label: "Jun", value: 20400 },
    { label: "Jul", value: 21200 },
    { label: "Aug", value: 22100 },
    { label: "Sep", value: 22600 },
    { label: "Oct", value: 23200 },
    { label: "Nov", value: 24000 },
    { label: "Dec", value: 24800 },
  ],
  "1y": [
    { label: "Jan", value: 62000 },
    { label: "Feb", value: 68000 },
    { label: "Mar", value: 71500 },
    { label: "Apr", value: 76000 },
    { label: "May", value: 74200 },
    { label: "Jun", value: 81000 },
    { label: "Jul", value: 84500 },
    { label: "Aug", value: 89200 },
    { label: "Sep", value: 86400 },
    { label: "Oct", value: 92500 },
    { label: "Nov", value: 96800 },
    { label: "Dec", value: 102400 },
  ],
};

export const conversionDataByRange: Record<DateRange, LineDatum[]> = {
  "7d": [
    { label: "Mon", value: 3.1 },
    { label: "Tue", value: 3.4 },
    { label: "Wed", value: 3.2 },
    { label: "Thu", value: 3.8 },
    { label: "Fri", value: 4.0 },
    { label: "Sat", value: 3.6 },
    { label: "Sun", value: 3.5 },
  ],
  "30d": [
    { label: "Wk1", value: 2.9 },
    { label: "Wk2", value: 3.3 },
    { label: "Wk3", value: 3.1 },
    { label: "Wk4", value: 3.7 },
    { label: "Wk5", value: 3.9 },
    { label: "Wk6", value: 3.6 },
    { label: "Wk7", value: 4.0 },
  ],
  "90d": [
    { label: "Mar", value: 3.2 },
    { label: "Apr", value: 3.5 },
    { label: "May", value: 3.4 },
    { label: "Jun", value: 3.8 },
    { label: "Jul", value: 3.9 },
    { label: "Aug", value: 4.0 },
    { label: "Sep", value: 4.1 },
  ],
  "1y": [
    { label: "Q1", value: 2.8 },
    { label: "Q2", value: 3.4 },
    { label: "Q3", value: 3.6 },
    { label: "Q4", value: 3.9 },
    { label: "Q5", value: 4.0 },
    { label: "Q6", value: 4.2 },
    { label: "Q7", value: 4.5 },
  ],
};

export interface ChannelDatum {
  name: string;
  share: number;
  change: string;
  positive: boolean;
}

export const ANALYTICS_CHANNELS: ChannelDatum[] = [
  { name: "Organic Search", share: 42, change: "+8.4%", positive: true },
  { name: "Direct", share: 24, change: "+3.1%", positive: true },
  { name: "Social", share: 17, change: "-1.2%", positive: false },
  { name: "Referral", share: 11, change: "+2.6%", positive: true },
  { name: "Email", share: 6, change: "+0.9%", positive: true },
];

export interface FunnelStep {
  step: string;
  rate: number;
}

export const ANALYTICS_FUNNEL: FunnelStep[] = [
  { step: "Visits", rate: 100 },
  { step: "Product views", rate: 45.6 },
  { step: "Add to cart", rate: 13.8 },
  { step: "Checkout", rate: 6.4 },
  { step: "Purchase", rate: 3.8 },
];

export interface ShareDatum {
  label: string;
  share: number;
  color: string;
}

export const ANALYTICS_DEVICES: ShareDatum[] = [
  { label: "Desktop", share: 58, color: "#2563eb" },
  { label: "Mobile", share: 34, color: "#7c3aed" },
  { label: "Tablet", share: 8, color: "#10b981" },
];

export const ANALYTICS_REGIONS: Array<{ label: string; share: number }> = [
  { label: "Asia Pacific", share: 42 },
  { label: "North America", share: 28 },
  { label: "Europe", share: 19 },
  { label: "South America", share: 7 },
  { label: "Other", share: 4 },
];

export const ANALYTICS_HOURS: Array<{ hour: string; value: number }> = [
  { hour: "00", value: 18 },
  { hour: "01", value: 12 },
  { hour: "02", value: 9 },
  { hour: "03", value: 7 },
  { hour: "04", value: 8 },
  { hour: "05", value: 14 },
  { hour: "06", value: 26 },
  { hour: "07", value: 41 },
  { hour: "08", value: 58 },
  { hour: "09", value: 72 },
  { hour: "10", value: 81 },
  { hour: "11", value: 76 },
  { hour: "12", value: 64 },
  { hour: "13", value: 69 },
  { hour: "14", value: 85 },
  { hour: "15", value: 92 },
  { hour: "16", value: 88 },
  { hour: "17", value: 74 },
  { hour: "18", value: 61 },
  { hour: "19", value: 57 },
  { hour: "20", value: 48 },
  { hour: "21", value: 39 },
  { hour: "22", value: 28 },
  { hour: "23", value: 21 },
];

// ---------------------------------------------------------------------------
// Reports page data
// ---------------------------------------------------------------------------

export type ReportFormat = "CSV" | "PDF" | "XLSX";

export interface ReportEntry {
  id: string;
  title: string;
  description: string;
  format: ReportFormat;
  range: DateRange;
  size: string;
  updated: string;
}

export const REPORTS: ReportEntry[] = [
  {
    id: "RPT-101",
    title: "Revenue summary",
    description: "Gross revenue, refunds, and net totals grouped by region.",
    format: "PDF",
    range: "7d",
    size: "1.8 MB",
    updated: "Updated 2 hours ago",
  },
  {
    id: "RPT-102",
    title: "Weekly user growth",
    description: "New, returning, and churned accounts for the current week.",
    format: "CSV",
    range: "7d",
    size: "420 KB",
    updated: "Updated today",
  },
  {
    id: "RPT-103",
    title: "Conversion funnel",
    description: "Step-by-step drop-off from visit to completed purchase.",
    format: "PDF",
    range: "30d",
    size: "2.4 MB",
    updated: "Updated yesterday",
  },
  {
    id: "RPT-104",
    title: "Channel attribution",
    description: "Sessions and revenue attributed to each acquisition channel.",
    format: "XLSX",
    range: "30d",
    size: "860 KB",
    updated: "Updated yesterday",
  },
  {
    id: "RPT-105",
    title: "Contributor leaderboard",
    description: "Revenue, sessions, and conversion for every contributor.",
    format: "XLSX",
    range: "90d",
    size: "1.1 MB",
    updated: "Updated 3 days ago",
  },
  {
    id: "RPT-106",
    title: "Session quality audit",
    description: "Bounce rate, pages per session, and time on page by cohort.",
    format: "CSV",
    range: "90d",
    size: "640 KB",
    updated: "Updated 4 days ago",
  },
  {
    id: "RPT-107",
    title: "Annual revenue review",
    description: "Twelve months of revenue with year-over-year comparisons.",
    format: "PDF",
    range: "1y",
    size: "5.2 MB",
    updated: "Updated last week",
  },
  {
    id: "RPT-108",
    title: "Retention cohorts",
    description: "Monthly cohorts and returning-user share across the year.",
    format: "CSV",
    range: "1y",
    size: "980 KB",
    updated: "Updated last week",
  },
];

export type ReportRangeFilter = "all" | DateRange;

export const REPORT_RANGE_FILTERS: ReportRangeFilter[] = ["all", "7d", "30d", "90d", "1y"];

export const REPORT_RANGE_FILTER_LABELS: Record<ReportRangeFilter, string> = {
  all: "All ranges",
  "7d": "7 days",
  "30d": "30 days",
  "90d": "90 days",
  "1y": "12 months",
};

// ---------------------------------------------------------------------------
// Settings page data
// ---------------------------------------------------------------------------

export type Currency = "CNY" | "USD" | "EUR";
export type ThemeChoice = "Dark" | "Dim" | "System";
export type DensityChoice = "Comfortable" | "Compact";
export type TimezoneChoice = "UTC+8" | "UTC+0" | "UTC-5";

export interface DashboardPreferences {
  name: string;
  email: string;
  workspace: string;
  currency: Currency;
  theme: ThemeChoice;
  density: DensityChoice;
  timezone: TimezoneChoice;
  emailDigest: boolean;
  anomalyAlerts: boolean;
  productUpdates: boolean;
}

export const DEFAULT_PREFERENCES: DashboardPreferences = {
  name: "Admin User",
  email: "admin@insight.io",
  workspace: "Insight Studio",
  currency: "CNY",
  theme: "Dark",
  density: "Comfortable",
  timezone: "UTC+8",
  emailDigest: true,
  anomalyAlerts: true,
  productUpdates: false,
};

export const CURRENCY_OPTIONS: Currency[] = ["CNY", "USD", "EUR"];
export const THEME_OPTIONS: ThemeChoice[] = ["Dark", "Dim", "System"];
export const DENSITY_OPTIONS: DensityChoice[] = ["Comfortable", "Compact"];
export const TIMEZONE_OPTIONS: TimezoneChoice[] = ["UTC+8", "UTC+0", "UTC-5"];

export const PREFERENCE_TOGGLES: Array<{
  key: "emailDigest" | "anomalyAlerts" | "productUpdates";
  label: string;
  description: string;
}> = [
  {
    key: "emailDigest",
    label: "Weekly email digest",
    description: "Receive a summary of revenue and traffic every Monday.",
  },
  {
    key: "anomalyAlerts",
    label: "Anomaly alerts",
    description: "Notify me when a metric moves outside its expected range.",
  },
  {
    key: "productUpdates",
    label: "Product updates",
    description: "Occasional notes about new dashboard features.",
  },
];

import {
  BarChart3,
  ClipboardList,
  Database,
  FileType,
  Folder,
  HelpCircle,
  LayoutDashboard,
  ListChecks,
  Search,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";

/* ── Routes ── */
export type AnalyticsRouteKey =
  | "dashboard"
  | "lifecycle"
  | "analytics"
  | "projects"
  | "team"
  | "data-library"
  | "reports"
  | "word-assistant"
  | "settings"
  | "get-help"
  | "search";

export interface AnalyticsNavItem {
  key: AnalyticsRouteKey;
  label: string;
  href: string;
  icon: LucideIcon;
}

export const ANALYTICS_ROUTES = {
  dashboard: "/templates/shadcn-analytics",
  lifecycle: "/templates/shadcn-analytics/lifecycle",
  analytics: "/templates/shadcn-analytics/analytics",
  projects: "/templates/shadcn-analytics/projects",
  team: "/templates/shadcn-analytics/team",
  "data-library": "/templates/shadcn-analytics/data-library",
  reports: "/templates/shadcn-analytics/reports",
  "word-assistant": "/templates/shadcn-analytics/word-assistant",
  settings: "/templates/shadcn-analytics/settings",
  "get-help": "/templates/shadcn-analytics/get-help",
  search: "/templates/shadcn-analytics/search",
} as const;

export const PAGE_TITLES: Record<AnalyticsRouteKey, string> = {
  dashboard: "Dashboard",
  lifecycle: "Lifecycle",
  analytics: "Analytics",
  projects: "Projects",
  team: "Team",
  "data-library": "Data Library",
  reports: "Reports",
  "word-assistant": "Word Assistant",
  settings: "Settings",
  "get-help": "Get Help",
  search: "Search",
};

export const PAGE_SUMMARIES: Record<AnalyticsRouteKey, string> = {
  dashboard: "Overview of performance metrics, charts, and recent document execution.",
  lifecycle: "Track process states and status transitions across workflow stages.",
  analytics: "Inspect trends, segments, and comparative performance over time.",
  projects: "Review project-level budget, status, and execution insights.",
  team: "Manage team output, owner responsibility, and review cadence.",
  "data-library": "Browse structured datasets and source collections.",
  reports: "Access generated reports and downloadable analytics snapshots.",
  "word-assistant": "Manage writing assistant assets and generated drafts.",
  settings: "Configure workspace preferences and dashboard behavior.",
  "get-help": "Open support guidance, troubleshooting, and documentation.",
  search: "Find modules, reports, and records quickly.",
};

/* ── Sidebar Data ── */
export const ANALYTICS_SITE = {
  name: "Acme Inc.",
  user: {
    name: "shadcn",
    email: "m@example.com",
    initials: "SC",
  },
} as const;

export const navMain: AnalyticsNavItem[] = [
  { key: "dashboard", label: "Dashboard", href: ANALYTICS_ROUTES.dashboard, icon: LayoutDashboard },
  { key: "lifecycle", label: "Lifecycle", href: ANALYTICS_ROUTES.lifecycle, icon: ListChecks },
  { key: "analytics", label: "Analytics", href: ANALYTICS_ROUTES.analytics, icon: BarChart3 },
  { key: "projects", label: "Projects", href: ANALYTICS_ROUTES.projects, icon: Folder },
  { key: "team", label: "Team", href: ANALYTICS_ROUTES.team, icon: Users },
];

export const navDocuments: AnalyticsNavItem[] = [
  { key: "data-library", label: "Data Library", href: ANALYTICS_ROUTES["data-library"], icon: Database },
  { key: "reports", label: "Reports", href: ANALYTICS_ROUTES.reports, icon: ClipboardList },
  { key: "word-assistant", label: "Word Assistant", href: ANALYTICS_ROUTES["word-assistant"], icon: FileType },
];

export const navSecondary: AnalyticsNavItem[] = [
  { key: "settings", label: "Settings", href: ANALYTICS_ROUTES.settings, icon: Settings },
  { key: "get-help", label: "Get Help", href: ANALYTICS_ROUTES["get-help"], icon: HelpCircle },
  { key: "search", label: "Search", href: ANALYTICS_ROUTES.search, icon: Search },
];

/* ── Stats Cards Data ── */
export interface StatCard {
  label: string;
  value: string;
  badge: string;
  trend: "up" | "down";
  footer: string;
  detail: string;
}

export const statCards: StatCard[] = [
  { label: "Total Revenue", value: "$1,250.00", badge: "+12.5%", trend: "up", footer: "Trending up this month", detail: "Visitors for the last 6 months" },
  { label: "New Customers", value: "1,234", badge: "-20%", trend: "down", footer: "Down 20% this period", detail: "Acquisition needs attention" },
  { label: "Active Accounts", value: "45,678", badge: "+12.5%", trend: "up", footer: "Strong user retention", detail: "Engagement exceed targets" },
  { label: "Growth Rate", value: "4.5%", badge: "+4.5%", trend: "up", footer: "Steady performance increase", detail: "Meets growth projections" },
];

/* ── Chart Data ── */
export interface TrafficPoint {
  date: string;
  desktop: number;
  mobile: number;
}

export const chartData: TrafficPoint[] = [
  { date: "2024-04-01", desktop: 222, mobile: 150 },
  { date: "2024-04-05", desktop: 373, mobile: 290 },
  { date: "2024-04-10", desktop: 261, mobile: 190 },
  { date: "2024-04-15", desktop: 120, mobile: 170 },
  { date: "2024-04-20", desktop: 89, mobile: 150 },
  { date: "2024-04-25", desktop: 215, mobile: 250 },
  { date: "2024-04-30", desktop: 454, mobile: 380 },
  { date: "2024-05-05", desktop: 481, mobile: 390 },
  { date: "2024-05-10", desktop: 293, mobile: 330 },
  { date: "2024-05-15", desktop: 473, mobile: 380 },
  { date: "2024-05-20", desktop: 177, mobile: 230 },
  { date: "2024-05-25", desktop: 201, mobile: 250 },
  { date: "2024-05-31", desktop: 178, mobile: 230 },
  { date: "2024-06-05", desktop: 88, mobile: 140 },
  { date: "2024-06-10", desktop: 155, mobile: 200 },
  { date: "2024-06-15", desktop: 307, mobile: 350 },
  { date: "2024-06-20", desktop: 408, mobile: 450 },
  { date: "2024-06-25", desktop: 141, mobile: 190 },
  { date: "2024-06-30", desktop: 446, mobile: 400 },
];

export type TimeRange = "90d" | "30d" | "7d";

export const TIME_RANGES: Array<{ value: TimeRange; label: string }> = [
  { value: "90d", label: "3 months" },
  { value: "30d", label: "30 days" },
  { value: "7d", label: "7 days" },
];

/* ── Table Data ── */
export interface DocumentRow {
  id: number;
  header: string;
  type: string;
  status: "Done" | "In Progress";
  target: string;
  limit: string;
  reviewer: string;
}

export const tableData: DocumentRow[] = [
  { id: 1, header: "Header Design", type: "Table of Contents", status: "Done", target: "$45.00", limit: "$100.00", reviewer: "Eddie Lake" },
  { id: 2, header: "Introduction", type: "Executive Summary", status: "In Progress", target: "$150.00", limit: "$200.00", reviewer: "Jamik Tashpulatov" },
  { id: 3, header: "Methodology", type: "Technical Approach", status: "Done", target: "$75.00", limit: "$150.00", reviewer: "Eddie Lake" },
  { id: 4, header: "Results", type: "Data Analysis", status: "Done", target: "$200.00", limit: "$300.00", reviewer: "Jamik Tashpulatov" },
  { id: 5, header: "Conclusion", type: "Summary", status: "In Progress", target: "$50.00", limit: "$100.00", reviewer: "Eddie Lake" },
  { id: 6, header: "Appendix A", type: "Reference", status: "Done", target: "$25.00", limit: "$50.00", reviewer: "Jamik Tashpulatov" },
  { id: 7, header: "Appendix B", type: "Supplementary", status: "In Progress", target: "$30.00", limit: "$75.00", reviewer: "Eddie Lake" },
  { id: 8, header: "Bibliography", type: "Reference", status: "Done", target: "$15.00", limit: "$40.00", reviewer: "Jamik Tashpulatov" },
];

/* ── Lifecycle Data ── */
export type LifecycleStageName = "Draft" | "Review" | "Approved" | "Archived";

export interface LifecycleStage {
  stage: LifecycleStageName;
  count: number;
  description: string;
}

export const lifecycleStages: LifecycleStage[] = [
  { stage: "Draft", count: 18, description: "Authors are still collecting inputs and shaping the narrative." },
  { stage: "Review", count: 11, description: "Owners and reviewers are reconciling numbers and copy." },
  { stage: "Approved", count: 26, description: "Signed off and ready to publish or share with stakeholders." },
  { stage: "Archived", count: 9, description: "Superseded documents kept for reference and audit history." },
];

export interface LifecycleDocument {
  id: number;
  header: string;
  type: string;
  stage: LifecycleStageName;
  owner: string;
  workflow: string;
  updated: string;
}

export const lifecycleDocuments: LifecycleDocument[] = [
  { id: 1, header: "Header Design", type: "Table of Contents", stage: "Approved", owner: "Eddie Lake", workflow: "Quarterly report", updated: "2 hours ago" },
  { id: 2, header: "Introduction", type: "Executive Summary", stage: "Draft", owner: "Jamik Tashpulatov", workflow: "Quarterly report", updated: "26 minutes ago" },
  { id: 3, header: "Methodology", type: "Technical Approach", stage: "Approved", owner: "Marcus Webb", workflow: "Data quality audit", updated: "Yesterday" },
  { id: 4, header: "Results", type: "Data Analysis", stage: "Approved", owner: "Priya Raman", workflow: "Retention deep dive", updated: "4 hours ago" },
  { id: 5, header: "Conclusion", type: "Summary", stage: "Review", owner: "Eddie Lake", workflow: "Quarterly report", updated: "1 hour ago" },
  { id: 6, header: "Appendix A", type: "Reference", stage: "Archived", owner: "Nadia Chen", workflow: "Board narrative", updated: "3 weeks ago" },
  { id: 7, header: "Appendix B", type: "Supplementary", stage: "Draft", owner: "Sofia Alvarez", workflow: "Lifecycle automation", updated: "3 days ago" },
  { id: 8, header: "Bibliography", type: "Reference", stage: "Archived", owner: "Jamik Tashpulatov", workflow: "Board narrative", updated: "5 weeks ago" },
  { id: 9, header: "Forecast Model Notes", type: "Technical Approach", stage: "Review", owner: "Marcus Webb", workflow: "Retention deep dive", updated: "50 minutes ago" },
  { id: 10, header: "Churn Cohort Review", type: "Data Analysis", stage: "Review", owner: "Priya Raman", workflow: "Retention deep dive", updated: "2 hours ago" },
  { id: 11, header: "Pricing Memo", type: "Executive Summary", stage: "Draft", owner: "Priya Raman", workflow: "Pricing experiment", updated: "18 minutes ago" },
  { id: 12, header: "Onboarding Guide", type: "Supplementary", stage: "Draft", owner: "Sofia Alvarez", workflow: "Lifecycle automation", updated: "Yesterday" },
];

/* ── Projects Data ── */
export type ProjectStatus = "On track" | "At risk" | "In review" | "Complete";

export interface ProjectRow {
  id: number;
  name: string;
  owner: string;
  status: ProjectStatus;
  progress: number;
  budget: number;
  spent: number;
  documents: number[];
  due: string;
  summary: string;
}

export const projectRows: ProjectRow[] = [
  {
    id: 1,
    name: "Q2 Growth Report",
    owner: "Eddie Lake",
    status: "On track",
    progress: 72,
    budget: 12000,
    spent: 8400,
    documents: [1, 2, 5],
    due: "Jul 12",
    summary: "Quarterly revenue, acquisition, and retention narrative for the leadership review.",
  },
  {
    id: 2,
    name: "Retention Deep Dive",
    owner: "Jamik Tashpulatov",
    status: "At risk",
    progress: 48,
    budget: 9000,
    spent: 6200,
    documents: [4, 9, 10],
    due: "Jul 05",
    summary: "Cohort curves and churn drivers, with a revised forecast model for the second half.",
  },
  {
    id: 3,
    name: "Pricing Experiment",
    owner: "Priya Raman",
    status: "In review",
    progress: 86,
    budget: 15000,
    spent: 13100,
    documents: [6, 7, 11],
    due: "Jun 28",
    summary: "Two-tier packaging test with a memo on expected revenue lift and rollout risk.",
  },
  {
    id: 4,
    name: "Data Quality Audit",
    owner: "Marcus Webb",
    status: "On track",
    progress: 64,
    budget: 6000,
    spent: 3100,
    documents: [3, 8],
    due: "Jul 19",
    summary: "Source-by-source validation of the warehouse tables behind every dashboard metric.",
  },
  {
    id: 5,
    name: "Lifecycle Automation",
    owner: "Sofia Alvarez",
    status: "Complete",
    progress: 100,
    budget: 4500,
    spent: 4380,
    documents: [12],
    due: "Jun 14",
    summary: "Stage transitions, reviewer reminders, and archive rules now run without manual steps.",
  },
  {
    id: 6,
    name: "Board Narrative",
    owner: "Eddie Lake",
    status: "On track",
    progress: 35,
    budget: 8000,
    spent: 2400,
    documents: [2, 5, 8],
    due: "Aug 02",
    summary: "Condensed board update that reuses the growth, retention, and pricing findings.",
  },
];

/* ── Team Data ── */
export interface TeamMember {
  id: number;
  name: string;
  role: string;
  focus: string;
  workload: number;
  reviews: string;
  status: "Available" | "Focused" | "At capacity";
  documents: number;
}

export const teamMembers: TeamMember[] = [
  { id: 1, name: "Eddie Lake", role: "Lead analyst", focus: "Growth reporting", workload: 82, reviews: "Weekly, Tuesday", status: "Focused", documents: 14 },
  { id: 2, name: "Jamik Tashpulatov", role: "Senior researcher", focus: "Retention studies", workload: 96, reviews: "Weekly, Monday", status: "At capacity", documents: 11 },
  { id: 3, name: "Priya Raman", role: "Product analyst", focus: "Pricing and packaging", workload: 58, reviews: "Biweekly, Thursday", status: "Available", documents: 9 },
  { id: 4, name: "Marcus Webb", role: "Data engineer", focus: "Warehouse quality", workload: 74, reviews: "Weekly, Wednesday", status: "Focused", documents: 7 },
  { id: 5, name: "Sofia Alvarez", role: "Workflow designer", focus: "Lifecycle automation", workload: 41, reviews: "Biweekly, Friday", status: "Available", documents: 5 },
  { id: 6, name: "Nadia Chen", role: "Editorial lead", focus: "Board and support copy", workload: 67, reviews: "Weekly, Tuesday", status: "Focused", documents: 8 },
];

/* ── Data Library ── */
export type DatasetFormat = "Postgres" | "CSV" | "Events" | "API" | "JSON";

export interface LibraryDataset {
  id: number;
  name: string;
  source: string;
  rows: number;
  freshness: string;
  owner: string;
  format: DatasetFormat;
  description: string;
  tags: string[];
}

export const libraryDatasets: LibraryDataset[] = [
  { id: 1, name: "Sessions daily", source: "Warehouse / web", rows: 2840000, freshness: "2 hours ago", owner: "Eddie Lake", format: "Postgres", description: "One row per session with source, device, and duration attributes.", tags: ["traffic", "acquisition"] },
  { id: 2, name: "Accounts snapshot", source: "CRM export", rows: 45678, freshness: "Today, 06:00", owner: "Priya Raman", format: "CSV", description: "Current account tier, owner, and lifecycle stage for every customer.", tags: ["accounts", "crm"] },
  { id: 3, name: "Revenue ledger", source: "Billing system", rows: 128400, freshness: "1 hour ago", owner: "Marcus Webb", format: "Postgres", description: "Recognized and deferred revenue entries reconciled to invoices.", tags: ["finance", "revenue"] },
  { id: 4, name: "Campaign events", source: "Marketing pipeline", rows: 892000, freshness: "35 minutes ago", owner: "Sofia Alvarez", format: "Events", description: "Impressions, clicks, and conversions joined to campaign identifiers.", tags: ["marketing", "events"] },
  { id: 5, name: "Support tickets", source: "Help desk API", rows: 24110, freshness: "6 hours ago", owner: "Nadia Chen", format: "API", description: "Ticket history with priority, resolution time, and topic labels.", tags: ["support", "quality"] },
  { id: 6, name: "Product usage", source: "Telemetry stream", rows: 1740000, freshness: "12 minutes ago", owner: "Marcus Webb", format: "Events", description: "Feature-level usage events keyed by account and workspace.", tags: ["product", "engagement"] },
  { id: 7, name: "Survey responses", source: "Research workspace", rows: 3180, freshness: "Yesterday", owner: "Jamik Tashpulatov", format: "CSV", description: "Quarterly customer survey answers with segment and score fields.", tags: ["research", "sentiment"] },
  { id: 8, name: "Report exports", source: "Workspace logs", rows: 640, freshness: "3 hours ago", owner: "Eddie Lake", format: "JSON", description: "Every generated report with format, requester, and section counts.", tags: ["reports", "audit"] },
];

/* ── Word Assistant ── */
export type WordTone = "Executive" | "Analytical" | "Friendly";

export interface WordAsset {
  id: number;
  title: string;
  tone: WordTone;
  status: "Draft" | "Ready";
  prompt: string;
  draft: string;
  tags: string[];
  updated: string;
}

export const wordAssets: WordAsset[] = [
  {
    id: 1,
    title: "Executive summary",
    tone: "Executive",
    status: "Ready",
    prompt: "Summarize the Q2 growth report in three sentences for the leadership team, leading with revenue and retention.",
    draft: "Revenue reached $1,250 in the quarter, up 12.5% on the prior period, while new customer acquisition softened by 20%. Active accounts grew to 45,678 with strong retention among mid-market teams. Growth held at 4.5%, matching the plan and keeping the second-half forecast within range.",
    tags: ["summary", "quarterly"],
    updated: "25 minutes ago",
  },
  {
    id: 2,
    title: "Methodology note",
    tone: "Analytical",
    status: "Draft",
    prompt: "Explain how sessions and unique visitors are counted, and note the one limitation reviewers should keep in mind.",
    draft: "Sessions are counted once per visit and reset after thirty minutes of inactivity, while unique visitors are de-duplicated per day. Device attribution uses the last observed user agent, so switching devices can produce a second visitor. Compare ranges of equal length before drawing conclusions.",
    tags: ["methodology", "definitions"],
    updated: "1 hour ago",
  },
  {
    id: 3,
    title: "Customer email",
    tone: "Friendly",
    status: "Ready",
    prompt: "Write a short email that explains the new dashboard to a customer and points them to the data library.",
    draft: "Hi there, your workspace now has a single dashboard for sessions, revenue, and document progress. The data library lists every source behind those numbers, including freshness and ownership. If anything looks off, reply to this note and we will take a look the same day.",
    tags: ["email", "customer"],
    updated: "3 hours ago",
  },
  {
    id: 4,
    title: "Board update",
    tone: "Executive",
    status: "Draft",
    prompt: "Draft a board update covering the pricing experiment, the retention risk, and the automation project.",
    draft: "The pricing experiment is in review with a projected revenue lift inside the planned range. Retention remains the main watch item; the deep dive is behind schedule but now has clean cohort data. Lifecycle automation shipped and removed the manual review queue.",
    tags: ["board", "update"],
    updated: "Yesterday",
  },
  {
    id: 5,
    title: "Results narrative",
    tone: "Analytical",
    status: "Ready",
    prompt: "Turn the results table into a short narrative that highlights the two largest movements and what caused them.",
    draft: "Desktop sessions carried most of the quarter's growth, adding 1,180 sessions over the prior period. Mobile followed at a slower pace but improved its share of returning visitors. The referral dip was isolated to two partners and did not affect overall conversion.",
    tags: ["results", "narrative"],
    updated: "2 days ago",
  },
  {
    id: 6,
    title: "Help center answer",
    tone: "Friendly",
    status: "Draft",
    prompt: "Answer a customer asking why a dataset shows a fresh timestamp but the dashboard still looks stale.",
    draft: "The timestamp reflects the last successful load, not the last dashboard render. Refresh the page once and check the range selector. If the totals still look old, open Get Help and send the dataset name so we can trace the pipeline.",
    tags: ["support", "help"],
    updated: "3 days ago",
  },
];

/* ── Help Data ── */
export interface HelpFaq {
  id: number;
  category: "Getting started" | "Data" | "Workspace";
  question: string;
  answer: string;
}

export const helpFaqs: HelpFaq[] = [
  {
    id: 1,
    category: "Getting started",
    question: "Where should a new teammate start?",
    answer: "Open the dashboard for the headline metrics, then use the data library to confirm which source feeds each card. The lifecycle page explains how documents move from draft to archive.",
  },
  {
    id: 2,
    category: "Data",
    question: "How fresh is the data in these views?",
    answer: "Each dataset lists its own freshness in the data library. Warehouse tables refresh hourly, CRM exports refresh once each morning, and telemetry streams land within minutes.",
  },
  {
    id: 3,
    category: "Data",
    question: "Why do sessions and unique visitors disagree?",
    answer: "A single visitor can open several sessions in a day. Sessions count each visit, while unique visitors are de-duplicated per day, so the visitor total is always lower.",
  },
  {
    id: 4,
    category: "Workspace",
    question: "Can I change the default date range?",
    answer: "Yes. Open settings and pick a default range under dashboard defaults. The choice applies to the dashboard and analytics views for the current session.",
  },
  {
    id: 5,
    category: "Workspace",
    question: "Who reviews a document before it is approved?",
    answer: "The owner assigned on the lifecycle page runs the first pass. A second reviewer from the team table signs off before the document moves to approved.",
  },
  {
    id: 6,
    category: "Workspace",
    question: "Do word assistant drafts leave the browser?",
    answer: "No. Drafts are local template content. Editing, resetting, and approving a draft only changes state in this page and nothing is submitted.",
  },
];

export interface SupportLink {
  label: string;
  description: string;
  href: string;
}

export const supportLinks: SupportLink[] = [
  { label: "Open settings", description: "Adjust the default range, table density, and export format.", href: ANALYTICS_ROUTES.settings },
  { label: "Browse reports", description: "Find generated reports and export a snapshot as CSV.", href: ANALYTICS_ROUTES.reports },
  { label: "Search the workspace", description: "Look up a document, project, dataset, or module by name.", href: ANALYTICS_ROUTES.search },
  { label: "Review the lifecycle", description: "See which stage a document is in and who owns the next step.", href: ANALYTICS_ROUTES.lifecycle },
];

/* ── Traffic Data ── */
export interface TrafficSource {
  label: string;
  sessions: number;
  change: number;
}

export interface TrafficSlice {
  label: string;
  sessions: number;
}

export interface TrafficSeriesPoint {
  label: string;
  value: number;
}

export interface TrafficSnapshot {
  totalSessions: number;
  sessionChange: number;
  visitors: number;
  avgDuration: string;
  bounceRate: string;
  sources: TrafficSource[];
  devices: TrafficSlice[];
  series: TrafficSeriesPoint[];
}

export const TRAFFIC_BY_RANGE: Record<TimeRange, TrafficSnapshot> = {
  "90d": {
    totalSessions: 10202,
    sessionChange: 12.4,
    visitors: 7410,
    avgDuration: "3m 24s",
    bounceRate: "38.2%",
    sources: [
      { label: "Organic Search", sessions: 3742, change: 14.8 },
      { label: "Direct", sessions: 2896, change: 9.2 },
      { label: "Social", sessions: 1663, change: 21.6 },
      { label: "Referral", sessions: 1205, change: -4.1 },
      { label: "Email", sessions: 696, change: 6.3 },
    ],
    devices: [
      { label: "Desktop", sessions: 6038 },
      { label: "Mobile", sessions: 3662 },
      { label: "Tablet", sessions: 502 },
    ],
    series: [
      { label: "W1", value: 640 },
      { label: "W2", value: 700 },
      { label: "W3", value: 760 },
      { label: "W4", value: 810 },
      { label: "W5", value: 850 },
      { label: "W6", value: 890 },
      { label: "W7", value: 930 },
      { label: "W8", value: 960 },
      { label: "W9", value: 900 },
      { label: "W10", value: 880 },
      { label: "W11", value: 920 },
      { label: "W12", value: 962 },
    ],
  },
  "30d": {
    totalSessions: 4318,
    sessionChange: 8.1,
    visitors: 3192,
    avgDuration: "3m 08s",
    bounceRate: "39.6%",
    sources: [
      { label: "Organic Search", sessions: 1584, change: 11.2 },
      { label: "Direct", sessions: 1222, change: 5.7 },
      { label: "Social", sessions: 704, change: 17.4 },
      { label: "Referral", sessions: 512, change: -6.8 },
      { label: "Email", sessions: 296, change: 3.9 },
    ],
    devices: [
      { label: "Desktop", sessions: 2548 },
      { label: "Mobile", sessions: 1545 },
      { label: "Tablet", sessions: 225 },
    ],
    series: [
      { label: "W1", value: 1042 },
      { label: "W2", value: 1108 },
      { label: "W3", value: 1060 },
      { label: "W4", value: 1108 },
    ],
  },
  "7d": {
    totalSessions: 1180,
    sessionChange: -2.3,
    visitors: 1024,
    avgDuration: "2m 52s",
    bounceRate: "41.3%",
    sources: [
      { label: "Organic Search", sessions: 436, change: 4.6 },
      { label: "Direct", sessions: 331, change: -1.8 },
      { label: "Social", sessions: 189, change: 8.9 },
      { label: "Referral", sessions: 138, change: -9.2 },
      { label: "Email", sessions: 86, change: 2.1 },
    ],
    devices: [
      { label: "Desktop", sessions: 693 },
      { label: "Mobile", sessions: 421 },
      { label: "Tablet", sessions: 66 },
    ],
    series: [
      { label: "Mon", value: 168 },
      { label: "Tue", value: 172 },
      { label: "Wed", value: 158 },
      { label: "Thu", value: 181 },
      { label: "Fri", value: 166 },
      { label: "Sat", value: 174 },
      { label: "Sun", value: 161 },
    ],
  },
};

/* ── Settings Data ── */
export interface AnalyticsSettings {
  displayName: string;
  email: string;
  workspace: string;
  defaultRange: TimeRange;
  density: "Comfortable" | "Compact";
  exportFormat: "CSV" | "PDF";
  weeklyDigest: boolean;
  productUpdates: boolean;
}

export const DEFAULT_SETTINGS: AnalyticsSettings = {
  displayName: "shadcn",
  email: "m@example.com",
  workspace: "Acme Inc.",
  defaultRange: "90d",
  density: "Comfortable",
  exportFormat: "CSV",
  weeklyDigest: true,
  productUpdates: false,
};

export const DENSITY_OPTIONS: Array<AnalyticsSettings["density"]> = ["Comfortable", "Compact"];
export const EXPORT_FORMAT_OPTIONS: Array<AnalyticsSettings["exportFormat"]> = ["CSV", "PDF"];

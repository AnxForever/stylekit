import {
  Activity,
  AlertCircle,
  BarChart3,
  CheckCircle2,
  Clock,
  FileText,
  Home,
  Info,
  PieChart,
  Settings,
  Shield,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";

export const DASHBOARD_BASE = "/templates/warm-dashboard";

export type DashboardPageKey = "overview" | "analytics" | "customers" | "reports" | "settings";

export const DASHBOARD_ROUTES: Record<DashboardPageKey, string> = {
  overview: "/templates/warm-dashboard",
  analytics: "/templates/warm-dashboard/analytics",
  customers: "/templates/warm-dashboard/customers",
  reports: "/templates/warm-dashboard/reports",
  settings: "/templates/warm-dashboard/settings",
};

export type DateRange = "7d" | "30d" | "90d";

export interface DashboardNavItem {
  icon: LucideIcon;
  label: string;
  key: DashboardPageKey;
  href: string;
}

export const DASHBOARD_NAV: DashboardNavItem[] = [
  { icon: Home, label: "概览", key: "overview", href: DASHBOARD_ROUTES.overview },
  { icon: BarChart3, label: "数据分析", key: "analytics", href: DASHBOARD_ROUTES.analytics },
  { icon: Users, label: "用户管理", key: "customers", href: DASHBOARD_ROUTES.customers },
  { icon: FileText, label: "报告", key: "reports", href: DASHBOARD_ROUTES.reports },
  { icon: Settings, label: "设置", key: "settings", href: DASHBOARD_ROUTES.settings },
];

export const DASHBOARD_META: Record<DashboardPageKey, { title: string; subtitle: string }> = {
  overview: { title: "仪表盘概览", subtitle: "欢迎回来，查看最新数据" },
  analytics: { title: "数据分析", subtitle: "深入了解您的业务指标" },
  customers: { title: "用户管理", subtitle: "管理团队成员与权限" },
  reports: { title: "报告中心", subtitle: "查看与生成业务报告" },
  settings: { title: "系统设置", subtitle: "个性化您的使用体验" },
};

export const ADMIN_USER = {
  name: "Admin User",
  email: "admin@example.com",
  initial: "A",
  href: DASHBOARD_ROUTES.settings,
};

export interface DashboardStat {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  color: string;
  icon: LucideIcon;
}

export const DASHBOARD_STATS: DashboardStat[] = [
  { label: "总用户", value: "12,847", change: "+12.5%", positive: true, color: "bg-[#4a9d9a]", icon: Users },
  { label: "月活跃", value: "8,234", change: "+8.2%", positive: true, color: "bg-[#e8b86d]", icon: Activity },
  { label: "转化率", value: "3.24%", change: "-0.4%", positive: false, color: "bg-[#c17767]", icon: PieChart },
  { label: "总收入", value: "¥284K", change: "+22.1%", positive: true, color: "bg-[#6b8e8e]", icon: TrendingUp },
];

export const CHART_DATA_BY_RANGE: Record<DateRange, number[]> = {
  "7d": [42, 58, 51, 67, 72, 63, 78],
  "30d": [35, 58, 42, 68, 54, 78, 62, 85, 72, 90, 68, 95, 88, 74, 92, 80, 65, 77, 83, 91, 69, 75, 88, 95, 82, 70, 86, 93, 78, 99],
  "90d": [35, 58, 42, 68, 54, 78, 62, 85, 72, 90, 68, 95],
};

export const CHART_LABELS_BY_RANGE: Record<DateRange, string[]> = {
  "7d": ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
  "30d": Array.from({ length: 30 }, (_, i) => `${i + 1}日`),
  "90d": ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
};

export const DATE_RANGE_OPTIONS: Array<{ value: DateRange; label: string }> = [
  { value: "7d", label: "近7天" },
  { value: "30d", label: "近30天" },
  { value: "90d", label: "近90天" },
];

export interface ActivityItem {
  user: string;
  action: string;
  time: string;
  avatar: string;
  color: string;
}

export const RECENT_ACTIVITY: ActivityItem[] = [
  { user: "李明", action: "创建了新项目", time: "2 分钟前", avatar: "李", color: "bg-[#4a9d9a]" },
  { user: "王芳", action: "更新了用户权限", time: "15 分钟前", avatar: "王", color: "bg-[#e8b86d]" },
  { user: "张伟", action: "导出了月度报告", time: "1 小时前", avatar: "张", color: "bg-[#c17767]" },
  { user: "刘洋", action: "添加了新团队成员", time: "2 小时前", avatar: "刘", color: "bg-[#6b8e8e]" },
  { user: "陈静", action: "完成了系统升级", time: "3 小时前", avatar: "陈", color: "bg-[#4a9d9a]" },
];

export interface ProjectItem {
  name: string;
  owner: string;
  status: string;
  progress: number;
  statusColor: string;
}

export const PROJECTS: ProjectItem[] = [
  { name: "品牌重塑", owner: "李明", status: "进行中", progress: 72, statusColor: "bg-[#4a9d9a]" },
  { name: "移动端适配", owner: "王芳", status: "审核中", progress: 90, statusColor: "bg-[#e8b86d]" },
  { name: "数据迁移", owner: "张伟", status: "已完成", progress: 100, statusColor: "bg-[#6b8e8e]" },
  { name: "用户调研", owner: "刘洋", status: "计划中", progress: 15, statusColor: "bg-[#c17767]" },
];

export function projectStatusBadge(status: string) {
  if (status === "进行中") return "bg-[#4a9d9a]/10 text-[#4a9d9a]";
  if (status === "审核中") return "bg-[#e8b86d]/10 text-[#c17767]";
  if (status === "已完成") return "bg-[#6b8e8e]/10 text-[#6b8e8e]";
  return "bg-[#c17767]/10 text-[#c17767]";
}

export interface NotificationItem {
  id: number;
  icon: LucideIcon;
  color: string;
  bg: string;
  title: string;
  desc: string;
  time: string;
  href: string;
}

export const NOTIFICATIONS: NotificationItem[] = [
  {
    id: 1,
    icon: CheckCircle2,
    color: "text-[#4a9d9a]",
    bg: "bg-[#4a9d9a]/10",
    title: "报告生成完成",
    desc: "2026年1月月度报告已就绪",
    time: "5 分钟前",
    href: DASHBOARD_ROUTES.reports,
  },
  {
    id: 2,
    icon: AlertCircle,
    color: "text-[#c17767]",
    bg: "bg-[#c17767]/10",
    title: "系统警告",
    desc: "磁盘使用率超过 80%，请注意",
    time: "22 分钟前",
    href: DASHBOARD_ROUTES.settings,
  },
  {
    id: 3,
    icon: Info,
    color: "text-[#e8b86d]",
    bg: "bg-[#e8b86d]/10",
    title: "新成员加入",
    desc: "陈静已加入设计团队",
    time: "1 小时前",
    href: DASHBOARD_ROUTES.customers,
  },
  {
    id: 4,
    icon: Clock,
    color: "text-[#6b8e8e]",
    bg: "bg-[#6b8e8e]/10",
    title: "任务截止提醒",
    desc: "品牌重塑项目将于 3 天后截止",
    time: "2 小时前",
    href: DASHBOARD_ROUTES.analytics,
  },
];

export interface AnalyticsMetric {
  label: string;
  value: string;
  change: string;
  positive: boolean;
}

export const ANALYTICS_METRICS: AnalyticsMetric[] = [
  { label: "页面访问量", value: "284,921", change: "+18.3%", positive: true },
  { label: "平均会话时长", value: "4m 32s", change: "+6.1%", positive: true },
  { label: "跳出率", value: "34.2%", change: "-2.8%", positive: true },
  { label: "新用户占比", value: "42.7%", change: "+5.4%", positive: true },
  { label: "付费转化", value: "1.87%", change: "-0.3%", positive: false },
  { label: "客单价", value: "¥1,248", change: "+9.2%", positive: true },
];

export const ANALYTICS_CHART_DATA = [62, 48, 75, 55, 83, 67, 91, 73, 86, 60, 94, 78];
export const ANALYTICS_CHART_LABELS = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];

export const TRAFFIC_SOURCES = [
  { label: "搜索引擎", pct: 42, color: "#4a9d9a" },
  { label: "直接访问", pct: 28, color: "#e8b86d" },
  { label: "社交媒体", pct: 18, color: "#c17767" },
  { label: "邮件营销", pct: 8, color: "#6b8e8e" },
  { label: "其他", pct: 4, color: "#9ca3af" },
];

export interface Customer {
  name: string;
  email: string;
  role: string;
  status: string;
  avatar: string;
  joined: string;
  lastActive: string;
}

export const CUSTOMERS: Customer[] = [
  { name: "李明", email: "liming@example.com", role: "管理员", status: "活跃", avatar: "李", joined: "2024-03-12", lastActive: "刚刚" },
  { name: "王芳", email: "wangfang@example.com", role: "编辑", status: "活跃", avatar: "王", joined: "2024-05-08", lastActive: "10分钟前" },
  { name: "张伟", email: "zhangwei@example.com", role: "分析师", status: "离线", avatar: "张", joined: "2024-01-20", lastActive: "1天前" },
  { name: "刘洋", email: "liuyang@example.com", role: "开发者", status: "活跃", avatar: "刘", joined: "2024-06-14", lastActive: "30分钟前" },
  { name: "陈静", email: "chenjing@example.com", role: "设计师", status: "忙碌", avatar: "陈", joined: "2024-08-02", lastActive: "2小时前" },
  { name: "赵磊", email: "zhaolei@example.com", role: "编辑", status: "离线", avatar: "赵", joined: "2023-11-30", lastActive: "3天前" },
  { name: "孙敏", email: "sunmin@example.com", role: "开发者", status: "活跃", avatar: "孙", joined: "2024-04-17", lastActive: "5分钟前" },
];

export const AVATAR_COLORS = ["bg-[#4a9d9a]", "bg-[#e8b86d]", "bg-[#c17767]", "bg-[#6b8e8e]", "bg-[#4a9d9a]", "bg-[#e8b86d]", "bg-[#c17767]"];

export function customerStatusBadge(status: string) {
  if (status === "活跃") return "bg-[#4a9d9a]/10 text-[#4a9d9a]";
  if (status === "忙碌") return "bg-[#e8b86d]/10 text-[#c17767]";
  return "bg-gray-100 text-gray-400";
}

export function customerStatusDot(status: string) {
  if (status === "活跃") return "bg-[#4a9d9a]";
  if (status === "忙碌") return "bg-[#e8b86d]";
  return "bg-gray-300";
}

export const CUSTOMER_STATUS_FILTERS = ["全部", "活跃", "忙碌", "离线"] as const;
export type CustomerStatusFilter = (typeof CUSTOMER_STATUS_FILTERS)[number];

export interface ReportItem {
  title: string;
  desc: string;
  badge: string;
  badgeColor: string;
  icon: LucideIcon;
}

export const REPORTS: ReportItem[] = [
  { title: "月度用户报告", desc: "2026年1月", badge: "已生成", badgeColor: "bg-[#4a9d9a]/10 text-[#4a9d9a]", icon: Users },
  { title: "收入分析报告", desc: "Q4 2025", badge: "已生成", badgeColor: "bg-[#4a9d9a]/10 text-[#4a9d9a]", icon: TrendingUp },
  { title: "流量来源报告", desc: "近30天", badge: "处理中", badgeColor: "bg-[#e8b86d]/10 text-[#e8b86d]", icon: BarChart3 },
  { title: "转化漏斗报告", desc: "本季度", badge: "计划中", badgeColor: "bg-gray-100 text-gray-500", icon: Activity },
  { title: "安全审计报告", desc: "2025年度", badge: "已生成", badgeColor: "bg-[#4a9d9a]/10 text-[#4a9d9a]", icon: Shield },
  { title: "团队绩效报告", desc: "2026年1月", badge: "计划中", badgeColor: "bg-gray-100 text-gray-500", icon: FileText },
];

export const REPORT_STATUS_COLORS: Record<string, string> = {
  已生成: "#4a9d9a",
  处理中: "#e8b86d",
  计划中: "#c17767",
};

export const REPORT_STATUS_PROGRESS: Record<string, number> = {
  已生成: 100,
  处理中: 62,
  计划中: 8,
};

export const REPORT_STATUS_ORDER = ["已生成", "处理中", "计划中"];

export interface ReportHistoryItem {
  title: string;
  period: string;
  owner: string;
  size: string;
  createdAt: string;
  status: string;
}

export const REPORT_HISTORY: ReportHistoryItem[] = [
  { title: "月度用户报告", period: "2026年1月", owner: "李明", size: "2.4 MB", createdAt: "今天 09:12", status: "已生成" },
  { title: "流量来源报告", period: "近30天", owner: "王芳", size: "1.1 MB", createdAt: "今天 08:40", status: "处理中" },
  { title: "收入分析报告", period: "Q4 2025", owner: "张伟", size: "3.8 MB", createdAt: "昨天 18:05", status: "已生成" },
  { title: "安全审计报告", period: "2025年度", owner: "刘洋", size: "5.2 MB", createdAt: "1月18日", status: "已生成" },
  { title: "转化漏斗报告", period: "本季度", owner: "陈静", size: "—", createdAt: "计划 2月3日", status: "计划中" },
];

export interface NotificationSetting {
  label: string;
  desc: string;
  on: boolean;
}

export const NOTIFICATION_SETTINGS: NotificationSetting[] = [
  { label: "邮件通知", desc: "接收重要事件的邮件提醒", on: true },
  { label: "系统警告", desc: "接收系统资源异常警告", on: true },
  { label: "团队动态", desc: "成员操作实时通知", on: false },
  { label: "报告生成", desc: "报告完成后通知我", on: true },
];

export const LANGUAGE_OPTIONS = ["简体中文", "English"] as const;
export type LanguageOption = (typeof LANGUAGE_OPTIONS)[number];

export const PROFILE_DEFAULTS = {
  displayName: "Admin User",
  email: "admin@example.com",
  language: "简体中文" as LanguageOption,
};

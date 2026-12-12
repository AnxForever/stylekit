export const TEMPLATE_BASE = "/templates/settings-page";

export const SETTINGS_TITLE = "Account Settings";
export const SETTINGS_SUBTITLE = "Manage your account preferences and configurations";

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

export type SettingsSectionKey = "profile" | "notifications" | "appearance" | "security" | "billing";
export type SettingsPageKey = "overview" | SettingsSectionKey | "not-found";

export interface SettingsNavItem {
  key: SettingsSectionKey;
  label: string;
  href: string;
}

export const SETTINGS_NAV: SettingsNavItem[] = [
  { key: "profile", label: "Profile", href: `${TEMPLATE_BASE}/profile` },
  { key: "notifications", label: "Notifications", href: `${TEMPLATE_BASE}/notifications` },
  { key: "appearance", label: "Appearance", href: `${TEMPLATE_BASE}/appearance` },
  { key: "security", label: "Security", href: `${TEMPLATE_BASE}/security` },
  { key: "billing", label: "Billing", href: `${TEMPLATE_BASE}/billing` },
];

// ---------------------------------------------------------------------------
// Shared form types
// ---------------------------------------------------------------------------

export type SaveState = "idle" | "loading" | "success" | "error";

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ---------------------------------------------------------------------------
// Profile
// ---------------------------------------------------------------------------

export interface ProfileForm {
  firstName: string;
  lastName: string;
  email: string;
  bio: string;
  language: string;
}

export interface ProfileErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
}

export const INITIAL_PROFILE: ProfileForm = {
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  bio: "Product designer and developer",
  language: "en",
};

export const LANGUAGE_OPTIONS = [
  { value: "en", label: "English" },
  { value: "zh", label: "Chinese (Simplified)" },
  { value: "ja", label: "Japanese" },
];

// ---------------------------------------------------------------------------
// Notifications
// ---------------------------------------------------------------------------

export const NOTIFICATION_OPTIONS = [
  { key: "email", title: "Email Notifications", desc: "Receive notifications via email" },
  { key: "push", title: "Push Notifications", desc: "Receive push notifications in browser" },
  { key: "weekly", title: "Weekly Digest", desc: "Get a weekly summary of activity" },
  { key: "marketing", title: "Marketing Emails", desc: "Receive product updates and offers" },
] as const;

export type NotificationKey = (typeof NOTIFICATION_OPTIONS)[number]["key"];
export type NotificationPreferences = Record<NotificationKey, boolean>;

export const INITIAL_NOTIFICATIONS: NotificationPreferences = {
  email: true,
  push: false,
  weekly: true,
  marketing: false,
};

// ---------------------------------------------------------------------------
// Appearance
// ---------------------------------------------------------------------------

export const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] as const;

export type ThemeValue = (typeof THEME_OPTIONS)[number]["value"];

export const INITIAL_THEME: ThemeValue = "system";

// ---------------------------------------------------------------------------
// Security
// ---------------------------------------------------------------------------

export interface PasswordForm {
  current: string;
  newPass: string;
  confirm: string;
}

export interface PasswordErrors {
  current?: string;
  newPass?: string;
  confirm?: string;
}

export const INITIAL_PASSWORD_FORM: PasswordForm = {
  current: "",
  newPass: "",
  confirm: "",
};

export interface Session {
  id: string;
  device: string;
  location: string;
  lastActive: string;
  current: boolean;
}

export const INITIAL_SESSIONS: Session[] = [
  {
    id: "macbook-chrome",
    device: "MacBook Pro - Chrome",
    location: "San Francisco, CA",
    lastActive: "Active now",
    current: true,
  },
  {
    id: "iphone-safari",
    device: "iPhone 15 - Safari",
    location: "San Francisco, CA",
    lastActive: "2 hours ago",
    current: false,
  },
  {
    id: "windows-edge",
    device: "Windows 11 - Edge",
    location: "Austin, TX",
    lastActive: "3 days ago",
    current: false,
  },
];

// ---------------------------------------------------------------------------
// Billing
// ---------------------------------------------------------------------------

export const PLAN_OPTIONS = [
  {
    id: "Free",
    price: "$0",
    description: "For individuals and small projects",
    features: ["Up to 3 projects", "1 GB storage", "Community support"],
  },
  {
    id: "Pro",
    price: "$29",
    description: "For professionals and growing teams",
    features: ["Unlimited projects", "50 GB storage", "Priority support", "Advanced analytics"],
  },
  {
    id: "Business",
    price: "$79",
    description: "For teams and organizations",
    features: ["Everything in Pro", "500 GB storage", "Dedicated support", "SSO & audit logs", "Custom integrations"],
  },
] as const;

export type PlanId = (typeof PLAN_OPTIONS)[number]["id"];

export const PLAN_PRICE: Record<PlanId, string> = { Free: "$0", Pro: "$29", Business: "$79" };

export const INITIAL_PLAN: PlanId = "Pro";

export const PAYMENT_METHOD = {
  brand: "Visa",
  last4: "4242",
  expires: "12/2026",
};

export const BILLING_HISTORY = [
  { date: "Jan 1, 2025", amount: "$29.00", status: "Paid" },
  { date: "Dec 1, 2024", amount: "$29.00", status: "Paid" },
  { date: "Nov 1, 2024", amount: "$29.00", status: "Paid" },
];

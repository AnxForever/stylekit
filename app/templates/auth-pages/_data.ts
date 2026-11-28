// Copy, types, and small helpers shared by every Arbor authentication screen.

export const AUTH_BASE_PATH = "/templates/auth-pages";

// ---------------------------------------------------------------------------
// Route keys
// ---------------------------------------------------------------------------

export type AuthScreenKey = "login" | "signup" | "reset-password";

export type AuthRouteKey = "home" | "legal" | AuthScreenKey;

// ---------------------------------------------------------------------------
// Brand and chrome copy
// ---------------------------------------------------------------------------

export const AUTH_BRAND = {
  name: "Arbor",
  legalName: "Arbor, Inc.",
  logoLabel: "Arbor home",
};

export interface ChromeCopy {
  navLabel: string;
  navItems: ReadonlyArray<{ key: AuthScreenKey; label: string; href: string }>;
  footerLead: string;
  footerLink: string;
  copyrightSuffix: string;
}

export const AUTH_CHROME_COPY: ChromeCopy = {
  navLabel: "Authentication screens",
  navItems: [
    { key: "login", label: "Sign in", href: `${AUTH_BASE_PATH}/login` },
    { key: "signup", label: "Register", href: `${AUTH_BASE_PATH}/signup` },
    { key: "reset-password", label: "Reset", href: `${AUTH_BASE_PATH}/reset-password` },
  ],
  footerLead: "Protected by industry-standard encryption.",
  footerLink: "Arbor never sells your data.",
  copyrightSuffix: "All rights reserved.",
};

// ---------------------------------------------------------------------------
// Left brand panel
// ---------------------------------------------------------------------------

export type PanelHighlightIcon = "users" | "chart" | "zap";

export interface PanelHighlight {
  icon: PanelHighlightIcon;
  tone: "mint" | "gold";
  title: string;
  description: string;
}

export interface PanelCopy {
  headingLines: [string, string];
  description: string;
  highlights: PanelHighlight[];
}

export const PANEL_COPY: PanelCopy = {
  headingLines: ["Grow ideas into", "shipped work."],
  description:
    "Arbor helps creative teams manage projects, track progress, and ship beautiful work — one calm, focused workspace.",
  highlights: [
    {
      icon: "users",
      tone: "mint",
      title: "Loved by 40,000+ creators",
      description: "“Arbor transformed how our studio collaborates on campaigns.”",
    },
    {
      icon: "chart",
      tone: "mint",
      title: "Projects ship 2x faster",
      description: "Real-time dashboards keep every milestone visible and on track.",
    },
    {
      icon: "zap",
      tone: "gold",
      title: "Free to start, no credit card",
      description: "Upgrade when your team is ready. Cancel any time, no questions.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Home overview
// ---------------------------------------------------------------------------

export type AuthScreenIcon = "login" | "signup" | "reset";

export interface AuthScreen {
  key: AuthScreenKey;
  title: string;
  description: string;
  href: string;
  icon: AuthScreenIcon;
}

export interface OverviewCopy {
  title: string;
  description: string;
  note: string;
}

export const OVERVIEW_COPY: OverviewCopy = {
  title: "Start with Arbor",
  description:
    "Three screens cover the whole account flow. Open any of them to walk through the full journey.",
  note: "Every screen runs locally — nothing is sent to a server.",
};

export const AUTH_SCREENS: AuthScreen[] = [
  {
    key: "login",
    title: "Sign in",
    description: "Email and password with social options, inline validation, and a success state.",
    href: `${AUTH_BASE_PATH}/login`,
    icon: "login",
  },
  {
    key: "signup",
    title: "Create an account",
    description: "Registration with live password-strength feedback and an agreement checkbox.",
    href: `${AUTH_BASE_PATH}/signup`,
    icon: "signup",
  },
  {
    key: "reset-password",
    title: "Reset password",
    description: "Request a reset link and land on a confirmation state for the submitted email.",
    href: `${AUTH_BASE_PATH}/reset-password`,
    icon: "reset",
  },
];

// ---------------------------------------------------------------------------
// Form types
// ---------------------------------------------------------------------------

export type AuthFormState = "idle" | "loading" | "success";

export type PasswordStrength = "weak" | "fair" | "strong";

export interface LoginForm {
  email: string;
  password: string;
  remember: boolean;
}

export interface SignupForm {
  name: string;
  email: string;
  password: string;
  confirm: string;
  terms: boolean;
}

export interface BaseFieldCopy {
  label: string;
  placeholder: string;
  autoComplete: string;
  required: string;
}

export interface ValidatedFieldCopy extends BaseFieldCopy {
  invalid: string;
}

// ---------------------------------------------------------------------------
// Sign-in copy
// ---------------------------------------------------------------------------

export interface LoginCopy {
  title: string;
  subtitle: string;
  divider: string;
  submitIdle: string;
  submitLoading: string;
  successTitle: string;
  successBody: string;
  remember: string;
  forgot: string;
  switchPrompt: string;
  switchAction: string;
  fields: {
    email: ValidatedFieldCopy;
    password: BaseFieldCopy;
  };
}

export const LOGIN_COPY: LoginCopy = {
  title: "Sign in to Arbor",
  subtitle: "Welcome back — let's pick up where you left off.",
  divider: "or continue with email",
  submitIdle: "Sign in",
  submitLoading: "Signing in...",
  successTitle: "Welcome back!",
  successBody: "Redirecting you to your workspace...",
  remember: "Remember me",
  forgot: "Forgot password?",
  switchPrompt: "Don't have an account?",
  switchAction: "Create one free",
  fields: {
    email: {
      label: "Email address",
      placeholder: "you@example.com",
      autoComplete: "email",
      required: "Email is required.",
      invalid: "Enter a valid email address.",
    },
    password: {
      label: "Password",
      placeholder: "Your password",
      autoComplete: "current-password",
      required: "Password is required.",
    },
  },
};

// ---------------------------------------------------------------------------
// Registration copy
// ---------------------------------------------------------------------------

export interface SignupCopy {
  title: string;
  subtitle: string;
  submitIdle: string;
  submitLoading: string;
  successTitle: string;
  successBody: string;
  backToSignIn: string;
  switchPrompt: string;
  switchAction: string;
  fields: {
    name: ValidatedFieldCopy;
    email: ValidatedFieldCopy;
    password: ValidatedFieldCopy;
    confirm: ValidatedFieldCopy;
  };
  terms: {
    lead: string;
    termsLabel: string;
    conjunction: string;
    privacyLabel: string;
    required: string;
  };
}

export const SIGNUP_COPY: SignupCopy = {
  title: "Create your account",
  subtitle: "Start your free Arbor workspace today.",
  submitIdle: "Create account",
  submitLoading: "Creating account...",
  successTitle: "Account created!",
  successBody: "Check your email to verify your account and get started.",
  backToSignIn: "Back to sign in",
  switchPrompt: "Already have an account?",
  switchAction: "Sign in",
  fields: {
    name: {
      label: "Full name",
      placeholder: "Jane Smith",
      autoComplete: "name",
      required: "Full name is required.",
      invalid: "Name must be at least 2 characters.",
    },
    email: {
      label: "Email address",
      placeholder: "you@example.com",
      autoComplete: "email",
      required: "Email is required.",
      invalid: "Enter a valid email address.",
    },
    password: {
      label: "Password",
      placeholder: "Min. 8 characters",
      autoComplete: "new-password",
      required: "Password is required.",
      invalid: "Password must be at least 8 characters.",
    },
    confirm: {
      label: "Confirm password",
      placeholder: "Re-enter your password",
      autoComplete: "new-password",
      required: "Please confirm your password.",
      invalid: "Passwords do not match.",
    },
  },
  terms: {
    lead: "I agree to Arbor's",
    termsLabel: "Terms of Service",
    conjunction: "and",
    privacyLabel: "Privacy Policy",
    required: "You must agree to the terms to continue.",
  },
};

export interface PasswordStrengthCopy {
  prefix: string;
  weak: string;
  fair: string;
  strong: string;
}

export const PASSWORD_STRENGTH_COPY: PasswordStrengthCopy = {
  prefix: "Password strength",
  weak: "Weak",
  fair: "Fair",
  strong: "Strong",
};

export interface PasswordToggleCopy {
  show: string;
  hide: string;
}

export const PASSWORD_TOGGLE_COPY: PasswordToggleCopy = {
  show: "Show password",
  hide: "Hide password",
};

// ---------------------------------------------------------------------------
// Password reset copy
// ---------------------------------------------------------------------------

export interface ResetCopy {
  title: string;
  subtitle: string;
  submitIdle: string;
  submitLoading: string;
  successTitle: string;
  successLead: string;
  successTail: string;
  backToSignIn: string;
  switchPrompt: string;
  switchAction: string;
  field: ValidatedFieldCopy;
}

export const RESET_COPY: ResetCopy = {
  title: "Reset your password",
  subtitle: "No worries — enter your email and we'll send a reset link right away.",
  submitIdle: "Send reset link",
  submitLoading: "Sending...",
  successTitle: "Reset link sent!",
  successLead: "Check your inbox at",
  successTail: "for the reset link.",
  backToSignIn: "Back to sign in",
  switchPrompt: "Remembered it?",
  switchAction: "Back to sign in",
  field: {
    label: "Email address",
    placeholder: "you@example.com",
    autoComplete: "email",
    required: "Email is required.",
    invalid: "Enter a valid email address.",
  },
};

// ---------------------------------------------------------------------------
// Social providers
// ---------------------------------------------------------------------------

export type SocialProvider = "google" | "github";

export interface SocialProviderCopy {
  id: SocialProvider;
  label: string;
  notice: string;
}

export const SOCIAL_PROVIDERS: SocialProviderCopy[] = [
  { id: "google", label: "Google", notice: "Google sign-in is not connected in this demo." },
  { id: "github", label: "GitHub", notice: "GitHub sign-in is not connected in this demo." },
];

// ---------------------------------------------------------------------------
// Legal pages
// ---------------------------------------------------------------------------

export type LegalSlug = "terms" | "privacy";

export interface LegalSection {
  heading: string;
  body: string;
}

export interface LegalDocumentCopy {
  slug: LegalSlug;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export const LEGAL_DOCUMENTS: LegalDocumentCopy[] = [
  {
    slug: "terms",
    title: "Terms of Service",
    updated: "Sample copy — replace before shipping.",
    intro:
      "Arbor is a demo workspace. These terms are placeholder copy that ships with the authentication template.",
    sections: [
      {
        heading: "Using the demo",
        body: "Every screen in this template runs in your browser. There is no account server, no database, and no data collection.",
      },
      {
        heading: "Accounts",
        body: "Sign-in, registration, and password reset are simulated locally. Nothing you type is stored or transmitted.",
      },
      {
        heading: "Changes",
        body: "Replace this copy with your own terms before publishing a real product.",
      },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    updated: "Sample copy — replace before shipping.",
    intro: "This template collects no data. The policy below explains what that means in practice.",
    sections: [
      {
        heading: "What we store",
        body: "Nothing. Form values live in component state and disappear when you reload the page.",
      },
      {
        heading: "Cookies and tracking",
        body: "The authentication screens set no cookies and load no third-party trackers.",
      },
      {
        heading: "Contact",
        body: "Replace this section with the contact details for your own product.",
      },
    ],
  },
];

export interface LegalCopy {
  backToSignIn: string;
  backToOverview: string;
  related: Record<LegalSlug, string>;
}

export const LEGAL_COPY: LegalCopy = {
  backToSignIn: "Back to sign in",
  backToOverview: "Back to the overview",
  related: {
    terms: "Read the Terms of Service",
    privacy: "Read the Privacy Policy",
  },
};

export function getLegalDocument(slug: string): LegalDocumentCopy | undefined {
  return LEGAL_DOCUMENTS.find((document) => document.slug === slug);
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function getPasswordStrength(password: string): PasswordStrength {
  if (password.length < 8) return "weak";
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
  if (hasNumber && hasSpecial) return "strong";
  if (hasNumber || hasSpecial) return "fair";
  return "weak";
}

/** Local-only feedback delay for the simulated auth requests. */
export function wait(ms: number): Promise<void> {
  const { promise, resolve } = Promise.withResolvers<void>();
  setTimeout(resolve, ms);
  return promise;
}

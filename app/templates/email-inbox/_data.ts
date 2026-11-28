// Shared content and types for the email-inbox template project.
// Every route in app/templates/email-inbox reads from this file.

export const EMAIL_INBOX_BASE = "/templates/email-inbox";

export type EmailFolderKey = "inbox" | "starred" | "sent" | "drafts" | "archive" | "trash";

export type EmailLabelName = "dev" | "work" | "personal";

export type EmailLabelRouteKey = "label:dev" | "label:work" | "label:personal";

export type EmailRouteKey = EmailFolderKey | "compose" | EmailLabelRouteKey;

export interface EmailAttachment {
  name: string;
  size: string;
}

export interface Email {
  id: number;
  from: string;
  fromEmail: string;
  avatar: string;
  subject: string;
  preview: string;
  body: string;
  time: string;
  date: string;
  read: boolean;
  starred: boolean;
  labels: string[];
  hasAttachment: boolean;
  attachments: EmailAttachment[];
  folder: Exclude<EmailFolderKey, "starred">;
}

export const EMAILS: Email[] = [
  {
    id: 1,
    from: "GitHub",
    fromEmail: "noreply@github.com",
    avatar: "GH",
    subject: "[stylekit] Pull Request #142: Add calendar template",
    preview: "mergify[bot] approved this pull request. Changes look good, merging automatically...",
    body: "mergify[bot] approved this pull request.\n\nChanges look good, merging automatically.\n\nAll CI checks have passed:\n- Build: passed\n- Lint: passed\n- Type Check: passed\n- Unit Tests: 48/48 passed\n\nThis PR will be merged in approximately 2 minutes.",
    time: "10:24 AM",
    date: "Feb 18, 2026",
    read: false,
    starred: false,
    labels: ["dev"],
    hasAttachment: false,
    attachments: [],
    folder: "inbox",
  },
  {
    id: 2,
    from: "Sarah Chen",
    fromEmail: "sarah.chen@company.com",
    avatar: "SC",
    subject: "Re: Q1 Design System Roadmap",
    preview: "I have updated the timeline based on our discussion. The component library milestone...",
    body: "Hi team,\n\nI have updated the timeline based on our discussion. The component library milestone has been moved to March 15.\n\nKey changes:\n- Icon system: Feb 28 (on track)\n- Component library v2: Mar 15 (pushed back 1 week)\n- Documentation site: Mar 30\n- Design tokens migration: Apr 15\n\nPlease review and let me know if there are any concerns.\n\nBest,\nSarah",
    time: "9:45 AM",
    date: "Feb 18, 2026",
    read: false,
    starred: true,
    labels: ["work"],
    hasAttachment: true,
    attachments: [
      { name: "q1-design-system-roadmap.pdf", size: "284 KB" },
      { name: "component-milestones.xlsx", size: "48 KB" },
    ],
    folder: "inbox",
  },
  {
    id: 3,
    from: "Vercel",
    fromEmail: "notifications@vercel.com",
    avatar: "VC",
    subject: "Deployment successful: stylekit-main-abc123",
    preview: "Your project stylekit has been deployed successfully to production...",
    body: "Your project stylekit has been deployed successfully to production.\n\nDeployment URL: https://stylekit.vercel.app\nBranch: main\nCommit: abc123f - feat: add calendar template\nBuild Time: 42s\nRegion: iad1",
    time: "9:12 AM",
    date: "Feb 18, 2026",
    read: true,
    starred: false,
    labels: ["dev"],
    hasAttachment: false,
    attachments: [],
    folder: "inbox",
  },
  {
    id: 4,
    from: "Alex Rivera",
    fromEmail: "alex@rivera.dev",
    avatar: "AR",
    subject: "Conference talk proposal feedback",
    preview: "Hey! I reviewed your talk proposal for ReactConf. The outline is solid but I think...",
    body: "Hey!\n\nI reviewed your talk proposal for ReactConf. The outline is solid but I think you should expand on the performance section.\n\nSpecifically:\n1. Add concrete benchmarks comparing the old vs new approach\n2. Include a live demo if possible\n3. The section about Server Components could use a real-world example\n\nOtherwise, the narrative flow is great. You should definitely submit it.\n\nCheers,\nAlex",
    time: "Yesterday",
    date: "Feb 17, 2026",
    read: true,
    starred: false,
    labels: [],
    hasAttachment: false,
    attachments: [],
    folder: "inbox",
  },
  {
    id: 5,
    from: "Linear",
    fromEmail: "notifications@linear.app",
    avatar: "LN",
    subject: "[STYLE-284] Bug: Dark mode toggle not persisting",
    preview: "Issue STYLE-284 has been assigned to you. Priority: High. Reporter: Mika Tanaka...",
    body: "Issue STYLE-284 has been assigned to you.\n\nPriority: High\nReporter: Mika Tanaka\nLabel: Bug\n\nDescription:\nThe dark mode toggle on the settings page does not persist across page reloads. The theme resets to light mode every time.\n\nSteps to reproduce:\n1. Go to Settings > Appearance\n2. Toggle dark mode on\n3. Refresh the page\n4. Theme reverts to light mode\n\nExpected: Theme should persist via localStorage.",
    time: "Yesterday",
    date: "Feb 17, 2026",
    read: true,
    starred: true,
    labels: ["dev"],
    hasAttachment: false,
    attachments: [],
    folder: "inbox",
  },
  {
    id: 6,
    from: "Newsletter",
    fromEmail: "weekly@bytes.dev",
    avatar: "NL",
    subject: "This Week in Web Dev: CSS @starting-style, Bun 1.5",
    preview: "CSS @starting-style is now supported in all major browsers. Plus: Bun 1.5 drops with...",
    body: "CSS @starting-style is now supported in all major browsers.\n\nPlus: Bun 1.5 drops with native S3 support, the state of JavaScript 2025 survey results are out, and React 20 is on the horizon.\n\nRead the full newsletter at bytes.dev",
    time: "Feb 16",
    date: "Feb 16, 2026",
    read: true,
    starred: false,
    labels: [],
    hasAttachment: false,
    attachments: [],
    folder: "inbox",
  },
  {
    id: 7,
    from: "Mika Tanaka",
    fromEmail: "mika@company.com",
    avatar: "MT",
    subject: "Draft: Design tokens migration kickoff",
    preview: "Hi all, before we start the token migration I want to align on the naming...",
    body: "Hi all,\n\nBefore we start the token migration I want to align on the naming conventions for spacing and radius. The current set mixes pixel and rem values, which makes the Figma library hard to keep in sync.\n\nProposal:\n- Spacing: 4px base scale, documented in rem\n- Radius: three steps (sm, md, lg) only\n- Color: one semantic layer on top of raw values\n\nI will share a migration checklist once we agree on the scale.\n\nThanks,\nMika",
    time: "11:02 AM",
    date: "Feb 18, 2026",
    read: true,
    starred: false,
    labels: ["work"],
    hasAttachment: false,
    attachments: [],
    folder: "drafts",
  },
];

export const LABEL_COLORS: Record<string, string> = {
  dev: "bg-blue-100 text-blue-700",
  work: "bg-green-100 text-green-700",
  personal: "bg-purple-100 text-purple-700",
};

export interface EmailFolder {
  key: EmailFolderKey;
  label: string;
  count: number;
  href: string;
}

export const EMAIL_FOLDERS: EmailFolder[] = [
  { key: "inbox", label: "Inbox", count: 2, href: `${EMAIL_INBOX_BASE}/inbox` },
  { key: "starred", label: "Starred", count: 2, href: `${EMAIL_INBOX_BASE}/starred` },
  { key: "sent", label: "Sent", count: 0, href: `${EMAIL_INBOX_BASE}/sent` },
  { key: "drafts", label: "Drafts", count: 1, href: `${EMAIL_INBOX_BASE}/drafts` },
  { key: "archive", label: "Archive", count: 0, href: `${EMAIL_INBOX_BASE}/archive` },
  { key: "trash", label: "Trash", count: 0, href: `${EMAIL_INBOX_BASE}/trash` },
];

export interface EmailLabel {
  name: EmailLabelName;
  color: string;
  routeKey: EmailLabelRouteKey;
}

export const EMAIL_LABELS: EmailLabel[] = [
  { name: "dev", color: "bg-blue-500", routeKey: "label:dev" },
  { name: "work", color: "bg-green-500", routeKey: "label:work" },
  { name: "personal", color: "bg-purple-500", routeKey: "label:personal" },
];

export function emailHref(id: number): string {
  return `${EMAIL_INBOX_BASE}/inbox/${id}`;
}

export function labelHref(name: EmailLabelName): string {
  return `${EMAIL_INBOX_BASE}/label/${name}`;
}

export function getEmailLabel(value: string): EmailLabel | undefined {
  return EMAIL_LABELS.find((label) => label.name === value);
}

export function emailsInFolder(folder: EmailFolderKey): Email[] {
  if (folder === "starred") {
    return EMAILS.filter((email) => email.folder === "inbox" && email.starred);
  }
  return EMAILS.filter((email) => email.folder === folder);
}

export function emailsWithLabel(label: EmailLabelName): Email[] {
  return EMAILS.filter((email) => email.labels.includes(label));
}

export function getEmail(id: string): Email | undefined {
  const numericId = Number(id);
  return EMAILS.find((email) => email.id === numericId);
}

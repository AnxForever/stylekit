export const TEMPLATE_BASE = "/templates/file-manager";

export type ViewMode = "grid" | "list";

export type FileKind = "folder" | "image" | "document" | "video" | "audio" | "file";

export interface FileItem {
  id: number;
  name: string;
  type: FileKind;
  size?: string;
  modified: string;
  shared?: boolean;
  starred: boolean;
}

export const FILE_ITEMS: FileItem[] = [
  { id: 1, name: "Design Assets", type: "folder", modified: "Feb 15, 2026", starred: true },
  { id: 2, name: "Project Documents", type: "folder", modified: "Feb 12, 2026", starred: false },
  { id: 3, name: "Photos 2026", type: "folder", modified: "Feb 10, 2026", starred: false },
  { id: 4, name: "hero-banner.png", type: "image", size: "2.4 MB", modified: "Feb 14, 2026", shared: true, starred: false },
  { id: 5, name: "Q4-Report.pdf", type: "document", size: "1.8 MB", modified: "Feb 13, 2026", starred: true },
  { id: 6, name: "product-demo.mp4", type: "video", size: "128 MB", modified: "Feb 11, 2026", shared: true, starred: false },
  { id: 7, name: "podcast-ep12.mp3", type: "audio", size: "45 MB", modified: "Feb 9, 2026", starred: false },
  { id: 8, name: "brand-guidelines.pdf", type: "document", size: "5.2 MB", modified: "Feb 8, 2026", starred: false },
  { id: 9, name: "screenshot-app.png", type: "image", size: "890 KB", modified: "Feb 7, 2026", shared: true, starred: false },
  { id: 10, name: "meeting-notes.docx", type: "document", size: "124 KB", modified: "Feb 6, 2026", starred: false },
  { id: 11, name: "archive-2025.zip", type: "file", size: "2.1 GB", modified: "Jan 30, 2026", starred: false },
];

export interface SharedFile extends FileItem {
  owner: string;
  ownerEmail: string;
  permission: "Can view" | "Can edit";
  sharedOn: string;
}

const SHARED_META: Record<number, Omit<SharedFile, keyof FileItem>> = {
  4: { owner: "Maya Chen", ownerEmail: "maya.chen@example.com", permission: "Can edit", sharedOn: "Feb 14, 2026" },
  6: { owner: "Devon Park", ownerEmail: "devon.park@example.com", permission: "Can view", sharedOn: "Feb 12, 2026" },
  9: { owner: "Iris Wong", ownerEmail: "iris.wong@example.com", permission: "Can edit", sharedOn: "Feb 9, 2026" },
};

export const SHARED_FILES: SharedFile[] = FILE_ITEMS.filter(
  (file) => file.shared && file.id in SHARED_META
).map((file) => ({ ...file, ...SHARED_META[file.id] }));

export interface SharedPerson {
  name: string;
  initials: string;
  email: string;
  fileCount: number;
  tone: string;
}

export const SHARED_PEOPLE: SharedPerson[] = [
  { name: "Maya Chen", initials: "MC", email: "maya.chen@example.com", fileCount: 1, tone: "bg-pink-50 text-pink-600" },
  { name: "Devon Park", initials: "DP", email: "devon.park@example.com", fileCount: 1, tone: "bg-purple-50 text-purple-600" },
  { name: "Iris Wong", initials: "IW", email: "iris.wong@example.com", fileCount: 1, tone: "bg-blue-50 text-blue-600" },
];

export interface TrashItem {
  id: number;
  name: string;
  type: FileKind;
  size: string;
  deleted: string;
  location: string;
}

export const TRASH_ITEMS: TrashItem[] = [
  { id: 201, name: "old-homepage.fig", type: "file", size: "18 MB", deleted: "Feb 14, 2026", location: "Design Assets" },
  { id: 202, name: "screenshot-draft.png", type: "image", size: "1.2 MB", deleted: "Feb 13, 2026", location: "Photos 2026" },
  { id: 203, name: "budget-2025.xlsx", type: "document", size: "340 KB", deleted: "Feb 10, 2026", location: "Project Documents" },
  { id: 204, name: "teaser-cut.mp4", type: "video", size: "76 MB", deleted: "Feb 6, 2026", location: "Project Documents" },
  { id: 205, name: "interview-raw.mp3", type: "audio", size: "32 MB", deleted: "Jan 28, 2026", location: "Project Documents" },
];

export const STORAGE = {
  used: 42.8,
  total: 100,
} as const;

export const BREADCRUMB_ROOT = "My Drive";

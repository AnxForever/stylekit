import { BRAND_ASSETS } from "@/lib/brand/assets";
import type { Metadata } from "next";
import { DashboardPromptsContent } from "./_page-content";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: { absolute: "Dashboard UI Prompts for AI — 8 Examples | StyleKit" },
  description:
    "Copy 8 dashboard UI prompts for ChatGPT, Claude, Cursor, and v0, with examples for analytics, admin panels, charts, tables, and responsive states.",
  keywords: [
    "dashboard prompts",
    "dashboard UI prompt",
    "analytics dashboard prompt",
    "admin dashboard design prompt",
    "SaaS dashboard prompt",
  ],
  openGraph: {
    title: "Dashboard UI Prompts for AI — 8 Examples | StyleKit",
    description:
      "Copy 8 dashboard UI prompts for ChatGPT, Claude, Cursor, and v0, plus a practical checklist and source-backed accessibility checks.",
    siteName: "StyleKit",
    images: [{ url: BRAND_ASSETS.socialPreview, width: 1200, height: 630 }],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dashboard UI Prompts for AI — 8 Examples | StyleKit",
    description:
      "Copy 8 dashboard UI prompts for ChatGPT, Claude, Cursor, and v0, plus a practical checklist and source-backed accessibility checks.",
  },
};

export default async function DashboardPromptsPage() {
  return <DashboardPromptsContent />;
}

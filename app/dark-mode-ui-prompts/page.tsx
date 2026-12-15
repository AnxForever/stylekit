import { BRAND_ASSETS } from "@/lib/brand/assets";
import type { Metadata } from "next";
import { DarkModeUiPromptsContent } from "./_page-content";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Dark Mode UI Prompts & Tailwind v4 Examples",
  description:
    "Copy dark mode UI prompts for ChatGPT, Claude, Cursor, and v0. Get Tailwind v4 setup, surface tokens, and source-backed text contrast checks.",
  keywords: [
    "dark mode UI prompts",
    "dark mode prompt for ChatGPT",
    "dark theme design prompt",
    "dark mode dashboard prompt",
    "dark mode Tailwind prompt",
    "dark mode prompt for v0",
    "dark UI design system",
  ],
  openGraph: {
    title: "Dark Mode UI Prompts & Tailwind v4 Examples | StyleKit",
    description:
      "Copy-paste dark mode UI prompts for ChatGPT, Claude, Cursor, Claude Code, and v0 — dark dashboards, SaaS apps, and design systems with proper surface elevation and readable contrast.",
    siteName: "StyleKit",
    images: [{ url: BRAND_ASSETS.socialPreview, width: 1200, height: 630 }],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dark Mode UI Prompts & Tailwind v4 Examples | StyleKit",
    description:
      "Copy-paste dark mode UI prompts for ChatGPT, Claude, Cursor, Claude Code, and v0 — dark dashboards, SaaS apps, and design systems with readable contrast.",
  },
};

export default async function DarkModeUiPromptsPage() {
  return <DarkModeUiPromptsContent />;
}

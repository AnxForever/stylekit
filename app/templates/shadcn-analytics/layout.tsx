import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Shadcn Analytics Dashboard",
  description:
    "A data-dense analytics dashboard template with collapsible sidebar navigation, KPI cards, a visitor chart, lifecycle stages, projects, team workload, a data library, reports, a word assistant, and workspace settings.",
};

export default function ShadcnAnalyticsLayout({ children }: { children: ReactNode }) {
  return children;
}

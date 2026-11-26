import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Dashboard with Charts",
  description:
    "A dark analytics dashboard template with a persistent sidebar, CSS-only revenue and growth charts, a sortable contributor table, and local-only reports and settings.",
};

export default function DashboardChartsLayout({ children }: { children: ReactNode }) {
  return children;
}

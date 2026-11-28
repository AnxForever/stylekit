import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Warm Dashboard",
  description:
    "A warm, calm analytics dashboard template with sidebar navigation, CSS chart blocks, a customer table, and local-only settings.",
};

export default function WarmDashboardLayout({ children }: { children: ReactNode }) {
  return children;
}

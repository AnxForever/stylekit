import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "KokonutUI Finance Dashboard",
  description:
    "A neutral finance dashboard template with a persistent sidebar, account and transaction cards, CSS-only analytics, project and department overviews, finance ledgers, a team directory, a permission matrix, chat and meeting previews, and local-only settings.",
};

export default function KokonutuiDashboardLayout({ children }: { children: ReactNode }) {
  return children;
}

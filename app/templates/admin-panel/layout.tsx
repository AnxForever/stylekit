import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Admin Panel",
  description:
    "An admin dashboard template with sidebar navigation, user management, roles, content, and settings.",
};

export default function AdminPanelLayout({ children }: { children: ReactNode }) {
  return children;
}

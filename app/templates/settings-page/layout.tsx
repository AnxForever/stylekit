import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Account Settings",
  description:
    "An account settings template with profile, notification, appearance, security, and billing pages.",
};

export default function SettingsPageTemplateLayout({ children }: { children: ReactNode }) {
  return children;
}

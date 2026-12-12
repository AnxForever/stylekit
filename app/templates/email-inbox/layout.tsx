import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Email Inbox — MailKit",
  description:
    "Three-pane email client with folder navigation, message list, reading view, labels, and search.",
};

export default function EmailInboxLayout({ children }: { children: ReactNode }) {
  return children;
}

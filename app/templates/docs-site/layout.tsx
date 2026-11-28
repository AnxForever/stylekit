import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "DocKit — Documentation Site",
  description:
    "A developer documentation template with sidebar navigation, search, code blocks, per-page tables of contents, and versioned release notes.",
};

export default function DocsSiteLayout({ children }: { children: ReactNode }) {
  return children;
}

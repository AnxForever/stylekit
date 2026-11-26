import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Blog with Sidebar",
  description:
    "A classic two-column blog template with an article list, category navigation, tag cloud, and newsletter signup.",
};

export default function BlogSidebarLayout({ children }: { children: ReactNode }) {
  return children;
}

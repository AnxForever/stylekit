import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Portfolio Gallery",
  description:
    "A dark gallery portfolio with grid and list views, category filters, and a case study page for every project.",
};

export default function PortfolioGalleryLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}

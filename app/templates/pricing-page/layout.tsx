import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Pricing Page",
  description:
    "Clean three-tier pricing page with feature comparison table, FAQ section, and detailed plan breakdowns.",
};

export default function PricingPageLayout({ children }: { children: ReactNode }) {
  return children;
}

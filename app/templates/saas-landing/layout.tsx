import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Meridian — SaaS Landing",
  description:
    "An instrument-grade observability landing page template for SaaS products, with pricing, about, and contact routes.",
};

export default function SaasLandingLayout({ children }: { children: ReactNode }) {
  return children;
}

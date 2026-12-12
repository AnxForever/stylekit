import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Foundry — Startup Landing",
  description:
    "A CI/CD startup landing page template with parallel runners, a warm cache, pricing, company, and contact routes.",
};

export default function StartupLandingLayout({ children }: { children: ReactNode }) {
  return children;
}

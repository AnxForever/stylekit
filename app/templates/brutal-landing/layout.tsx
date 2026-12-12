import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Brutal Landing Page",
  description:
    "A high-impact Neo-Brutalist landing page template with pricing, FAQ, and contact pages.",
};

export default function BrutalLandingLayout({ children }: { children: ReactNode }) {
  return children;
}

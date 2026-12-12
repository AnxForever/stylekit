import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Nocturne — Glass Landing",
  description:
    "A glassmorphism product landing page for a spatial audio platform, with feature detail, pricing, and a local contact form.",
};

export default function GlassLandingLayout({ children }: { children: ReactNode }) {
  return children;
}

import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Neumorphism Landing",
  description:
    "Soft neumorphic SaaS landing page with raised elements, pricing cards, and testimonials.",
};

export default function NeumorphismLandingLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}

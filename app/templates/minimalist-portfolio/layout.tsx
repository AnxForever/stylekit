import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    default: "Minimalist Portfolio",
    template: "%s — Minimalist Portfolio",
  },
  description:
    "A clean, flat portfolio template with bold typography, a project index, case studies, and a contact form.",
};

export default function MinimalistPortfolioLayout({ children }: { children: ReactNode }) {
  return children;
}

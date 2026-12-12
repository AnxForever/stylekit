import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "DEV_AVANT_GARDE — Anx Blog",
  description:
    "A brutalist personal blog template for creative development: lab experiments, technical notes, and process.",
};

export default function AnxBlogLayout({ children }: { children: ReactNode }) {
  return children;
}

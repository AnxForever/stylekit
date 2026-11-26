import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Yohaku Blog",
  description:
    "Minimalist paper-textured blog inspired by Japanese Yohaku (white space) philosophy. Single-column reading layout with timeline posts and spring animations.",
};

export default function YohakuBlogLayout({ children }: { children: ReactNode }) {
  return children;
}

import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Brutal Blog — Hot takes, honestly",
  description:
    "A playful brutalist blog template for developers and designers who are tired of playing it safe. Loud type, hard borders, and opinions with receipts.",
};

export default function BrutalistPlayfulBlogLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}

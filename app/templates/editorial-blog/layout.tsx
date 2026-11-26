import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "The Editorial — A magazine template for long-form writing",
  description:
    "An editorial blog template for design, technology, business, and culture: a masthead, a grouped archive, and full article pages built for reading.",
};

export default function EditorialBlogLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}

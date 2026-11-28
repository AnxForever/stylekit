import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "File Manager",
  description:
    "Cloud storage file manager with grid/list views, file search, storage usage, and quick actions.",
};

export default function FileManagerLayout({ children }: { children: ReactNode }) {
  return children;
}

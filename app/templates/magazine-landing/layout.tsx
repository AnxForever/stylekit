import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Magazine Landing",
  description:
    "An editorial magazine template with a featured story spread, category navigation, issue archive, and newsletter signup.",
};

export default function MagazineLandingLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}

import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Learning Course Platform",
  description:
    "An online course platform template with a lesson player, notes, achievements, a filterable catalog, and course pages.",
};

export default function LearningCourseLayout({ children }: { children: ReactNode }) {
  return children;
}

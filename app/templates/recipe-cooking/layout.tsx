import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "CookBook — Recipe Template",
  description:
    "A warm recipe template with a browsable index, full recipe pages, and the story behind the kitchen.",
};

export default function RecipeCookingLayout({ children }: { children: ReactNode }) {
  return children;
}

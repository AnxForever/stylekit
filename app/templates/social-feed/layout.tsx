import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Social Feed",
  description:
    "A social feed template with a post composer, engagement actions, trending topics, profiles, and notifications.",
};

export default function SocialFeedLayout({ children }: { children: ReactNode }) {
  return children;
}

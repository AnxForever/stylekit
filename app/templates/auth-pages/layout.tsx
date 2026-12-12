import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Arbor — Authentication Screens",
  description:
    "A calm authentication template with sign-in, registration, and password reset screens, local validation, and social sign-in feedback.",
};

export default function AuthPagesLayout({ children }: { children: ReactNode }) {
  return children;
}

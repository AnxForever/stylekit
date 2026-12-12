import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "FitPulse - Fitness and Health Template",
  description:
    "A dark fitness dashboard template with training programs, weekly schedules, coaching, and nutrition tracking.",
};

export default function FitnessHealthLayout({ children }: { children: ReactNode }) {
  return children;
}

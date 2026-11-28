import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "CalendarKit — Calendar Schedule Template",
  description:
    "A calendar and scheduling template with a month grid, day and week views, an agenda, and event detail pages.",
};

export default function CalendarScheduleLayout({ children }: { children: ReactNode }) {
  return children;
}

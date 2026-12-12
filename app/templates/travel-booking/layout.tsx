import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Wayfare — The journal of elsewhere",
  description:
    "A travel booking template for a house run by travel editors: destination cards, filtered stay lists, detail pages with price breakdowns, and a 24/7 desk.",
};

export default function TravelBookingLayout({ children }: { children: ReactNode }) {
  return children;
}

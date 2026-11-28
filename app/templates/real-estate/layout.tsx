import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "HAUS - Architectural Brokerage",
  description: "An architectural brokerage template for modern homes: listings with filters, property records, and an agency story.",
};

export default function RealEstateLayout({ children }: { children: ReactNode }) {
  return children;
}

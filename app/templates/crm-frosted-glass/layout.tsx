import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "KONTUR Ledger CRM",
  description:
    "Swiss-ledger CRM workspace on warm paper: pipeline kanban, contact ledger, pure-CSS revenue chart, and an activity timeline.",
};

export default function CrmFrostedGlassLayout({ children }: { children: ReactNode }) {
  return children;
}

import type { Metadata } from "next";

import { TemplateChrome } from "../_components/template-chrome";
import { ListingExplorer } from "../_components/listing-explorer";

export const metadata: Metadata = {
  title: "Listings - HAUS Architectural Brokerage",
  description: "Every HAUS listing in one register: modernist houses, loft conversions, and new builds from Marin County to Savannah.",
};

export default function ListingsPage() {
  return (
    <TemplateChrome active="listings">
      <ListingExplorer />
    </TemplateChrome>
  );
}

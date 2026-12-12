import type { Metadata } from "next";

import { LegalDocument } from "../_components/legal-document";
import { TERMS_SECTIONS } from "../_data";

export const metadata: Metadata = {
  title: "Terms — Nocturne",
  description:
    "Plan terms, master ownership, room profile licensing, and cancellation for the Nocturne spatial audio template.",
};

export default function GlassTermsPage() {
  return (
    <LegalDocument
      active="terms"
      eyebrow="LEGAL / TERMS"
      heading={
        <>
          The short version, <em className="text-[#7DE3E0]">written plainly.</em>
        </>
      }
      intro="Plans, masters, rooms, and refunds, in the order people ask about them. Nocturne never claims a license over your catalog, and cancelling is a button rather than a call."
      sections={TERMS_SECTIONS}
    />
  );
}

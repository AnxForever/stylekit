import type { Metadata } from "next";

import { LegalDocument } from "../_components/legal-document";
import { PRIVACY_SECTIONS } from "../_data";

export const metadata: Metadata = {
  title: "Privacy — Nocturne",
  description:
    "What the Nocturne glass landing template stores: nothing. The contact form runs in the browser and the static pages carry no analytics or cookies.",
};

export default function GlassPrivacyPage() {
  return (
    <LegalDocument
      active="privacy"
      eyebrow="LEGAL / PRIVACY"
      heading={
        <>
          What we keep, <em className="text-[#7DE3E0]">and what we do not.</em>
        </>
      }
      intro="The template ships static, the demo form never leaves the browser, and there is no tracker counting you on the way in. This page describes both that default and what to write here once you connect a real inbox."
      sections={PRIVACY_SECTIONS}
    />
  );
}

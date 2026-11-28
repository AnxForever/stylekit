import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import { FITNESS_SITE } from "../_data";

export const metadata: Metadata = {
  title: "Privacy, Terms, and Support - FitPulse",
  description:
    "How FitPulse handles member data, the terms of a training membership, and how to get help with a booking.",
};

const POLICIES = [
  {
    id: "privacy",
    title: "Privacy",
    paragraphs: [
      "We keep the details you give us at intake: your name, contact information, training history, and the session notes your coach writes. That record exists so a coach can pick up where the last session ended.",
      "We do not sell member data, and we do not share it with anyone outside the coaching team. The dashboard figures shown in this template are sample data; a live studio would export or delete your record on request.",
    ],
  },
  {
    id: "terms",
    title: "Terms",
    paragraphs: [
      "Memberships are billed every four weeks and can be paused or cancelled with seven days notice. Drop-in spots are paid at the desk and are not refundable, but they can be moved once if you tell us before the session starts.",
      "Sessions are capped at six people. If a coach has to cancel, the session is rescheduled or credited. Training through an injury against coach advice is at your own risk, and the coach may stop a session for safety.",
    ],
  },
  {
    id: "support",
    title: "Support",
    paragraphs: [
      "For booking changes, billing questions, or anything about the studio floor, email us and a coach will reply within one working day. Include the program name and the session date so we can find the booking.",
      `The studio answers the phone during staffed hours (${FITNESS_SITE.hours}). If you cannot reach anyone, leave a message with your name and the best time to call back.`,
    ],
  },
];

export default function FitnessPoliciesPage() {
  return (
    <TemplateChrome active="policies">
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-10 md:py-14">
        <p className="text-sm font-medium text-emerald-400 mb-3">Studio policies</p>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
          The small print, in plain language.
        </h1>
        <p className="text-gray-400 leading-7 mb-10">
          Everything below applies to memberships and drop-in sessions at {FITNESS_SITE.name}.
        </p>

        <div className="grid sm:grid-cols-3 gap-3 mb-10">
          {POLICIES.map((policy) => (
            <a
              key={policy.id}
              href={`#${policy.id}`}
              className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-sm text-gray-300 hover:border-emerald-500/40 hover:text-white transition-colors"
            >
              {policy.title}
            </a>
          ))}
        </div>

        <div className="space-y-10">
          {POLICIES.map((policy) => (
            <section key={policy.id} id={policy.id} aria-labelledby={`${policy.id}-heading`} className="scroll-mt-24">
              <h2 id={`${policy.id}-heading`} className="text-xl font-semibold mb-3">
                {policy.title}
              </h2>
              {policy.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="text-sm text-gray-400 leading-7 mb-3">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-12 bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-gray-400">
            Still stuck? Email {FITNESS_SITE.email} and a coach will sort it out.
          </p>
          <Link
            href="/templates/fitness-health/about#contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-gray-950 transition-colors hover:bg-emerald-400"
          >
            Contact the studio
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </TemplateChrome>
  );
}

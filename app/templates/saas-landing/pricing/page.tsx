"use client";

export const dynamic = "force-static";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { FaqSection } from "../_components/faq-section";
import { PlanCards } from "../_components/plan-cards";
import { PlanToggle } from "../_components/plan-toggle";
import { TemplateChrome } from "../_components/template-chrome";
import { TEMPLATE_BASE } from "../_data";
import { mono, serif } from "../_fonts";

const NOTES = [
  {
    label: "METERED ONCE",
    body: "Ingested events and retention. Not seats, not dashboards, not the number of engineers awake at 3 a.m.",
  },
  {
    label: "SAME FEATURES",
    body: "Every plan ships tracing, deploys, alerting, probes, and the query language. Limits scale, instruments do not.",
  },
  {
    label: "LEAVE CLEAN",
    body: "OTLP and Parquet export on any plan, including free. No exit fee and no retention held as leverage.",
  },
];

export default function SaasPricingPage() {
  const [yearly, setYearly] = useState(true);

  return (
    <TemplateChrome active="pricing">
      {/* ── Page head ───────────────────────────────────────────── */}
      <section className="relative z-10 border-b border-[#EDEAE0]/10">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-16 md:px-8 md:pb-20 md:pt-24">
          <p className={`${mono.className} mdn-rise mb-6 text-xs tracking-[0.22em] text-[#FF4D00]`}>
            PRICING / 2026
          </p>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <h1
                className={`${serif.className} mdn-rise max-w-2xl text-[2.9rem] leading-[1.02] md:text-[4.4rem]`}
                style={{ animationDelay: "80ms" }}
              >
                Three plans. <em className="text-[#FF4D00]">One</em> honest meter.
              </h1>
              <p
                className="mdn-rise mt-6 max-w-lg text-base leading-relaxed text-[#EDEAE0]/60 md:text-lg"
                style={{ animationDelay: "160ms" }}
              >
                Read access is universal, retention is contractual, and the invoice follows the volume your
                production actually reports.
              </p>
            </div>
            <PlanToggle yearly={yearly} onChange={setYearly} />
          </div>
        </div>
      </section>

      {/* ── Plans ───────────────────────────────────────────────── */}
      <section className="relative z-10 border-b border-[#EDEAE0]/10">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <PlanCards yearly={yearly} />
          <p className={`${mono.className} mt-8 text-[11px] tracking-[0.16em] text-[#EDEAE0]/30`}>
            ALL PLANS · 14-DAY TRIAL ON PAID TIERS · CANCEL ANY TIME
          </p>
        </div>
      </section>

      {/* ── Plan notes ──────────────────────────────────────────── */}
      <section className="relative z-10 border-b border-[#EDEAE0]/10">
        <div className="mx-auto grid max-w-6xl gap-px bg-[#EDEAE0]/10 px-5 py-16 sm:grid-cols-3 md:px-8 md:py-20">
          {NOTES.map((note) => (
            <article key={note.label} className="bg-[#0B0B0E] py-2 pr-6">
              <p className={`${mono.className} mb-3 text-[10px] tracking-[0.2em] text-[#FF4D00]`}>{note.label}</p>
              <p className="text-sm leading-relaxed text-[#EDEAE0]/55">{note.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────── */}
      <FaqSection />

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section className="relative z-10 border-b border-[#EDEAE0]/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-16 md:px-8 md:py-20">
          <div>
            <p className={`${mono.className} mb-3 text-xs tracking-[0.22em] text-[#FF4D00]`}>NOT SURE WHICH SIZE</p>
            <h2 className={`${serif.className} text-3xl leading-[1.05] md:text-4xl`}>
              Send one service. <em>We will size it.</em>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={`${TEMPLATE_BASE}/contact`}
              className="group inline-flex items-center gap-2 bg-[#FF4D00] px-6 py-3.5 text-sm font-semibold text-[#0B0B0E] transition-colors hover:bg-[#EDEAE0]"
            >
              Talk to an engineer
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={TEMPLATE_BASE}
              className={`${mono.className} inline-flex items-center gap-2 border-b border-[#EDEAE0]/30 pb-1 text-sm text-[#EDEAE0]/70 transition-colors hover:border-[#FF4D00] hover:text-[#EDEAE0]`}
            >
              Back to the tour
            </Link>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}

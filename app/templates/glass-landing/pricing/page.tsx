import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { PricingBlock } from "../_components/pricing-plans";
import { TemplateChrome } from "../_components/template-chrome";
import { BILLING_NOTES, GLASS_SOFT, PLAN_INCLUDES, ROUTES } from "../_data";
import { display, mono } from "../_fonts";

export const metadata: Metadata = {
  title: "Pricing — Nocturne",
  description:
    "Listener is free forever, Studio is a flat monthly or yearly plan, and Label ships spatial across a back catalog. Compare the three Nocturne plans.",
};

export default function GlassPricingPage() {
  return (
    <TemplateChrome active="pricing">
      {/* ── Page head ───────────────────────────────────────── */}
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pb-20 md:pt-20">
          <p className={`${mono.className} noc-rise mb-6 text-xs tracking-[0.22em] text-[#7DE3E0]`}>
            PRICING / 02
          </p>
          <h1
            className={`${display.className} noc-rise max-w-2xl text-[3rem] font-medium leading-[0.98] tracking-tight md:text-[4.4rem]`}
            style={{ animationDelay: "80ms" }}
          >
            Free to listen. <em className="text-[#7DE3E0]">Fair to create.</em>
          </h1>
          <p
            className="noc-rise mt-7 max-w-xl text-base leading-relaxed text-[#E7F2F0]/60 md:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            Listening costs nothing and always will. Creation is priced per person, not per render, so a
            session with a hundred stems costs the same as one with three.
          </p>
          <p className={`${mono.className} noc-rise mt-8 text-[11px] tracking-wide text-[#E7F2F0]/35`} style={{ animationDelay: "240ms" }}>
            NO CARD FOR 14 DAYS · CANCEL WITHOUT A CALL · ANY HEADPHONES
          </p>
        </div>
      </section>

      {/* ── Plans ───────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="sr-only">Plans</h2>
        <PricingBlock ctaHref={ROUTES.contact} showHeading={false} />
      </section>

      {/* ── What every plan includes ────────────────────────── */}
      <section className="border-y border-white/[0.06]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[0.8fr_1.2fr] md:items-start md:px-8 md:py-20">
          <div>
            <p className={`${mono.className} mb-4 text-xs tracking-[0.22em] text-[#7DE3E0]`}>IN EVERY PLAN</p>
            <h2 className={`${display.className} max-w-sm text-3xl font-medium leading-[1.05] md:text-4xl`}>
              The floor is the <em className="text-[#7DE3E0]">good part.</em>
            </h2>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#E7F2F0]/50">
              The free plan is not a demo with the interesting parts removed. These five things are the same
              on Listener, Studio, and Label.
            </p>
          </div>
          <ul className={`grid gap-px overflow-hidden rounded-2xl ${GLASS_SOFT} sm:grid-cols-2`}>
            {PLAN_INCLUDES.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 bg-white/[0.01] px-5 py-4 text-sm leading-relaxed text-[#E7F2F0]/70"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7DE3E0]" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Billing notes ───────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-4 md:grid-cols-3">
          {BILLING_NOTES.map((note) => (
            <article key={note.label} className={`rounded-2xl ${GLASS_SOFT} p-7`}>
              <p className={`${mono.className} text-[10px] tracking-[0.18em] text-[#7DE3E0]/70`}>{note.label}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#E7F2F0]/60">{note.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-16 md:px-8 md:py-20">
          <div>
            <p className={`${mono.className} mb-3 text-xs tracking-[0.22em] text-[#7DE3E0]`}>STILL DECIDING</p>
            <h2 className={`${display.className} max-w-md text-3xl font-medium leading-[1.05] md:text-4xl`}>
              Ask before you <em className="text-[#7DE3E0]">commit.</em>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#E7F2F0]/50">
              Catalog size, seat counts, and retention are the three things that usually decide it. Send the
              numbers and a mastering engineer answers with a plan.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={ROUTES.contact}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7DE3E0] to-emerald-300 px-6 py-3.5 text-sm font-semibold text-[#04191A] shadow-[0_14px_44px_-12px_rgba(125,227,224,0.65)] transition-transform hover:-translate-y-0.5"
            >
              Talk to the studio
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={ROUTES.features}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-[#E7F2F0] backdrop-blur-md transition-colors hover:bg-white/10"
            >
              Read the engine
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}

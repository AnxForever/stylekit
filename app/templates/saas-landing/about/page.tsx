import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { MetricsBand } from "../_components/metrics-band";
import { TemplateChrome } from "../_components/template-chrome";
import { ABOUT_MISSION, TEAM_VALUES, TEMPLATE_BASE } from "../_data";
import { mono, serif } from "../_fonts";

export default function SaasAboutPage() {
  return (
    <TemplateChrome active="about">
      {/* ── Mission ─────────────────────────────────────────────── */}
      <section className="relative z-10 border-b border-[#EDEAE0]/10">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-16 md:grid-cols-[1.05fr_0.95fr] md:items-end md:px-8 md:pb-24 md:pt-24">
          <div>
            <p className={`${mono.className} mdn-rise mb-6 text-xs tracking-[0.22em] text-[#FF4D00]`}>
              {ABOUT_MISSION.kicker}
            </p>
            <h1
              className={`${serif.className} mdn-rise text-[2.9rem] leading-[1.02] md:text-[4.2rem]`}
              style={{ animationDelay: "80ms" }}
            >
              {ABOUT_MISSION.title}
              <br />
              <em className="text-[#FF4D00]">{ABOUT_MISSION.titleAccent}</em>
            </h1>
          </div>
          <div className="space-y-5">
            {ABOUT_MISSION.body.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-[#EDEAE0]/60">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ── Values ──────────────────────────────────────────────── */}
      <section id="team" className="relative z-10 border-b border-[#EDEAE0]/10">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={`${mono.className} mb-4 text-xs tracking-[0.22em] text-[#FF4D00]`}>HOW WE OPERATE</p>
              <h2 className={`${serif.className} max-w-xl text-4xl leading-[1.05] md:text-5xl`}>
                Four rules, <em>kept</em>.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#EDEAE0]/50">
              They are not posters. Every one of them shows up in the pricing page, the pager rotation, and
              the export button.
            </p>
          </div>

          <div className="grid gap-px bg-[#EDEAE0]/10 sm:grid-cols-2">
            {TEAM_VALUES.map((value) => (
              <article key={value.number} className="group relative bg-[#0B0B0E] p-7 transition-colors hover:bg-[#101014]">
                <div className="mb-6 flex items-center justify-between">
                  <span className={`${mono.className} text-[10px] tracking-[0.2em] text-[#EDEAE0]/25`}>
                    {value.number}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00] opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <h3 className="mb-2.5 text-lg font-medium">{value.title}</h3>
                <p className="text-sm leading-relaxed text-[#EDEAE0]/50">{value.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ───────────────────────────────────────────────── */}
      <MetricsBand />

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section className="relative z-10 border-b border-[#EDEAE0]/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-16 md:px-8 md:py-20">
          <div>
            <p className={`${mono.className} mb-3 text-xs tracking-[0.22em] text-[#FF4D00]`}>WORK WITH US</p>
            <h2 className={`${serif.className} text-3xl leading-[1.05] md:text-4xl`}>
              Bring the outage. <em>We will bring the clock.</em>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={`${TEMPLATE_BASE}/contact`}
              className="group inline-flex items-center gap-2 bg-[#FF4D00] px-6 py-3.5 text-sm font-semibold text-[#0B0B0E] transition-colors hover:bg-[#EDEAE0]"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={`${TEMPLATE_BASE}/pricing`}
              className={`${mono.className} inline-flex items-center gap-2 border-b border-[#EDEAE0]/30 pb-1 text-sm text-[#EDEAE0]/70 transition-colors hover:border-[#FF4D00] hover:text-[#EDEAE0]`}
            >
              See pricing
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}

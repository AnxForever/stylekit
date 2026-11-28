"use client";

export const dynamic = "force-static";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { PlanCards } from "../_components/plan-cards";
import { PlanToggle } from "../_components/plan-toggle";
import { TemplateChrome } from "../_components/template-chrome";
import { COMPARISON_ROWS, PLANS, TEMPLATE_BASE } from "../_data";
import { mono } from "../_fonts";

export default function StartupPricingPage() {
  const [yearly, setYearly] = useState(true);

  return (
    <TemplateChrome active="pricing">
      {/* ── Page head ───────────────────────────────────────────── */}
      <section className="border-b border-[#111110]/10">
        <div className="mx-auto max-w-6xl border-x border-[#111110]/10 px-5 py-14 md:px-10 md:py-20">
          <div className="flex items-center gap-3">
            <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#1D4ED8]`}>04</span>
            <span className="h-px w-8 bg-[#1D4ED8]" />
            <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#111110]/45`}>
              PRICING
            </span>
          </div>
          <div className="mt-5 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="max-w-2xl text-[2.4rem] font-extrabold leading-[1.03] tracking-[-0.03em] md:text-[3.4rem]">
                Priced by the build, not the seat.
              </h1>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#111110]/55 md:text-base">
                Every plan runs the same runner, the same cache, and the same previews. What changes is how
                much concurrency and history you need, and how much paperwork comes attached.
              </p>
            </div>
            <PlanToggle yearly={yearly} onChange={setYearly} />
          </div>
        </div>
      </section>

      {/* ── Plans ───────────────────────────────────────────────── */}
      <section className="border-b border-[#111110]/10">
        <div className="mx-auto max-w-6xl border-x border-[#111110]/10 px-5 py-16 md:px-10 md:py-20">
          <PlanCards yearly={yearly} />
          <p className={`${mono.className} mt-6 text-[11px] tracking-wide text-[#111110]/40`}>
            ALL PLANS INCLUDE UNLIMITED SEATS · OPEN-FORMAT EXPORT · NO EGRESS FEES
          </p>
        </div>
      </section>

      {/* ── Comparison ──────────────────────────────────────────── */}
      <section className="border-b border-[#111110]/10">
        <div className="mx-auto max-w-6xl border-x border-[#111110]/10 px-5 py-16 md:px-10 md:py-20">
          <div className="mb-10 grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#1D4ED8]`}>04.1</span>
                <span className="h-px w-8 bg-[#1D4ED8]" />
                <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#111110]/45`}>
                  THE DIFFERENCES
                </span>
              </div>
              <h2 className="mt-5 text-2xl font-bold tracking-[-0.02em] md:text-[2rem] md:leading-[1.1]">
                What actually changes between plans.
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-[#111110]/55 md:self-end md:pb-2 md:pl-10">
              No feature theatre. The pipeline primitives are identical on every tier; only capacity,
              history, and governance move.
            </p>
          </div>

          <div className="overflow-x-auto border border-[#111110]/10">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">Plan comparison across Hobby, Team, and Enterprise</caption>
              <thead>
                <tr className="border-b border-[#111110]/10">
                  <th
                    scope="col"
                    className={`${mono.className} p-4 text-[10px] tracking-[0.2em] text-[#111110]/40 md:p-5`}
                  >
                    LIMITS
                  </th>
                  {PLANS.map((plan, index) => (
                    <th
                      key={plan.name}
                      scope="col"
                      className={`${mono.className} p-4 text-[10px] tracking-[0.2em] md:p-5 ${
                        index === 1 ? "bg-[#111110]/[0.03] text-[#111110]" : "text-[#111110]/50"
                      }`}
                    >
                      {plan.name.toUpperCase()}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label} className="border-b border-[#111110]/10 last:border-b-0">
                    <th scope="row" className="p-4 text-[13px] font-medium text-[#111110]/70 md:p-5">
                      {row.label}
                    </th>
                    {row.values.map((value, index) => (
                      <td
                        key={`${row.label}-${index}`}
                        className={`p-4 text-[13px] md:p-5 ${index === 1 ? "bg-[#111110]/[0.03]" : ""} ${
                          value === "—" ? "text-[#111110]/25" : "text-[#111110]/75"
                        }`}
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className={`${mono.className} mt-6 text-[11px] leading-relaxed tracking-wide text-[#111110]/40`}>
            CACHE-SKIPPED STEPS COST NOTHING · OVERAGES BILLED AT $0.008 / MINUTE · YEARLY SAVES 20%
          </p>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section className="bg-[#0C0C0A] text-[#FAFAF7]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-20">
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 bg-[#1D4ED8]" />
                <span className={`${mono.className} text-[11px] tracking-[0.22em] text-white/50`}>
                  NOT SURE WHICH SIZE
                </span>
              </div>
              <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] md:text-[2.4rem] md:leading-[1.05]">
                Send one repo.
                <br />
                We will size the <span className="text-[#1D4ED8]">plan.</span>
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 md:justify-end">
              <Link
                href={`${TEMPLATE_BASE}/contact#request`}
                className="group inline-flex items-center gap-2 bg-[#FAFAF7] px-6 py-3.5 text-sm font-semibold text-[#0C0C0A] transition-colors hover:bg-[#1D4ED8] hover:text-white"
              >
                Talk to an engineer
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={TEMPLATE_BASE}
                className={`${mono.className} inline-flex items-center gap-1.5 border-b border-white/25 pb-1 text-[13px] text-white/70 transition-colors hover:border-[#1D4ED8] hover:text-white`}
              >
                Back to the tour
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}

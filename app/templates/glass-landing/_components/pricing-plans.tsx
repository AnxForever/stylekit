"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Sparkles } from "lucide-react";

import { GLASS, GLASS_SOFT, PLANS } from "../_data";
import { display, mono } from "../_fonts";

export function PlanToggle({ yearly, onChange }: { yearly: boolean; onChange: (next: boolean) => void }) {
  return (
    <div className={`${mono.className} flex items-center gap-3 text-xs`}>
      <span className={yearly ? "text-[#E7F2F0]/40" : "text-[#E7F2F0]"}>MONTHLY</span>
      <button
        type="button"
        role="switch"
        aria-checked={yearly}
        aria-label="Bill yearly"
        onClick={() => onChange(!yearly)}
        className="relative h-6 w-11 rounded-full border border-white/20 bg-white/5 transition-colors"
      >
        <span
          className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-[#7DE3E0] transition-all ${
            yearly ? "left-[calc(100%-1.25rem)]" : "left-1"
          }`}
        />
      </button>
      <span className={yearly ? "text-[#E7F2F0]" : "text-[#E7F2F0]/40"}>
        YEARLY <span className="text-[#7DE3E0]">-17%</span>
      </span>
    </div>
  );
}

export function PlanCards({ yearly, ctaHref }: { yearly: boolean; ctaHref: string }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {PLANS.map((plan) => (
        <article
          key={plan.name}
          className={`relative flex flex-col rounded-2xl p-8 ${
            plan.featured ? `${GLASS} border-[#7DE3E0]/30` : GLASS_SOFT
          }`}
        >
          {plan.featured && (
            <span className={`${mono.className} absolute -top-3 left-8 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7DE3E0] to-emerald-300 px-3 py-1 text-[10px] font-medium tracking-[0.12em] text-[#04191A]`}>
              <Sparkles className="h-3 w-3" />
              MOST LOVED
            </span>
          )}
          <h3 className={`${mono.className} mb-2 text-sm tracking-[0.16em]`}>{plan.name.toUpperCase()}</h3>
          <p className="mb-6 min-h-10 text-sm leading-relaxed text-[#E7F2F0]/50">{plan.blurb}</p>
          <div className="mb-8">
            {plan.monthly === null ? (
              <span className={`${display.className} text-4xl italic text-[#E7F2F0]`}>Custom</span>
            ) : (
              <span className="flex items-end gap-1">
                <span className="mt-2 self-start text-lg text-[#E7F2F0]/50">$</span>
                <span className={`${mono.className} text-5xl font-medium leading-none tracking-tight`}>
                  {yearly ? plan.yearly : plan.monthly}
                </span>
                <span className={`${mono.className} mb-1 text-sm text-[#E7F2F0]/45`}>/mo</span>
              </span>
            )}
          </div>
          <ul className="mb-10 flex-1 space-y-3">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm text-[#E7F2F0]/75">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7DE3E0]" strokeWidth={2.5} />
                {feature}
              </li>
            ))}
          </ul>
          <Link
            href={ctaHref}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
              plan.featured
                ? "bg-gradient-to-r from-[#7DE3E0] to-emerald-300 text-[#04191A] shadow-[0_12px_36px_-12px_rgba(125,227,224,0.6)] hover:-translate-y-0.5"
                : "border border-white/15 bg-white/5 text-[#E7F2F0] hover:bg-white/10"
            }`}
          >
            {plan.cta}
          </Link>
        </article>
      ))}
    </div>
  );
}

export function PricingBlock({ ctaHref, showHeading = true }: { ctaHref: string; showHeading?: boolean }) {
  const [yearly, setYearly] = useState(true);

  return (
    <>
      <div
        className={
          showHeading
            ? "mb-12 flex flex-wrap items-end justify-between gap-6"
            : "mb-10 flex flex-wrap items-end justify-end gap-6"
        }
      >
        {showHeading && (
          <div>
            <p className={`${mono.className} mb-4 text-xs tracking-[0.22em] text-[#7DE3E0]`}>PRICING</p>
            <h2 className={`${display.className} text-4xl font-medium leading-[1.02] md:text-5xl`}>
              Free to listen. <em className="text-[#7DE3E0]">Fair to create.</em>
            </h2>
          </div>
        )}
        <PlanToggle yearly={yearly} onChange={setYearly} />
      </div>

      <PlanCards yearly={yearly} ctaHref={ctaHref} />
    </>
  );
}

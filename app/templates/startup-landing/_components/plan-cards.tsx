import Link from "next/link";
import { Check } from "lucide-react";

import { PLANS } from "../_data";
import { mono } from "../_fonts";

export function PlanCards({ yearly }: { yearly: boolean }) {
  return (
    <div className="grid border-l border-t border-[#111110]/10 lg:grid-cols-3">
      {PLANS.map((plan) => (
        <article
          key={plan.name}
          className={`flex flex-col border-b border-r border-[#111110]/10 p-8 ${
            plan.featured ? "bg-[#111110] text-[#FAFAF7]" : ""
          }`}
        >
          <div className="mb-5 flex items-center justify-between">
            <h3 className={`${mono.className} text-xs tracking-[0.18em]`}>{plan.name.toUpperCase()}</h3>
            {plan.featured && (
              <span className={`${mono.className} bg-[#1D4ED8] px-2 py-0.5 text-[10px] font-medium text-white`}>
                MOST TEAMS
              </span>
            )}
          </div>

          <p
            className={`mb-6 min-h-10 text-[14px] leading-relaxed ${
              plan.featured ? "text-white/55" : "text-[#111110]/55"
            }`}
          >
            {plan.blurb}
          </p>

          <div className="mb-7">
            {plan.monthly === null ? (
              <span className="text-4xl font-bold tracking-tight">Custom</span>
            ) : (
              <span className="flex items-baseline gap-1.5">
                <span className={`${mono.className} text-5xl font-semibold tracking-tight`}>
                  ${yearly ? plan.yearly : plan.monthly}
                </span>
                <span
                  className={`${mono.className} text-sm ${
                    plan.featured ? "text-white/50" : "text-[#111110]/45"
                  }`}
                >
                  /mo
                </span>
              </span>
            )}
          </div>

          <ul
            className={`mb-9 space-y-3 border-t pt-6 ${
              plan.featured ? "border-white/15" : "border-[#111110]/10"
            }`}
          >
            {plan.features.map((feature) => (
              <li
                key={feature}
                className={`flex items-start gap-2.5 text-[14px] ${
                  plan.featured ? "text-white/80" : "text-[#111110]/75"
                }`}
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" strokeWidth={2.5} />
                {feature}
              </li>
            ))}
          </ul>

          <Link
            href={plan.ctaHref}
            className={`mt-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold transition-colors ${
              plan.featured
                ? "bg-[#1D4ED8] text-white hover:bg-[#2563EB]"
                : "border border-[#111110]/20 text-[#111110] hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            }`}
          >
            {plan.cta}
          </Link>
        </article>
      ))}
    </div>
  );
}

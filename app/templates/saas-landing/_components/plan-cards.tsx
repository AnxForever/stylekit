import Link from "next/link";
import { Check } from "lucide-react";

import { PLANS, TEMPLATE_BASE } from "../_data";
import { mono, serif } from "../_fonts";

export function PlanCards({ yearly }: { yearly: boolean }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {PLANS.map((plan) => (
        <article
          key={plan.name}
          className={`flex flex-col border p-8 ${
            plan.featured
              ? "border-[#FF4D00] bg-[#101014] shadow-[0_30px_60px_-30px_rgba(255,77,0,0.35)]"
              : "border-[#EDEAE0]/15"
          }`}
        >
          <div className="mb-6 flex items-center justify-between">
            <h3 className={`${mono.className} text-sm tracking-[0.18em]`}>{plan.name.toUpperCase()}</h3>
            {plan.featured && (
              <span className={`${mono.className} bg-[#FF4D00] px-2 py-0.5 text-[10px] font-medium text-[#0B0B0E]`}>
                MOST TEAMS
              </span>
            )}
          </div>
          <p className="mb-6 min-h-10 text-sm leading-relaxed text-[#EDEAE0]/50">{plan.blurb}</p>
          <p className="mb-8">
            {plan.monthly === null ? (
              <span className={`${serif.className} text-4xl italic`}>Custom</span>
            ) : (
              <>
                <span className={`${mono.className} text-5xl font-medium tracking-tight`}>
                  ${yearly ? plan.yearly : plan.monthly}
                </span>
                <span className={`${mono.className} text-sm text-[#EDEAE0]/40`}> /mo</span>
              </>
            )}
          </p>
          <ul className="mb-10 space-y-3">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm text-[#EDEAE0]/75">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D00]" strokeWidth={2.5} />
                {feature}
              </li>
            ))}
          </ul>
          <Link
            href={`${TEMPLATE_BASE}/contact`}
            className={`mt-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold transition-colors ${
              plan.featured
                ? "bg-[#FF4D00] text-[#0B0B0E] hover:bg-[#EDEAE0]"
                : "border border-[#EDEAE0]/25 text-[#EDEAE0] hover:border-[#FF4D00] hover:text-[#FF4D00]"
            }`}
          >
            {plan.cta}
          </Link>
        </article>
      ))}
    </div>
  );
}

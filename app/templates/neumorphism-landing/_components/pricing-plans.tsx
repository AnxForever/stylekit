"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";

import {
  PRICING,
  TEMPLATE_BASE,
  neuIn,
  neuOut,
  planPrice,
} from "../_data";

export function PricingPlans({
  headingLevel = "h2",
}: {
  headingLevel?: "h1" | "h2";
}) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly"
  );
  const headingClass = "text-2xl md:text-4xl font-bold text-gray-800 mb-4";

  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-3">
          Pricing
        </p>
        {headingLevel === "h1" ? (
          <h1 className={headingClass}>Simple, transparent pricing</h1>
        ) : (
          <h2 className={headingClass}>Simple, transparent pricing</h2>
        )}
        <p className="text-gray-500">No hidden fees. Cancel anytime.</p>

        {/* Billing toggle */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <span
            className={`text-sm font-medium ${
              billingCycle === "monthly" ? "text-gray-800" : "text-gray-400"
            }`}
          >
            Monthly
          </span>

          {/* Neumorphic toggle pill */}
          <button
            type="button"
            role="switch"
            aria-checked={billingCycle === "yearly"}
            aria-label="Toggle yearly billing"
            onClick={() =>
              setBillingCycle((c) => (c === "monthly" ? "yearly" : "monthly"))
            }
            className={`relative w-16 h-8 rounded-full transition-all duration-300 ${neuIn} focus:outline-none`}
          >
            <span
              className={`absolute top-1 w-6 h-6 rounded-full bg-indigo-600 transition-all duration-300 ${neuOut} ${
                billingCycle === "yearly" ? "left-9" : "left-1"
              }`}
            />
          </button>

          <span
            className={`text-sm font-medium ${
              billingCycle === "yearly" ? "text-gray-800" : "text-gray-400"
            }`}
          >
            Yearly
          </span>

          {billingCycle === "yearly" && (
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-semibold">
              Save 25%
            </span>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {PRICING.map((plan) => {
          const price = planPrice(plan, billingCycle);

          return (
            <div
              key={plan.name}
              className={`relative p-8 rounded-3xl transition-all duration-300 ${
                plan.highlighted
                  ? "bg-indigo-600 shadow-[8px_8px_16px_#b8bcc2,-8px_-8px_16px_#ffffff]"
                  : `bg-[#e0e5ec] ${neuOut}`
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full bg-white text-indigo-600 text-xs font-bold shadow-md">
                    Most popular
                  </span>
                </div>
              )}

              <h3
                className={`text-lg font-bold mb-1 ${
                  plan.highlighted ? "text-white" : "text-gray-800"
                }`}
              >
                {plan.name}
              </h3>
              <p
                className={`text-sm mb-6 ${
                  plan.highlighted ? "text-indigo-200" : "text-gray-500"
                }`}
              >
                {plan.description}
              </p>

              <div className="mb-6">
                <div className="flex items-end gap-1">
                  <span
                    className={`text-5xl font-bold leading-none ${
                      plan.highlighted ? "text-white" : "text-gray-800"
                    }`}
                  >
                    ¥{price}
                  </span>
                  <span
                    className={`text-sm mb-1 ${
                      plan.highlighted ? "text-indigo-200" : "text-gray-400"
                    }`}
                  >
                    /mo
                  </span>
                </div>
                {billingCycle === "yearly" && (
                  <p
                    className={`text-xs mt-1 ${
                      plan.highlighted ? "text-indigo-200" : "text-gray-400"
                    }`}
                  >
                    Billed annually · was ¥{plan.monthlyPrice}/mo
                  </p>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        plan.highlighted ? "text-indigo-200" : "text-indigo-600"
                      }`}
                    />
                    <span
                      className={
                        plan.highlighted ? "text-indigo-100" : "text-gray-600"
                      }
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={`${TEMPLATE_BASE}/contact`}
                className={`block w-full py-3 rounded-xl text-center font-semibold text-sm transition-all duration-200 ${
                  plan.highlighted
                    ? "bg-white text-indigo-600 shadow-[4px_4px_8px_rgba(55,48,163,0.25),-4px_-4px_8px_rgba(129,120,255,0.15)] hover:shadow-[2px_2px_4px_rgba(55,48,163,0.25),-2px_-2px_4px_rgba(129,120,255,0.15)]"
                    : `text-gray-700 ${neuOut} hover:shadow-[4px_4px_8px_#b8bcc2,-4px_-4px_8px_#ffffff] active:${neuIn}`
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

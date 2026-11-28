"use client";

export const dynamic = "force-static";

import { useState } from "react";
import Link from "next/link";

import { ComparisonTable } from "./_components/comparison-table";
import { FaqAccordion } from "./_components/faq-accordion";
import { BillingToggle, PlanCard } from "./_components/pricing-cards";
import { TemplateChrome } from "./_components/template-chrome";
import {
  CONTACT_HREF,
  FAQS,
  PLANS,
  TRUST_STATS,
  type BillingCycle,
} from "./_data";

export default function PricingPageTemplate() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const [selectedPlan, setSelectedPlan] = useState<string>("pro");

  return (
    <TemplateChrome active="home">
      {/* Hero / Header */}
      <section className="py-20 md:py-28 px-4 md:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block text-xs font-semibold text-emerald-600 uppercase tracking-widest mb-5 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
            Pricing
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-5">
            Simple, transparent{" "}
            <span className="text-emerald-500">pricing.</span>
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed max-w-xl mx-auto">
            No hidden fees. No surprise charges. Choose the plan that grows with you and cancel
            anytime.
          </p>

          {/* Billing toggle */}
          <BillingToggle cycle={billingCycle} onChange={setBillingCycle} />
        </div>
      </section>

      {/* Plan Cards */}
      <section id="plans" className="px-4 md:px-8 pb-24">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 items-stretch">
          {PLANS.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              cycle={billingCycle}
              isSelected={selectedPlan === plan.id}
              onSelect={() => setSelectedPlan(plan.id)}
            />
          ))}
        </div>
        <p className="text-center text-xs text-gray-400 mt-6">
          Click a plan card to select it. All paid plans include a 14-day free trial.
        </p>
      </section>

      {/* Trust strip */}
      <section className="bg-gray-50 border-y border-gray-100 py-10 px-4 md:px-8">
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-8 text-center">
          {TRUST_STATS.map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-1 min-w-[120px]">
              <span className="text-2xl font-extrabold text-gray-900">{item.stat}</span>
              <span className="text-xs text-gray-500">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section id="compare" className="px-4 md:px-8 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Full Feature Comparison</h2>
            <p className="text-gray-500 text-sm">
              Hover a row for details. Selected plan is highlighted.
            </p>
          </div>
          <ComparisonTable plans={PLANS} selectedPlan={selectedPlan} />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-gray-50 border-t border-gray-100 py-24 px-4 md:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Frequently Asked Questions</h2>
            <p className="text-sm text-gray-500">
              Still have questions?{" "}
              <Link href={CONTACT_HREF} className="text-emerald-600 hover:underline">
                Contact our team
              </Link>
              .
            </p>
          </div>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      {/* CTA Banner */}
      <section className="px-4 md:px-8 py-24">
        <div className="max-w-4xl mx-auto bg-gray-900 rounded-3xl px-8 py-16 text-center text-white relative overflow-hidden">
          {/* Decorative blobs */}
          <div className="absolute -top-16 -left-16 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 relative z-10">
            Ready to get started?
          </h2>
          <p className="text-gray-400 mb-8 text-sm leading-relaxed max-w-lg mx-auto relative z-10">
            Join over 10,000 teams already building with StyleKit. Start free, upgrade when you are
            ready.
          </p>
          <div className="flex flex-wrap justify-center gap-4 relative z-10">
            <Link
              href={CONTACT_HREF}
              className="bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-7 py-3 rounded-xl text-sm transition-colors shadow-lg shadow-emerald-500/30"
            >
              Start Free Trial
            </Link>
            <Link
              href={CONTACT_HREF}
              className="border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white font-semibold px-7 py-3 rounded-xl text-sm transition-colors"
            >
              Talk to Sales
            </Link>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}

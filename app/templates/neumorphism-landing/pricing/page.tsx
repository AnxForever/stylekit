import Link from "next/link";
import { ArrowRight, Check, MessagesSquare } from "lucide-react";

import { PricingPlans } from "../_components/pricing-plans";
import { TemplateChrome } from "../_components/template-chrome";
import {
  PLAN_INCLUDES,
  PRICING_FAQ,
  TEMPLATE_BASE,
  neuIn,
  neuOut,
  neuOutLg,
  neuSubtle,
} from "../_data";

export default function NeumorphismPricingPage() {
  return (
    <TemplateChrome active="pricing">
      <section className="py-16 md:py-24 px-6 md:px-8">
        <PricingPlans headingLevel="h1" />
      </section>

      {/* ── Every plan includes ────────────────────────────────────────────────── */}
      <section className="pb-16 px-6 md:px-8">
        <div className="max-w-5xl mx-auto">
          <div
            className={`grid grid-cols-2 md:grid-cols-4 gap-4 p-5 rounded-3xl ${neuIn}`}
          >
            {PLAN_INCLUDES.map((item) => (
              <div
                key={item}
                className="flex items-center justify-center gap-2 px-2 py-2 text-center"
              >
                <Check className="w-4 h-4 shrink-0 text-indigo-600" />
                <span className="text-xs font-medium text-gray-600">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────────────── */}
      <section className="pb-16 md:pb-24 px-6 md:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-3">
              Questions
            </p>
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800">
              Before you pick a plan
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {PRICING_FAQ.map((item) => (
              <div
                key={item.title}
                className={`p-6 rounded-2xl ${neuSubtle} transition-all duration-200 hover:shadow-[2px_2px_4px_#b8bcc2,-2px_-2px_4px_#ffffff]`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-9 h-9 shrink-0 rounded-xl ${neuIn} flex items-center justify-center`}
                  >
                    <MessagesSquare className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Closing CTA ────────────────────────────────────────────────────────── */}
      <section className="pb-16 md:pb-24 px-6 md:px-8">
        <div className="max-w-5xl mx-auto">
          <div className={`p-8 md:p-10 rounded-3xl ${neuOutLg}`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
                  Not sure which tier fits?
                </h2>
                <p className="text-sm text-gray-500">
                  Tell us how your team works and we will recommend a plan, or
                  start the trial and change it whenever you like.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href={`${TEMPLATE_BASE}/contact`}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-indigo-600 text-white font-semibold text-sm shadow-[6px_6px_12px_#b8bcc2,-6px_-6px_12px_#ffffff] hover:shadow-[4px_4px_8px_#b8bcc2,-4px_-4px_8px_#ffffff] active:shadow-[inset_2px_2px_6px_rgba(79,70,229,0.4)] transition-all duration-200"
                >
                  Talk to us
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={`${TEMPLATE_BASE}/features`}
                  className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-gray-700 font-semibold text-sm ${neuOut} hover:shadow-[4px_4px_8px_#b8bcc2,-4px_-4px_8px_#ffffff] transition-all duration-200`}
                >
                  Review features
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}

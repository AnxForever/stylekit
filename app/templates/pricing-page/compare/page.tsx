import Link from "next/link";

import { ComparisonTable } from "../_components/comparison-table";
import { FeatureValue } from "../_components/feature-value";
import { TemplateChrome } from "../_components/template-chrome";
import {
  CONTACT_HREF,
  FAQ_HREF,
  FEATURE_LABELS,
  PLANS,
  TEMPLATE_BASE,
  formatPrice,
} from "../_data";

export default function PricingComparePage() {
  return (
    <TemplateChrome active="compare">
      <section className="px-4 md:px-8 pt-20 pb-16 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block text-xs font-semibold text-emerald-600 uppercase tracking-widest mb-5 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
            Compare
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-5">
            Every feature, <span className="text-emerald-500">side by side.</span>
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed max-w-xl mx-auto">
            Monthly prices are shown below. Switch to yearly billing on the plans page to see the
            20% saving.
          </p>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-24">
        <div className="max-w-5xl mx-auto">
          {/* Desktop: comparison table */}
          <div className="hidden md:block">
            <ComparisonTable plans={PLANS} selectedPlan="pro" />
          </div>

          {/* Mobile: stacked plan cards */}
          <div className="md:hidden grid gap-6">
            {PLANS.map((plan) => {
              const isFree = plan.monthlyPrice === 0;
              const highlighted = plan.id === "pro";

              return (
                <article
                  key={plan.id}
                  className={`rounded-2xl border p-6 ${
                    highlighted
                      ? "border-emerald-300 ring-2 ring-emerald-100"
                      : "border-gray-200"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-bold">{plan.name}</h2>
                      <p className="mt-1 text-xs leading-relaxed text-gray-500">{plan.desc}</p>
                    </div>
                    {plan.badge && (
                      <span className="inline-flex shrink-0 items-center text-xs font-semibold bg-emerald-500 text-white px-3 py-1 rounded-full">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-5 flex items-end gap-1">
                    <span className="text-3xl font-extrabold tracking-tight">
                      {formatPrice(plan, "monthly")}
                    </span>
                    <span className="pb-1 text-xs text-gray-400">
                      {isFree ? "forever" : "/mo"}
                    </span>
                  </p>

                  <dl className="mt-6 divide-y divide-gray-100 border-t border-gray-100">
                    {FEATURE_LABELS.map((feat) => (
                      <div
                        key={feat.key}
                        className="flex items-center justify-between gap-4 py-3"
                      >
                        <dt className="text-sm text-gray-600">{feat.label}</dt>
                        <dd className="inline-flex justify-end">
                          <FeatureValue value={plan.features[feat.key]} highlighted={false} />
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <Link
                    href={CONTACT_HREF}
                    className={`mt-6 block text-center w-full py-3 rounded-xl font-semibold text-sm transition-colors ${
                      highlighted
                        ? "bg-emerald-500 text-white hover:bg-emerald-400"
                        : "bg-gray-900 text-white hover:bg-gray-800"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col items-center gap-3 text-center">
            <p className="text-xs text-gray-400">
              All paid plans include a 14-day free trial. No credit card required.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-5 text-sm">
              <Link href={FAQ_HREF} className="text-emerald-600 hover:underline">
                Read the FAQ
              </Link>
              <Link href={CONTACT_HREF} className="text-emerald-600 hover:underline">
                Talk to Sales
              </Link>
              <Link
                href={TEMPLATE_BASE}
                className="text-gray-500 hover:text-gray-900 transition-colors"
              >
                Back to plans
              </Link>
            </div>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}

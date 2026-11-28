import Link from "next/link";

import { FaqAccordion } from "../_components/faq-accordion";
import { TemplateChrome } from "../_components/template-chrome";
import { COMPARE_HREF, CONTACT_HREF, FAQS, SITE } from "../_data";

export default function PricingFaqPage() {
  return (
    <TemplateChrome active="faq">
      <section className="px-4 md:px-8 pt-20 pb-12 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block text-xs font-semibold text-emerald-600 uppercase tracking-widest mb-5 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
            FAQ
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-5">
            Questions, <span className="text-emerald-500">answered.</span>
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed max-w-xl mx-auto">
            Everything about billing, limits, and switching plans. If something is still unclear,
            our team is one message away.
          </p>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-24">
        <div className="max-w-2xl mx-auto">
          <FaqAccordion items={FAQS} />

          <div className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 px-6 py-8 text-center">
            <h2 className="text-lg font-bold mb-2">Still have questions?</h2>
            <p className="text-sm text-gray-500 leading-relaxed max-w-md mx-auto">
              Write to {SITE.supportEmail} or talk to our sales team about volume pricing, annual
              contracts, and migration support.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={CONTACT_HREF}
                className="bg-gray-900 text-white hover:bg-gray-800 font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
              >
                Contact our team
              </Link>
              <Link
                href={COMPARE_HREF}
                className="border border-gray-300 text-gray-700 hover:border-gray-400 hover:text-gray-900 font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
              >
                Compare plans
              </Link>
            </div>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}

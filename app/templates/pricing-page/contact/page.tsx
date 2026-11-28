import Link from "next/link";
import { Check } from "lucide-react";

import { ContactForm } from "../_components/contact-form";
import { TemplateChrome } from "../_components/template-chrome";
import { COMPARE_HREF, FAQ_HREF, SITE } from "../_data";

const SALES_POINTS = [
  "Volume pricing and annual contracts for growing teams.",
  "Migration help from your current billing provider.",
  "Security reviews, DPAs, and procurement paperwork.",
  "A named contact for Business and Enterprise accounts.",
];

export default function PricingContactPage() {
  return (
    <TemplateChrome active="contact">
      <section className="px-4 md:px-8 pt-20 pb-12 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block text-xs font-semibold text-emerald-600 uppercase tracking-widest mb-5 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
            Contact
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-5">
            Talk to <span className="text-emerald-500">sales.</span>
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed max-w-xl mx-auto">
            Tell us about your team and we will recommend the right plan, or put together a custom
            quote.
          </p>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-24">
        <div className="max-w-5xl mx-auto grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-2xl font-bold mb-4">What we can help with</h2>
            <ul className="space-y-3">
              {SALES_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-gray-600 leading-relaxed">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-100">
                    <Check className="h-3 w-3 text-emerald-600" strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-gray-200 bg-gray-50 p-6">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                Direct lines
              </p>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-gray-500">Sales</dt>
                  <dd className="font-medium text-gray-900">{SITE.salesEmail}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Support</dt>
                  <dd className="font-medium text-gray-900">{SITE.supportEmail}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Response time</dt>
                  <dd className="font-medium text-gray-900">{SITE.responseTime}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Hours</dt>
                  <dd className="font-medium text-gray-900">{SITE.hours}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 text-sm">
              <Link href={FAQ_HREF} className="text-emerald-600 hover:underline">
                Read the FAQ
              </Link>
              <Link
                href={COMPARE_HREF}
                className="text-gray-500 hover:text-gray-900 transition-colors"
              >
                Compare plans
              </Link>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </TemplateChrome>
  );
}

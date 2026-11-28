import Link from "next/link";

import { TemplateChrome } from "./_components/template-chrome";
import { COMPARE_HREF, FAQ_HREF, TEMPLATE_BASE } from "./_data";

export default function PricingPageNotFound() {
  return (
    <TemplateChrome active="not-found">
      <section className="px-4 md:px-8 py-24 md:py-32">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold text-emerald-600 uppercase tracking-widest mb-5">
            404 / Page not found
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-5">
            This page is not on the{" "}
            <span className="text-emerald-500">price list.</span>
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed max-w-lg mx-auto mb-10">
            The link may be out of date, or the plan changed names. The plans, the comparison table,
            and the FAQ are all still where they should be.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href={TEMPLATE_BASE}
              className="bg-gray-900 text-white hover:bg-gray-800 font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
            >
              Back to pricing
            </Link>
            <Link
              href={COMPARE_HREF}
              className="border border-gray-300 text-gray-700 hover:border-gray-400 hover:text-gray-900 font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
            >
              Compare plans
            </Link>
            <Link
              href={FAQ_HREF}
              className="text-sm text-emerald-600 hover:underline px-2 py-3"
            >
              Read the FAQ
            </Link>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}

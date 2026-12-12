import Link from "next/link";

import { TemplateChrome } from "./_components/template-chrome";
import { SITE, TEMPLATE_BASE } from "./_data";

export default function MagazineNotFound() {
  return (
    <TemplateChrome active="home">
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-20 md:py-28 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-4">
          404
        </p>
        <h1 className="mx-auto max-w-2xl font-serif text-4xl md:text-6xl font-bold tracking-tight leading-tight text-zinc-900">
          This page went to press without us.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-zinc-600">
          The story may have moved, or the link was never part of {SITE.name}. Start
          again from the latest stories.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={TEMPLATE_BASE}
            className="px-5 py-2.5 bg-red-600 text-white text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-red-700 transition-colors"
          >
            Back to the front page
          </Link>
          <Link
            href={`${TEMPLATE_BASE}/issues`}
            className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
          >
            All issues
          </Link>
        </div>
      </section>
    </TemplateChrome>
  );
}

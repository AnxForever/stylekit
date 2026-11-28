import Link from "next/link";

import { TemplateChrome } from "./_components/template-chrome";
import { PORTFOLIO_SITE, WORK_HREF } from "./_data";

export default function PortfolioNotFound() {
  return (
    <TemplateChrome active="not-found">
      <section className="px-4 md:px-8 lg:px-16 py-24 md:py-32">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-start gap-4 mb-6">
            <span className="inline-block w-4 h-4 bg-[#ff3366] mt-1 shrink-0" />
            <p className="text-sm font-medium tracking-widest uppercase text-gray-500">
              Error 404
            </p>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[96px] font-black tracking-tighter leading-[0.93] mb-8 md:mb-12 max-w-4xl">
            This page
            <br />
            <span className="relative inline-block">
              never shipped
              <span className="absolute -bottom-2 left-0 w-full h-[6px] bg-[#ff3366]" />
            </span>
            .
          </h1>

          <p className="text-base md:text-lg text-gray-500 max-w-lg leading-relaxed mb-10">
            The project may have moved, or the link is older than the site. The full index is still
            where it should be.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={PORTFOLIO_SITE.homeHref}
              className="px-6 py-3 bg-black text-white border-2 border-black text-sm font-semibold hover:bg-[#ff3366] hover:border-[#ff3366] transition-colors duration-200"
            >
              Back to home
            </Link>
            <Link
              href={WORK_HREF}
              className="px-6 py-3 bg-white text-black border-2 border-black text-sm font-semibold hover:bg-black hover:text-white transition-colors duration-200"
            >
              See all work
            </Link>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}

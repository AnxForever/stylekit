import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { TEMPLATE_BASE } from "./_data";
import { mono } from "./_fonts";

export default function StartupLandingNotFound() {
  return (
    <TemplateChrome active="home">
      <section className="grid min-h-[70vh] place-items-center border-b border-[#111110]/10 px-5 py-24">
        <div className="max-w-xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#1D4ED8]`}>404</span>
            <span className="h-px w-8 bg-[#1D4ED8]" />
            <span className={`${mono.className} text-[11px] tracking-[0.2em] text-[#111110]/45`}>
              NO SUCH PIPELINE
            </span>
          </div>
          <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.03em] md:text-[3.6rem]">
            This route
            <br />
            never <span className="text-[#1D4ED8]">ran.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-sm text-[15px] leading-relaxed text-[#111110]/55">
            Nothing is deployed at this address. The page may have moved, or it was retired the way every
            good preview environment should be.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={TEMPLATE_BASE}
              className="group inline-flex items-center gap-2 bg-[#111110] px-6 py-3.5 text-sm font-semibold text-[#FAFAF7] transition-colors hover:bg-[#1D4ED8]"
            >
              Return to Foundry
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={`${TEMPLATE_BASE}/contact`}
              className={`${mono.className} group inline-flex items-center gap-1.5 border-b border-[#111110]/25 pb-1 text-[13px] text-[#111110]/70 transition-colors hover:border-[#1D4ED8] hover:text-[#111110]`}
            >
              Report a broken link
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}

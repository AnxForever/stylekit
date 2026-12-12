import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { TEMPLATE_BASE } from "./_data";
import { mono, serif } from "./_fonts";

export default function SaasLandingNotFound() {
  return (
    <TemplateChrome active="home">
      <section className="relative z-10 grid min-h-[70vh] place-items-center border-b border-[#EDEAE0]/10 px-5 py-24 text-center md:px-8">
        <div>
          <p className={`${mono.className} mb-6 text-xs tracking-[0.22em] text-[#FF4D00]`}>404 / SIGNAL LOST</p>
          <h1 className={`${serif.className} mx-auto max-w-2xl text-[2.9rem] leading-[1.02] md:text-[4.4rem]`}>
            This route <em className="text-[#FF4D00]">timed out.</em>
          </h1>
          <p className="mx-auto mt-7 max-w-sm text-sm leading-relaxed text-[#EDEAE0]/55">
            Nothing is reporting at this address. The page may have moved, or it was never instrumented in the
            first place.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={TEMPLATE_BASE}
              className="group inline-flex items-center gap-2 bg-[#FF4D00] px-6 py-3.5 text-sm font-semibold text-[#0B0B0E] transition-colors hover:bg-[#EDEAE0]"
            >
              Return to Meridian
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={`${TEMPLATE_BASE}/contact`}
              className={`${mono.className} inline-flex items-center gap-2 border-b border-[#EDEAE0]/30 pb-1 text-sm text-[#EDEAE0]/70 transition-colors hover:border-[#FF4D00] hover:text-[#EDEAE0]`}
            >
              Report a broken link
            </Link>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { ROUTES } from "./_data";
import { display, mono } from "./_fonts";

export default function GlassLandingNotFound() {
  return (
    <TemplateChrome active="home">
      <section className="grid min-h-[60vh] place-items-center px-5 py-24 text-center md:px-8">
        <div>
          <p className={`${mono.className} mb-6 text-xs tracking-[0.22em] text-[#7DE3E0]`}>404 / SILENT TRACK</p>
          <h1 className={`${display.className} mx-auto max-w-2xl text-[3rem] font-medium leading-[0.98] tracking-tight md:text-[4.4rem]`}>
            This room has <em className="text-[#7DE3E0]">no signal.</em>
          </h1>
          <p className="mx-auto mt-7 max-w-md text-sm leading-relaxed text-[#E7F2F0]/55">
            The page may have moved, or it was never placed on the stage in the first place. Head back to
            the landing page and start the mix again.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={ROUTES.home}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7DE3E0] to-emerald-300 px-6 py-3.5 text-sm font-semibold text-[#04191A] shadow-[0_14px_44px_-12px_rgba(125,227,224,0.65)] transition-transform hover:-translate-y-0.5"
            >
              Return to Nocturne
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={ROUTES.features}
              className={`${mono.className} inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-[11px] tracking-[0.16em] text-[#E7F2F0] backdrop-blur-md transition-colors hover:bg-white/10`}
            >
              BROWSE THE ENGINE
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}

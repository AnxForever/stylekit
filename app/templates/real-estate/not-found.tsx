import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { LISTING_BASE, archivo, mono, serifItalic } from "./_data";

export default function RealEstateNotFound() {
  return (
    <TemplateChrome active="home">
      <section className="relative z-10 grid min-h-[70vh] place-items-center px-5 py-20">
        <div className="max-w-xl text-center">
          <p className={`${mono.className} text-[11px] tracking-[0.24em] text-[#B4552D]`}>404 / OFF THE REGISTER</p>
          <h1 className={`${archivo.className} mt-6 text-5xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] md:text-7xl`}>
            This house
            <br />
            <span className={`${serifItalic.className} font-normal normal-case text-[#B4552D]`}>is not listed.</span>
          </h1>
          <p className={`${serifItalic.className} mx-auto mt-7 max-w-md text-lg leading-relaxed text-[#1A1712]/65`}>
            The record may have closed, or it was never on the register. The current listings are all here.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
            <Link
              href={LISTING_BASE}
              className="group inline-flex items-center gap-2 bg-[#B4552D] px-6 py-3 text-sm font-semibold text-[#F7F6F3] transition-colors hover:bg-[#9C4423]"
            >
              Browse the listings
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/templates/real-estate"
              className={`${mono.className} border-b border-[#1A1712]/30 pb-1 text-[12px] tracking-[0.12em] text-[#1A1712]/65 transition-colors hover:border-[#B4552D] hover:text-[#B4552D]`}
            >
              RETURN TO HAUS
            </Link>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}

import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { display, mono } from "./_fonts";
import { TRAVEL_ROUTES } from "./_data";

export default function TravelNotFound() {
  return (
    <TemplateChrome active="home">
      <section className="relative z-10">
        <div className="mx-auto grid max-w-6xl min-h-[60vh] place-items-center px-5 py-20 md:px-8">
          <div className="max-w-xl text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-[#C2571B]/40 text-[#C2571B]">
              <Compass className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <p className={`${mono.className} mt-8 text-[11px] tracking-[0.2em] text-[#A89A85]`}>404 / OFF THE MAP</p>
            <h1 className={`${display.className} mt-5 text-[3.5rem] leading-[0.9] md:text-[5.5rem]`}>
              This route has
              <br />
              <em className="text-[#C2571B]">no ferry.</em>
            </h1>
            <p className="mx-auto mt-6 max-w-sm text-base leading-relaxed text-[#6F6151]">
              The page may have moved, or it was never on the itinerary. The desk would put you back on the road in a minute.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href={TRAVEL_ROUTES.home}
                className="group inline-flex items-center gap-2 bg-[#C2571B] px-6 py-3.5 text-sm font-semibold text-[#F6F1E7] transition-colors hover:bg-[#9E4413]"
              >
                Back to Wayfare
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={TRAVEL_ROUTES.stays}
                className="text-sm text-[#6F6151] underline-offset-4 transition-colors hover:text-[#C2571B] hover:underline"
              >
                Browse all stays
              </Link>
            </div>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  RETURNS_ROWS,
  ROUTES,
  SHIPPING_ROWS,
  STANDARDS,
  STUDIO_FACTS,
  STUDIO_STORY,
  mono,
} from "../_data";

export const metadata: Metadata = {
  title: "About Mono Goods",
  description: "The story behind Mono Goods, plus how shipping, delivery, and returns work.",
};

export default function AboutPage() {
  return (
    <TemplateChrome active="about">
      <main>
        {/* ── Story ───────────────────────────────────────────────── */}
        <section className="border-b border-[#E6DFCE]">
          <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20">
            <p className={`${mono.className} mb-6 flex items-center gap-2.5 text-[11px] tracking-[0.22em] text-[#6E6656]`}>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E8A317]" />
              THE STUDIO — COPENHAGEN, SINCE 2016
            </p>
            <h1 className="max-w-3xl text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.02em] md:text-[3.6rem]">
              A small studio, making fewer things{" "}
              <span className="text-[#E8A317]">properly</span>.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5A5346] md:text-lg">
              Lighting, seating, and tabletop pieces made from honest materials and built to be
              repaired, not replaced. Photographed plainly, priced fairly, shipped anywhere.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#E6DFCE] bg-[#E6DFCE] md:grid-cols-4">
              {STUDIO_FACTS.map((fact) => (
                <div key={fact.label} className="bg-[#FBF8F0] px-6 py-7">
                  <p className={`${mono.className} text-[10px] uppercase tracking-[0.16em] text-[#98907E]`}>{fact.label}</p>
                  <p className="mt-2 text-lg font-semibold text-[#1B1712]">{fact.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-14 grid gap-10 border-t border-[#E6DFCE] pt-10 md:grid-cols-[0.4fr_0.6fr] md:gap-16">
              <p className={`${mono.className} text-[11px] tracking-[0.22em] text-[#E8A317]`}>OUR STORY</p>
              <div className="max-w-2xl space-y-5 text-[15px] leading-relaxed text-[#5A5346]">
                {STUDIO_STORY.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Our standards ───────────────────────────────────────── */}
        <section className="bg-[#1B1712] text-[#F5F1E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <h2 className="max-w-lg text-4xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-5xl">
                The standards behind every object.
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-[#B8B0A0]">
                We would rather make fewer things properly. These three promises apply to every
                piece in the catalog, from the $68 carafe to the $890 chair.
              </p>
            </div>

            <div className="grid gap-px overflow-hidden rounded-2xl bg-[#3A342A] sm:grid-cols-3">
              {STANDARDS.map((standard) => (
                <div key={standard.title} className="bg-[#1B1712] p-8">
                  <span className="mb-6 inline-grid h-11 w-11 place-items-center rounded-full bg-[#E8A317]">
                    <standard.icon className="h-5 w-5 text-[#1B1712]" strokeWidth={2} />
                  </span>
                  <h3 className="mb-2.5 text-xl font-semibold">{standard.title}</h3>
                  <p className="text-sm leading-relaxed text-[#B8B0A0]">{standard.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Shipping + returns ──────────────────────────────────── */}
        <section className="border-b border-[#E6DFCE]">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className={`${mono.className} mb-4 text-[11px] tracking-[0.22em] text-[#E8A317]`}>SHIPPING</p>
              <h2 className="text-3xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-4xl">
                Getting it to your room.
              </h2>
              <div className="mt-8 border-t border-[#E6DFCE]">
                {SHIPPING_ROWS.map((row) => (
                  <div key={row.title} className="border-b border-[#E6DFCE] py-6">
                    <h3 className="text-base font-semibold">{row.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6E6656]">{row.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className={`${mono.className} mb-4 text-[11px] tracking-[0.22em] text-[#E8A317]`}>RETURNS</p>
              <h2 className="text-3xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-4xl">
                Keeping it in use.
              </h2>
              <div className="mt-8 border-t border-[#E6DFCE]">
                {RETURNS_ROWS.map((row) => (
                  <div key={row.title} className="border-b border-[#E6DFCE] py-6">
                    <h3 className="text-base font-semibold">{row.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6E6656]">{row.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Catalog call to action ──────────────────────────────── */}
        <section className="bg-[#FBF8F0]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-14 md:px-8 md:py-20">
            <div>
              <p className={`${mono.className} mb-3 text-[11px] tracking-[0.22em] text-[#E8A317]`}>THE CATALOG</p>
              <h2 className="max-w-lg text-3xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-4xl">
                Eight objects, chosen slowly.
              </h2>
            </div>
            <Link
              href={ROUTES.shop}
              className="group inline-flex items-center gap-2 rounded-full bg-[#1B1712] px-6 py-3.5 text-sm font-semibold text-[#F5F1E6] transition-transform hover:-translate-y-0.5"
            >
              Browse the catalog
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </section>
      </main>
    </TemplateChrome>
  );
}

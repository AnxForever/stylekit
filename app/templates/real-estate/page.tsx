"use client";

export const dynamic = "force-static";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, Phone, Search, X } from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import { HeroIllustration } from "./_components/facades";
import { PropertyCard } from "./_components/property-card";
import { SelectField } from "./_components/select-field";
import {
  AGENTS,
  KINDS,
  LOCATIONS,
  NEIGHBORHOODS,
  PRICES,
  PROPERTIES,
  PULL_QUOTE,
  STATS,
  STEPS,
  archivo,
  filterProperties,
  initials,
  mono,
  serif,
  serifItalic,
} from "./_data";

export default function RealEstateTemplate() {
  const [location, setLocation] = useState("All areas");
  const [homeType, setHomeType] = useState("All types");
  const [price, setPrice] = useState("Any price");
  const [saved, setSaved] = useState<string[]>(["The Ridgeline House"]);

  const toggleSave = (name: string) =>
    setSaved((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));

  const filtered = filterProperties(location, homeType, price);

  const activeFilters: { label: string; clear: () => void }[] = [];
  if (location !== "All areas") activeFilters.push({ label: location, clear: () => setLocation("All areas") });
  if (homeType !== "All types") activeFilters.push({ label: homeType, clear: () => setHomeType("All types") });
  if (price !== "Any price") activeFilters.push({ label: price, clear: () => setPrice("Any price") });

  const clearAll = () => {
    setLocation("All areas");
    setHomeType("All types");
    setPrice("Any price");
  };

  return (
    <TemplateChrome active="home">
      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="relative z-10">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-14 md:grid-cols-[1.02fr_0.98fr] md:items-center md:gap-16 md:px-8 md:pb-24 md:pt-20">
          <div>
            <p className={`${mono.className} haus-rise mb-6 flex items-center gap-2.5 text-[11px] tracking-[0.24em] text-[#B4552D]`}>
              <span className="inline-block h-2 w-2 bg-[#B4552D]" />
              ARCHITECTURAL BROKERAGE — SINCE 2011
            </p>
            <h1
              className={`${archivo.className} haus-rise text-[2.7rem] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-[#1A1712] md:text-[4.1rem]`}
              style={{ animationDelay: "80ms" }}
            >
              Houses with
              <br />
              <span className={`${serifItalic.className} font-normal normal-case text-[#B4552D]`}>good bones,</span>
              <br />
              sold plainly.
            </h1>
            <p
              className="haus-rise mt-7 max-w-md text-base leading-relaxed text-[#1A1712]/65 md:text-lg"
              style={{ animationDelay: "160ms" }}
            >
              HAUS is an architectural brokerage for modern homes — modernist landmarks, warehouse conversions, and
              newly drawn houses. We only list places worth the walk-through.
            </p>

            <div
              className="haus-rise mt-9 border border-[#1A1712]/15 bg-[#FBFAF7]"
              style={{ animationDelay: "240ms" }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_1fr_auto]">
                <div className="px-4 py-3">
                  <SelectField label="LOCATION" value={location} options={LOCATIONS} onChange={setLocation} />
                </div>
                <div className="border-t border-[#1A1712]/12 px-4 py-3 sm:border-l sm:border-t-0">
                  <SelectField label="TYPE" value={homeType} options={KINDS} onChange={setHomeType} />
                </div>
                <div className="border-t border-[#1A1712]/12 px-4 py-3 sm:border-l sm:border-t-0">
                  <SelectField label="PRICE" value={price} options={PRICES} onChange={setPrice} />
                </div>
                <a
                  href="#listings"
                  className="flex items-center justify-center gap-2 bg-[#B4552D] px-6 py-4 text-sm font-semibold text-[#F7F6F3] transition-colors hover:bg-[#9C4423]"
                >
                  <Search className="h-4 w-4" />
                  Search homes
                </a>
              </div>
            </div>

            <p className={`${mono.className} haus-rise mt-7 text-[11px] tracking-[0.16em] text-[#1A1712]/40`} style={{ animationDelay: "320ms" }}>
              410 HOMES PLACED · MARIN TO SAVANNAH · BY APPOINTMENT
            </p>
          </div>

          {/* Hero architectural illustration */}
          <div className="haus-rise" style={{ animationDelay: "200ms" }}>
            <div className="border border-[#1A1712]/12 bg-[#F1EADF]">
              <div className="w-full" style={{ aspectRatio: "600 / 470" }}>
                <HeroIllustration />
              </div>
              <div className="flex items-center justify-between border-t border-[#1A1712]/12 px-4 py-3">
                <span className={`${mono.className} text-[10px] tracking-[0.24em] text-[#1A1712]/45`}>HAUS NO. 01</span>
                <span className={`${serifItalic.className} text-sm text-[#1A1712]/70`}>The Ridgeline House, Marin County</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Listings ────────────────────────────────────────────── */}
      <section id="listings" className="relative z-10 border-t border-[#1A1712]/12">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={`${mono.className} mb-4 text-[11px] tracking-[0.24em] text-[#B4552D]`}>SELECTED LISTINGS</p>
              <h2 className={`${archivo.className} text-3xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-[2.6rem]`}>
                Currently on the <span className={`${serifItalic.className} font-normal text-[#B4552D]`}>market</span>.
              </h2>
            </div>
            <p className={`${mono.className} text-[13px] text-[#1A1712]/50`}>
              {filtered.length} of {PROPERTIES.length} homes
            </p>
          </div>

          {activeFilters.length > 0 && (
            <div className="mb-8 flex flex-wrap items-center gap-2">
              <span className={`${mono.className} mr-1 text-[10px] tracking-[0.22em] text-[#1A1712]/40`}>FILTERED BY</span>
              {activeFilters.map((filter) => (
                <button
                  key={filter.label}
                  type="button"
                  onClick={filter.clear}
                  className="flex items-center gap-1.5 border border-[#1A1712]/20 px-3 py-1 text-sm text-[#1A1712]/80 transition-colors hover:border-[#B4552D] hover:text-[#B4552D]"
                >
                  {filter.label}
                  <X className="h-3 w-3" />
                </button>
              ))}
              <button type="button" onClick={clearAll} className={`${mono.className} ml-1 text-[11px] tracking-[0.14em] text-[#B4552D] underline-offset-4 hover:underline`}>
                CLEAR ALL
              </button>
            </div>
          )}

          {filtered.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((property, i) => (
                <PropertyCard
                  key={property.name}
                  property={property}
                  index={i}
                  saved={saved.includes(property.name)}
                  onToggle={() => toggleSave(property.name)}
                />
              ))}
            </div>
          ) : (
            <div className="border border-[#1A1712]/15 bg-[#FBFAF7] px-6 py-20 text-center">
              <p className={`${serifItalic.className} text-2xl text-[#1A1712]/70`}>No homes match this search just yet.</p>
              <p className={`${mono.className} mx-auto mt-3 max-w-sm text-[12px] leading-relaxed text-[#1A1712]/45`}>
                Try widening the price or area — new listings post to the studio every Thursday.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-7 inline-flex items-center gap-2 bg-[#B4552D] px-5 py-2.5 text-sm font-semibold text-[#F7F6F3] transition-colors hover:bg-[#9C4423]"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── Neighborhoods ───────────────────────────────────────── */}
      <section id="neighborhoods" className="relative z-10 border-t border-[#1A1712]/12 bg-[#F2EFE8]">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={`${mono.className} mb-4 text-[11px] tracking-[0.24em] text-[#B4552D]`}>WHERE WE WORK</p>
              <h2 className={`${archivo.className} text-3xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-[2.6rem]`}>
                Browse by <span className={`${serifItalic.className} font-normal text-[#B4552D]`}>neighborhood</span>.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#1A1712]/55">
              Six markets, one bench of agents who live in them. Every listing is walked before it is written up.
            </p>
          </div>

          <div className="grid gap-px border border-[#1A1712]/12 bg-[#1A1712]/12 sm:grid-cols-2 lg:grid-cols-5">
            {NEIGHBORHOODS.map((n) => (
              <Link key={n.name} href="/templates/real-estate/listings" className="group flex flex-col bg-[#F2EFE8] p-6 transition-colors hover:bg-[#F7F6F3]">
                <div className="flex items-start justify-between">
                  <p className={`${mono.className} text-3xl text-[#1A1712]`}>
                    {n.count}
                    <span className="text-base text-[#1A1712]/40"> homes</span>
                  </p>
                  <ArrowUpRight className="h-4 w-4 text-[#1A1712]/30 transition-colors group-hover:text-[#B4552D]" />
                </div>
                <h3 className="mt-6 text-lg font-semibold">{n.name}</h3>
                <p className={`${mono.className} mt-1 text-[11px] tracking-[0.12em] text-[#1A1712]/45`}>{n.place}</p>
                <p className={`${serifItalic.className} mt-4 text-[15px] leading-relaxed text-[#1A1712]/65`}>{n.note}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ─────────────────────────────────────────────── */}
      <section id="process" className="relative z-10 border-t border-[#1A1712]/12">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:px-8 md:py-28">
          <div>
            <p className={`${mono.className} mb-4 text-[11px] tracking-[0.24em] text-[#B4552D]`}>THE PROCESS</p>
            <h2 className={`${archivo.className} text-3xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-[2.6rem]`}>
              How a HAUS <span className={`${serifItalic.className} font-normal text-[#B4552D]`}>purchase</span> goes.
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-[#1A1712]/65">
              From first brief to keys in hand, four steps and a single point of contact. No handoffs, no surprises at
              the closing table.
            </p>
            <Link href="/templates/real-estate/listings" className={`${mono.className} mt-8 inline-flex items-center gap-2 border-b border-[#1A1712]/30 pb-1 text-[13px] tracking-[0.12em] text-[#1A1712]/70 transition-colors hover:border-[#B4552D] hover:text-[#B4552D]`}>
              START WITH THE LISTINGS
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-[#1A1712]/12 border-y border-[#1A1712]/12">
            {STEPS.map((step) => (
              <div key={step.no} className="flex gap-6 py-7">
                <span className={`${mono.className} shrink-0 text-2xl text-[#B4552D]`}>{step.no}</span>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#1A1712]/60">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats band ──────────────────────────────────────────── */}
      <section className="relative z-10 bg-[#1A1712] text-[#F7F6F3]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <p className={`${mono.className} mb-10 text-[11px] tracking-[0.24em] text-[#C9754E]`}>BY THE NUMBERS</p>
          <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.value} className="border-l border-[#F7F6F3]/15 pl-5 pr-4">
                <p className={`${mono.className} text-4xl tracking-tight text-[#C9754E] md:text-5xl`}>{stat.value}</p>
                <p className="mt-3 text-[13px] leading-snug text-[#F7F6F3]/55">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Agents ──────────────────────────────────────────────── */}
      <section className="relative z-10 border-t border-[#1A1712]/12">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={`${mono.className} mb-4 text-[11px] tracking-[0.24em] text-[#B4552D]`}>THE AGENTS</p>
              <h2 className={`${archivo.className} text-3xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-[2.6rem]`}>
                People who read the <span className={`${serifItalic.className} font-normal text-[#B4552D]`}>drawings</span>.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#1A1712]/55">
              Small by design. Three partners, each anchored in one region, each with a decade of closings behind them.
            </p>
          </div>

          <div className="grid gap-px border border-[#1A1712]/12 bg-[#1A1712]/12 md:grid-cols-3">
            {AGENTS.map((agent) => (
              <div key={agent.name} className="flex flex-col bg-[#F7F6F3] p-7">
                <div className="flex items-center gap-4">
                  <span className={`${archivo.className} grid h-14 w-14 place-items-center border border-[#1A1712]/20 text-lg font-semibold tracking-tight text-[#1A1712]`}>
                    {initials(agent.name)}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold leading-tight">{agent.name}</h3>
                    <p className={`${mono.className} mt-1 text-[11px] tracking-[0.12em] text-[#1A1712]/50`}>{agent.role}</p>
                  </div>
                </div>
                <p className={`${serifItalic.className} mt-5 text-[15px] leading-relaxed text-[#1A1712]/70`}>{agent.note}</p>
                <div className="mt-auto flex items-center gap-4 pt-6">
                  <span className={`${mono.className} text-[10px] tracking-[0.2em] text-[#1A1712]/40`}>{agent.area.toUpperCase()}</span>
                  <a href={agent.phoneHref} aria-label={`Call ${agent.name}`} className="ml-auto text-[#1A1712]/50 transition-colors hover:text-[#B4552D]">
                    <Phone className="h-4 w-4" />
                  </a>
                  <a href={`mailto:${agent.email}`} aria-label={`Email ${agent.name}`} className="text-[#1A1712]/50 transition-colors hover:text-[#B4552D]">
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonial ─────────────────────────────────────────── */}
      <section className="relative z-10 border-t border-[#1A1712]/12 bg-[#F2EFE8]">
        <div className="mx-auto max-w-4xl px-5 py-24 text-center md:px-8 md:py-32">
          <p className={`${serif.className} mb-4 text-5xl leading-none text-[#B4552D]`}>&ldquo;</p>
          <blockquote className={`${serif.className} text-2xl leading-[1.4] text-[#1A1712]/90 md:text-[2rem]`}>
            {PULL_QUOTE.quote}
          </blockquote>
          <figcaption className="mt-8">
            <p className="text-sm font-semibold">{PULL_QUOTE.name}</p>
            <p className={`${mono.className} mt-1.5 text-[11px] tracking-[0.14em] text-[#1A1712]/45`}>{PULL_QUOTE.detail}</p>
          </figcaption>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section className="relative z-10 bg-[#B4552D] text-[#F7F6F3]">
        <div className="mx-auto max-w-6xl px-5 py-20 text-center md:px-8 md:py-28">
          <p className={`${mono.className} mb-6 text-[11px] tracking-[0.24em] text-[#F7F6F3]/70`}>START THE SEARCH</p>
          <h2 className={`${archivo.className} mx-auto max-w-3xl text-4xl font-extrabold uppercase leading-[0.98] tracking-[-0.02em] md:text-6xl`}>
            Find the house
            <br />
            <span className={`${serifItalic.className} font-normal normal-case`}>that was drawn</span>
            <br />
            for you.
          </h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
            <Link
              href="/templates/real-estate/about#contact"
              className="group inline-flex items-center gap-2 bg-[#F7F6F3] px-7 py-4 text-sm font-semibold text-[#1A1712] transition-transform hover:-translate-y-0.5"
            >
              Book a private tour
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a href="tel:+14155550170" className={`${mono.className} text-[13px] tracking-[0.12em] text-[#F7F6F3]/80 hover:underline`}>(415) 555-0170</a>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}

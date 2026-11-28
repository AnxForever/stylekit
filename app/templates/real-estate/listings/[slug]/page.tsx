import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Bath, Bed, Mail, MapPin, Phone, Ruler } from "lucide-react";

import { TemplateChrome } from "../../_components/template-chrome";
import { Facade } from "../../_components/facades";
import { ContactForm } from "../../_components/contact-form";
import {
  AGENTS,
  LISTING_BASE,
  PALETTES,
  PROPERTIES,
  archivo,
  initials,
  mono,
  serifItalic,
  usd,
} from "../../_data";

export function generateStaticParams() {
  return PROPERTIES.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const property = PROPERTIES.find((entry) => entry.slug === slug);
  return property
    ? { title: `${property.name} - HAUS Architectural Brokerage`, description: property.caption }
    : { title: "Listing not found - HAUS Architectural Brokerage" };
}

export default async function ListingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const property = PROPERTIES.find((entry) => entry.slug === slug);
  if (!property) notFound();

  const agent = AGENTS.find((entry) => entry.name === property.agent) ?? AGENTS[0];
  const related = PROPERTIES.filter((entry) => entry.slug !== property.slug).slice(0, 3);

  return (
    <TemplateChrome active="listings">
      <article>
        {/* ── Record header ─────────────────────────────────────── */}
        <section className="relative z-10 border-b border-[#1A1712]/12">
          <div className="mx-auto max-w-6xl px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-14">
            <Link
              href={LISTING_BASE}
              className={`${mono.className} inline-flex items-center gap-2 text-[10px] tracking-[0.18em] text-[#1A1712]/45 transition-colors hover:text-[#B4552D]`}
            >
              <ArrowLeft className="h-3 w-3" />
              ALL LISTINGS
            </Link>

            <div className="mt-8 grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-end">
              <div>
                <p className={`${mono.className} flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] tracking-[0.16em] text-[#1A1712]/45`}>
                  <span>{property.kind.toUpperCase()}</span>
                  <span aria-hidden>·</span>
                  <span>{property.neighborhood.toUpperCase()}</span>
                  <span aria-hidden>·</span>
                  <span>{property.listed.toUpperCase()}</span>
                </p>
                <h1 className={`${archivo.className} mt-5 text-[2.6rem] font-extrabold uppercase leading-[0.95] tracking-[-0.02em] md:text-[3.8rem]`}>
                  {property.name}
                </h1>
                <p className={`${mono.className} mt-5 flex items-center gap-2 text-[12px] text-[#1A1712]/55`}>
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  {property.address}
                </p>
              </div>

              <div className="border border-[#1A1712]/15 bg-[#FBFAF7] p-5">
                <p className={`${mono.className} text-[10px] tracking-[0.22em] text-[#1A1712]/40`}>ASKING</p>
                <p className={`${mono.className} mt-1 text-3xl text-[#B4552D]`}>{usd(property.price)}</p>
                <div className={`${mono.className} mt-5 grid grid-cols-3 gap-px border-t border-[#1A1712]/12 pt-4 text-[12px] text-[#1A1712]/70`}>
                  <span className="flex items-center gap-1.5">
                    <Bed className="h-3.5 w-3.5" />
                    {property.beds} bd
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Bath className="h-3.5 w-3.5" />
                    {property.baths} ba
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Ruler className="h-3.5 w-3.5" />
                    {property.sqft.toLocaleString("en-US")} sqft
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Gallery ───────────────────────────────────────────── */}
        <section className="relative z-10">
          <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
            <div className="grid gap-6 md:grid-cols-2">
              {property.gallery.map((frame, index) => (
                <figure
                  key={frame.label}
                  className={index === 0 ? "border border-[#1A1712]/12 bg-[#F1EADF] md:col-span-2" : "border border-[#1A1712]/12 bg-[#F1EADF]"}
                >
                  <div style={{ aspectRatio: index === 0 ? "16 / 9" : "4 / 3", backgroundColor: PALETTES[frame.palette].sky }}>
                    <Facade variant={frame.facade} palette={PALETTES[frame.palette]} />
                  </div>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1A1712]/12 px-4 py-3">
                    <span className={`${mono.className} text-[10px] tracking-[0.24em] text-[#1A1712]/45`}>{frame.label}</span>
                    <span className={`${serifItalic.className} text-sm text-[#1A1712]/70`}>{frame.note}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className={`${mono.className} mt-4 text-[10px] tracking-[0.14em] text-[#1A1712]/35`}>
              ILLUSTRATED ELEVATIONS · MEASURED DRAWINGS AVAILABLE ON REQUEST
            </p>
          </div>
        </section>

        {/* ── Description + record ──────────────────────────────── */}
        <section className="relative z-10 border-t border-[#1A1712]/12">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:px-8 md:py-24">
            <div>
              <p className={`${mono.className} mb-4 text-[11px] tracking-[0.24em] text-[#B4552D]`}>THE HOUSE</p>
              <h2 className={`${archivo.className} text-3xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-[2.4rem]`}>
                {property.era.split(" · ")[0]}, <span className={`${serifItalic.className} font-normal text-[#B4552D]`}>{property.neighborhood}</span>.
              </h2>
              <p className={`${serifItalic.className} mt-6 text-lg leading-relaxed text-[#1A1712]/70`}>{property.caption}</p>
              {property.description.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="mt-5 text-[15px] leading-8 text-[#1A1712]/65">
                  {paragraph}
                </p>
              ))}
            </div>

            <div>
              <div className="border border-[#1A1712]/15 bg-[#FBFAF7] p-6">
                <p className={`${mono.className} mb-4 text-[11px] tracking-[0.24em] text-[#B4552D]`}>IN THE RECORD</p>
                <ul className={`${mono.className} divide-y divide-[#1A1712]/10 text-[12px] text-[#1A1712]/70`}>
                  {property.features.map((feature) => (
                    <li key={feature} className="flex gap-3 py-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#B4552D]" aria-hidden />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-px border border-[#1A1712]/12 bg-[#1A1712]/12">
                {property.facts.map((fact) => (
                  <div key={fact.label} className="bg-[#F7F6F3] px-4 py-4">
                    <dt className={`${mono.className} text-[10px] tracking-[0.18em] text-[#1A1712]/40`}>{fact.label.toUpperCase()}</dt>
                    <dd className="mt-1.5 text-[14px] font-medium">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ── Map placeholder ───────────────────────────────────── */}
        <section className="relative z-10 border-t border-[#1A1712]/12 bg-[#F2EFE8]">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
            <div className="relative overflow-hidden border border-[#1A1712]/15">
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(#1A1712 1px, transparent 1px), linear-gradient(90deg, #1A1712 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                  opacity: 0.07,
                }}
              />
              <div className="relative p-6 md:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className={`${mono.className} text-[10px] tracking-[0.24em] text-[#1A1712]/40`}>MAP PLACEHOLDER</span>
                  <span className={`${mono.className} text-[10px] tracking-[0.16em] text-[#1A1712]/40`}>{property.coords}</span>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center bg-[#B4552D] text-[#F7F6F3]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-lg font-semibold leading-tight">{property.address}</p>
                    <p className={`${mono.className} mt-1 text-[11px] tracking-[0.14em] text-[#1A1712]/50`}>
                      {property.neighborhood.toUpperCase()}, {property.region.toUpperCase()}
                    </p>
                  </div>
                </div>
                <p className={`${serifItalic.className} mt-6 max-w-xl text-[16px] leading-relaxed text-[#1A1712]/70`}>{property.mapNote}</p>
                <p className={`${mono.className} mt-6 text-[10px] tracking-[0.14em] text-[#1A1712]/35`}>
                  DROP AN EMBEDDED MAP OR A SURVEY PLAN INTO THIS BLOCK
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Agent + tour request ──────────────────────────────── */}
        <section id="tour" className="relative z-10 border-t border-[#1A1712]/12">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[0.85fr_1.15fr] md:gap-16 md:px-8 md:py-24">
            <div>
              <p className={`${mono.className} mb-4 text-[11px] tracking-[0.24em] text-[#B4552D]`}>YOUR AGENT</p>
              <div className="flex items-center gap-4">
                <span className={`${archivo.className} grid h-14 w-14 place-items-center border border-[#1A1712]/20 text-lg font-semibold tracking-tight`}>
                  {initials(agent.name)}
                </span>
                <div>
                  <h2 className="text-lg font-semibold leading-tight">{agent.name}</h2>
                  <p className={`${mono.className} mt-1 text-[11px] tracking-[0.12em] text-[#1A1712]/50`}>{agent.role}</p>
                </div>
              </div>
              <p className={`${serifItalic.className} mt-5 text-[15px] leading-relaxed text-[#1A1712]/70`}>{agent.note}</p>
              <div className="mt-6 space-y-2 border-t border-[#1A1712]/12 pt-5">
                <a href={agent.phoneHref} className={`${mono.className} flex items-center gap-2 text-[12px] text-[#1A1712]/60 transition-colors hover:text-[#B4552D]`}>
                  <Phone className="h-3.5 w-3.5" />
                  {agent.phone}
                </a>
                <a href={`mailto:${agent.email}`} className={`${mono.className} flex items-center gap-2 text-[12px] text-[#1A1712]/60 transition-colors hover:text-[#B4552D]`}>
                  <Mail className="h-3.5 w-3.5" />
                  {agent.email}
                </a>
              </div>
              <p className={`${mono.className} mt-6 text-[10px] leading-relaxed tracking-[0.1em] text-[#1A1712]/35`}>
                TOURS BY APPOINTMENT ONLY · CA DRE #01998271
              </p>
            </div>

            <div>
              <p className={`${mono.className} mb-4 text-[11px] tracking-[0.24em] text-[#B4552D]`}>REQUEST A TOUR</p>
              <ContactForm subject={property.name} />
            </div>
          </div>
        </section>

        {/* ── Also on the register ──────────────────────────────── */}
        <section className="relative z-10 border-t border-[#1A1712]/12 bg-[#F2EFE8]">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 className={`${archivo.className} text-2xl font-semibold leading-tight tracking-[-0.01em] md:text-3xl`}>
                Also on the <span className={`${serifItalic.className} font-normal text-[#B4552D]`}>register</span>.
              </h2>
              <Link
                href={LISTING_BASE}
                className={`${mono.className} inline-flex items-center gap-2 text-[11px] tracking-[0.14em] text-[#1A1712]/55 transition-colors hover:text-[#B4552D]`}
              >
                VIEW ALL LISTINGS
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="divide-y divide-[#1A1712]/12 border-y border-[#1A1712]/12">
              {related.map((entry) => (
                <Link
                  key={entry.slug}
                  href={`${LISTING_BASE}/${entry.slug}`}
                  className="group flex flex-wrap items-baseline justify-between gap-3 py-5 transition-colors hover:text-[#B4552D]"
                >
                  <span className="flex flex-wrap items-baseline gap-3">
                    <span className="text-lg font-semibold">{entry.name}</span>
                    <span className={`${mono.className} text-[11px] tracking-[0.12em] text-[#1A1712]/45 group-hover:text-[#B4552D]/70`}>
                      {entry.neighborhood.toUpperCase()}
                    </span>
                  </span>
                  <span className="flex items-center gap-4">
                    <span className={`${mono.className} text-[13px] text-[#B4552D]`}>{usd(entry.price)}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#1A1712]/30 transition-colors group-hover:text-[#B4552D]" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>
    </TemplateChrome>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Calendar, Check, Clock, Heart, MapPin, Star, Users } from "lucide-react";

import { BookingPanel } from "../../_components/booking-panel";
import { DestinationScene } from "../../_components/destination-scene";
import { TemplateChrome } from "../../_components/template-chrome";
import { display, mono } from "../../_fonts";
import {
  BOOKING,
  DESTINATIONS,
  TRAVEL_ROUTES,
  getDestination,
  nearbyDestinations,
  stayHref,
} from "../../_data";

const GALLERY_CROPS = ["scale(1)", "scale(1.45)", "scale(1.95)"];
const GALLERY_ORIGINS = ["50% 50%", "30% 70%", "76% 20%"];

export function generateStaticParams() {
  return DESTINATIONS.map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestination(slug);
  return destination
    ? {
        title: `${destination.stay}, ${destination.place} — Wayfare`,
        description: destination.blurb,
      }
    : { title: "Stay not found — Wayfare" };
}

export default async function TravelStayPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const stay = getDestination(slug);
  if (!stay) notFound();

  const nearby = nearbyDestinations(stay.slug);

  return (
    <TemplateChrome active="stays">
      <article>
        {/* ── Head ────────────────────────────────────────────────── */}
        <section className="relative z-10">
          <div className="mx-auto max-w-6xl px-5 pb-10 pt-12 md:px-8 md:pt-16">
            <Link
              href={TRAVEL_ROUTES.stays}
              className={`${mono.className} inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#8A7A64] transition-colors hover:text-[#C2571B]`}
            >
              ← All stays
            </Link>

            <div className="mt-8 grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-end">
              <div>
                <p className={`${mono.className} mb-4 flex flex-wrap items-center gap-3 text-[11px] tracking-[0.2em] text-[#C2571B]`}>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {stay.coords}
                  </span>
                  <span className="text-[#A89A85]">{stay.region.toUpperCase()}</span>
                </p>
                <h1 className={`${display.className} text-[2.75rem] leading-[0.97] md:text-[4.4rem]`}>
                  {stay.stay}
                  <br />
                  <em className="text-[#C2571B]">{stay.place}, {stay.country}.</em>
                </h1>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#2A2018]/12 pt-4 md:border-0 md:pt-0">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2A2018]">
                  <Star className="h-4 w-4 fill-[#C2571B] text-[#C2571B]" />
                  {stay.rating}
                  <span className="font-normal text-[#8A7A64]">/ {stay.reviews} field notes</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm text-[#6F6151]">
                  <Users className="h-4 w-4 text-[#C2571B]" />
                  Sleeps up to {stay.maxGuests}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm text-[#6F6151]">
                  <Calendar className="h-4 w-4 text-[#C2571B]" />
                  {stay.bestMonths.join(", ")}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {stay.tags.map((tag) => (
                <span key={tag} className="border border-[#2A2018]/12 px-2.5 py-1 text-[11px] text-[#6F6151]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Hero scene ──────────────────────────────────────────── */}
        <section className="relative z-10">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <figure className="border border-[#2A2018]/15 bg-[#FBF8F1] p-3 shadow-[0_36px_70px_-40px_rgba(42,32,24,0.5)]">
              <div className="relative h-72 overflow-hidden md:h-[26rem]">
                <DestinationScene kind={stay.scene} />
                <span className={`${mono.className} absolute left-3 top-3 bg-[#2A2018]/70 px-2 py-1 text-[10px] tracking-[0.14em] text-[#F6F1E7]`}>
                  {stay.coords}
                </span>
              </div>
              <figcaption className="flex flex-wrap items-end justify-between gap-3 px-1 pb-1 pt-3">
                <p className="max-w-lg text-sm leading-relaxed text-[#6F6151]">{stay.blurb}</p>
                <p className={`${mono.className} text-lg text-[#C2571B]`}>
                  ${stay.price} <span className="text-xs text-[#8A7A64]">/ night</span>
                </p>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── Gallery blocks ─────────────────────────────────────── */}
        <section className="relative z-10" aria-label="Gallery">
          <div className="mx-auto grid max-w-6xl gap-4 px-5 py-10 sm:grid-cols-3 md:px-8">
            {stay.gallery.map((block, i) => (
              <figure key={block.frame} className="border border-[#2A2018]/15 bg-[#FBF8F1] p-2">
                <div className="relative h-44 overflow-hidden">
                  <div
                    className="absolute inset-0"
                    style={{ transform: GALLERY_CROPS[i % GALLERY_CROPS.length], transformOrigin: GALLERY_ORIGINS[i % GALLERY_ORIGINS.length] }}
                  >
                    <DestinationScene kind={stay.scene} />
                  </div>
                  <span className={`${mono.className} absolute left-2 top-2 bg-[#2A2018]/70 px-2 py-1 text-[9px] tracking-[0.14em] text-[#F6F1E7]`}>
                    {block.frame}
                  </span>
                </div>
                <figcaption className="px-1 pb-1 pt-2.5 text-[13px] leading-relaxed text-[#6F6151]">{block.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ── Body + booking ─────────────────────────────────────── */}
        <section className="relative z-10 border-t border-[#2A2018]/10">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
            <div>
              <p className={`${mono.className} mb-4 text-[11px] tracking-[0.2em] text-[#C2571B]`}>01 / THE HOUSE</p>
              <h2 className={`${display.className} max-w-xl text-3xl leading-[1.06] md:text-4xl`}>Why this house.</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#6F6151]">{stay.summary}</p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#6F6151]">{stay.gettingThere}</p>

              <figure className="mt-9 border-l-2 border-[#C2571B] pl-6">
                <blockquote className={`${display.className} text-xl leading-[1.45] text-[#2A2018]`}>{stay.editorNote}</blockquote>
                <figcaption className={`${mono.className} mt-4 text-[11px] tracking-wide text-[#8A7A64]`}>
                  THE EDITOR ON {stay.place.toUpperCase()}
                </figcaption>
              </figure>

              <div className="mt-10 border border-[#2A2018]/15 bg-[#FBF8F1] px-5 py-5">
                <p className={`${mono.className} text-[10px] tracking-[0.18em] text-[#C2571B]`}>YOUR HOST</p>
                <p className={`${display.className} mt-2 text-xl`}>{stay.host.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#6F6151]">{stay.host.note}</p>
              </div>

              {/* Amenities */}
              <div className="mt-12">
                <p className={`${mono.className} mb-4 text-[11px] tracking-[0.2em] text-[#C2571B]`}>02 / WHAT IS HERE</p>
                <h3 className={`${display.className} text-2xl md:text-3xl`}>Amenities, without the asterisks.</h3>
                <ul className="mt-6 grid gap-px bg-[#2A2018]/10 sm:grid-cols-2">
                  {stay.amenities.map((amenity) => (
                    <li key={amenity} className="flex items-center gap-2.5 bg-[#F6F1E7] px-4 py-3.5 text-sm text-[#6F6151]">
                      <Check className="h-4 w-4 shrink-0 text-[#C2571B]" strokeWidth={2.5} />
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Rooms */}
              <div className="mt-12">
                <p className={`${mono.className} mb-4 text-[11px] tracking-[0.2em] text-[#C2571B]`}>03 / THE ROOMS</p>
                <div className="border-t border-[#2A2018]/12">
                  {stay.rooms.map((room) => (
                    <div key={room.name} className="flex flex-wrap items-start justify-between gap-4 border-b border-[#2A2018]/12 py-5">
                      <div className="max-w-sm">
                        <h4 className={`${display.className} text-xl`}>{room.name}</h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#6F6151]">{room.detail}</p>
                        <p className={`${mono.className} mt-2 text-[10px] tracking-[0.14em] text-[#A89A85]`}>SLEEPS {room.sleeps}</p>
                      </div>
                      <div className="text-right">
                        <p className={`${mono.className} text-lg text-[#2A2018]`}>${room.price}</p>
                        <p className="text-[10px] uppercase tracking-wide text-[#A89A85]">per night</p>
                        <a
                          href="#book"
                          className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-[#C2571B] transition-colors hover:text-[#9E4413]"
                        >
                          Check dates
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Policies */}
              <div className="mt-12">
                <p className={`${mono.className} mb-4 text-[11px] tracking-[0.2em] text-[#C2571B]`}>04 / THE SMALL PRINT</p>
                <ul className="space-y-3">
                  {stay.policies.map((policy) => (
                    <li key={policy} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#6F6151]">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C2571B]" strokeWidth={2} />
                      {policy}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm leading-relaxed text-[#8A7A64]">
                  {stay.deskNote}{" "}
                  <Link href={`${TRAVEL_ROUTES.about}#cancellation`} className="text-[#C2571B] underline-offset-4 hover:underline">
                    Read the cancellation terms
                  </Link>
                  .
                </p>
              </div>
            </div>

            {/* Booking panel */}
            <div id="book" className="scroll-mt-24 lg:sticky lg:top-24">
              <BookingPanel
                stayName={stay.stay}
                place={`${stay.place}, ${stay.country}`}
                price={stay.price}
                cleaningFee={stay.cleaningFee}
                maxGuests={stay.maxGuests}
              />
              <div className="mt-4 border border-[#2A2018]/12 bg-[#FBF8F1] px-5 py-4">
                <p className={`${mono.className} text-[10px] tracking-[0.16em] text-[#A89A85]`}>PROTECTED BY THE DESK</p>
                <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-[#6F6151]">
                  <li className="flex items-start gap-2">
                    <Heart className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C2571B]" />
                    {BOOKING.note}
                  </li>
                  <li className="flex items-start gap-2">
                    <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C2571B]" />
                    A named editor at the desk has your itinerary from landing to home.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Nearby ─────────────────────────────────────────────── */}
        <section className="relative z-10 border-t border-[#2A2018]/10 bg-[#EFE7D6]">
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 className={`${display.className} text-3xl leading-tight md:text-4xl`}>
                Also in the <em className="text-[#C2571B]">notebook.</em>
              </h2>
              <Link
                href={TRAVEL_ROUTES.stays}
                className={`${mono.className} inline-flex items-center gap-1.5 border-b border-[#2A2018]/30 pb-1 text-xs uppercase tracking-[0.14em] text-[#6F6151] transition-colors hover:border-[#C2571B] hover:text-[#2A2018]`}
              >
                All destinations
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {nearby.map((entry) => (
                <Link
                  key={entry.slug}
                  href={stayHref(entry.slug)}
                  className="group flex items-center gap-4 border border-[#2A2018]/12 bg-[#FBF8F1] p-2 transition-all hover:-translate-y-1 hover:shadow-[0_24px_44px_-30px_rgba(42,32,24,0.45)]"
                >
                  <span className="relative h-20 w-24 shrink-0 overflow-hidden">
                    <DestinationScene kind={entry.scene} />
                  </span>
                  <span className="min-w-0 flex-1 py-1">
                    <span className={`${display.className} block truncate text-lg leading-tight`}>{entry.place}</span>
                    <span className="block text-xs text-[#8A7A64]">{entry.stay}</span>
                    <span className={`${mono.className} mt-1 block text-sm text-[#C2571B]`}>${entry.price} / night</span>
                  </span>
                  <ArrowUpRight className="mr-2 h-4 w-4 shrink-0 text-[#A89A85] transition-colors group-hover:text-[#C2571B]" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>
    </TemplateChrome>
  );
}

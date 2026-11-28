"use client";

export const dynamic = "force-static";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Compass,
  Mail,
  MapPin,
  Plane,
  Quote,
  Send,
  Users,
} from "lucide-react";

import { DestinationScene } from "./_components/destination-scene";
import { StayCard } from "./_components/stay-card";
import { TemplateChrome } from "./_components/template-chrome";
import { display, mono } from "./_fonts";
import {
  DESTINATIONS,
  GUEST_OPTIONS,
  HERO_BODY,
  HERO_TRUST,
  HUB,
  MONTHS,
  NEWSLETTER_DONE,
  ROUTE_CITIES,
  SPOTLIGHT,
  TAB_CTA,
  TESTIMONIALS,
  TICKER,
  TRAVEL_ROUTES,
  WHY,
  getDestination,
  stayHref,
} from "./_data";

export default function TravelBookingTemplate() {
  const [activeTab, setActiveTab] = useState<"hotels" | "flights" | "journeys">("hotels");
  const [where, setWhere] = useState("");
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [checkIn, setCheckIn] = useState("2026-05-14");
  const [checkOut, setCheckOut] = useState("2026-05-21");
  const [guests, setGuests] = useState(2);
  const [month, setMonth] = useState("May");
  const [saved, setSaved] = useState<string[]>([]);
  const [activeDay, setActiveDay] = useState(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const cta = TAB_CTA[activeTab];
  const CtaIcon = cta.icon;
  const heroStay = getDestination("amalfi-villa-lucia") ?? DESTINATIONS[0];

  const toggleSave = (slug: string) =>
    setSaved((prev) => (prev.includes(slug) ? prev.filter((entry) => entry !== slug) : [...prev, slug]));

  const fieldBox =
    "flex items-center gap-2.5 rounded-none border border-[#2A2018]/15 bg-[#FBF8F1] px-3.5 py-3 transition-colors focus-within:border-[#C2571B]";
  const fieldInput = "w-full bg-transparent text-sm text-[#2A2018] outline-none placeholder:text-[#A89A85]";

  return (
    <TemplateChrome active="home">
      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="relative z-10">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 pt-14 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:pb-24 md:pt-20">
          <div>
            <p className={`${mono.className} wf-rise mb-6 flex items-center gap-2.5 text-[11px] tracking-[0.2em] text-[#C2571B]`}>
              <span className="inline-block h-px w-8 bg-[#C2571B]" />
              THE JOURNAL OF ELSEWHERE · ISSUE 14
            </p>
            <h1 className={`${display.className} wf-rise text-[3rem] leading-[0.98] md:text-[4.6rem]`} style={{ animationDelay: "80ms" }}>
              Go far. Stay a while.
              <br />
              <em className="text-[#C2571B]">Come back changed.</em>
            </h1>
            <p className="wf-rise mt-7 max-w-md text-base leading-relaxed text-[#6F6151] md:text-lg" style={{ animationDelay: "160ms" }}>
              {HERO_BODY}
            </p>
            <div className="wf-rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-2" style={{ animationDelay: "240ms" }}>
              {HERO_TRUST.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5 text-sm text-[#6F6151]">
                  <Check className="h-4 w-4 text-[#C2571B]" strokeWidth={2.5} />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Hero postcard — CSS scenery */}
          <div className="wf-rise relative" style={{ animationDelay: "200ms" }}>
            <div aria-hidden className="absolute -inset-4 bg-[#C2571B]/10 blur-3xl" />
            <figure className="relative border border-[#2A2018]/15 bg-[#FBF8F1] p-3 shadow-[0_36px_70px_-40px_rgba(42,32,24,0.5)]">
              <div className="relative h-64 overflow-hidden md:h-80">
                <DestinationScene kind="amalfi" />
                <span className={`${mono.className} absolute left-3 top-3 bg-[#2A2018]/70 px-2 py-1 text-[10px] tracking-[0.14em] text-[#F6F1E7]`}>
                  40.63 N / 14.60 E
                </span>
              </div>
              <figcaption className="flex items-end justify-between px-1 pb-1 pt-3">
                <div>
                  <p className={`${display.className} text-xl`}>
                    <Link href={stayHref(heroStay.slug)} className="transition-colors hover:text-[#C2571B]">
                      Amalfi Coast
                    </Link>
                  </p>
                  <p className="text-xs text-[#8A7A64]">Villa Lucia · Italy</p>
                </div>
                <div className="text-right">
                  <p className={`${mono.className} text-lg text-[#C2571B]`}>$395</p>
                  <p className="text-[10px] uppercase tracking-wide text-[#A89A85]">per night</p>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Search panel */}
        <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-8">
          <div id="stays" className="wf-rise border border-[#2A2018]/15 bg-[#F1E8D6] p-4 shadow-[0_24px_48px_-32px_rgba(42,32,24,0.45)] md:p-5" style={{ animationDelay: "300ms" }}>
            <div className="mb-4 flex flex-wrap gap-1">
              {(["hotels", "flights", "journeys"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  aria-pressed={activeTab === tab}
                  className={`${mono.className} px-4 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    activeTab === tab ? "bg-[#2A2018] text-[#F6F1E7]" : "text-[#6F6151] hover:text-[#2A2018]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch">
              {activeTab === "hotels" && (
                <>
                  <label className={`${fieldBox} flex-[1.4]`} aria-label="Destination">
                    <MapPin className="h-4 w-4 shrink-0 text-[#C2571B]" />
                    <input value={where} onChange={(e) => setWhere(e.target.value)} placeholder="Where are you going?" className={fieldInput} />
                  </label>
                  <label className={`${fieldBox} flex-1`} aria-label="Check in">
                    <Calendar className="h-4 w-4 shrink-0 text-[#C2571B]" />
                    <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className={fieldInput} />
                  </label>
                  <label className={`${fieldBox} flex-1`} aria-label="Check out">
                    <Calendar className="h-4 w-4 shrink-0 text-[#C2571B]" />
                    <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className={fieldInput} />
                  </label>
                  <label className={`${fieldBox} w-full lg:w-40`} aria-label="Guests">
                    <Users className="h-4 w-4 shrink-0 text-[#C2571B]" />
                    <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className={fieldInput}>
                      {GUEST_OPTIONS.map((n) => (
                        <option key={n} value={n}>
                          {n} guest{n > 1 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                  </label>
                </>
              )}

              {activeTab === "flights" && (
                <>
                  <label className={`${fieldBox} flex-1`} aria-label="From">
                    <Plane className="h-4 w-4 shrink-0 -rotate-45 text-[#C2571B]" />
                    <input value={fromCity} onChange={(e) => setFromCity(e.target.value)} placeholder="From" className={fieldInput} />
                  </label>
                  <label className={`${fieldBox} flex-1`} aria-label="To">
                    <MapPin className="h-4 w-4 shrink-0 text-[#C2571B]" />
                    <input value={toCity} onChange={(e) => setToCity(e.target.value)} placeholder="To" className={fieldInput} />
                  </label>
                  <label className={`${fieldBox} flex-1`} aria-label="Depart">
                    <Calendar className="h-4 w-4 shrink-0 text-[#C2571B]" />
                    <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className={fieldInput} />
                  </label>
                  <label className={`${fieldBox} flex-1`} aria-label="Return">
                    <Calendar className="h-4 w-4 shrink-0 text-[#C2571B]" />
                    <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className={fieldInput} />
                  </label>
                  <label className={`${fieldBox} w-full lg:w-44`} aria-label="Passengers">
                    <Users className="h-4 w-4 shrink-0 text-[#C2571B]" />
                    <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className={fieldInput}>
                      {GUEST_OPTIONS.map((n) => (
                        <option key={n} value={n}>
                          {n} passenger{n > 1 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                  </label>
                </>
              )}

              {activeTab === "journeys" && (
                <>
                  <label className={`${fieldBox} flex-[1.6]`} aria-label="Journey theme">
                    <Compass className="h-4 w-4 shrink-0 text-[#C2571B]" />
                    <input value={where} onChange={(e) => setWhere(e.target.value)} placeholder="A place or an idea -- walking, wine, the north" className={fieldInput} />
                  </label>
                  <label className={`${fieldBox} w-full lg:w-48`} aria-label="Month">
                    <Calendar className="h-4 w-4 shrink-0 text-[#C2571B]" />
                    <select value={month} onChange={(e) => setMonth(e.target.value)} className={fieldInput}>
                      {MONTHS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className={`${fieldBox} w-full lg:w-44`} aria-label="Travellers">
                    <Users className="h-4 w-4 shrink-0 text-[#C2571B]" />
                    <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className={fieldInput}>
                      {GUEST_OPTIONS.map((n) => (
                        <option key={n} value={n}>
                          {n} traveller{n > 1 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                  </label>
                </>
              )}

              <Link
                href={cta.href}
                className="group inline-flex items-center justify-center gap-2 bg-[#C2571B] px-6 py-3 text-sm font-semibold text-[#F6F1E7] transition-colors hover:bg-[#9E4413]"
              >
                <CtaIcon className="h-4 w-4" />
                {cta.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Ticker ──────────────────────────────────────────────── */}
      <section className="relative z-10 mt-16 overflow-hidden border-y border-[#2A2018]/10 py-4">
        <div className="wf-marquee flex w-max items-center gap-10 pr-10">
          {[...TICKER, ...TICKER].map((place, i) => (
            <span key={i} className={`${display.className} flex items-center gap-10 whitespace-nowrap text-lg italic text-[#2A2018]/35`}>
              {place}
              <span className="text-[#C2571B]/50">/</span>
            </span>
          ))}
        </div>
      </section>

      {/* ── Featured stays ──────────────────────────────────────── */}
      <section className="relative z-10">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className={`${mono.className} mb-4 text-[11px] tracking-[0.2em] text-[#C2571B]`}>01 / WHERE WE ARE SENDING PEOPLE</p>
              <h2 className={`${display.className} max-w-xl text-4xl leading-[1.02] md:text-5xl`}>
                Six places worth the <em className="text-[#C2571B]">airfare.</em>
              </h2>
            </div>
            <Link
              href={TRAVEL_ROUTES.stays}
              className={`${mono.className} inline-flex items-center gap-1.5 border-b border-[#2A2018]/30 pb-1 text-xs uppercase tracking-[0.14em] text-[#6F6151] transition-colors hover:border-[#C2571B] hover:text-[#2A2018]`}
            >
              All destinations
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DESTINATIONS.map((destination, i) => (
              <StayCard
                key={destination.slug}
                destination={destination}
                saved={saved.includes(destination.slug)}
                onToggle={toggleSave}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Routes panel ────────────────────────────────────────── */}
      <section className="relative z-10 border-y border-[#2A2018]/10 bg-[#EFE7D6]">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[0.8fr_1.2fr] md:items-center md:px-8 md:py-28">
          <div>
            <p className={`${mono.className} mb-4 text-[11px] tracking-[0.2em] text-[#C2571B]`}>02 / THE NETWORK</p>
            <h2 className={`${display.className} text-4xl leading-[1.02] md:text-5xl`}>
              Every thread runs <em className="text-[#C2571B]">through us.</em>
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-[#6F6151]">
              We hold rates with hundreds of small hotels and every major carrier, then stitch the connections into a single booking. One reference number, from your front door to the far one.
            </p>
            <div className="mt-8 flex gap-8">
              <div>
                <p className={`${mono.className} text-3xl text-[#2A2018]`}>72</p>
                <p className="text-xs text-[#8A7A64]">countries mapped</p>
              </div>
              <div>
                <p className={`${mono.className} text-3xl text-[#2A2018]`}>1,900+</p>
                <p className="text-xs text-[#8A7A64]">stays slept in</p>
              </div>
              <div>
                <p className={`${mono.className} text-3xl text-[#2A2018]`}>1</p>
                <p className="text-xs text-[#8A7A64]">reference number</p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden border border-[#2A2018]/15 bg-[#2A2018] p-4">
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.5]"
              style={{
                backgroundImage: "radial-gradient(circle, rgba(246,241,231,0.14) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />
            <div className="relative">
              <div className="mb-3 flex items-center justify-between">
                <span className={`${mono.className} text-[10px] tracking-[0.18em] text-[#F6F1E7]/50`}>LIVE ROUTE MAP</span>
                <span className={`${mono.className} flex items-center gap-1.5 text-[10px] text-[#E08B4C]`}>
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E08B4C]" />
                  6 ROUTES OPEN
                </span>
              </div>
              <svg viewBox="0 0 800 340" className="h-full w-full">
                <circle cx={HUB.x} cy={HUB.y} r="70" fill="none" stroke="#F6F1E7" strokeOpacity="0.1" />
                <circle cx={HUB.x} cy={HUB.y} r="120" fill="none" stroke="#F6F1E7" strokeOpacity="0.06" />
                <line x1="40" y1="150" x2="760" y2="150" stroke="#F6F1E7" strokeOpacity="0.08" strokeDasharray="2 8" />
                {ROUTE_CITIES.map((c) => (
                  <path key={c.name} d={c.arc} fill="none" stroke="#E08B4C" strokeWidth="1.5" className="wf-flow" strokeOpacity="0.85" />
                ))}
                {ROUTE_CITIES.map((c) => (
                  <g key={`node-${c.name}`}>
                    <circle cx={c.x} cy={c.y} r="8" fill="#C2571B" fillOpacity="0.2" />
                    <circle cx={c.x} cy={c.y} r="3.5" fill="#E08B4C" />
                    <text x={c.x + 10} y={c.y + 4} className={mono.className} fill="#F6F1E7" fillOpacity="0.7" fontSize="12">
                      {c.name}
                    </text>
                  </g>
                ))}
                <circle cx={HUB.x} cy={HUB.y} r="5" fill="#F6F1E7" />
                <circle cx={HUB.x} cy={HUB.y} r="10" fill="none" stroke="#F6F1E7" strokeOpacity="0.4" />
                <text x={HUB.x + 12} y={HUB.y + 4} className={mono.className} fill="#F6F1E7" fontSize="13">
                  {HUB.name}
                </text>
              </svg>
              <div className="pointer-events-none absolute left-[64%] top-[26%] text-[#F6F1E7]">
                <Plane className="h-5 w-5 rotate-[28deg]" strokeWidth={1.6} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Wayfare ─────────────────────────────────────────── */}
      <section className="relative z-10">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <p className={`${mono.className} mb-4 text-[11px] tracking-[0.2em] text-[#C2571B]`}>03 / WHY WAYFARE</p>
          <h2 className={`${display.className} mb-14 max-w-2xl text-4xl leading-[1.05] md:text-5xl`}>
            A booking house that behaves like a <em className="text-[#C2571B]">friend with a passport.</em>
          </h2>
          <div className="grid gap-px bg-[#2A2018]/10 md:grid-cols-3">
            {WHY.map((item) => (
              <article key={item.label} className="bg-[#F6F1E7] p-8">
                <span className="mb-6 grid h-11 w-11 place-items-center rounded-full border border-[#C2571B]/40 text-[#C2571B]">
                  <item.icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <h3 className={`${display.className} mb-3 text-2xl`}>{item.label}</h3>
                <p className="text-sm leading-relaxed text-[#6F6151]">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Journey spotlight ───────────────────────────────────── */}
      <section id="journeys" className="relative z-10 border-y border-[#2A2018]/10 bg-[#EFE7D6]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
          <div className="relative">
            <div className="relative h-72 overflow-hidden border border-[#2A2018]/15 md:h-full md:min-h-[26rem]">
              <DestinationScene kind="kyoto" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A2018]/80 to-transparent p-6">
                <p className={`${mono.className} mb-2 text-[10px] tracking-[0.18em] text-[#F6F1E7]/70`}>{SPOTLIGHT.kicker.toUpperCase()}</p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[#F6F1E7]">
                  <span className="inline-flex items-center gap-1.5 text-sm">
                    <Clock className="h-4 w-4 text-[#E08B4C]" />
                    {SPOTLIGHT.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm">
                    <Users className="h-4 w-4 text-[#E08B4C]" />
                    {SPOTLIGHT.group}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm">
                    <Calendar className="h-4 w-4 text-[#E08B4C]" />
                    {SPOTLIGHT.season}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className={`${display.className} text-4xl leading-[1.03] md:text-5xl`}>{SPOTLIGHT.title}</h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#6F6151]">{SPOTLIGHT.lede}</p>

            <div className="mt-8 border-t border-[#2A2018]/12">
              {SPOTLIGHT.days.map((d, i) => {
                const open = activeDay === i;
                return (
                  <div key={d.day} className="border-b border-[#2A2018]/12">
                    <button
                      type="button"
                      onClick={() => setActiveDay(i)}
                      aria-expanded={open}
                      className="flex w-full items-center gap-4 py-4 text-left"
                    >
                      <span className={`${mono.className} w-14 shrink-0 text-xs ${open ? "text-[#C2571B]" : "text-[#A89A85]"}`}>{d.day}</span>
                      <span className={`flex-1 text-base ${open ? "font-semibold text-[#2A2018]" : "text-[#6F6151]"}`}>{d.title}</span>
                      <ChevronRight className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-90 text-[#C2571B]" : "text-[#A89A85]"}`} />
                    </button>
                    {open && <p className="pb-5 pl-[4.5rem] pr-4 text-sm leading-relaxed text-[#6F6151]">{d.body}</p>}
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href={stayHref("kyoto-tawaraya")}
                className="group inline-flex items-center gap-2 bg-[#C2571B] px-6 py-3.5 text-sm font-semibold text-[#F6F1E7] transition-colors hover:bg-[#9E4413]"
              >
                Reserve this journey
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <p className="text-sm text-[#6F6151]">
                from <span className={`${mono.className} text-lg text-[#2A2018]`}>${SPOTLIGHT.price.toLocaleString()}</span> per person
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ────────────────────────────────────────── */}
      <section id="journal" className="relative z-10">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <p className={`${mono.className} mb-12 text-[11px] tracking-[0.2em] text-[#C2571B]`}>04 / FIELD NOTES</p>
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="flex flex-col justify-between border-t-2 border-[#C2571B] pt-6">
                <div>
                  <Quote className="h-6 w-6 text-[#C2571B]/40" />
                  <blockquote className={`${display.className} mt-4 text-xl leading-[1.4] text-[#2A2018]`}>{t.quote}</blockquote>
                </div>
                <figcaption className="mt-7">
                  <p className="text-sm font-semibold text-[#2A2018]">{t.name}</p>
                  <p className={`${mono.className} mt-1 text-[11px] tracking-wide text-[#8A7A64]`}>{t.trip}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter ──────────────────────────────────────────── */}
      <section className="relative z-10 overflow-hidden border-t border-[#2A2018]/10 bg-[#C2571B] text-[#F6F1E7]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(circle, rgba(246,241,231,0.4) 1px, transparent 1px)", backgroundSize: "24px 24px" }}
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_0.9fr] md:items-center md:px-8 md:py-24">
          <div>
            <p className={`${mono.className} mb-4 flex items-center gap-2 text-[11px] tracking-[0.2em] text-[#F6F1E7]/80`}>
              <Mail className="h-3.5 w-3.5" />
              THE DISPATCH
            </p>
            <h2 className={`${display.className} text-4xl leading-[1.05] md:text-5xl`}>
              One letter a month. One place <em>worth the airfare.</em>
            </h2>
            <p className="mt-4 max-w-md text-[#F6F1E7]/80">
              No listicles, no affiliate noise. A single destination our editors have just returned from, and exactly how to do it well.
            </p>
          </div>

          <div>
            {subscribed ? (
              <div className="flex items-center gap-3 border border-[#F6F1E7]/40 bg-[#F6F1E7]/10 px-5 py-6">
                <BadgeCheck className="h-6 w-6 shrink-0" />
                <p className="text-sm leading-relaxed">{NEWSLETTER_DONE}</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) setSubscribed(true);
                }}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <label className="flex flex-1 items-center gap-2.5 border border-[#F6F1E7]/40 bg-[#F6F1E7]/10 px-4 py-3.5" aria-label="Email address">
                  <Mail className="h-4 w-4 shrink-0 text-[#F6F1E7]/70" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-transparent text-sm text-[#F6F1E7] outline-none placeholder:text-[#F6F1E7]/50"
                  />
                </label>
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 bg-[#2A2018] px-6 py-3.5 text-sm font-semibold text-[#F6F1E7] transition-colors hover:bg-[#1c150e]"
                >
                  Subscribe
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </form>
            )}
            <p className="mt-3 text-[11px] text-[#F6F1E7]/60">Around 40,000 travellers read it. Unsubscribe in one click.</p>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}

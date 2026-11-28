"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, Heart, MapPin, RotateCcw, Search, Users } from "lucide-react";

import { StayCard } from "../_components/stay-card";
import { TemplateChrome } from "../_components/template-chrome";
import { display, mono } from "../_fonts";
import { DESTINATIONS, GUEST_OPTIONS, MONTHS, TRAVEL_ROUTES } from "../_data";

export default function TravelStaysPage() {
  const [query, setQuery] = useState("");
  const [month, setMonth] = useState("Any month");
  const [guests, setGuests] = useState(2);
  const [savedOnly, setSavedOnly] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);

  const term = query.trim().toLowerCase();
  const stays = useMemo(
    () =>
      DESTINATIONS.filter((destination) => {
        const haystack = [destination.place, destination.country, destination.stay, destination.region, ...destination.tags, destination.blurb]
          .join(" ")
          .toLowerCase();
        const matchesTerm = term.length === 0 || haystack.includes(term);
        const matchesMonth = month === "Any month" || destination.bestMonths.includes(month);
        const matchesGuests = destination.maxGuests >= guests;
        const matchesSaved = !savedOnly || saved.includes(destination.slug);
        return matchesTerm && matchesMonth && matchesGuests && matchesSaved;
      }),
    [term, month, guests, savedOnly, saved],
  );

  const toggleSave = (slug: string) =>
    setSaved((prev) => (prev.includes(slug) ? prev.filter((entry) => entry !== slug) : [...prev, slug]));

  const resetFilters = () => {
    setQuery("");
    setMonth("Any month");
    setGuests(2);
    setSavedOnly(false);
  };

  const fieldBox =
    "flex items-center gap-2.5 rounded-none border border-[#2A2018]/15 bg-[#FBF8F1] px-3.5 py-3 transition-colors focus-within:border-[#C2571B]";
  const fieldInput = "w-full bg-transparent text-sm text-[#2A2018] outline-none placeholder:text-[#A89A85]";

  return (
    <TemplateChrome active="stays">
      <section className="relative z-10">
        <div className="mx-auto max-w-6xl px-5 pb-10 pt-14 md:px-8 md:pb-14 md:pt-20">
          <p className={`${mono.className} mb-4 flex items-center gap-2.5 text-[11px] tracking-[0.2em] text-[#C2571B]`}>
            <span className="inline-block h-px w-8 bg-[#C2571B]" />
            ALL STAYS · {DESTINATIONS.length.toString().padStart(2, "0")} HOUSES
          </p>
          <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-end">
            <h1 className={`${display.className} text-[2.75rem] leading-[0.99] md:text-[4.2rem]`}>
              Every room we have <em className="text-[#C2571B]">slept in.</em>
            </h1>
            <p className="max-w-sm text-base leading-relaxed text-[#6F6151]">
              Six houses our editors booked, paid for, and stayed in before they reached this page. Filter by month or party size, then read the
              field note before you commit.
            </p>
          </div>
        </div>
      </section>

      <section className="relative z-10">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="border border-[#2A2018]/15 bg-[#F1E8D6] p-4 shadow-[0_24px_48px_-32px_rgba(42,32,24,0.45)] md:p-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch">
              <label className={`${fieldBox} flex-[1.6]`} aria-label="Search stays">
                <MapPin className="h-4 w-4 shrink-0 text-[#C2571B]" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Where, or what kind of room?"
                  className={fieldInput}
                />
              </label>

              <label className={`${fieldBox} w-full lg:w-48`} aria-label="Month">
                <Calendar className="h-4 w-4 shrink-0 text-[#C2571B]" />
                <select value={month} onChange={(event) => setMonth(event.target.value)} className={fieldInput}>
                  {MONTHS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className={`${fieldBox} w-full lg:w-44`} aria-label="Guests">
                <Users className="h-4 w-4 shrink-0 text-[#C2571B]" />
                <select value={guests} onChange={(event) => setGuests(Number(event.target.value))} className={fieldInput}>
                  {GUEST_OPTIONS.map((n) => (
                    <option key={n} value={n}>
                      {n} guest{n > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                onClick={() => setSavedOnly(!savedOnly)}
                aria-pressed={savedOnly}
                className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium transition-colors ${
                  savedOnly ? "bg-[#2A2018] text-[#F6F1E7]" : "border border-[#2A2018]/20 text-[#6F6151] hover:text-[#2A2018]"
                }`}
              >
                <Heart className={`h-4 w-4 ${savedOnly ? "fill-[#C2571B] text-[#C2571B]" : ""}`} />
                Saved ({saved.length})
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#2A2018]/10 pt-4">
              <p className={`${mono.className} text-[11px] tracking-[0.14em] text-[#6F6151]`}>
                {stays.length.toString().padStart(2, "0")} OF {DESTINATIONS.length.toString().padStart(2, "0")} STAYS
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className={`${mono.className} inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#6F6151] transition-colors hover:text-[#C2571B]`}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset filters
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
          {stays.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {stays.map((destination, i) => (
                <StayCard
                  key={destination.slug}
                  destination={destination}
                  saved={saved.includes(destination.slug)}
                  onToggle={toggleSave}
                  index={i}
                />
              ))}
            </div>
          ) : (
            <div className="border border-[#2A2018]/15 bg-[#FBF8F1] p-10 text-center md:p-16">
              <Search className="mx-auto h-6 w-6 text-[#C2571B]" />
              <h2 className={`${display.className} mt-5 text-3xl`}>Nothing on the shelf fits.</h2>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#6F6151]">
                No house matches this month and party size. The desk can look further, or you can loosen one of the filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex items-center gap-2 bg-[#C2571B] px-5 py-3 text-sm font-semibold text-[#F6F1E7] transition-colors hover:bg-[#9E4413]"
              >
                Clear the filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="relative z-10 border-t border-[#2A2018]/10 bg-[#EFE7D6]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-12 md:px-8">
          <div>
            <p className={`${mono.className} mb-3 text-[11px] tracking-[0.2em] text-[#C2571B]`}>NOT SURE YET</p>
            <h2 className={`${display.className} max-w-md text-3xl leading-tight md:text-4xl`}>
              Tell the desk the shape of your trip and we will do the shortlisting.
            </h2>
          </div>
          <Link
            href={`${TRAVEL_ROUTES.about}#contact`}
            className="group inline-flex items-center gap-2 bg-[#C2571B] px-6 py-3.5 text-sm font-semibold text-[#F6F1E7] transition-colors hover:bg-[#9E4413]"
          >
            Talk to the desk
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </TemplateChrome>
  );
}

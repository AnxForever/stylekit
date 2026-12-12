"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Calendar, Minus, Plus, Users } from "lucide-react";

import { display, mono } from "../_fonts";
import { BOOKING, TRAVEL_ROUTES } from "../_data";

const NIGHT_MS = 24 * 60 * 60 * 1000;

function nightsBetween(checkIn: string, checkOut: string) {
  const start = Date.parse(`${checkIn}T00:00:00Z`);
  const end = Date.parse(`${checkOut}T00:00:00Z`);
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return 0;
  return Math.round((end - start) / NIGHT_MS);
}

export function BookingPanel({
  stayName,
  place,
  price,
  cleaningFee,
  maxGuests,
}: {
  stayName: string;
  place: string;
  price: number;
  cleaningFee: number;
  maxGuests: number;
}) {
  const [checkIn, setCheckIn] = useState("2026-05-14");
  const [checkOut, setCheckOut] = useState("2026-05-21");
  const [guests, setGuests] = useState(Math.min(2, maxGuests));
  const [requested, setRequested] = useState(false);

  const nights = nightsBetween(checkIn, checkOut);
  const roomTotal = price * nights;
  const taxes = Math.round(roomTotal * BOOKING.taxRate);
  const total = roomTotal + cleaningFee + taxes;

  const changeGuests = (delta: number) =>
    setGuests((current) => Math.min(maxGuests, Math.max(1, current + delta)));

  const fieldBox =
    "flex items-center gap-2.5 rounded-none border border-[#2A2018]/15 bg-[#FBF8F1] px-3.5 py-3 transition-colors focus-within:border-[#C2571B]";
  const fieldInput = "w-full bg-transparent text-sm text-[#2A2018] outline-none";

  return (
    <aside
      aria-label={`Booking panel for ${stayName}`}
      className="border border-[#2A2018]/15 bg-[#F1E8D6] p-5 shadow-[0_24px_48px_-32px_rgba(42,32,24,0.45)] md:p-6"
    >
      <div className="flex items-end justify-between border-b border-[#2A2018]/12 pb-4">
        <div>
          <p className={`${mono.className} text-[10px] tracking-[0.18em] text-[#C2571B]`}>FROM</p>
          <p className={`${display.className} text-3xl leading-none`}>
            ${price}
            <span className="text-sm text-[#8A7A64]"> / night</span>
          </p>
        </div>
        <p className="text-xs text-[#8A7A64]">{place}</p>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        <label className={fieldBox} aria-label="Check in">
          <Calendar className="h-4 w-4 shrink-0 text-[#C2571B]" />
          <input type="date" value={checkIn} onChange={(event) => setCheckIn(event.target.value)} className={fieldInput} />
        </label>
        <label className={fieldBox} aria-label="Check out">
          <Calendar className="h-4 w-4 shrink-0 text-[#C2571B]" />
          <input type="date" value={checkOut} onChange={(event) => setCheckOut(event.target.value)} className={fieldInput} />
        </label>

        <div className={`${fieldBox} justify-between`}>
          <span className="flex items-center gap-2.5 text-sm text-[#2A2018]">
            <Users className="h-4 w-4 shrink-0 text-[#C2571B]" />
            Guests
          </span>
          <span className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => changeGuests(-1)}
              disabled={guests <= 1}
              aria-label="Fewer guests"
              className="grid h-7 w-7 place-items-center border border-[#2A2018]/20 text-[#2A2018] transition-colors hover:border-[#C2571B] hover:text-[#C2571B] disabled:opacity-35"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className={`${mono.className} w-6 text-center text-sm`} aria-live="polite">
              {guests}
            </span>
            <button
              type="button"
              onClick={() => changeGuests(1)}
              disabled={guests >= maxGuests}
              aria-label="More guests"
              className="grid h-7 w-7 place-items-center border border-[#2A2018]/20 text-[#2A2018] transition-colors hover:border-[#C2571B] hover:text-[#C2571B] disabled:opacity-35"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </span>
        </div>
      </div>

      <dl className="mt-5 space-y-2 border-t border-[#2A2018]/12 pt-4 text-sm text-[#6F6151]">
        <div className="flex items-center justify-between">
          <dt>
            ${price} x {nights} {nights === 1 ? "night" : "nights"}
          </dt>
          <dd className={`${mono.className} text-[#2A2018]`}>${roomTotal.toLocaleString()}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt>Cleaning</dt>
          <dd className={`${mono.className} text-[#2A2018]`}>${cleaningFee}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt>Taxes and city charge</dt>
          <dd className={`${mono.className} text-[#2A2018]`}>${taxes}</dd>
        </div>
        <div className="flex items-center justify-between border-t border-[#2A2018]/12 pt-3 text-[#2A2018]">
          <dt className="font-semibold">Total for {guests === 1 ? "1 guest" : `${guests} guests`}</dt>
          <dd className={`${mono.className} text-lg`}>${total.toLocaleString()}</dd>
        </div>
      </dl>

      {nights === 0 ? (
        <p className="mt-3 text-xs text-[#9E4413]">Choose a check-out date after your check-in date.</p>
      ) : null}

      {requested ? (
        <div className="mt-5 flex items-start gap-3 border border-[#2A2018]/20 bg-[#FBF8F1] px-4 py-4">
          <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#C2571B]" />
          <p className="text-sm leading-relaxed text-[#2A2018]">
            Request noted for {stayName}, {nights} {nights === 1 ? "night" : "nights"} for {guests === 1 ? "1 guest" : `${guests} guests`}. The desk
            confirms by email within the hour and nothing is charged until then.
          </p>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setRequested(true)}
          disabled={nights === 0}
          className="group mt-5 inline-flex w-full items-center justify-center gap-2 bg-[#C2571B] px-6 py-3.5 text-sm font-semibold text-[#F6F1E7] transition-colors hover:bg-[#9E4413] disabled:cursor-not-allowed disabled:bg-[#C2571B]/50"
        >
          Request booking
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      )}

      <p className="mt-4 text-[11px] leading-relaxed text-[#8A7A64]">{BOOKING.note}</p>
      <Link
        href={`${TRAVEL_ROUTES.about}#desk`}
        className="mt-2 inline-flex items-center gap-1 text-[11px] text-[#C2571B] underline-offset-4 hover:underline"
      >
        Ask the desk first
      </Link>
    </aside>
  );
}

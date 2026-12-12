"use client";

import Link from "next/link";
import { Bath, Bed, Bookmark, MapPin, Ruler } from "lucide-react";

import { Facade } from "./facades";
import { LISTING_BASE, PALETTES, mono, serifItalic, usd, type Property } from "../_data";

function SaveButton({ saved, onToggle, ink }: { saved: boolean; onToggle: () => void; ink: string }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={saved ? "Remove from saved homes" : "Save this home"}
      aria-pressed={saved}
      className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border transition-colors"
      style={{
        borderColor: saved ? "#B4552D" : `${ink}44`,
        backgroundColor: saved ? "#B4552D" : "rgba(247,246,243,0.65)",
      }}
    >
      <Bookmark className="h-4 w-4" style={{ color: saved ? "#F7F6F3" : ink }} fill={saved ? "#F7F6F3" : "none"} />
    </button>
  );
}

export function PropertyCard({
  property,
  index,
  saved,
  onToggle,
  view = "grid",
}: {
  property: Property;
  index: number;
  saved: boolean;
  onToggle: () => void;
  view?: "grid" | "list";
}) {
  const pal = PALETTES[property.palette];
  const href = `${LISTING_BASE}/${property.slug}`;

  const specs = (
    <div className={`${mono.className} flex items-center gap-4 border-t border-[#1A1712]/12 pt-4 text-[12px] text-[#1A1712]/70`}>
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
  );

  if (view === "list") {
    return (
      <article
        className="haus-rise group flex flex-col border border-[#1A1712]/12 bg-[#FBFAF7] transition-all duration-300 hover:border-[#1A1712]/35 sm:flex-row"
        style={{ animationDelay: `${index * 70}ms` }}
      >
        <div className="relative overflow-hidden sm:w-[300px] sm:shrink-0" style={{ backgroundColor: pal.sky }}>
          <Link href={href} aria-label={`View ${property.name}`} className="block aspect-[4/3] w-full">
            <Facade variant={property.facade} palette={pal} />
          </Link>
          <span className={`${mono.className} pointer-events-none absolute left-3 top-3 text-[10px] tracking-[0.18em]`} style={{ color: pal.ink }}>
            {property.kind.toUpperCase()}
          </span>
          <SaveButton saved={saved} onToggle={onToggle} ink={pal.ink} />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-[17px] font-semibold leading-snug text-[#1A1712]">
                <Link href={href} className="underline-offset-4 hover:text-[#B4552D] hover:underline">
                  {property.name}
                </Link>
              </h3>
              <p className={`${mono.className} mt-1.5 flex items-center gap-1.5 text-[11px] text-[#1A1712]/50`}>
                <MapPin className="h-3 w-3 shrink-0" />
                <span className="truncate">{property.address}</span>
              </p>
            </div>
            <span className={`${mono.className} shrink-0 text-[15px] text-[#B4552D]`}>{usd(property.price)}</span>
          </div>
          <p className={`${serifItalic.className} mt-4 max-w-2xl text-[15px] leading-relaxed text-[#1A1712]/70`}>{property.caption}</p>
          <div className="mt-auto pt-5">
            {specs}
            <p className={`${mono.className} mt-3 text-[10px] tracking-[0.14em] text-[#1A1712]/40`}>{property.era.toUpperCase()}</p>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className="haus-rise group flex flex-col border border-[#1A1712]/12 bg-[#FBFAF7] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1A1712]/35"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div className="relative overflow-hidden" style={{ backgroundColor: pal.sky }}>
        <Link href={href} aria-label={`View ${property.name}`} className="block aspect-[4/3] w-full">
          <Facade variant={property.facade} palette={pal} />
        </Link>
        <span className={`${mono.className} pointer-events-none absolute left-3 top-3 text-[10px] tracking-[0.18em]`} style={{ color: pal.ink }}>
          {property.kind.toUpperCase()}
        </span>
        <SaveButton saved={saved} onToggle={onToggle} ink={pal.ink} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[17px] font-semibold leading-snug text-[#1A1712]">
            <Link href={href} className="underline-offset-4 hover:text-[#B4552D] hover:underline">
              {property.name}
            </Link>
          </h3>
          <span className={`${mono.className} shrink-0 text-[15px] text-[#B4552D]`}>{usd(property.price)}</span>
        </div>
        <p className={`${mono.className} mt-1.5 flex items-center gap-1.5 text-[11px] text-[#1A1712]/50`}>
          <MapPin className="h-3 w-3 shrink-0" />
          <span className="truncate">{property.address}</span>
        </p>
        <p className={`${serifItalic.className} mt-4 text-[15px] leading-relaxed text-[#1A1712]/70`}>{property.caption}</p>
        <div className="mt-auto pt-5">
          {specs}
          <p className={`${mono.className} mt-3 text-[10px] tracking-[0.14em] text-[#1A1712]/40`}>{property.era.toUpperCase()}</p>
        </div>
      </div>
    </article>
  );
}

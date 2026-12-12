"use client";

import { useState } from "react";
import { LayoutGrid, List, Search, X } from "lucide-react";

import { PropertyCard } from "./property-card";
import { SelectField } from "./select-field";
import { KINDS, LOCATIONS, PRICES, PROPERTIES, archivo, filterProperties, mono, serifItalic } from "../_data";

export function ListingExplorer() {
  const [location, setLocation] = useState("All areas");
  const [homeType, setHomeType] = useState("All types");
  const [price, setPrice] = useState("Any price");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [saved, setSaved] = useState<string[]>([]);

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
    <div>
      {/* ── Register header + filters ───────────────────────────── */}
      <section className="relative z-10 border-b border-[#1A1712]/12">
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-14 md:px-8 md:pb-16 md:pt-20">
          <p className={`${mono.className} mb-6 flex items-center gap-2.5 text-[11px] tracking-[0.24em] text-[#B4552D]`}>
            <span className="inline-block h-2 w-2 bg-[#B4552D]" />
            THE REGISTER
          </p>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <h1 className={`${archivo.className} text-[2.5rem] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-[#1A1712] md:text-[3.6rem]`}>
                Every house
                <br />
                <span className={`${serifItalic.className} font-normal normal-case text-[#B4552D]`}>on the books.</span>
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#1A1712]/65">
                Six current listings across five markets. Filter by area, type, or price — every card opens the full
                record, drawings included.
              </p>
            </div>
            <p className={`${mono.className} text-[12px] leading-relaxed tracking-[0.06em] text-[#1A1712]/45`}>
              410 HOMES PLACED
              <br />
              UPDATED EVERY THURSDAY
            </p>
          </div>

          <div className="mt-10 border border-[#1A1712]/15 bg-[#FBFAF7]">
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
                href="#results"
                className="flex items-center justify-center gap-2 bg-[#B4552D] px-6 py-4 text-sm font-semibold text-[#F7F6F3] transition-colors hover:bg-[#9C4423]"
              >
                <Search className="h-4 w-4" />
                Search homes
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Results ─────────────────────────────────────────────── */}
      <section id="results" className="relative z-10">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <p className={`${mono.className} text-[13px] text-[#1A1712]/50`}>
              {filtered.length} of {PROPERTIES.length} homes
            </p>
            <div className="flex items-center border border-[#1A1712]/20" role="group" aria-label="Listing view">
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-pressed={view === "grid"}
                className={`${mono.className} flex items-center gap-2 px-3 py-2 text-[10px] tracking-[0.16em] transition-colors ${
                  view === "grid" ? "bg-[#1A1712] text-[#F7F6F3]" : "text-[#1A1712]/55 hover:text-[#1A1712]"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                GRID
              </button>
              <button
                type="button"
                onClick={() => setView("list")}
                aria-pressed={view === "list"}
                className={`${mono.className} flex items-center gap-2 border-l border-[#1A1712]/20 px-3 py-2 text-[10px] tracking-[0.16em] transition-colors ${
                  view === "list" ? "bg-[#1A1712] text-[#F7F6F3]" : "text-[#1A1712]/55 hover:text-[#1A1712]"
                }`}
              >
                <List className="h-3.5 w-3.5" />
                LIST
              </button>
            </div>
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
              <button
                type="button"
                onClick={clearAll}
                className={`${mono.className} ml-1 text-[11px] tracking-[0.14em] text-[#B4552D] underline-offset-4 hover:underline`}
              >
                CLEAR ALL
              </button>
            </div>
          )}

          {filtered.length > 0 ? (
            <div className={view === "grid" ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3" : "grid gap-6"}>
              {filtered.map((property, i) => (
                <PropertyCard
                  key={property.slug}
                  property={property}
                  index={i}
                  saved={saved.includes(property.name)}
                  onToggle={() => toggleSave(property.name)}
                  view={view}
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
    </div>
  );
}

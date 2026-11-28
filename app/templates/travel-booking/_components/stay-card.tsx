"use client";

import Link from "next/link";
import { ArrowUpRight, Heart, Star } from "lucide-react";

import { DestinationScene } from "./destination-scene";
import { display, mono } from "../_fonts";
import { stayHref, type Destination } from "../_data";

export function StayCard({
  destination,
  saved,
  onToggle,
  index,
}: {
  destination: Destination;
  saved: boolean;
  onToggle: (slug: string) => void;
  index: number;
}) {
  return (
    <article
      className="wf-rise group flex flex-col border border-[#2A2018]/12 bg-[#FBF8F1] transition-all hover:-translate-y-1 hover:shadow-[0_28px_50px_-30px_rgba(42,32,24,0.45)]"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative h-52 overflow-hidden">
        <Link href={stayHref(destination.slug)} aria-label={`View ${destination.stay} in ${destination.place}`} className="absolute inset-0 block">
          <DestinationScene kind={destination.scene} />
        </Link>
        <button
          type="button"
          onClick={() => onToggle(destination.slug)}
          aria-label={saved ? `Remove ${destination.place} from saved` : `Save ${destination.place}`}
          aria-pressed={saved}
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-[#F6F1E7]/85 text-[#2A2018] backdrop-blur-sm transition-colors hover:bg-[#F6F1E7]"
        >
          <Heart className={`h-4 w-4 ${saved ? "fill-[#C2571B] text-[#C2571B]" : ""}`} />
        </button>
        <span className={`${mono.className} pointer-events-none absolute bottom-3 left-3 z-10 bg-[#2A2018]/65 px-2 py-1 text-[10px] tracking-[0.12em] text-[#F6F1E7]`}>
          {destination.coords}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1 flex items-start justify-between gap-3">
          <div>
            <h3 className={`${display.className} text-2xl leading-none`}>
              <Link href={stayHref(destination.slug)} className="transition-colors hover:text-[#C2571B]">
                {destination.place}
              </Link>
            </h3>
            <p className="mt-1 text-xs uppercase tracking-wide text-[#A89A85]">{destination.country}</p>
          </div>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#2A2018]">
            <Star className="h-3.5 w-3.5 fill-[#C2571B] text-[#C2571B]" />
            {destination.rating}
          </span>
        </div>

        <p className="mb-4 mt-2 text-sm leading-relaxed text-[#6F6151]">{destination.blurb}</p>

        <div className="mb-5 flex flex-wrap gap-1.5">
          {destination.tags.map((tag) => (
            <span key={tag} className="border border-[#2A2018]/12 px-2 py-0.5 text-[11px] text-[#6F6151]">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-end justify-between border-t border-[#2A2018]/10 pt-4">
          <div>
            <span className={`${mono.className} text-xl text-[#2A2018]`}>${destination.price}</span>
            <span className="text-sm text-[#8A7A64]"> / night</span>
            <p className="text-[11px] text-[#A89A85]">{destination.stay} · {destination.reviews} field notes</p>
          </div>
          <Link
            href={stayHref(destination.slug)}
            className="inline-flex items-center gap-1 text-sm font-medium text-[#C2571B] transition-colors hover:text-[#9E4413]"
          >
            View
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

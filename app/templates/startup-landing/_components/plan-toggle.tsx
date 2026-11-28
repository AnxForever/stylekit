"use client";

import { mono } from "../_fonts";

export function PlanToggle({ yearly, onChange }: { yearly: boolean; onChange: (next: boolean) => void }) {
  return (
    <div className={`${mono.className} flex items-center gap-3 text-[11px] tracking-[0.12em]`}>
      <span className={yearly ? "text-[#111110]/40" : "text-[#111110]"}>MONTHLY</span>
      <button
        type="button"
        role="switch"
        aria-checked={yearly}
        aria-label="Toggle billing period"
        onClick={() => onChange(!yearly)}
        className="relative h-6 w-11 border border-[#111110]/25 transition-colors hover:border-[#111110]/45"
      >
        <span
          className={`absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 bg-[#1D4ED8] transition-all ${
            yearly ? "left-[calc(100%-1.2rem)]" : "left-1"
          }`}
        />
      </button>
      <span className={yearly ? "text-[#111110]" : "text-[#111110]/40"}>
        YEARLY <span className="text-[#1D4ED8]">-20%</span>
      </span>
    </div>
  );
}

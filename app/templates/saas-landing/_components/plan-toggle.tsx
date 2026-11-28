"use client";

import { mono } from "../_fonts";

export function PlanToggle({ yearly, onChange }: { yearly: boolean; onChange: (next: boolean) => void }) {
  return (
    <div className={`${mono.className} flex items-center gap-3 text-xs`}>
      <span className={yearly ? "text-[#EDEAE0]/40" : "text-[#EDEAE0]"}>MONTHLY</span>
      <button
        type="button"
        role="switch"
        aria-checked={yearly}
        aria-label="Bill yearly"
        onClick={() => onChange(!yearly)}
        className="relative h-6 w-11 border border-[#EDEAE0]/30 transition-colors"
      >
        <span
          className={`absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 bg-[#FF4D00] transition-all ${
            yearly ? "left-[calc(100%-1.2rem)]" : "left-1"
          }`}
        />
      </button>
      <span className={yearly ? "text-[#EDEAE0]" : "text-[#EDEAE0]/40"}>
        YEARLY <span className="text-[#FF4D00]">-17%</span>
      </span>
    </div>
  );
}

import { Compass } from "lucide-react";

import { GLASS_SOFT, STAGE_SOURCES } from "../_data";
import { mono } from "../_fonts";

export function Soundstage({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div aria-hidden className="absolute inset-6 rounded-full bg-[#7DE3E0]/10 blur-3xl" />
      <div className={`relative mx-auto aspect-square w-full max-w-md rounded-full ${GLASS_SOFT}`}>
        <div className="absolute inset-0 overflow-hidden rounded-full">
          {/* sonar sweep */}
          <div
            className="noc-sonar absolute inset-0"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, rgba(125,227,224,0.22) 42deg, transparent 80deg)",
            }}
          />
        </div>
        {/* rings */}
        <div aria-hidden className="absolute inset-0 grid place-items-center">
          {[92, 68, 44, 20].map((size) => (
            <div
              key={size}
              className="absolute rounded-full border border-white/10"
              style={{ width: `${size}%`, height: `${size}%` }}
            />
          ))}
          {/* axis hairlines */}
          <div className="absolute h-[92%] w-px bg-white/[0.06]" />
          <div className="absolute h-px w-[92%] bg-white/[0.06]" />
        </div>
        {/* listener */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-[#7DE3E0]/40 bg-[#7DE3E0]/15 shadow-[0_0_30px_6px_rgba(125,227,224,0.4)]">
            <Compass className="h-4 w-4 text-[#7DE3E0]" />
          </span>
          <span className={`${mono.className} mt-1.5 block text-[9px] tracking-[0.14em] text-[#E7F2F0]/45`}>YOU</span>
        </div>
        {/* sources */}
        {STAGE_SOURCES.map((source) => (
          <div
            key={source.label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ top: source.top, left: source.left }}
          >
            <span className="relative flex items-center justify-center">
              <span
                className="noc-ping absolute h-3 w-3 rounded-full bg-[#7DE3E0]/50"
                style={{ animationDelay: source.delay }}
              />
              <span className="relative h-2.5 w-2.5 rounded-full bg-[#7DE3E0] shadow-[0_0_14px_3px_rgba(125,227,224,0.6)]" />
            </span>
            <span className={`${mono.className} mt-1.5 block whitespace-nowrap text-center text-[9px] tracking-[0.1em] text-[#E7F2F0]/60`}>
              {source.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Pause, Play, Repeat, Shuffle, SkipBack, SkipForward, Volume2, Waves } from "lucide-react";

import { GLASS, WAVEFORM, WAVE_PROGRESS } from "../_data";
import { display, mono } from "../_fonts";

export function HeroPlayer() {
  const [playing, setPlaying] = useState(true);
  const played = Math.floor(WAVEFORM.length * WAVE_PROGRESS);

  return (
    <div className="noc-rise relative" style={{ animationDelay: "200ms" }}>
      <div aria-hidden className="absolute -inset-8 bg-[#7DE3E0]/10 blur-3xl" />
      <div className="noc-float relative">
        <div className={`relative rounded-[1.75rem] ${GLASS} p-4`}>
          {/* Artwork */}
          <div className="relative aspect-[5/4] overflow-hidden rounded-2xl">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 30% 24%, rgba(125,227,224,0.55), transparent 55%)," +
                  "radial-gradient(circle at 74% 82%, rgba(52,211,153,0.5), transparent 55%)," +
                  "linear-gradient(135deg, #06171A 0%, #0A2A2C 100%)",
              }}
            />
            {/* Concentric soundstage rings */}
            <div aria-hidden className="absolute inset-0 grid place-items-center">
              {[88, 62, 38].map((size) => (
                <div
                  key={size}
                  className="absolute rounded-full border border-white/15"
                  style={{ width: `${size}%`, height: `${size}%` }}
                />
              ))}
              <div className="absolute h-3 w-3 rounded-full bg-[#7DE3E0] shadow-[0_0_30px_8px_rgba(125,227,224,0.7)]" />
            </div>
            {/* Now-playing chip + equalizer */}
            <div className={`${mono.className} absolute left-3 top-3 flex items-center gap-2 rounded-full border border-white/15 bg-black/25 px-2.5 py-1 text-[10px] tracking-[0.14em] text-[#E7F2F0]/80 backdrop-blur-md`}>
              <span className="flex h-3 items-end gap-[2px]">
                {[0, 1, 2, 3].map((bar) => (
                  <span
                    key={bar}
                    className={`w-[2px] rounded-sm bg-[#7DE3E0] ${playing ? "noc-eq" : ""}`}
                    style={{ height: "70%", animationDelay: `${bar * 130}ms` }}
                  />
                ))}
              </span>
              NOW PLAYING
            </div>
            <span className={`${mono.className} absolute right-3 top-3 rounded-full border border-white/15 bg-black/25 px-2.5 py-1 text-[10px] tracking-[0.12em] text-[#7DE3E0] backdrop-blur-md`}>
              ATMOS
            </span>
            {/* Title scrim */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <p className={`${display.className} text-2xl italic leading-none`}>Meridian</p>
              <p className="mt-1 text-xs text-[#E7F2F0]/60">Vesper Lang · Nocturnes, Vol. II</p>
            </div>
          </div>

          {/* Waveform */}
          <div className="px-1 pt-4">
            <div className="flex h-12 items-center gap-[3px]">
              {WAVEFORM.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-full"
                  style={{
                    height: `${h}%`,
                    backgroundColor: i <= played ? "#7DE3E0" : "rgba(231,242,240,0.16)",
                  }}
                />
              ))}
            </div>
            <div className={`${mono.className} mt-2 flex justify-between text-[10px] text-[#E7F2F0]/45`}>
              <span>1:24</span>
              <span>3:58</span>
            </div>
          </div>

          {/* Transport */}
          <div className="mt-2 flex items-center justify-between px-1 pb-1">
            <button type="button" aria-label="Shuffle" className="text-[#E7F2F0]/50 transition-colors hover:text-[#E7F2F0]">
              <Shuffle className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-4">
              <button type="button" aria-label="Previous track" className="text-[#E7F2F0]/80 transition-colors hover:text-[#E7F2F0]">
                <SkipBack className="h-5 w-5" fill="currentColor" />
              </button>
              <button
                type="button"
                onClick={() => setPlaying(!playing)}
                aria-label={playing ? "Pause" : "Play"}
                className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-[#7DE3E0] to-emerald-300 text-[#04191A] shadow-[0_10px_30px_-8px_rgba(125,227,224,0.7)] transition-transform hover:scale-105"
              >
                {playing ? <Pause className="h-5 w-5" fill="currentColor" /> : <Play className="h-5 w-5 translate-x-0.5" fill="currentColor" />}
              </button>
              <button type="button" aria-label="Next track" className="text-[#E7F2F0]/80 transition-colors hover:text-[#E7F2F0]">
                <SkipForward className="h-5 w-5" fill="currentColor" />
              </button>
            </div>
            <button type="button" aria-label="Repeat" className="text-[#E7F2F0]/50 transition-colors hover:text-[#E7F2F0]">
              <Repeat className="h-4 w-4" />
            </button>
          </div>

          {/* Spatial footer */}
          <div className="mt-3 flex items-center justify-between border-t border-white/10 px-1 pt-3">
            <span className={`${mono.className} flex items-center gap-1.5 text-[10px] tracking-[0.12em] text-[#E7F2F0]/45`}>
              <Waves className="h-3.5 w-3.5 text-[#7DE3E0]" />
              HEAD-TRACKED · LDAC
            </span>
            <span className="flex items-center gap-1.5 text-[#E7F2F0]/45">
              <Volume2 className="h-3.5 w-3.5" />
              <span className="h-1 w-16 rounded-full bg-white/10">
                <span className="block h-1 w-2/3 rounded-full bg-[#7DE3E0]" />
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

import type { CSSProperties } from "react";
import { DIFFRACTION_FOIL_SPECTRUM } from "@/lib/styles/diffraction-foil-art";
import styles from "./showcase.module.css";

/**
 * Static previews for the catalog. No lamp script runs here, so each foil gets a fixed
 * lamp direction and spectrum window chosen to show silver with two or three bands.
 */
const sheet = { "--spectrum": DIFFRACTION_FOIL_SPECTRUM } as CSSProperties;
const lamp = (k: number, size: number, position: number, lx: string, ly: string) =>
  ({ "--k": `${k}deg`, "--bs": `${size}px`, "--bp": `${position}px`, "--lx": lx, "--ly": ly }) as CSSProperties;

export function DiffractionFoilCover() {
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0c0b10] p-3.5 text-[#ececf2]"
      style={sheet}
      aria-hidden="true"
    >
      {/* Subtle archival specimen frame & top optical spec bar */}
      <div className="pointer-events-none absolute inset-2 rounded-lg border border-dashed border-white/10" />
      <div className="relative flex items-center justify-between px-1 font-mono text-[7.5px] uppercase tracking-[0.2em] text-[#a9a8b6]">
        <span>GRATING · 1500 NM</span>
        <span className="pr-[52px] text-[#c9c8d4]">NO. 042</span>
      </div>

      {/* Main collector foil specimen card */}
      <div className="relative mx-auto my-auto w-full max-w-[248px] rounded-xl border border-white/12 bg-[#141319]/95 p-2.5 shadow-[0_18px_36px_-14px_rgba(0,0,0,0.92)]">
        <div
          className={`${styles.foil} relative flex aspect-[2.05] w-full flex-col justify-between overflow-hidden rounded-lg p-2.5`}
          style={lamp(28, 900, -380, "78%", "8%")}
        >
          <div className="flex items-center justify-between font-mono text-[6.5px] tracking-[0.22em] text-[#ececf2]/80">
            <span>SERIES II</span>
            <span>HOT-STAMP</span>
          </div>
          <span
            className={`${styles.text} text-[26px] font-extrabold leading-none tracking-tight`}
            style={lamp(0, 700, -310, "70%", "0%")}
          >
            Lumen
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between px-0.5">
          <div>
            <p className="text-[10px] font-semibold leading-tight text-[#ececf2]">Diffraction Foil</p>
            <p className="font-mono text-[7px] text-[#a9a8b6]">CIE 1931 · 380–780 nm</p>
          </div>
          <div
            className={`${styles.seal} h-8 w-8 shrink-0`}
            style={{ "--la": "52deg", "--sc": "#4fd4c0", "--sc2": "#f2c96a" } as CSSProperties}
          />
        </div>
      </div>

      {/* Bottom grating telemetry strip */}
      <div className="relative flex items-center justify-between px-1 font-mono text-[7px] text-[#6c6b78]">
        <span>θ 32° · ORDER m=1</span>
        <span className="text-[#a9a8b6]">PRISM SILVER</span>
      </div>
    </div>
  );
}

export function DiffractionFoilCardPreview() {
  return (
    <div className="w-full max-w-72 overflow-hidden rounded-2xl border border-white/10 bg-[#141319] p-4 text-[#ececf2]" style={sheet}>
      <div className={`${styles.foil} relative mb-3 flex aspect-[1.8] items-end overflow-hidden rounded-xl p-3`} style={lamp(30, 820, -330, "75%", "10%")}>
        <span className={`${styles.text} text-2xl font-extrabold tracking-tight`} style={lamp(0, 600, -250, "70%", "0%")}>Lumen</span>
      </div>
      <p className="font-semibold">Lumen · No. 042</p>
      <p className="mt-1 text-sm text-[#a9a8b6]">Hot-stamped diffraction foil</p>
    </div>
  );
}

export function DiffractionFoilButtonPreview() {
  return (
    <button
      type="button"
      className={`${styles.foil} ${styles.light} relative inline-flex min-h-11 items-center justify-center rounded-xl px-6 py-3 font-semibold tracking-wide text-[#16151c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c9c8d4]`}
      style={{ ...sheet, ...lamp(24, 520, -200, "70%", "0%") }}
    >
      Open a pack
    </button>
  );
}

import type { CSSProperties } from "react";
import { DIFFRACTION_FOIL_SPECTRUM } from "@/lib/styles/diffraction-foil-art";
import { FoilIce } from "./ice";
import styles from "./showcase.module.css";

/**
 * Static component previews. No lamp script runs here, so each foil gets a fixed
 * lamp direction and spectrum window chosen to show silver with two or three bands.
 */
const sheet = { "--spectrum": DIFFRACTION_FOIL_SPECTRUM } as CSSProperties;
const lamp = (k: number, size: number, position: number, lx: string, ly: string) =>
  ({ "--k": `${k}deg`, "--bs": `${size}px`, "--bp": `${position}px`, "--lx": lx, "--ly": ly }) as CSSProperties;

/**
 * Catalog cover: a hot-stamped seal on cracked-ice film. Rendered per pixel with the same
 * grating as the live study, then saved as a still: the seal's relief and guilloche need a
 * normal per pixel, which CSS gradients cannot give.
 */
export function DiffractionFoilCover() {
  return (
    <div
      aria-hidden="true"
      className="h-full w-full bg-[#0c0b10] bg-cover bg-center"
      style={{ backgroundImage: "url('/styles/diffraction-foil/cover.webp')" }}
    />
  );
}

export function DiffractionFoilCardPreview() {
  return (
    <div className="w-full max-w-72 overflow-hidden rounded-2xl border border-white/10 bg-[#141319] p-4 text-[#ececf2]">
      <div className="relative mb-3 aspect-[1.8] overflow-hidden rounded-xl bg-[#0c0b10]">
        <FoilIce />
      </div>
      <p className="font-semibold">Cracked ice · No. 042</p>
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

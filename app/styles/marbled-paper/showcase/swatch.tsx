import type { CSSProperties } from "react";
import { PALETTES, PATTERNS, type Palette, type Pattern } from "./patterns";
import s from "./showcase.module.css";

/** One cell of the sample card: patterns across, palettes down. */
export function Swatch({ pattern, palette }: { pattern: Pattern; palette: Palette }) {
  const x = PATTERNS.indexOf(pattern) / (PATTERNS.length - 1), y = PALETTES.indexOf(palette) / (PALETTES.length - 1);
  return <i className={s.swatch} aria-hidden="true" style={{ backgroundPosition: `${x * 100}% ${y * 100}%` } as CSSProperties} />;
}

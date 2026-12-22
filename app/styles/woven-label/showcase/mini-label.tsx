import type { CSSProperties } from "react";
import type { Colourway } from "./colourways";
import s from "./showcase.module.css";

/** Rough width of a name in ems, so it can be sized to fit one line. */
export const nameWidth = (name: string) =>
  Math.max(2.4, [...name].reduce((sum, letter) => sum + (/[MW]/.test(letter) ? 1.2 : /[⺀-鿿豈-﫿]/.test(letter) ? 1.05 : /[mw]/.test(letter) ? 1 : /[A-Z&@%]/.test(letter) ? 0.85 : 0.6), 0));

/** The current design as a small flat label, for places too small to weave yarn by yarn. */
export function MiniLabel({ name, line, colourway }: { name: string; line?: string; colourway: Colourway }) {
  const [, ground, word, gold] = colourway.yarns;
  return (
    <span className={s.mini} style={{ "--ground": ground, "--word": word, "--gold": gold, "--units": nameWidth(name) } as CSSProperties}>
      <b>{name || " "}</b>
      {line && <small>{line}</small>}
    </span>
  );
}

import type { CSSProperties } from "react";
import type { Colourway } from "./colourways";
import s from "./showcase.module.css";

/** The current design as a small flat label, for places too small to weave yarn by yarn. */
export function MiniLabel({ name, line, colourway }: { name: string; line?: string; colourway: Colourway }) {
  const [, ground, word, gold] = colourway.yarns;
  const units = [...name].reduce((sum, letter) => sum + (/[⺀-鿿豈-﫿]/.test(letter) ? 1.05 : /[A-Z&]/.test(letter) ? 0.8 : 0.6), 0);
  return (
    <span className={s.mini} style={{ "--ground": ground, "--word": word, "--gold": gold, "--units": Math.max(units, 2.4) } as CSSProperties}>
      <b>{name || " "}</b>
      {line && <small>{line}</small>}
    </span>
  );
}

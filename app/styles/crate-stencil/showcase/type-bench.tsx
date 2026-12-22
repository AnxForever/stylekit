import { useState, type CSSProperties } from "react";
import s from "./showcase.module.css";

/** Order of the tiles in brass.webp, thirteen to a row. */
const SORTS = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&-."];
const LIMIT = 18;

const sort = (letter: string): CSSProperties => {
  const index = SORTS.indexOf(letter);
  return { backgroundPosition: `${((index % 13) / 12) * 100}% ${(Math.floor(index / 13) / 2) * 100}%` };
};

export function TypeBench({ zh, busy, send }: { zh: boolean; busy: boolean; send: (name: string) => void }) {
  const [line, setLine] = useState("SOUTH PIER");
  const name = line.trim().replace(/\s+/g, " ");
  const full = line.length >= LIMIT;
  const add = (letter: string) => setLine((previous) => (previous.length < LIMIT ? previous + letter : previous));

  return (
    <section id="type" className={s.type} aria-labelledby="type-title">
      <div className={s.typeInner}>
        <div className={s.typeHead}>
          <h2 id="type-title">{zh ? "字模台" : "Brass type"}</h2>
          <p>{zh ? "临时来的货没有现成模板，就用铜字模一块块拼。拼好送到箱板上，照样喷。" : "No plate cut for a late order? Set the name in brass, one letter at a time, then send it to the crate and spray as usual."}</p>
        </div>
        <div className={s.rail} role="img" aria-label={name || (zh ? "字模架是空的" : "The rail is empty")} style={{ "--n": Math.max(line.length, 8) } as CSSProperties}>
          {[...line].map((letter, i) => letter === " "
            ? <span key={i} className={s.gap} />
            : <span key={i} className={s.sort} style={sort(letter)} />)}
        </div>
        <p className={s.railStatus} aria-live="polite">
          {full ? (zh ? `字模架已满，最多 ${LIMIT} 块。` : `The rail is full at ${LIMIT} pieces.`) : (zh ? `已排 ${line.length} 块，最多 ${LIMIT} 块。` : `${line.length} of ${LIMIT} pieces set.`)}
        </p>
        <div className={s.case} role="group" aria-label={zh ? "字模盒" : "Type case"}>
          {SORTS.map((letter) => (
            <button key={letter} type="button" aria-label={letter} aria-disabled={full} className={s.sort} style={sort(letter)} onClick={() => add(letter)} />
          ))}
        </div>
        <div className={s.typeActions}>
          <button type="button" className={s.outline} onClick={() => add(" ")}>{zh ? "空一格" : "Space"}</button>
          <button type="button" className={s.outline} onClick={() => setLine((previous) => previous.slice(0, -1))}>{zh ? "取下一块" : "Take one off"}</button>
          <button type="button" className={s.outline} onClick={() => setLine("")}>{zh ? "全部收回" : "Clear the rail"}</button>
          <button type="button" className={s.primary} disabled={!name || busy} onClick={() => send(name)}>{zh ? "送到箱板上" : "Send to the crate"}</button>
        </div>
      </div>
    </section>
  );
}

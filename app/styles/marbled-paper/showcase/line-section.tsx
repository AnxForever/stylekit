import type { CSSProperties } from "react";
import type { Sheet } from "./sheets";
import s from "./showcase.module.css";

type Props = { zh: boolean; line: Sheet[]; current: Sheet; use(sheet: Sheet): void };

export function LineSection({ zh, line, current, use }: Props) {
  const lang = zh ? "zh" : "en";
  return (
    <section id="line" className={s.drying} aria-labelledby="line-title">
      <div className={s.inner}>
        <h2 id="line-title">{zh ? "晾纸绳" : "On the drying line"}</h2>
        <p>{zh ? "印好的纸夹在这里晾。换一张，上面的书和纸品跟着换。" : "Sheets hang here to dry. Take another one down and the book and shelf above change with it."}</p>
      </div>
      <div className={s.hangers}>
        <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 1Q50 17 100 1" /></svg>
        <ul>
          {line.map((sheet, i) => {
            const at = (i + 0.5) / line.length, name = `${sheet.pattern[lang]}${zh ? "，" : ", "}${sheet.palette[lang]}`;
            return (
              <li key={sheet.id} style={{ "--drop": 4 * at * (1 - at), "--tilt": `${((i * 37) % 5) - 2}deg` } as CSSProperties} data-current={sheet.id === current.id || undefined}>
                <button type="button" aria-pressed={sheet.id === current.id} aria-label={zh ? `用这张：${name}` : `Use this sheet: ${name}`} onClick={() => use(sheet)}>
                  <i style={{ backgroundImage: `url("${sheet.url}")` }} aria-hidden="true" />
                  <b>{name}</b>
                  <span>{sheet.id === current.id ? (zh ? "正在用" : "In use") : (zh ? "换成这张" : "Use this one")}</span>
                </button>
                <a href={sheet.url} download={`${sheet.pattern.id}-${sheet.palette.id}`}>{zh ? "存成图片" : "Save image"}</a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

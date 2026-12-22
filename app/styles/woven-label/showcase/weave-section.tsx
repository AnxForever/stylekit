import { useState } from "react";
import s from "./showcase.module.css";
import { longestFloat, WEAVES, type Weave } from "./weaves";

const DRAFT = 12;

export function WeaveSection({ zh, ground, use }: { zh: boolean; ground: Weave; use: (weave: Weave) => void }) {
  const [index, setIndex] = useState(2);
  const weave = WEAVES[index];
  const language = zh ? "zh" : "en";
  const over = longestFloat(weave);
  let draft = "";
  for (let j = 0; j < DRAFT; j++) for (let i = 0; i < DRAFT; i++) if (weave.over(i, j)) draft += `M${i} ${j}h1v1h-1z`;

  return (
    <section id="weaves" className={s.weaves} aria-labelledby="weaves-title">
      <div className={s.inner}>
        <div className={s.cards}>
          <h2 id="weaves-title">{zh ? "织法样布" : "Weave swatches"}</h2>
          <div className={s.swatches} role="radiogroup" aria-labelledby="weaves-title">
            {WEAVES.map((item, i) => (
              <label key={item.id}>
                <input type="radio" name="weave" checked={index === i} onChange={() => setIndex(i)} />
                <i aria-hidden="true" style={{ backgroundPosition: `${(i / (WEAVES.length - 1)) * 100}% 0` }} />
                <span>{item.name[language]}</span>
              </label>
            ))}
          </div>
        </div>
        <div className={s.loupe} aria-hidden="true">
          <div style={{ backgroundImage: `url("/styles/woven-label/weave-${weave.id}.webp")` }} />
        </div>
        <div className={s.reading}>
          <svg viewBox={`0 0 ${DRAFT} ${DRAFT}`} role="img" aria-label={zh ? `${weave.name.zh}的意匠图，黑格是经纱在上` : `Point paper draft of ${weave.name.en.toLowerCase()}, black where the warp is on top`}>
            <path d={draft} />
          </svg>
          <div aria-live="polite">
            <h3>{weave.name[language]}</h3>
            <p>{weave.note[language]}</p>
            <p>{zh ? `黑格是经纱在上，一次最多浮过 ${over} 根纬纱。` : `Black squares are warp on top. The warp floats over ${over} ${over === 1 ? "weft" : "wefts"} at most.`}</p>
          </div>
          <button type="button" className={s.primary} aria-disabled={weave.code === null || ground.id === weave.id} onClick={() => { if (weave.code !== null && ground.id !== weave.id) use(weave); }}>
            {weave.code === null ? (zh ? "不能单独做底纹" : "Not a one-colour ground")
              : ground.id === weave.id ? (zh ? "正在用这种底纹" : "On your label now")
              : (zh ? "用它织底纹" : "Weave my label on this")}
          </button>
        </div>
      </div>
    </section>
  );
}

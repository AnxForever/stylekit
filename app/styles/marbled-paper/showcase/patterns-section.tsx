"use client";

import { useEffect, useRef, useState } from "react";
import { PATTERNS, Study, type Palette, type Pattern } from "./patterns";
import { PAPER, paperTile, overlay } from "./paper";
import s from "./showcase.module.css";
import { Swatch } from "./swatch";

const SIZE = { w: 640, h: 448 };

export function PatternsSection({ zh, palette, use }: { zh: boolean; palette: Palette; use(pattern: Pattern): void }) {
  const lang = zh ? "zh" : "en";
  const [pattern, setPattern] = useState(PATTERNS[6]);
  const [at, setAt] = useState(PATTERNS[6].steps.length);
  const canvas = useRef<HTMLCanvasElement>(null);
  const study = useRef<{ of: string; study: Study } | null>(null);
  const steps = pattern.steps.length;
  const current = Math.min(Math.ceil(at) || 1, steps) - 1;

  useEffect(() => {
    // Dragging can ask for more positions than there are frames, so only the latest is drawn.
    const frame = requestAnimationFrame(() => {
      const view = canvas.current!, scale = view.width / SIZE.w, of = `${pattern.id} ${palette.id}`;
      if (study.current?.of !== of) study.current = { of, study: new Study(SIZE.w, SIZE.h, 1 / scale, pattern, palette, of) };
      const g = view.getContext("2d")!;
      g.resetTransform();
      study.current.study.seek(at).draw(g, scale, PAPER);
      overlay(g, paperTile(), view.width, view.height, 0.9);
    });
    return () => cancelAnimationFrame(frame);
  }, [pattern, palette, at]);

  return (
    <section id="patterns" className={s.patternBook} aria-labelledby="patterns-title">
      <div className={s.inner}>
        <div className={s.plate}>
          <canvas ref={canvas} width={SIZE.w * 1.5} height={SIZE.h * 1.5} role="img" aria-label={zh ? `${pattern.zh}，做到：${pattern.steps[current].zh}` : `${pattern.en}, made as far as: ${pattern.steps[current].en}`} />
          <div className={s.scrub}>
            <input
              type="range" min={0} max={steps} step={0.05} value={at}
              aria-label={zh ? "拖动看制作过程" : "Wind the making back and forth"}
              aria-valuetext={pattern.steps[current][lang]}
              onChange={(event) => setAt(+event.target.value)}
            />
            <ol style={{ gridTemplateColumns: `repeat(${steps}, 1fr)` }}>
              {pattern.steps.map((step, i) => (
                <li key={step.en}><button type="button" aria-current={i === current ? "step" : undefined} onClick={() => setAt(i + 1)}>{step[lang]}</button></li>
              ))}
            </ol>
          </div>
        </div>
        <div className={s.index}>
          <h2 id="patterns-title">{zh ? "八种老花样" : "Eight old patterns"}</h2>
          <div className={s.samples} role="radiogroup" aria-labelledby="patterns-title">
            {PATTERNS.map((item) => (
              <label key={item.id}>
                <input type="radio" name="study" checked={item.id === pattern.id} onChange={() => { setPattern(item); setAt(item.steps.length); }} />
                <Swatch pattern={item} palette={palette} />
                <span>{item[lang]}</span>
              </label>
            ))}
          </div>
          <div className={s.note}>
            <h3>{pattern[lang]}</h3>
            <p>{pattern.note[lang]}</p>
          </div>
          <button type="button" className={s.primary} onClick={() => use(pattern)}>{zh ? `在水盘里做${pattern.zh}` : "Make it in the bath"}</button>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { rgb } from "./marbling";
import { PALETTES, PATTERNS, PIGMENTS, type Paint, type Palette, type Pattern } from "./patterns";
import s from "./showcase.module.css";
import { Swatch } from "./swatch";
import { TankScene, type Layout, type Phase, type Spot, type Tool } from "./tank-scene";

export const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const box = (spot: Spot): CSSProperties => ({ left: spot.left, top: spot.top, width: spot.width, height: spot.height, rotate: spot.turn ? `${spot.turn}deg` : undefined });
const TOOLS: Tool[] = ["stylus", 0, 1, 2, 3, 4, "comb"];

type Props = { zh: boolean; asked: number; pattern: Pattern; palette: Palette; setPattern(pattern: Pattern): void; setPalette(palette: Palette): void; printed(sheet: HTMLCanvasElement, from: Paint): void };

export function Bath({ zh, asked, pattern, palette, setPattern, setPalette, printed }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLCanvasElement>(null);
  const props = useRef<HTMLCanvasElement>(null);
  const hand = useRef<HTMLCanvasElement>(null);
  const scene = useRef<TankScene | null>(null);
  const onPrinted = useRef(printed);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [phase, setPhase] = useState<Phase>("making");
  const [tool, setTool] = useState<Tool>("stylus");
  const lang = zh ? "zh" : "en";

  useEffect(() => { onPrinted.current = printed; }, [printed]);

  useEffect(() => {
    const made = new TankScene(view.current!, props.current!, hand.current!, { layout: setLayout, phase: setPhase, printed: (sheet, from) => onPrinted.current(sheet, from) });
    scene.current = made;
    const size = new ResizeObserver(() => made.resize(stage.current!.clientWidth, stage.current!.clientHeight));
    size.observe(stage.current!);
    made.resize(stage.current!.clientWidth, stage.current!.clientHeight);
    return () => { size.disconnect(); made.dispose(); scene.current = null; };
  }, []);

  useEffect(() => { scene.current?.make(pattern, palette, still()); }, [pattern, palette, asked]);

  const take = (next: Tool) => { setTool(next); scene.current?.pick(next); };
  const name = (which: Tool) => which === "stylus" ? (zh ? "锥子" : "Stylus") : which === "comb" ? (zh ? "梳子" : "Comb")
    : zh ? `${PIGMENTS[palette.jars[which]].zh}刷子` : `${PIGMENTS[palette.jars[which]].en} brush`;
  const advice = tool === "stylus" ? (zh ? "在水面上拖动，拉出细纹。" : "Drag to draw the paint out.")
    : tool === "comb" ? (zh ? "按住往任意方向拖，一排齿一起走。" : "Drag it across in any direction.")
    : (zh ? "点一下滴一滴，按住会摊开。" : "Press for a drop. Hold to spread it.");
  const busy = phase === "making" || phase === "printing";
  const status = phase === "making" ? (zh ? `正在做${pattern.zh}…` : `Making the ${pattern.en} pattern…`)
    : phase === "printing" ? (zh ? "正在铺纸、揭纸…" : "Laying the sheet and lifting it…")
    : phase === "bare" ? (zh ? "印好了。下面的书和信封都换成了这张纸。" : "Printed. The book and envelopes below now use this sheet.")
    : (zh ? "可以印了，也可以先自己动手改几下。" : "Ready to print, or work the paint by hand first.");

  const at = (event: PointerEvent) => {
    const edge = stage.current!.getBoundingClientRect();
    return [event.clientX - edge.left, event.clientY - edge.top] as const;
  };

  return (
    <section id="bath" className={s.bath} aria-labelledby="bath-title">
      <div ref={stage} className={s.stage}>
        <canvas ref={view} aria-hidden="true" />
        <canvas ref={props} aria-hidden="true" />
        {layout && (
          <>
            {TOOLS.map((which) => (
              <button key={which} type="button" className={s.tool} style={box(layout.tools[which])} data-round={typeof which === "number" || undefined} aria-pressed={tool === which} aria-label={name(which)} title={name(which)} onClick={() => take(which)} />
            ))}
            <div
              className={s.water}
              style={box(layout.tank)}
              role="img"
              aria-label={zh ? `水盘，水面上漂着${palette.zh}配色的颜料` : `A bath of size with ${palette.en} paints floating on it`}
              onPointerDown={(event) => {
                if (event.button) return;
                event.currentTarget.setPointerCapture(event.pointerId);
                scene.current?.press(...at(event));
              }}
              onPointerMove={(event) => scene.current?.hover(...at(event))}
              onPointerUp={(event) => scene.current?.release(event.pointerType !== "mouse")}
              onPointerCancel={() => scene.current?.release(true)}
              onPointerLeave={() => scene.current?.leave()}
            />
            <p className={s.advice} style={box(layout.advice)}><b>{name(tool)}</b>{advice}</p>
          </>
        )}
        <canvas ref={hand} className={s.hand} aria-hidden="true" />
      </div>

      <form className={s.slip} style={layout?.card ? box(layout.card) : undefined} data-laid={!!layout?.card || undefined} onSubmit={(event) => {
        event.preventDefault();
        if (busy) return;
        if (phase === "bare") scene.current?.make(pattern, palette, still());
        else scene.current?.lay(still());
      }}>
        <h1 id="bath-title">{zh ? "印一张纹纸" : "Marble a sheet"}</h1>
        <div role="radiogroup" aria-labelledby="palette-title">
          <span id="palette-title">{zh ? "颜料" : "Paints"}<em>{palette[lang]}</em></span>
          <div className={s.palettes}>
            {PALETTES.map((item) => (
              <label key={item.id}>
                <input type="radio" name="palette" checked={palette.id === item.id} disabled={phase === "printing"} onChange={() => setPalette(item)} />
                <span className="sr-only">{item[lang]}</span>
                <i aria-hidden="true">{item.jars.slice(0, 4).map((jar) => <b key={jar} style={{ background: rgb(PIGMENTS[jar].rgb) }} />)}</i>
              </label>
            ))}
          </div>
        </div>
        <div role="radiogroup" aria-labelledby="pattern-title">
          <span id="pattern-title">{zh ? "花样" : "Pattern"}<em>{pattern[lang]}</em></span>
          <div className={s.patterns}>
            {PATTERNS.map((item) => (
              <label key={item.id}>
                <input type="radio" name="pattern" checked={pattern.id === item.id} disabled={phase === "printing"} onChange={() => setPattern(item)} />
                <span className="sr-only">{item[lang]}</span>
                <Swatch pattern={item} palette={palette} />
              </label>
            ))}
          </div>
        </div>
        <p aria-live="polite">{status}</p>
        <button type="submit" className={s.primary} aria-disabled={busy}>
          {phase === "bare" ? (zh ? "再调一池" : "Fill the bath again") : (zh ? "铺纸，揭起来" : "Lay a sheet and lift it")}
        </button>
      </form>
    </section>
  );
}

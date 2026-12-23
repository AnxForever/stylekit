"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { useI18n } from "@/lib/i18n/context";
import { CASES, CONSIGNEE, INKS, MORNING, MORNING_LOAD, PORT, TEAM_LIFT, type InkId, type Painted } from "./consignment";
import { COVERED, CratePainter, type ShippingMark } from "./crate-painter";
import { Container } from "./container";
import { Drums } from "./drums";
import { HANDLING_KEYS, HANDLING_MARKS, type HandlingMark } from "./handling-marks";
import { EMPTY, type Load } from "./stowage";
import { Mark } from "./mark";
import { MarkedCase } from "./marked-case";
import s from "./showcase.module.css";
import { TypeBench } from "./type-bench";

const FONTS = "https://fonts.loli.net/css2?family=Allerta+Stencil&family=Noto+Sans+SC:wght@900&family=Stardos+Stencil:wght@700&display=swap";

type Phase = "plate" | "sweeping" | "lifted";
type Form = { consignee: string; port: string; gross: string; net: string; handling: HandlingMark[]; ink: InkId };

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const formFor = (number: number, previous?: Form): Form => {
  const planned = CASES[number - 1];
  return {
    consignee: previous?.consignee ?? CONSIGNEE,
    port: previous?.port ?? PORT,
    ink: previous?.ink ?? "black",
    gross: String(planned.gross),
    net: String(planned.net),
    handling: planned.handling,
  };
};

const shippingMark = (form: Form, number: number): ShippingMark => ({
  consignee: form.consignee.trim(),
  port: form.port.trim(),
  data: [`C/NO. ${number}/${CASES.length}`, `G.W. ${form.gross} KG`, `N.W. ${form.net} KG`],
  handling: HANDLING_KEYS.filter((key) => form.handling.includes(key)),
  ink: INKS.find(({ id }) => id === form.ink)!.value,
});

function problemWith(form: Form, zh: boolean) {
  if (!form.consignee.trim()) return zh ? "先填收货人，模板上不能没有主唛。" : "Enter a consignee. The plate needs a main mark.";
  if (!form.port.trim()) return zh ? "先填目的港。" : "Enter a port of discharge.";
  const gross = Number(form.gross);
  const net = Number(form.net);
  if (!(gross > 0) || !(net > 0)) return zh ? "毛重和净重都要大于 0。" : "Gross and net weight must both be above zero.";
  if (net >= gross) return zh ? "净重应小于毛重，请核对磅单。" : "Net weight must be below gross. Check the scale ticket.";
  return null;
}

function SprayFilter() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <filter id="crate-spray" x="-10%" y="-15%" width="120%" height="130%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" result="rough" />
        <feDisplacementMap in="SourceGraphic" in2="rough" scale="1.6" xChannelSelector="R" yChannelSelector="G" result="paint" />
        <feGaussianBlur in="paint" stdDeviation="3" result="mist" />
        <feTurbulence type="fractalNoise" baseFrequency="1.7" numOctaves="1" seed="9" result="fine" />
        <feColorMatrix in="fine" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 16 -9.4" result="specks" />
        <feComposite in="mist" in2="specks" operator="in" result="overspray" />
        <feMerge><feMergeNode in="overspray" /><feMergeNode in="paint" /></feMerge>
      </filter>
    </svg>
  );
}

function PackingList({ zh, current, painted, open }: {
  zh: boolean;
  current: number;
  painted: Record<number, Painted>;
  open: ((number: number) => void) | null;
}) {
  const total = CASES.reduce((sum, item) => sum + (painted[item.number]?.gross ?? item.gross), 0);
  return (
    <section id="list" className={s.list} aria-labelledby="list-title">
      <div>
        <h2 id="list-title" className={s.floor}>{zh ? "装箱单" : "Packing list"}</h2>
        <p className={s.tally} aria-hidden="true"><small>{zh ? "已喷" : "Marked"}</small>{Object.keys(painted).length}/{CASES.length}</p>
        <p className={s.note}>
          {zh ? `本票 ${CASES.length} 箱，已喷 ${Object.keys(painted).length} 箱，毛重合计 ${total} 公斤。` : `${CASES.length} cases in this consignment, ${Object.keys(painted).length} marked. ${total} kg gross in all.`}
        </p>
      </div>
      <ol className={s.rows}>
        {CASES.map((item) => {
          const done = painted[item.number];
          const { gross, net, handling } = done ?? item;
          const active = item.number === current && !done;
          return (
            <li key={item.number} data-active={active || undefined}>
              <span className={s.caseNumber}>
                <span className="sr-only">{zh ? "箱号 " : "Case "}</span>{item.number}
              </span>
              <span className={s.contents}>
                <b>{item.contents[zh ? "zh" : "en"]}</b>
                <small>{zh ? `毛重 ${gross} · 净重 ${net} 公斤` : `${gross} kg gross · ${net} kg net`}</small>
              </span>
              <span className={s.rowMarks}>
                {handling.map((key) => (
                  <span key={key}><Mark name={key} /><span className="sr-only">{HANDLING_MARKS[key][zh ? "zh" : "en"]}</span></span>
                ))}
              </span>
              <span className={s.lift}>{gross >= TEAM_LIFT && <b>{zh ? "双人搬" : "Two to lift"}</b>}</span>
              <span className={s.state}>
                {done ? (
                  <>
                    <i style={{ background: INKS.find(({ id }) => id === done.ink)!.value }} />
                    {zh ? "已喷" : "Marked"}
                  </>
                ) : active ? (zh ? "在工位上" : "On the bench") : (
                  <button type="button" disabled={!open} onClick={() => open?.(item.number)}>
                    {zh ? "搬上来" : "Bring up"}<span className="sr-only">{zh ? `第 ${item.number} 箱` : ` case ${item.number}`}</span>
                  </button>
                )}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default function CrateStencilShowcase() {
  const { locale } = useI18n();
  const zh = locale === "zh";
  const [number, setNumber] = useState(4);
  const [form, setForm] = useState<Form>(() => formFor(4));
  const [painted, setPainted] = useState<Record<number, Painted>>(MORNING);
  const [phase, setPhase] = useState<Phase>("plate");
  const [covered, setCovered] = useState(0);
  const [load, setLoad] = useState<Load>(MORNING_LOAD);
  const [consignment, setConsignment] = useState(1);

  const wood = useRef<HTMLCanvasElement>(null);
  const plate = useRef<HTMLCanvasElement>(null);
  const painter = useRef<CratePainter | null>(null);
  const spraying = useRef(0);
  // Ends the spray in progress. Null when the can is not in use.
  const endSpray = useRef<(() => void) | null>(null);
  const live = useRef({ form, number, phase });
  useEffect(() => { live.current = { form, number, phase }; }, [form, number, phase]);

  const problem = problemWith(form, zh);
  const ready = covered >= COVERED * 100;
  const waiting = CASES.filter((item) => !painted[item.number]);

  const report = useCallback(() => setCovered(Math.floor((painter.current?.coverage ?? 0) * 100)), []);

  // Cut the plate again whenever the lettering changes, and once its fonts arrive.
  useEffect(() => {
    if (!wood.current || !plate.current) return;
    painter.current ??= new CratePainter(wood.current, plate.current);
    let current = true;
    const mark = shippingMark(form, number);
    painter.current.prepare(mark);
    const text = `${mark.consignee}${mark.port}`;
    Promise.all([
      document.fonts.load('700 40px "Stardos Stencil"', text.toUpperCase()),
      document.fonts.load('400 40px "Allerta Stencil"', "ROTTERDAM 0123"),
      document.fonts.load('900 40px "Noto Sans SC"', text),
    ]).catch(() => undefined).then(() => {
      if (current && live.current.phase === "plate" && painter.current?.untouched) painter.current.prepare(mark);
    });
    return () => { current = false; };
  }, [form, number]);

  useEffect(() => {
    const stage = wood.current?.parentElement;
    if (!stage) return;
    let width = stage.clientWidth;
    const recut = () => {
      const { form: latest, number: at, phase: now } = live.current;
      painter.current?.resize(shippingMark(latest, at));
      if (now === "lifted") painter.current?.sweep(true, () => undefined, () => painter.current?.run(true));
      else { report(); setPhase("plate"); }
    };
    const resize = new ResizeObserver(() => {
      if (stage.clientWidth === width) return;
      width = stage.clientWidth;
      recut();
    });
    // The stylesheet can land after the first cut; an untouched plate is redrawn in the right face.
    const fonts = () => { if (live.current.phase === "plate" && painter.current?.untouched) recut(); };
    resize.observe(stage);
    document.fonts.addEventListener("loadingdone", fonts);
    return () => {
      resize.disconnect();
      document.fonts.removeEventListener("loadingdone", fonts);
      endSpray.current?.();
      painter.current?.stop();
    };
  }, [report]);

  const edit = (change: Partial<Form>) => {
    endSpray.current?.();
    setForm((previous) => ({ ...previous, ...change }));
    setCovered(0);
  };

  const recut = () => {
    endSpray.current?.();
    painter.current?.prepare(shippingMark(form, number));
    setCovered(0);
  };

  const bringUp = (next: number) => {
    endSpray.current?.();
    setNumber(next);
    setForm((previous) => formFor(next, previous));
    setCovered(0);
    setPhase("plate");
  };

  const startOver = () => {
    setPainted({});
    setLoad(EMPTY);
    setConsignment((previous) => previous + 1);
  };

  // A name set in brass goes on the plate at hand, or on the next case when this one is already painted.
  const setInBrass = (consignee: string) => {
    if (phase === "lifted") {
      if (!waiting.length) startOver();
      bringUp(waiting[0]?.number ?? 1);
    }
    edit({ consignee });
    document.getElementById("bench")?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
  };

  const lift = () => {
    painter.current?.run(reducedMotion());
    setPhase("lifted");
    setPainted((previous) => ({
      ...previous,
      [number]: { ink: form.ink, consignee: form.consignee, port: form.port, gross: Number(form.gross), net: Number(form.net), handling: form.handling },
    }));
  };

  const act = () => {
    endSpray.current?.();
    if (phase === "lifted") {
      if (waiting.length) return bringUp(waiting[0].number);
      startOver();
      return bringUp(1);
    }
    if (ready) return lift();
    setPhase("sweeping");
    painter.current?.sweep(reducedMotion(), report, () => { report(); setPhase("plate"); });
  };

  const down = (event: PointerEvent<HTMLDivElement>) => {
    if (phase !== "plate" || problem || event.button !== 0 || endSpray.current) return;
    const stage = event.currentTarget;
    const id = event.pointerId;
    stage.setPointerCapture(id);
    const at = { x: event.clientX, y: event.clientY };
    let last = performance.now();
    const move = (e: globalThis.PointerEvent) => {
      if (e.pointerId !== id) return;
      at.x = e.clientX; at.y = e.clientY;
    };
    const loop = (now: number) => {
      const box = stage.getBoundingClientRect();
      painter.current?.spray(at.x - box.left, at.y - box.top, Math.min(0.05, Math.max(0, now - last) / 1000));
      last = now;
      report();
      spraying.current = requestAnimationFrame(loop);
    };
    const up = (e: globalThis.PointerEvent) => { if (e.pointerId === id) end(); };
    const end = () => {
      endSpray.current = null;
      cancelAnimationFrame(spraying.current);
      painter.current?.release();
      report();
      stage.removeEventListener("pointermove", move);
      for (const type of ["pointerup", "pointercancel", "lostpointercapture"] as const) stage.removeEventListener(type, up);
    };
    endSpray.current = end;
    stage.addEventListener("pointermove", move);
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"] as const) stage.addEventListener(type, up);
    spraying.current = requestAnimationFrame(loop);
  };

  const action = phase === "lifted"
    ? waiting.length ? (zh ? "搬下一箱" : "Bring up the next case") : (zh ? "再开一票" : "Start a new consignment")
    : ready ? (zh ? "揭开模板" : "Lift the plate")
    : phase === "sweeping" ? (zh ? "正在喷…" : "Spraying…")
    : (zh ? "整板喷一遍" : "Spray the whole plate");

  const status = problem ?? (phase === "lifted"
    ? waiting.length
      ? (zh ? `第 ${number} 箱喷好了，已记入装箱单。` : `Case ${number} is marked and entered on the packing list.`)
      : (zh ? `${CASES.length} 箱全部喷好，可以装柜。` : `All ${CASES.length} cases are marked. Ready to load.`)
    : ready ? (zh ? "字孔都喷实了，可以揭板。喷得越厚，揭开后漆淌得越长。" : "Every opening is covered. The heavier the coat, the longer it runs once the plate is off.")
    : (zh ? "按住箱面来回喷，也可以用下面的按钮整板喷完。" : "Hold and drag across the crate, or use the button to spray the whole plate."));

  const label = zh
    ? `木箱侧板，${phase === "lifted" ? "已喷上" : "模板上刻着"}：${form.consignee}，${form.port}，第 ${number} 箱共 ${CASES.length} 箱`
    : `Crate side, ${phase === "lifted" ? "painted with" : "under a plate cut with"} ${form.consignee}, ${form.port}, case ${number} of ${CASES.length}`;

  return (
    <main className={s.room} lang={zh ? "zh-CN" : "en"}>
      <link rel="stylesheet" precedence="default" href={FONTS} />
      <SprayFilter />
      <header className={s.header}>
        <span className={s.brand}>North Quay</span>
        <nav aria-label={zh ? "页内导航" : "On this page"}>
          <a href="#bench">{zh ? "喷唛头" : "Mark a case"}</a>
          <a href="#type">{zh ? "字模" : "Brass type"}</a>
          <a href="#list">{zh ? "装箱单" : "Packing list"}</a>
          <a href="#handling">{zh ? "搬运标志" : "Handling marks"}</a>
          <a href="#hazard">{zh ? "危险品" : "Dangerous goods"}</a>
          <a href="#load">{zh ? "装柜" : "Loading"}</a>
        </nav>
      </header>

      <section id="bench" className={s.bench} aria-labelledby="bench-title">
        <div className={s.crateSide}>
          <div
            className={s.stage}
            role="img"
            aria-label={label}
            data-phase={phase}
            data-blocked={problem ? true : undefined}
            onPointerDown={down}
          >
            <canvas ref={wood} aria-hidden="true" />
            <canvas ref={plate} aria-hidden="true" className={s.plate} />
          </div>
        </div>

        <form className={s.docket} onSubmit={(event) => { event.preventDefault(); if (!problem && phase !== "sweeping") act(); }}>
          <h1 id="bench-title">{zh ? <>第 {number} 箱<small>共 {CASES.length} 箱</small></> : <>Case {number}<small>of {CASES.length}</small></>}</h1>
          <p className={s.docketContents}>{CASES[number - 1].contents[zh ? "zh" : "en"]}</p>
          <fieldset disabled={phase !== "plate"} className={s.fields}>
            <legend className="sr-only">{zh ? "唛头内容" : "Shipping mark"}</legend>
            <label className={s.wide}>{zh ? "收货人" : "Consignee"}
              <input value={form.consignee} maxLength={18} autoComplete="off" onChange={(e) => edit({ consignee: e.target.value })} />
            </label>
            <label className={s.wide}>{zh ? "目的港" : "Port of discharge"}
              <input value={form.port} maxLength={16} autoComplete="off" onChange={(e) => edit({ port: e.target.value })} />
            </label>
            <label>{zh ? "毛重（公斤）" : "Gross, kg"}
              <input type="number" inputMode="decimal" min="1" max="999" value={form.gross} onChange={(e) => edit({ gross: e.target.value.slice(0, 5) })} />
            </label>
            <label>{zh ? "净重（公斤）" : "Net, kg"}
              <input type="number" inputMode="decimal" min="1" max="999" value={form.net} onChange={(e) => edit({ net: e.target.value.slice(0, 5) })} />
            </label>
            <div role="group" aria-label={zh ? "搬运标志" : "Handling marks"} className={s.marks}>
              {HANDLING_KEYS.map((key) => (
                <label key={key}>
                  <input
                    type="checkbox"
                    checked={form.handling.includes(key)}
                    onChange={(e) => edit({ handling: e.target.checked ? [...form.handling, key] : form.handling.filter((other) => other !== key) })}
                  />
                  <Mark name={key} />
                  <span>{HANDLING_MARKS[key][zh ? "zh" : "en"]}</span>
                </label>
              ))}
            </div>
            <div role="radiogroup" aria-label={zh ? "漆色" : "Paint"} className={s.inks}>
              {INKS.map((ink) => (
                <label key={ink.id}>
                  <input type="radio" name="ink" checked={form.ink === ink.id} onChange={() => edit({ ink: ink.id })} />
                  <i style={{ background: ink.value }} />
                  <span>{ink[zh ? "zh" : "en"]}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className={s.progress} aria-hidden="true"><i style={{ width: `${phase === "lifted" ? 100 : covered}%` }} /></div>
          <p className={s.status} aria-live="polite" data-problem={problem ? true : undefined}>{status}</p>
          <div className={s.actions}>
            <button type="submit" className={s.primary} disabled={Boolean(problem)} aria-disabled={phase === "sweeping"}>{action}</button>
            {phase === "plate" && covered > 0 && (
              <button type="button" className={s.outline} onClick={recut}>{zh ? "换块新模板" : "Cut a clean plate"}</button>
            )}
          </div>
        </form>
      </section>

      <TypeBench zh={zh} busy={phase === "sweeping"} send={setInBrass} />
      <PackingList zh={zh} current={number} painted={painted} open={phase === "sweeping" ? null : bringUp} />

      <MarkedCase zh={zh} consignee={form.consignee} number={number} total={CASES.length} />
      <Drums zh={zh} />
      <Container key={consignment} zh={zh} painted={painted} load={load} setLoad={setLoad} />

      <footer className={s.footer}>
        <p>{zh ? "示例货单，收货人和货物均为虚构。" : "Sample consignment. The consignee and goods are fictional."}</p>
        <a href="#bench">{zh ? "回到工位" : "Back to the bench"}</a>
        <LocalizedLink href="/styles/crate-stencil">{zh ? "箱唛设计规范" : "Crate Stencil style guide"}</LocalizedLink>
      </footer>
    </main>
  );
}

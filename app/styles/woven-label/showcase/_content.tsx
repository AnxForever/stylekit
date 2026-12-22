"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useI18n } from "@/lib/i18n/context";
import { BLEND, CARE_DEFAULT, composition, total } from "./care";
import { CareSection } from "./care-section";
import { COLOURWAYS, type Design } from "./colourways";
import { loadFaces } from "./label-card";
import { LabelLoom } from "./label-loom";
import { nameWidth } from "./mini-label";
import { OrderSection } from "./order-section";
import s from "./showcase.module.css";
import { SIZES, SizeSection, type Size } from "./size-section";
import { STITCHES, StitchSection, type Stitch } from "./stitch-section";
import { WeaveSection } from "./weave-section";
import { TWILL, type Weave } from "./weaves";

const FONTS = "https://fonts.loli.net/css2?family=Fraunces:opsz,wght@9..144,700;9..144,900&family=IBM+Plex+Mono:wght@500;600&family=Noto+Serif+SC:wght@700;900&display=swap";
const NAME_LIMIT = 16;
const LINE_LIMIT = 18;

type Phase = "weaving" | "loose" | "sewing" | "sewn";
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Where the label lies, beside the ticket on wide screens and above it on narrow ones. */
function placeLabel(width: number, height: number, ticket: number) {
  const room = width - ticket;
  const w = Math.min(room * (ticket ? 0.8 : 0.9), 860);
  return { x: room / 2, y: height * (ticket ? 0.54 : 0.58), w, h: w / (ticket ? 2.6 : 2.25) };
}

export default function WovenLabelShowcase() {
  const { locale } = useI18n();
  const zh = locale === "zh";
  const [name, setName] = useState("Osier");
  const [line, setLine] = useState("Mill No. 7");
  const [colour, setColour] = useState(0);
  const [around, setAround] = useState(false);
  const [phase, setPhase] = useState<Phase>("weaving");
  const [plain, setPlain] = useState(false);
  const [weave, setWeave] = useState<Weave>(TWILL);
  const [blend, setBlend] = useState(BLEND);
  const [care, setCare] = useState(CARE_DEFAULT);
  const [stitch, setStitch] = useState<Stitch>(STITCHES[1]);
  const [size, setSize] = useState<Size>(SIZES[2]);

  const canvas = useRef<HTMLCanvasElement>(null);
  const ticket = useRef<HTMLFormElement>(null);
  const loom = useRef<LabelLoom | null>(null);

  const colourway = COLOURWAYS[colour];
  const locked = phase === "sewing" || phase === "sewn";
  const empty = !name.trim();

  useEffect(() => {
    const stage = canvas.current?.parentElement;
    if (!canvas.current || !stage) return;
    let made: LabelLoom;
    try {
      made = new LabelLoom(canvas.current);
    } catch {
      setPlain(true);
      setPhase("loose");
      return;
    }
    loom.current = made;
    const size = new ResizeObserver(() => {
      const { clientWidth: width, clientHeight: height } = stage;
      const beside = getComputedStyle(ticket.current!).position === "absolute";
      made.resize(width, height, placeLabel(width, height, beside ? ticket.current!.offsetWidth + 40 : 0), height * (beside ? 0.17 : 0.2));
    });
    size.observe(stage);
    return () => { size.disconnect(); made.dispose(); loom.current = null; };
  }, []);

  // Every change goes back on the loom once typing pauses.
  useEffect(() => {
    const design: Design = { name: name.trim(), line: line.trim(), colourway: COLOURWAYS[colour], weave };
    let current = true;
    const wait = setTimeout(() => {
      let started = false;
      const faces = loadFaces(design).catch(() => undefined);
      const late = new Promise((resolve) => setTimeout(resolve, 2500));
      // Fonts that miss the start are drawn in when they arrive, without weaving again.
      faces.then(() => { if (current && started) loom.current?.redraw(); });
      Promise.race([faces, late]).then(() => {
        if (!current || !loom.current) return;
        started = true;
        setPhase("weaving");
        loom.current.weave(design, still(), () => { if (current) setPhase("loose"); });
      });
    }, 260);
    return () => { current = false; clearTimeout(wait); };
  }, [name, line, colour, weave]);

  // The label on the bench is out of date from the first keystroke, so it cannot be sewn until it is rewoven.
  const change = (apply: () => void) => {
    apply();
    if (loom.current) setPhase("weaving");
  };

  const ground = (next: Weave) => {
    loom.current?.unpick(true, () => undefined);
    setPhase("loose");
    change(() => setWeave(next));
    window.scrollTo({ top: 0, behavior: still() ? "auto" : "smooth" });
  };

  const act = () => {
    if (phase === "sewn") {
      setPhase("sewing");
      if (!loom.current) return setPhase("loose");
      return loom.current.unpick(still(), () => setPhase("loose"));
    }
    setPhase("sewing");
    if (!loom.current) return setPhase("sewn");
    loom.current.sew(around, still(), () => setPhase("sewn"));
  };

  const status = empty
    ? (zh ? "先写上名字，才能织。" : "Add a name to weave.")
    : phase === "weaving" ? (zh ? "正在织，一行一行往下走。" : "On the loom, one pick at a time.")
    : phase === "loose" ? (zh ? "织好了，还没缝。改哪里都会重新织。" : "Woven, not sewn yet. Any change goes back on the loom.")
    : phase === "sewing" ? (zh ? "正在走线…" : "Stitching…")
    : (zh ? "缝好了。想改就先拆线。" : "Sewn on. Unpick it to make changes.");

  const facts = [
    { label: zh ? "名字" : "Name", value: name.trim() },
    { label: zh ? "线色" : "Yarns", value: colourway[zh ? "zh" : "en"] },
    { label: zh ? "底纹" : "Ground", value: weave.name[zh ? "zh" : "en"] },
    { label: zh ? "成分" : "Fibre", value: composition(blend).map((fibre) => `${fibre[zh ? "zh" : "en"]} ${blend[fibre.id]}%`).join(zh ? "，" : ", ") },
    { label: zh ? "缝线" : "Stitch", value: stitch[zh ? "zh" : "en"] },
    { label: zh ? "尺码" : "Size", value: size.id },
  ];
  const problem = empty
    ? { text: zh ? "还没写名字，回去填上。" : "The label has no name yet. Go back and add one.", href: "#sample" }
    : total(blend) !== 100 ? { text: zh ? "成分合计不是 100%，回去改洗标。" : "The fibres do not add up to 100%. Go back to the care label.", href: "#care" } : null;

  const label = empty
    ? (zh ? "空白织唛" : "A blank woven label")
    : zh
      ? `${colourway.zh}色织唛，织着“${name}”${line ? `和“${line}”` : ""}，${phase === "sewn" ? "已经缝在" : "放在"}牛仔布上`
      : `${colourway.en} woven label reading ${name}${line ? `, ${line}` : ""}, ${phase === "sewn" ? "sewn onto" : "lying on"} denim`;

  return (
    <main className={s.room} lang={zh ? "zh-CN" : "en"}>
      <link rel="stylesheet" precedence="default" href={FONTS} />
      <header className={s.header}>
        <span className={s.brand}>Osier</span>
        <nav aria-label={zh ? "页内导航" : "On this page"}>
          <a href="#weaves">{zh ? "织法" : "Weaves"}</a>
          <a href="#care">{zh ? "洗标" : "Care"}</a>
          <a href="#stitches">{zh ? "缝线" : "Stitches"}</a>
          <a href="#sizes">{zh ? "尺码" : "Sizes"}</a>
          <a href="#order">{zh ? "下单" : "Order"}</a>
        </nav>
      </header>

      <section id="sample" className={s.sample} aria-labelledby="sample-title">
        <div
          className={s.stage}
          role="img"
          aria-label={label}
          onPointerMove={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            loom.current?.light(event.clientX - box.left, event.clientY - box.top);
          }}
          onPointerDown={() => loom.current?.lower(true)}
          onPointerUp={() => loom.current?.lower(false)}
          onPointerLeave={() => loom.current?.lower(false)}
          onPointerCancel={() => loom.current?.lower(false)}
        >
          <canvas ref={canvas} aria-hidden="true" hidden={plain} />
          {plain && (
            <span className={s.plain} data-sewn={phase === "sewn" || undefined} style={{ "--ground": colourway.yarns[1], "--word": colourway.yarns[2], "--gold": colourway.yarns[3], "--units": nameWidth(name) } as CSSProperties} aria-hidden="true">
              <b>{name}</b>{line && <small>{line}</small>}
            </span>
          )}
        </div>

        <svg className={s.twine} viewBox="0 0 60 260" aria-hidden="true">
          <path d="M27 258C20 190 8 120 24 0M33 258C40 180 44 110 30 0" />
        </svg>
        <form ref={ticket} className={s.ticket} onSubmit={(event) => { event.preventDefault(); if (!empty && (phase === "loose" || phase === "sewn")) act(); }}>
          <h1 id="sample-title">{zh ? "打样单" : "Sample ticket"}</h1>
          <fieldset disabled={locked}>
            <legend className="sr-only">{zh ? "织唛内容" : "Label details"}</legend>
            <label>
              <span>{zh ? "织什么名字" : "Name to weave"}</span>
              <input value={name} maxLength={NAME_LIMIT} autoComplete="off" spellCheck={false} onChange={(event) => change(() => setName(event.target.value))} aria-invalid={empty} />
            </label>
            <label>
              <span>{zh ? "下面一行小字" : "Small line below"}</span>
              <input value={line} maxLength={LINE_LIMIT} autoComplete="off" spellCheck={false} onChange={(event) => change(() => setLine(event.target.value))} />
            </label>
            <div role="radiogroup" aria-labelledby="yarn-title">
              <span id="yarn-title">{zh ? "线色" : "Yarns"}<em>{colourway[zh ? "zh" : "en"]}</em></span>
              <div className={s.yarns}>
                {COLOURWAYS.map((item, i) => (
                  <label key={item.id} style={{ "--ground": item.yarns[1], "--word": item.yarns[2], "--gold": item.yarns[3] } as CSSProperties}>
                    <input type="radio" name="yarn" checked={colour === i} onChange={() => change(() => setColour(i))} />
                    <span className="sr-only">{item[zh ? "zh" : "en"]}</span>
                    <i aria-hidden="true">Aa</i>
                  </label>
                ))}
              </div>
            </div>
            <div role="radiogroup" aria-labelledby="stitch-title">
              <span id="stitch-title">{zh ? "缝法" : "Stitching"}</span>
              <div className={s.stitching}>
                {[false, true].map((all) => (
                  <label key={String(all)}>
                    <input type="radio" name="stitch" checked={around === all} onChange={() => setAround(all)} />
                    <i aria-hidden="true" data-all={all || undefined} />
                    {all ? (zh ? "四边缝" : "All round") : (zh ? "只缝两头" : "Ends only")}
                  </label>
                ))}
              </div>
            </div>
          </fieldset>
          <p aria-live="polite" data-problem={empty || undefined}>{status}</p>
          <button type="submit" className={s.primary} aria-disabled={empty || phase === "weaving" || phase === "sewing"}>
            {phase === "sewn" ? (zh ? "拆线再改" : "Unpick and change") : (zh ? "缝到布上" : "Sew it on")}
          </button>
        </form>
      </section>

      <WeaveSection zh={zh} ground={weave} use={ground} />
      <CareSection zh={zh} name={name.trim()} blend={blend} setBlend={setBlend} care={care} setCare={setCare} />
      <StitchSection zh={zh} stitch={stitch} setStitch={setStitch} />
      <SizeSection zh={zh} name={name.trim()} line={line.trim()} colourway={colourway} size={size} setSize={setSize} />
      <OrderSection zh={zh} name={name.trim()} colourway={colourway} facts={facts} problem={problem} />

      <footer className={s.footer}>
        <p>{zh ? "Osier 织唛打样间，品牌和款号均为虚构。" : "Osier label sampling room. The brand and style numbers are fictional."}</p>
        <a href="#sample">{zh ? "再织一枚" : "Weave another"}</a>
        <a href="/styles/woven-label">{zh ? "织唛设计规范" : "Woven Label style guide"}</a>
      </footer>
    </main>
  );
}

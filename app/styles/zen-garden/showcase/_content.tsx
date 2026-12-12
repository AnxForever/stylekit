"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";

const rake = [
  {
    id: "ripples",
    name: "Ripples",
    zh: "涟漪",
    mark: "M2 12a18 9 0 1 0 36 0a18 9 0 1 0-36 0M8 12a12 5 0 1 0 24 0a12 5 0 1 0-24 0M15 12h10",
    note: "Follow the first ring around the two low stones. There is no line between them.",
    noteZh: "沿着近处的第一道砂纹绕一圈。两块低石之间，没有划线。",
  },
  {
    id: "furrows",
    name: "Parallel",
    zh: "平行",
    mark: "M2 5h36M2 10h36M2 15h36M2 20h36",
    note: "Pick a furrow at the left edge. Find where it comes out from behind the tallest stone.",
    noteZh: "在左沿选一道直纹，看看它在立石背后从何处再次出现。",
  },
  {
    id: "current",
    name: "Current",
    zh: "流水",
    mark: "M1 9C16-5 22 16 39 3M1 14C16 0 22 21 39 8M1 19C16 5 22 26 39 13",
    note: "Start at the small stone in the distance. Trace the bend back towards the near shore.",
    noteZh: "从远处那块小石头出发，循着弧线，慢慢回到近岸。",
  },
];

const materials = [
  ["砂白", "Sand", "#f5f3ee"],
  ["砂砾", "Gravel", "#c4bba8"],
  ["岩面", "Rock", "#7a7062"],
  ["苔绿", "Moss", "#8a9a7b"],
  ["青石", "Stone", "#4a5548"],
];

const quiet = "inline-flex min-h-11 items-center justify-center gap-3 border-b border-[#8a9a7b] px-1 py-2 tracking-wider transition-colors duration-700 hover:border-[#4a5548] hover:bg-[#8a9a7b]/10 active:bg-[#8a9a7b]/20 motion-reduce:transition-none";
const field = "mt-2 block min-h-11 w-full rounded-none border-b border-[#7a7062] bg-transparent py-2 text-base tracking-normal focus:border-[#4a5548]";

function Landscape({ pattern, zh }: { pattern: number; zh: boolean }) {
  return (
    <svg
      role="img"
      viewBox="0 0 900 570"
      className="w-full"
      aria-label={zh
        ? rake[pattern].zh + "：一块远石、一对近石，中间三石倚苔而立。"
        : rake[pattern].name + ": a far stone, a low pair and three stones rising from moss."}
    >
      <use href="/styles/zen-garden.svg#sand" />
      {rake.map(({ id }, i) => (
        <use
          key={id}
          href={"/styles/zen-garden.svg#" + id}
          opacity={i === pattern ? 1 : 0}
          className="transition-opacity duration-1000 ease-in-out motion-reduce:transition-none"
        />
      ))}
      <use href="/styles/zen-garden.svg#islands" />
    </svg>
  );
}

function Notebook({ zh, showGarden }: { zh: boolean; showGarden: () => void }) {
  const [tab, setTab] = useState(0);
  const [entry, setEntry] = useState("");
  const [signature, setSignature] = useState("");
  const [intention, setIntention] = useState(0);
  const [correspondence, setCorrespondence] = useState("");
  const headings = zh ? ["静观", "题签", "手记"] : ["Viewing", "Note card", "Write"];
  const intentions = zh ? ["静坐", "观察", "练习"] : ["Stillness", "Observation", "Practice"];

  return (
    <section id="components" className="grid gap-10 border-t border-[#c4bba8]/60 py-16 md:grid-cols-[1fr_1.4fr] md:py-28">
      <div>
        <h2 className="text-3xl font-light tracking-wide">{zh ? "观庭手帖" : "A garden notebook"}</h2>
        <div role="group" aria-label={zh ? "手帖页" : "Notebook pages"} className="mt-6 flex flex-wrap gap-x-5">
          {headings.map((name, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={tab === i}
              onClick={() => setTab(i)}
              className="min-h-11 border-b border-transparent px-1 hover:border-[#8a9a7b] aria-pressed:border-[#4a5548]"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div hidden={tab !== 0}>
        <p className="max-w-sm text-lg leading-[1.9]">
          {zh ? "看久一点，试着把目光从石头移到两组石头之间的白砂。" : "Give the stones a moment. Then look at the pale strip of gravel between the two nearest islands."}
        </p>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          <button type="button" onClick={showGarden} className={quiet} aria-haspopup="dialog">
            {zh ? "静观全庭" : "Quiet view"}
          </button>
          <button type="button" onClick={() => setTab(2)} className={quiet}>
            {zh ? "记下一笔" : "Write a line"}
          </button>
        </div>
      </div>
      <div hidden={tab !== 1}>
        <article className="border border-[#c4bba8]/50 p-7 sm:p-10">
          <p className="text-sm tracking-[.2em]">{intentions[intention]}</p>
          <blockquote className="my-8 whitespace-pre-wrap [overflow-wrap:anywhere] text-xl leading-[1.9]">
            {entry.trim() || (zh ? "砂纹尽处，留着一小段未梳过的白。" : "At the end of each furrow, a little sand the rake has missed.")}
          </blockquote>
          <p className="[overflow-wrap:anywhere] text-right italic">{signature || (zh ? "无名" : "Anonymous")}</p>
          <p className="[overflow-wrap:anywhere] text-right text-sm">{correspondence}</p>
        </article>
        <button type="button" className={quiet + " mt-4"} onClick={() => setTab(2)}>{zh ? "编辑" : "Edit note"}</button>
      </div>
      <form
        hidden={tab !== 2}
        className="space-y-6"
        onSubmit={(event) => { event.preventDefault(); setTab(1); }}
        onReset={() => { setEntry(""); setSignature(""); setIntention(0); setCorrespondence(""); }}
      >
        <p>{zh ? "内容只在当前页面预览。" : "Your note stays on this page until you reload it."}</p>
        <label className="block">
          {zh ? "意向" : "Intention"}
          <select className={field} value={intention} onChange={(event) => setIntention(Number(event.target.value))}>
            {intentions.map((name, index) => <option value={index} key={name}>{name}</option>)}
          </select>
        </label>
        <label className="block">
          {zh ? "观感" : "Reflection"}
          <textarea className={field} rows={3} value={entry} onChange={(event) => setEntry(event.target.value)} />
        </label>
        <label className="block">
          {zh ? "落款" : "Signature"}
          <input className={field} value={signature} onChange={(event) => setSignature(event.target.value)} />
        </label>
        <label className="block">
          {zh ? "回信邮箱（可选）" : "Return address (optional)"}
          <input className={field} type="email" value={correspondence} onChange={(event) => setCorrespondence(event.target.value)} />
        </label>
        <div className="flex gap-8">
          <button type="submit" className={quiet}>{zh ? "预览题签" : "Read note"}</button>
          <button type="reset" className={quiet}>{zh ? "清空" : "Clear"}</button>
        </div>
      </form>
    </section>
  );
}

export default function ZenGardenShowcase() {
  const zh = useI18n().locale === "zh";
  const [pattern, setPattern] = useState(0);
  const view = useRef<HTMLDialogElement>(null);
  const current = rake[pattern];

  return (
    <main className="min-h-svh bg-[#f5f3ee] px-5 font-serif font-light text-[#4a5548] sm:px-[6vw] [&_button]:cursor-pointer [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-[#4a5548]">
      <div className="mx-auto max-w-[1440px]">
        <header className="flex flex-wrap items-center justify-between gap-x-5 py-5 sm:py-8">
          <Link href="/styles/zen-garden" className="inline-flex min-h-11 items-center gap-3 tracking-widest hover:underline">
            <span aria-hidden="true">←</span> {zh ? "枯山水" : "Zen Garden"}
          </Link>
          <nav className="flex gap-5 text-sm sm:gap-10" aria-label={zh ? "庭园" : "Garden"}>
            <a href="#philosophy" className="py-3 hover:underline">{zh ? "造庭" : "Stone setting"}</a>
            <a href="#components" className="py-3 hover:underline">{zh ? "手帖" : "Notebook"}</a>
          </nav>
        </header>

        <section id="patterns" className="grid items-center gap-y-6 py-10 sm:py-16 md:min-h-[76svh] md:grid-cols-[1fr_2.6fr] md:gap-y-12">
          <div className="flex items-center gap-7 md:block md:pl-[12%]">
            <h1 className="flex items-center gap-4 md:flex-col md:items-start md:gap-8">
              <span className="text-5xl tracking-[.18em] md:text-7xl md:[writing-mode:vertical-rl]" lang="ja">砂紋</span>
              <span className="text-sm uppercase tracking-[.28em]">{zh ? "白砂三式" : "Samon"}</span>
            </h1>
            <svg className="w-8 text-[#617555] md:mt-7" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M2 2h28v28H2zM6 10h11m-6-5v22M5 23l6-11 7 9m-1-13 9 17m-8 1 8-21" />
            </svg>
          </div>
          <Landscape pattern={pattern} zh={zh} />
          <div id="animations" className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 md:col-span-2">
            <div role="group" aria-label={zh ? "选择耙纹" : "Rake pattern"} className="flex flex-wrap gap-5 sm:gap-10">
              {rake.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPattern(index)}
                  aria-pressed={index === pattern}
                  className="flex min-h-11 flex-col items-start gap-2 border-b border-transparent py-3 hover:border-[#8a9a7b] aria-pressed:border-[#4a5548] sm:flex-row sm:items-center sm:gap-3"
                >
                  <svg aria-hidden="true" className="w-10" viewBox="0 0 40 24" stroke="currentColor" fill="none">
                    <path d={item.mark} />
                  </svg>
                  {zh ? item.zh : item.name}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => view.current?.showModal()} aria-haspopup="dialog" className={quiet}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" aria-hidden="true">
                <path d="M1 6V1h5m6 0h5v5m0 6v5h-5m-6 0H1v-5" />
              </svg>
              {zh ? "静观全庭" : "Quiet view"}
            </button>
          </div>
          <div aria-live="polite" className="flex items-baseline gap-6 border-t border-[#c4bba8]/60 pt-6 md:col-span-2">
            <span className="whitespace-nowrap tracking-widest">0{pattern + 1} / 03</span>
            <p className="max-w-xl leading-loose italic">{zh ? current.noteZh : current.note}</p>
          </div>
        </section>

        <dialog ref={view} className="fixed inset-0 m-auto h-dvh max-h-none w-full max-w-none bg-[#f5f3ee] text-[#4a5548]" aria-label={zh ? "静观全庭" : "Quiet view"}>
          <div className="flex h-full flex-col items-center justify-center p-5">
            <div className="w-full max-w-[132dvh]">
              <Landscape pattern={pattern} zh={zh} />
            </div>
            <form method="dialog" className="mt-4">
              <button className={quiet}>{zh ? "返回庭前" : "Return to the veranda"}</button>
            </form>
          </div>
        </dialog>

        <div className="mx-auto max-w-[960px]">
          <section id="philosophy" className="grid items-center gap-x-12 gap-y-6 py-20 sm:grid-cols-[1fr_1.2fr] sm:py-36">
            <svg viewBox="23 365 350 190" className="w-3/4 sm:w-full" aria-hidden="true">
              <use href="/styles/zen-garden.svg#study" />
            </svg>
            <div>
              <h2 className="text-3xl font-light tracking-wide">{zh ? "六石，三组" : "Six stones in three groups"}</h2>
              <p className="mt-5 text-lg leading-[1.9]">
                {zh ? "把低矮的两石放在近处，最高的一块移过中线。再退后一步，给远处的小石留出足够的白砂。它若与立石挨得太近，庭院就浅了。" : "Set the low pair close to the veranda. Stand the tallest stone just beyond the centre. Leave a strip of white gravel behind it. Without that interval, the far stone would look like a chip from the larger one."}
              </p>
            </div>
          </section>
          <section id="palette" className="pb-24 sm:pb-36">
            <h2 className="mb-8 text-lg tracking-widest">{zh ? "庭园用色" : "Garden colours"}</h2>
            <dl className="grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-5">
              {materials.map(([cn, en, color]) => (
                <div className="border-t border-[#c4bba8] pt-3" key={color}>
                  <dt>
                    <svg className="mb-4 w-16" viewBox="0 0 64 32" aria-hidden="true">
                      <path fill={color} stroke="#7a7062" strokeWidth=".6" d="M2 24L9 13 24 6 42 3 55 9 62 21 54 27 20 29Z" />
                    </svg>
                    {zh ? cn : en}
                  </dt>
                  <dd className="mt-1 text-sm tracking-wide">{color}</dd>
                </div>
              ))}
            </dl>
          </section>
          <Notebook zh={zh} showGarden={() => view.current?.showModal()} />
          <footer className="flex flex-wrap justify-between gap-6 border-t border-[#c4bba8]/60 py-10">
            <Link href="/styles" className="hover:underline">{zh ? "全部风格" : "All styles"}</Link>
            <a href="#patterns" className="hover:underline">{zh ? "回到砂纹" : "Back to the gravel"} ↑</a>
            <Link href="/" className="hover:underline">StyleKit</Link>
          </footer>
        </div>
      </div>
    </main>
  );
}

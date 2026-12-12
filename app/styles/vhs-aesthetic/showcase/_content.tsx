"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import { Shoreline } from "@/lib/style-preview/styles/vhs-aesthetic";

const tapes = [
  { name: "Midnight Drive", zh: "午夜公路", stamp: "AUG 24 1989", stock: "T-160", mode: "SP", length: 8073, stripe: "#ff6697" },
  { name: "Summer '88", zh: "八八年之夏", stamp: "JUL 02 1988", stock: "T-120", mode: "SP", length: 6432, stripe: "#4de1e6" },
  { name: "Arcade Nite", zh: "街机之夜", stamp: "NOV 17 1987", stock: "T-60", mode: "SP", length: 3525, stripe: "#ffdb68" },
  { name: "Neon Rain", zh: "霓虹雨", stamp: "APR 08 1991", stock: "T-90", mode: "SP", length: 4928, stripe: "#85a6ff" },
  { name: "City Lights", zh: "城市灯火", stamp: "OCT 11 1993", stock: "T-120", mode: "EP", length: 11119, stripe: "#d5a5f8" },
  { name: "New Year '90", zh: "九零年元旦", stamp: "JAN 01 1990", stock: "T-120", mode: "SP", length: 7080, stripe: "#ff865c" },
];

function stamp(seconds: number) {
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((n) => String(n).padStart(2, "0")).join(":");
}

function Cassette({ index, progress }: { index: number; progress: number }) {
  const tape = tapes[index];
  return (
    <svg aria-hidden="true" viewBox="0 0 410 156" className="w-full bg-[#0a090e]" fontFamily="monospace">
      <rect x="3" y="3" width="404" height="150" rx="6" fill="#222128" stroke="#57555e" />
      <path d="M4 23h402M4 131h402M17 140h376M17 145h376" stroke="#09090b" strokeWidth="3" />
      <path d="M13 13h384" stroke="#75707b" strokeDasharray="2 3" strokeWidth="7" />
      {[62, 348].map((x, i) => (
        <g key={x} transform={`translate(${x} 77) rotate(${progress * 1440})`}>
          <circle r="48" fill="#100e14" stroke="#635d6b" />
          <circle r={28 + 16 * (i ? progress : 1 - progress)} fill="#30242b" stroke="#8c7265" />
          <circle r="24" fill="#c6c5b9" stroke="#63616b" strokeWidth="2" />
          <circle r="16" fill="#141217" stroke="#57535a" strokeWidth="8" strokeDasharray="8.38 8.38" />
          <circle r="7" fill="#08070b" />
        </g>
      ))}
      <g transform="rotate(-1 205 77)">
        <rect x="121" y="33" width="168" height="88" fill="#ede5cc" />
        <path stroke={tape.stripe} strokeWidth="10" d="M121 39h168" />
        <path stroke="#726e67" d="M130 83h150M130 104h150" />
        <text x="131" y="59" fontSize="10" fontWeight="bold">A-0{index + 1} / {tape.stock} / {tape.mode}</text>
        <text x="131" y="80" fontSize="16" fontWeight="bold" fontStyle="italic" fill="#1b1c4a">{tape.name.toUpperCase()}</text>
        <text x="131" y="100" fontSize="12" fill="#773944">{tape.stamp}</text>
        <path d="M238 96h42" stroke="black" strokeWidth="12" strokeDasharray="1 2 3 1 1 2" />
      </g>
    </svg>
  );
}

const key = "flex min-h-12 items-center justify-center gap-2 border border-t-[#6a6871] border-x-[#46444c] border-b-black bg-[#34333a] px-1 text-xs font-bold text-white hover:bg-[#4d4c54] active:translate-y-px disabled:cursor-not-allowed disabled:text-[#a3a1ad]";
const field = "min-h-11 min-w-0 border border-[#64616b] bg-[#09090c] px-3 text-base text-[#c5ffff] placeholder:text-[#a9a7b1]";

export default function ShowcaseContent() {
  const { locale } = useI18n();
  const zh = locale === "zh";
  const [index, setIndex] = useState(0);
  const [{ position, playing }, setTransport] = useState({ position: 3227, playing: false });
  const [tracking, setTracking] = useState(2);
  const [query, setQuery] = useState("");
  const [panel, setPanel] = useState<"shelf" | "cue" | "signal">("shelf");
  const [marks, setMarks] = useState<Record<number, { name: string; time: number }>>({});
  const [error, setError] = useState(false);
  const tape = tapes[index];
  const mark = marks[index];
  const progress = position / tape.length;
  const title = zh ? tape.zh : tape.name;
  const ended = position === tape.length;
  const search = query.trim().toLowerCase();
  const results = search ? tapes.filter((item) =>
    `${item.name} ${item.zh} ${item.stamp}`.toLowerCase().includes(search)
  ) : tapes;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setTransport((current) => {
        if (!current.playing) return current;
        const next = current.position + 1;
        return { position: next, playing: next < tape.length };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing, tape.length]);

  function seek(time: number) {
    const next = Math.max(0, Math.min(tape.length, time));
    setTransport({ position: next, playing: playing && next < tape.length });
  }

  function load(next: number) {
    setIndex(next);
    setTransport({ position: 0, playing: false });
    setQuery("");
    setError(false);
  }

  return (
    <main className="min-h-screen bg-[#100f14] font-mono text-sm text-[#efeee6] tabular-nums [&_button]:cursor-pointer [&_button]:touch-manipulation [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-[#00ffff]">
      <header className="border-b border-[#46434d] bg-[#08080b]">
        <div className="mx-auto flex max-w-[1224px] flex-wrap items-center justify-between gap-x-4 px-4 py-3 sm:px-8">
          <h1 className="flex items-center gap-3 text-lg font-black tracking-tight italic sm:text-2xl">
            <span className="flex h-6 w-10 -skew-x-12 gap-0.5" aria-hidden="true">
              {["#ffe565", "#ff8364", "#ff4388", "#52eef6"].map((color) => <i key={color} className="flex-1" style={{ backgroundColor: color }} />)}
            </span>
            {zh ? "海岸录像档案" : "COASTAL VIDEO"}
          </h1>
          <span className="hidden text-xs tracking-[.22em] text-[#bdbac5] md:block">NTSC / VHS &nbsp; • &nbsp; EDIT SUITE 02</span>
          <Link href="/styles/vhs-aesthetic" className="inline-flex min-h-11 items-center text-xs text-[#b5f9ff] underline underline-offset-4">
            {zh ? "风格指南" : "Style guide"}
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-[1224px] px-4 py-6 sm:px-8 sm:py-10">
        <div className="mb-4 flex flex-wrap justify-between gap-2 text-xs tracking-[.12em] text-[#c4c0ca]">
          <span>{zh ? "甲机 / 模拟回放" : "DECK A / PLAYBACK SIMULATOR"}</span>
          <span>{zh ? "海岸公路系列" : "COAST ROAD SERIES"} &nbsp; 1987–93</span>
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-[1.72fr_1fr]">
          <section aria-label={zh ? "回放机" : "Playback deck"} className="min-w-0 border border-[#54525b] bg-[#222127] p-2 sm:p-4">
            <div className="relative aspect-[8/5] overflow-hidden rounded-[3%] border-[5px] border-black bg-black [container-type:inline-size]">
              <Shoreline tape={index} position={progress} />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 shadow-[inset_0_0_45px_#050210aa]" />
              <div aria-hidden="true" className="absolute inset-x-0 bg-[repeating-linear-gradient(178deg,#d1fcff55_0_1px,#05091066_1px_2px,transparent_3px_5px)]"
                style={{ top: `${tracking > 0 ? 86 - tracking * 1.4 : 5 - tracking * 1.4}%`, height: `${Math.abs(tracking)}%` }} />
              <div className="absolute inset-[6%] flex flex-col justify-between text-[clamp(11px,3cqw,23px)] leading-none font-bold text-white [text-shadow:1px_2px_2px_#000]">
                <div className="flex justify-between">
                  <span className={playing ? "text-[#96ffad]" : ""}>{playing ? "PLAY" : ended ? "END" : "STILL"}</span>
                  <span>{tape.mode} &nbsp; A-0{index + 1}</span>
                </div>
                <h2 aria-live="polite" className="max-w-[67%] text-[10cqw] leading-[.95] font-black tracking-[-.055em] uppercase italic"
                  style={{ textShadow: `${-1 - Math.abs(tracking) / 2}px 0 #00ffff, ${1 + Math.abs(tracking) / 2}px 1px #ff00ff, 2px 4px #180b2e` }}>
                  {title}
                </h2>
                <div className="flex justify-between">
                  <span>{tape.stamp}</span><span className="text-[#fff982]">{stamp(position)}</span>
                </div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-[auto_1fr_auto] items-center gap-3 bg-[#0b0b0e] px-3 text-xs sm:text-sm">
              <span className="text-[#fff982]">{stamp(position)}</span>
              <input type="range" min="0" max={tape.length} value={position} onChange={(e) => seek(+e.currentTarget.value)}
                aria-label={zh ? "回放位置" : "Tape position"} aria-valuetext={stamp(position)}
                className="h-11 w-full min-w-0 cursor-pointer accent-[#ffe465]" />
              <span className="text-[#c9c7d2]">{stamp(tape.length)}</span>
            </div>
            <div className="mt-2 grid grid-cols-[1fr_1.45fr_1fr_1fr] gap-1 bg-black p-1">
              <button type="button" className={key} disabled={position === 0} onClick={() => seek(position - 30)}>
                <svg aria-hidden="true" viewBox="0 0 24 16" className="hidden w-5 fill-current sm:block"><path d="M12 0L0 8l12 8zm12 0L12 8l12 8z" /></svg>
                −30{zh ? "秒" : "s"}
              </button>
              <button type="button" onClick={() => {
                setTransport({ position: ended ? 0 : position, playing: !playing });
              }} className="flex min-h-12 items-center justify-center gap-2 border-t-2 border-[#fff5a3] bg-[#ffe465] text-xs font-bold text-black hover:bg-[#fff19c] active:translate-y-px sm:text-sm">
                <svg aria-hidden="true" viewBox="0 0 16 16" className="w-3 fill-current"><path d={playing ? "M1 0h5v16H1zm9 0h5v16h-5z" : "M1 0l14 8-14 8z"} /></svg>
                {playing ? (zh ? "暂停" : "PAUSE") : ended ? (zh ? "重播" : "REPLAY") : (zh ? "播放" : "PLAY")}
              </button>
              <button type="button" className={key} disabled={ended} onClick={() => seek(position + 30)}>
                +30{zh ? "秒" : "s"}
                <svg aria-hidden="true" viewBox="0 0 24 16" className="hidden w-5 fill-current sm:block"><path d="M0 0l12 8L0 16zm12 0l12 8-12 8z" /></svg>
              </button>
              <button type="button" className={key} disabled={!playing && position === 0} onClick={() => setTransport({ position: 0, playing: false })}>
                <span aria-hidden="true" className="hidden size-3 bg-current sm:block" />{zh ? "停止" : "STOP"}
              </button>
            </div>
          </section>

          <aside className="min-w-0">
            <Cassette index={index} progress={progress} />
            <div className="my-3 grid grid-cols-3 border-b border-[#56545c] text-xs tracking-wider uppercase">
              {(["shelf", "cue", "signal"] as const).map((item, i) => (
                <button key={item} type="button" aria-pressed={panel === item} onClick={() => { setPanel(item); setError(false); }}
                  className="min-h-11 border-b-2 border-transparent text-[#c6c4cd] uppercase hover:text-white aria-pressed:border-[#56ebed] aria-pressed:text-[#76ffff]">
                  {(zh ? ["带库", "定位点", "信号"] : ["Tape bin", "Cue point", "Signal"])[i]}
                </button>
              ))}
            </div>
            {panel === "shelf" && (
              <section aria-label={zh ? "带库" : "Tape bin"}>
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} className={`${field} mb-3 w-full`}
                  placeholder={zh ? "搜索片名或年份" : "Search title or year"} aria-label={zh ? "搜索片名或年份" : "Search title or year"} />
                {tapes.map((item, i) => results.includes(item) && (
                  <button key={item.name} aria-pressed={index === i} disabled={index === i} type="button" onClick={() => load(i)}
                    className="group grid min-h-12 w-full grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-[#46434d] px-2 text-left text-xs hover:bg-[#27252e] aria-pressed:bg-[#ede5cc] aria-pressed:text-[#100f14]">
                    <span className="border-l-[5px] pl-2" style={{ borderColor: item.stripe }}>A-0{i + 1}</span>
                    <span className="text-sm font-bold uppercase group-hover:underline">{zh ? item.zh : item.name}</span>
                    <span>{index === i ? (zh ? "已装入" : "LOADED") : stamp(item.length)}</span>
                  </button>
                ))}
                {!results.length && <p role="status" className="py-4">{zh ? "未找到录像带。" : "No matching tapes."}</p>}
              </section>
            )}
            {panel === "cue" && (
              <section>
                <p className="mb-3 text-[#c4c0ca]">{zh ? "每盘带可记一个定位点，刷新后清除。" : "One cue per tape, kept until reload."}</p>
                <form key={index} className="grid gap-3" onSubmit={(event) => {
                  event.preventDefault();
                  const data = new FormData(event.currentTarget);
                  const entry = String(data.get("time")).trim();
                  const name = String(data.get("name")).trim();
                  const time = entry ? entry.split(":").reduce((sum, part) => sum * 60 + Number(part), 0) : position;
                  if (!name || (entry && !/^\d\d:[0-5]\d:[0-5]\d$/.test(entry)) || time > tape.length) {
                    setError(true);
                    return;
                  }
                  setError(false);
                  setMarks({ ...marks, [index]: { name, time } });
                }}>
                  <label className="grid gap-1">{zh ? "片段名" : "Shot label"}
                    <input name="name" required maxLength={36} className={field} defaultValue={mark?.name} />
                  </label>
                  <label className="grid gap-1">{zh ? "时:分:秒，留空取当前位置" : "HH:MM:SS or leave blank for playhead"}
                    <input name="time" placeholder="00:00:00" className={field} />
                  </label>
                  {error && <p role="alert" className="text-[#ffadb7]">{zh ? "请填片段名及带长范围内的时间。" : "Enter a label and a time within the tape."}</p>}
                  <button className={key} type="submit">{zh ? "记录定位点" : "SET CUE"}</button>
                </form>
                <div aria-live="polite">
                  {mark && <button type="button" className="min-h-12 w-full text-left wrap-anywhere text-[#ffe465] underline" onClick={() => setTransport({ position: mark.time, playing: false })}>
                    {zh ? "跳至" : "GO TO"} {stamp(mark.time)} / {mark.name}
                  </button>}
                </div>
              </section>
            )}
            {panel === "signal" && (
              <section>
                <label className="grid gap-2 py-3 text-[#7bffff]">{zh ? "磁迹校准" : "TRACKING"} / {tracking > 0 ? "+" : ""}{tracking}
                  <input type="range" min="-8" max="8" value={tracking} onChange={(e) => setTracking(+e.target.value)} className="h-11 w-full accent-[#7bffff]" />
                </label>
                <button type="button" className={`${key} w-full`} disabled={!tracking} onClick={() => setTracking(0)}>{zh ? "对齐磁迹" : "ALIGN TRACKING"}</button>
                <p className="mt-5 leading-relaxed text-[#c4c0ca]">{zh ? "负值扰动画面上沿，正值扰动下沿。刻度归零后干扰带消失，扫描线保留。" : "Negative offsets disturb the top edge, positive offsets the bottom. At zero the dropout clears; scanlines remain."}</p>
              </section>
            )}
          </aside>
        </div>

        <details className="mt-8 border-t border-[#49464f] text-[#d7d5dd]">
          <summary className="cursor-pointer py-4 text-xs tracking-[.12em] uppercase">{zh ? "机房笔记 / 字幕与色标" : "Suite notes / Titles & colour bars"}</summary>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className="mb-2 text-3xl font-bold italic [text-shadow:-2px_0_#00ffff,2px_0_#ff00ff]">{title.toUpperCase()}</p>
              <p>{zh ? "片名用紧排粗斜体。只分离片名的红蓝边缘，日期、计数器与按键保持清晰。" : "Set the title in tight bold italics. Separate colour at the title edges only. Keep the date, counter and keys in register."}</p>
            </div>
            <dl className="grid grid-cols-2 gap-3 text-xs">
              {[["#ff00ff", "Warm edge", "暖边"], ["#00ffff", "Cool edge", "冷边"], ["#ffe465", "Play", "播放"], ["#ede5cc", "Label", "纸签"]].map(([color, en, cn]) => (
                <div key={color} className="border-l-[10px] pl-3" style={{ borderColor: color }}>
                  <dt>{zh ? cn : en}</dt><dd>{color}</dd>
                </div>
              ))}
            </dl>
          </div>
        </details>
        <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#49464f] py-4 text-xs text-[#c9c7d2]">
          <div className="flex items-center gap-4">
            <span className="flex h-5" aria-hidden="true">{["#fff", "#ffff00", "#00ffff", "#00ff00", "#ff00ff", "#5050ff", "#ff3030"].map((color) => <i key={color} className="w-3" style={{ backgroundColor: color }} />)}</span>
            {zh ? "静帧模拟 · 无声音" : "ILLUSTRATED STILLS / NO AUDIO"}
          </div>
          <nav className="flex gap-6"><Link href="/styles" className="py-3 underline">{zh ? "风格目录" : "All styles"}</Link><Link href="/" className="py-3 underline">StyleKit</Link></nav>
        </footer>
      </div>
    </main>
  );
}

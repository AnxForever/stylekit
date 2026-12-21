"use client";

import { useEffect, useRef, useState } from "react";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { playStudy, type Mix } from "./session-sound";
import styles from "./showcase.module.css";
import { useI18n } from "@/lib/i18n/context";
import { Pressing } from "@/components/style-preview/styles/record-sleeve";

const sides = ["A", "B"] as const;
type Side = (typeof sides)[number];

type Cut = {
  title: string;
  duration: string;
  take: number;
  phrase: number[];
  en: string;
  zh: string;
};

const runningOrder: Record<Side, Cut[]> = {
  A: [
    {
      title: "Shim",
      phrase: [62, 0, 65, 69, 72, 69, 0, 65, 64, 0, 62, 60, 57, 0, 62, 0],
      duration: "4:12",
      take: 2,
      en: "A folded bus ticket props up the drum stool. It still clicks on every fourth beat. Lin moved a microphone down to the floor and gave the stool a chorus.",
      zh: "鼓凳下面垫着一张折起的车票。每逢第四拍，凳子就响一声。林把话筒挪到地上，索性让鼓凳独奏了一段。",
    },
    {
      title: "North Stair",
      phrase: [57, 60, 62, 0, 65, 67, 69, 0, 72, 74, 76, 0, 74, 0, 69, 0],
      duration: "5:03",
      take: 1,
      en: "The stairwell echo takes the second saxophone part. Nera played from the top step. Downstairs, the engineer held the fire door open with his foot.",
      zh: "楼梯间的回声替萨克斯接上第二声部。内拉站在最上一级吹奏，楼下的录音师用脚撑着防火门。",
    },
    {
      title: "Hinges",
      phrase: [69, 62, 69, 0, 67, 60, 67, 0, 64, 60, 62, 0, 65, 64, 62, 0],
      duration: "6:24",
      take: 4,
      en: "Four bars swing open, three fold back. The trio kept losing a beat at the join until Kit began tapping the bass with the heel of her hand.",
      zh: "四小节推开，三小节折回。每到接缝处，三个人总少一拍，直到基特用掌根轻叩贝斯琴身。",
    },
  ],
  B: [
    {
      title: "Paper Kite",
      phrase: [0, 0, 69, 0, 72, 74, 0, 0, 76, 0, 71, 0, 69, 65, 0, 0],
      duration: "5:48",
      take: 3,
      en: "A torn corner of the chart lifted in the draft from the window. Nera waited for it to settle before each entrance. The longest pause lasts nine seconds.",
      zh: "窗缝来的风掀起破了角的谱纸。每次内拉都等纸角落下才进来，最长的一次停了九秒。",
    },
    {
      title: "Palm Measure",
      phrase: [57, 60, 62, 57, 60, 62, 0, 55, 0, 60, 62, 60, 57, 55, 53, 0],
      duration: "3:50",
      take: 1,
      en: "Kit marked a handspan of fingerboard with two strips of tape. Every note of her solo fits between them, except the low open string that ends it.",
      zh: "基特用两条胶带在指板上量出一拃。整段独奏都在这两条线之间，除了收尾的那个低音空弦。",
    },
    {
      title: "Last Ferry",
      phrase: [65, 0, 0, 62, 0, 0, 60, 0, 67, 0, 64, 0, 62, 0, 0, 0],
      duration: "6:09",
      take: 2,
      en: "The horn beyond the window was a ferry leaving the quay. Lin put down the brushes. The tape ran long enough to catch the slap of the wake against the steps.",
      zh: "窗外那声汽笛是渡轮离岸。林放下鼓刷，磁带还在走，刚好收进尾浪拍上石阶的声音。",
    },
  ],
};

const credits = [
  { part: "horn", name: "Nera Vale", zh: "次中音萨克斯", en: "Tenor saxophone", note: "Leave air between phrases. The white gaps in the score are rests.", noteZh: "留意乐句之间的气口。谱上没有横线的地方就是休止。" },
  { part: "bass", name: "Kit Marr", zh: "低音提琴", en: "Double bass", note: "Follow the plucked line. It walks on all four beats, even when the horn drops out.", noteZh: "跟着拨弦走。管乐停下时，低音仍稳稳地走完四拍。" },
  { part: "brush", name: "Lin Roe", zh: "鼓与鼓刷", en: "Drums and brushes", note: "Listen for the stronger brush stroke on two and four. It falls just behind the bass.", noteZh: "第二、四拍的鼓刷稍重，比低音晚落下一点点。" },
] as const;

const plates = [
  { name: "Charcoal", zh: "炭黑", value: "#161510", classes: "bg-[#161510] text-[#f6edcf]" },
  { name: "Vermilion", zh: "朱红", value: "#ff5026", classes: "bg-[#ff5026] text-[#161510]" },
  { name: "Stock", zh: "暖纸", value: "#f6edcf", classes: "bg-[#f6edcf] text-[#161510]" },
];

const tabClass = "min-h-11 rounded-none border-2 border-[#161510] font-mono font-bold focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#161510] px-4 py-2 text-sm hover:underline aria-pressed:bg-[#ff5026] aria-pressed:underline aria-pressed:decoration-2 aria-pressed:underline-offset-4 focus-visible:z-10";
const fieldClass = "min-h-11 rounded-none border-b-2 border-[#161510] bg-[#f6edcf] px-2 font-mono text-[#161510] placeholder:text-[#161510]/75 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#161510] w-full py-2 text-base font-normal";
const rule = "border-t-4 border-[#161510] pt-3";
const label = "font-mono text-xs font-bold tracking-[.04em]";
const title = "text-3xl font-black leading-tight tracking-tighter";

function Masthead({ zh }: { zh: boolean }) {
  return (
    <header id="sleeve" className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b-4 py-3">
      <div className="flex items-center gap-3">
        <svg aria-hidden="true" width="54" height="34" viewBox="0 0 54 34" fill="#ff5026">
          <g transform="translate(13 17) skewX(-21)">
            <ellipse rx="6" ry="16" />
            <ellipse cx="14" rx="6" ry="16" />
            <ellipse cx="28" rx="6" ry="16" />
          </g>
        </svg>
        <span className="text-2xl font-black tracking-tighter">ODD FOLD</span>
      </div>
      <nav className="flex flex-wrap gap-x-5 text-sm font-bold" aria-label={zh ? "内页目录" : "Insert index"}>
        <a href="#cuts" className="inline-flex min-h-11 items-center hover:underline focus-visible:outline-2">
          {zh ? "曲目手记" : "Track notes"}
        </a>
        <a href="#room" className="inline-flex min-h-11 items-center hover:underline">
          {zh ? "试听" : "Listen"}
        </a>
        <a href="#session" className="inline-flex min-h-11 items-center hover:underline focus-visible:outline-2">
          {zh ? "录音人员" : "Session"}
        </a>
        <a href="#print" className="inline-flex min-h-11 items-center hover:underline">
          {zh ? "分色" : "Print shop"}
        </a>
        <a href="#proof" className="inline-flex min-h-11 items-center hover:underline focus-visible:outline-2">
          {zh ? "试排内页" : "Make an insert"}
        </a>
      </nav>
    </header>
  );
}

function Trio({ mix }: { mix: Mix }) {
  return (
    <div className={styles.figures} data-part={mix}>
      <svg aria-hidden="true" viewBox="0 0 660 460" fill="currentColor">
        <path d="M0 0h403L0 175zM660 460H88L660 268Z" fill="#f6edcf" />
        <g data-player="bass">
          <path d="M292 450 318 91l9-7 5 6-19 360ZM313 74l-6-29 11-34 28 3 2 25-21 38Z" />
          <path d="M314 135c-53-7-87 39-57 84l-3 37c-68 19-70 152 36 155 98 3 129-103 61-143l5-41c32-12 28-83-42-92Z" />
          <path d="m291 283-24 78 33-13 6-66Zm51 17c18-49-22-46-8-90M271 208c17 45-23 49-12 79" stroke="#ff5026" strokeWidth="6" />
          <path d="m326 45-26 282m33-282-23 282m-63-22 84 6" fill="none" stroke="#f6edcf" strokeWidth="2" />
          <path d="M311 53 349 57M308 33l42 4" stroke="currentColor" strokeWidth="7" />
        </g>
        <g data-player="horn">
          <path d="M-16 190 158 27 53 245l167-89-131 179 127-45L73 497H-5Z" />
          <path fill="#f6edcf" d="m20 352 89-29-78 54zm38 54 80-42-64 71Z" />
          <g data-playing="horn">
            <path d="m104 97 66-21 2 5-30 22 70 204q28 124-60 126-78 1-43-120L69 295l132-42-33 30c-26 31-17 80 0 64s-33-188-51-242Z" />
            <path d="M69 293q20-47 127-41L75 305Z" fill="#ff5026" stroke="#161510" strokeWidth="7" />
            <path d="M126 118 212 331" fill="none" stroke="#f6edcf" strokeWidth="4" />
            {[1, 2, 3, 4, 5].map((k) => <circle key={k} cx={124 + k * 10} cy={102 + 25 * k} r="7" fill="#f6edcf" />)}
          </g>
        </g>
        <g data-player="brush">
          <path d="m432 298 106 196m29-212-94 195M555 97l61 370" stroke="currentColor" strokeWidth="9" />
          <path d="M394 233h233v108H394Z" />
          <path d="m400 238 33 96 40-92 30 87 44-86 31 92 42-92" fill="none" stroke="#ff5026" strokeWidth="7" />
          <ellipse cx="511" cy="232" rx="120" ry="26" fill="#f6edcf" stroke="currentColor" strokeWidth="6" />
          <g data-playing="brush">
            <path d="M357 7 476 215M632 29 529 230" stroke="currentColor" strokeWidth="9" />
            {[-16, -8, 8, 16].map((d) => <path key={d} d={`M456 181l${21 + d} 34m69-21L${527 + d} 231`} stroke="currentColor" strokeWidth="2" />)}
          </g>
          <ellipse cx="565" cy="108" rx="132" ry="13" transform="rotate(-12 565 108)" />
          <path d="M514 93 508 62m-14 34-25-35m70 28-1-18" stroke="currentColor" strokeWidth="5" />
        </g>
      </svg>
    </div>
  );
}
function Session({ zh }: { zh: boolean }) {
  return (
    <section id="session" className="grid gap-12 py-14 md:grid-cols-2 md:py-24">
      <div>
        <h2 className={styles.large}>{zh ? "录音人员" : "On the date"}</h2>
        <table className="mt-4 w-full text-left">
          <caption className="sr-only">{zh ? "三重奏成员与乐器" : "Trio personnel and instruments"}</caption>
          <tbody>
            {credits.map((credit) => (
              <tr key={credit.name} className="border-b">
                <th scope="row" className="py-3 pr-3">{credit.name}</th>
                <td className="text-right">{zh ? credit.zh : credit.en}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figure className="self-center">
        <blockquote className="max-w-xl text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
          {zh
            ? "“我们花了一上午给窗户塞毛巾。午饭后，我们把窗户全打开了。”"
            : "“We spent all morning stuffing towels around the windows. After lunch we opened them all.”"}
        </blockquote>
        <figcaption className="mt-5 flex items-center gap-3 font-mono text-sm">
          <span aria-hidden="true" className="h-3 w-10 bg-[#ff5026]" />
          {zh ? "林·罗，录音日记" : "Lin Roe, session diary"}
        </figcaption>
      </figure>
    </section>
  );
}

function PrintKey({ zh, cut }: { zh: boolean; cut: string }) {
  const [layer, setLayer] = useState("both");
  const [shift, setShift] = useState(0);
  return (
    <section id="print" className="grid gap-10 border-t-4 py-12 md:grid-cols-2 md:py-20">
      <figure className="self-center">
        <svg className="w-full border-2" viewBox="0 0 540 400" aria-label={zh ? "飞鸟套色打样" : "Two-color bird proof"} role="img">
          <g className={styles.ink} opacity={layer === "black" ? 0 : 1} fill="#ff5026" transform={`translate(${shift} 0)`}>
            <path d="M-5 361 24 288 197 284-18 204 6 122 196 231 61 63 134 26 224 181 204-15H294L264 169 368 0 425 36 300 203 505 64 552 143 327 241 556 229 530 338 281 275 357 415H-3Z" />
            <circle cx="46" cy="39" r="14" fill="none" stroke="#ff5026" strokeWidth="3" />
          </g>
          <g className={styles.ink} opacity={layer === "red" ? 0 : 1} fill="#161510">
            <path fillRule="evenodd" d="M6 410Q58 287 143 268L195 261Q225 256 251 224L369 101L402 115Q434 69 474 97L555 71L483 119Q472 171 422 172L376 218L336 253Q285 308 327 418ZM412 136Q431 87 464 114Q449 143 412 136ZM118 400Q169 320 217 302L337 181L248 302Q191 331 182 405Z" />
            <circle cx="440" cy="120" r="8" />
            <path d="M42 0V55M14 39H69M420 233l52-23M407 220l29-27M417 256l38-7" stroke="#161510" strokeWidth="5" />
            <text x="496" y="378" textAnchor="end" fontFamily="monospace" fontWeight="bold" fontSize="22">OF–037 / {cut}</text>
          </g>
        </svg>
        <figcaption className="mt-3 flex justify-between gap-2 font-mono text-xs font-bold"><span>OF–037 / {zh ? "封套局部" : "Sleeve detail"}</span><span>{shift > 0 ? "+" : ""}{shift} px</span></figcaption>
      </figure>
      <div>
        <h2 className={styles.large}>{zh ? "套色试印" : "Off register"}</h2>
        <p className="my-5 max-w-md leading-relaxed">{zh ? "先印扇面，再印黑鸟。挪动朱红版，试试把左上角的圆圈套进十字线。" : "The fan goes down first, the bird second. Slide the red ink until the circle sits on the crosshair at the top left."}</p>
        <div role="group" className="flex flex-wrap gap-1" aria-label={zh ? "查看印版" : "View printing plates"}>
          {[["both", "Overprint", "叠印"], ["red", "Red only", "朱红版"], ["black", "Black only", "炭黑版"]].map(([id, en, cn]) => (
            <button key={id} className={tabClass} aria-pressed={layer === id} onClick={() => setLayer(id)}>{zh ? cn : en}</button>
          ))}
        </div>
        <label className="mt-7 block font-bold">{zh ? "移动朱红版" : "Shift red plate"}
          <input type="range" min={-24} max={24} value={shift} disabled={layer === "black"} onChange={(e) => setShift(Number(e.target.value))} className="block min-h-11 w-full accent-[#161510]" />
        </label>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className={label}>{shift === -4 ? (zh ? "十字套准" : "In register") : (zh ? "偏版" : "Offset")}</span>
          <button onClick={() => { setShift(-4); setLayer("both"); }} className="min-h-11 underline">{zh ? "自动套准" : "Align plates"}</button>
        </div>
      </div>
      <div>
        <h2 className={title}>{zh ? "两版一纸" : "Two plates, one sheet"}</h2>
        <div className="mt-5 grid grid-cols-3 border-2">
          {plates.map((plate) => (
            <div key={plate.name} className={plate.classes}>
              <div className="flex min-h-24 flex-col justify-between p-2 sm:p-4">
                <strong className="text-sm">{zh ? plate.zh : plate.name}</strong>
                <span className="font-mono text-xs">{plate.value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h2 className={title}>{zh ? "裁线" : "At the trim"}</h2>
        <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <span className="text-6xl font-black leading-none tracking-tighter">SPLAY</span>
          <span className={label}>OF–037 / {cut} / 33⅓</span>
        </div>
        <p className="mt-3 max-w-lg leading-6">
          {zh
            ? "让封套两边各切掉一点字母。把片号和时长收回纸边以内，磨痕只留在图版上。"
            : "Let the knife catch a little of the first and last letters. Keep the catalogue number and timings inside the trim, away from scuffs."}
        </p>
      </div>
    </section>
  );
}

type Draft = { byline: string; note: string };
const emptyDraft: Draft = { byline: "", note: "" };

function InsertProof({ zh, cut, select }: { zh: boolean; cut: string; select: (face: Side, index: number) => void }) {
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const { byline, note } = drafts[cut] ?? emptyDraft;
  const [spot, setSpot] = useState(false);
  const [result, setResult] = useState<{ cut: string; draft: Draft; status: "success" | "error" }>();
  const copied = result && result.cut === cut && result.draft === drafts[cut] ? result.status : "idle";

  function update(draft: Draft) {
    setDrafts({ ...drafts, [cut]: draft });
  }

  const signature = byline.trim();
  const body = note.trim();
  const credit = signature || (zh ? "佚名" : "Unsigned");
  const limit = 180;
  const insert = ["OF–037 / Splay / " + cut, body, credit].join("\n");

  async function copyInsert() {
    try {
      await navigator.clipboard.writeText(insert);
      setResult({ cut, draft: drafts[cut], status: "success" });
    } catch {
      setResult({ cut, draft: drafts[cut], status: "error" });
    }
  }

  return (
    <section id="proof" className="border-y-4 py-12 md:py-20">
      <h2 className={styles.large}>{zh ? "试排内页" : "Make an insert"}</h2>
      <p className="mt-2 leading-6">
        {zh
          ? "写一段自己的曲目手记。每曲单独留稿，离开页面前请复制。"
          : "Write a liner note of your own. Each cut keeps a separate draft on this page. Copy it before leaving."}
      </p>
      <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="min-w-0 space-y-5">
          <fieldset>
            <legend className="mb-2 text-sm font-bold">{zh ? "选择曲目 · 实心点表示已有手记" : "Choose a cut · Dot marks a draft"}</legend>
            <div className="grid grid-cols-3 sm:grid-cols-6">
              {sides.flatMap((face) => runningOrder[face].map((song, i) => {
                const id = face + (i + 1);
                const key = id + " / " + song.title;
                return <button key={id} className={`${tabClass} relative px-1!`} onClick={() => select(face, i)} aria-pressed={key === cut} aria-label={key}>
                  {id}{drafts[key]?.note.trim() && <span aria-hidden className="absolute right-1 top-1 size-1.5 rounded-full bg-[#161510]" />}
                </button>;
              }))}
            </div>
          </fieldset>
          <label className="grid gap-2 text-sm font-bold">
            {zh ? "署名（选填）" : "Byline (optional)"}
            <input
              className={fieldClass}
              value={byline}
              maxLength={36}
              onChange={(event) => update({ byline: event.target.value, note })}
            />
          </label>
          <label className="grid gap-2 text-sm font-bold">
            <span className="flex justify-between gap-3">
              <span>{cut}</span>
              <span className={label}>{note.length} / {limit}</span>
            </span>
            <textarea
              aria-label={zh ? cut + " 手记" : cut + " note"}
              rows={3}
              maxLength={limit}
              className={fieldClass}
              value={note}
              onChange={(event) => update({ byline, note: event.target.value })}
            />
          </label>
          <fieldset>
            <legend className="mb-2 text-sm font-bold">{zh ? "印底" : "Ground"}</legend>
            <div className="flex">
              <button type="button" className={tabClass} aria-pressed={!spot} onClick={() => setSpot(false)}>
                {zh ? "暖纸" : "Stock"}
              </button>
              <button type="button" className={tabClass} aria-pressed={spot} onClick={() => setSpot(true)}>
                {zh ? "朱红" : "Vermilion"}
              </button>
            </div>
          </fieldset>
        </div>
        <div className="min-w-0">
          <article key={cut} className={`${styles.proof} ${styles.pull} border-2 p-5 ${spot ? "bg-[#ff5026]" : "bg-[#f6edcf]"}`}>
            <header className="flex flex-wrap justify-between gap-3 border-b-2 pb-3 font-mono text-sm font-bold">
              <span>OF–037</span>
              <span>{cut}</span>
            </header>
            <h3 className="mt-5 text-4xl sm:text-5xl">{cut.split(" / ")[1]}</h3>
            <p className="my-5 min-h-24 whitespace-pre-wrap text-xl font-bold leading-tight [overflow-wrap:anywhere]">
              {body || (zh ? "在手记栏输入文字即可预览。" : "Type a note to see it in print.")}
            </p>
            <p className="font-mono text-sm [overflow-wrap:anywhere]">{credit}</p>
          </article>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="min-h-11 rounded-none border-2 border-[#161510] font-mono font-bold focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#161510] bg-[#161510] px-4 py-2 text-sm text-[#f6edcf] hover:underline disabled:cursor-not-allowed disabled:line-through"
              onClick={copyInsert}
              disabled={!body}
            >
              {zh ? "复制文字" : "Copy text"}
            </button>
            {body && (
              <a className="inline-flex min-h-11 items-center font-bold underline"
                download={`Splay-${cut.slice(0, 2)}.txt`}
                href={`data:text/plain;charset=utf-8,${encodeURIComponent(insert.toWellFormed())}`}>
                {zh ? "下载手记" : "Download note"}
              </a>
            )}
            <button
              type="button"
              className="min-h-11 px-2 font-bold underline focus-visible:outline-2 disabled:no-underline disabled:opacity-70"
              disabled={!byline && !note}
              onClick={() => update(emptyDraft)}
            >
              {zh ? "清空本曲" : "Clear this cut"}
            </button>
          </div>
          <p role="status" className="mt-2 text-sm font-bold">
            {copied === "success" && (zh ? "文字已复制。" : "Text copied.")}
            {copied === "error" && (zh ? "无法访问剪贴板，请选中预览文字手动复制。" : "Clipboard unavailable. Select the proof and copy manually.")}
            {copied === "idle" && note.length === limit && (zh ? "已达字数上限。" : "Character limit reached.")}
          </p>
        </div>
      </div>
    </section>
  );
}

export default function RecordSleeveShowcase() {
  const { locale } = useI18n();
  const zh = locale === "zh";
  const [side, setSide] = useState<Side>("A");
  const [index, setIndex] = useState(0);
  const cuts = runningOrder[side];
  const selected = cuts[index];
  const number = side + (index + 1);
  const player = useRef<ReturnType<typeof playStudy> | null>(null);
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [mix, setMix] = useState<Mix>("trio");
  const solo = credits.find(({ part }) => part === mix);

  function stop() {
    player.current?.stop();
    player.current = null;
    setPlaying(false);
  }

  useEffect(() => {
    function onVisibility() {
      if (document.hidden) stop();
    }
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      player.current?.stop();
      player.current = null;
    };
  }, []);

  function select(face: Side, track: number) {
    if (side === face && index === track) return;
    stop();
    setSide(face);
    setIndex(track);
  }

  function toggleStudy() {
    if (player.current) return stop();
    setAudioError(false);
    try {
      const take = playStudy(selected.phrase, mix, () => {
        if (take === player.current) stop();
      });
      player.current = take;
      setPlaying(true);
    } catch {
      setAudioError(true);
    }
  }

  function listenTo(part: Mix) {
    setMix(part);
    player.current?.setMix(part);
  }

  const playLabel = playing ? (zh ? "停止试听" : "Stop sketch") : (zh ? "试听 12 秒" : "Play 12s sketch");

  return (
    <main className={`${styles.sleeve} min-h-screen overflow-x-clip bg-[#f6edcf] px-4 text-[#161510] sm:px-8 lg:px-12`}>
      <div className="mx-auto max-w-[1280px]">
        <Masthead zh={zh} />
        <section aria-labelledby="release" className="grid items-center gap-6 py-8 lg:grid-cols-[minmax(0,1.8fr)_minmax(340px,1fr)] lg:gap-10 lg:py-12">
          <figure>
            <div key={side} className={styles.disc} data-playing={playing}>
              <Pressing side={side} />
            </div>
            <figcaption className="mt-4 flex flex-wrap justify-between gap-2 px-2 font-mono text-xs font-bold">
              <span className="sr-only">
                {zh ? "朱红剪纸扇面上的黑鸟与半露的唱片。" : "A charcoal bird against a vermilion fan and a half-exposed LP."}
              </span>
              <span>OF–037 / 33⅓ RPM / STEREO</span>
              <span>{zh ? "虚构唱片" : "Fictional pressing"}</span>
            </figcaption>
          </figure>
          <div id="cuts" className={rule}>
            <div className="flex items-baseline justify-between gap-3">
              <h1 id="release" className="text-6xl font-black leading-none tracking-tighter sm:text-8xl">Splay</h1>
              <span className="border-2 px-2 py-1 font-mono text-xs font-bold">OF–037</span>
            </div>
            <p className="mt-1 text-2xl font-bold tracking-tight">Nera Vale Trio</p>
            <div className="mt-5 grid grid-cols-2" role="group" aria-label={zh ? "选择唱片面" : "Record side"}>
              {sides.map((face) => (
                <button
                  type="button"
                  key={face}
                  className={tabClass}
                  aria-pressed={side === face}
                  onClick={() => select(face, face === side ? index : 0)}
                >
                  {zh ? face + " 面" : "SIDE " + face}
                </button>
              ))}
            </div>
            <ol aria-label={zh ? "选曲读手记" : "Select a track to read its note"}>
              {cuts.map((cut, i) => (
                <li key={cut.title} className="border-b">
                  <button
                    type="button"
                    className="group grid min-h-12 w-full grid-cols-[2rem_1fr_auto] items-center gap-2 text-left font-bold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
                    aria-controls="liner"
                    aria-pressed={index === i}
                    onClick={() => select(side, i)}
                  >
                    <span className="font-mono group-aria-pressed:underline group-aria-pressed:decoration-[#ff5026] group-aria-pressed:decoration-4 group-aria-pressed:underline-offset-4">
                      {side}{i + 1}
                    </span>
                    <span>{cut.title}</span>
                    <span className="font-mono text-sm tabular-nums">{cut.duration}</span>
                  </button>
                </li>
              ))}
            </ol>
            <article id="liner" className="mt-5 lg:min-h-36" aria-live="polite" aria-atomic="true">
              <h2 className={`${styles.label} text-xs`}>
                <span className="mr-2 inline-block bg-[#ff5026] px-2 py-1">{number}</span>
                {zh ? "曲目手记 / 第 " + selected.take + " 遍" : "TRACK NOTE / TAKE " + selected.take}
              </h2>
              <p key={number} className={`${styles.pull} mt-2 max-w-xl leading-6`}>{zh ? selected.zh : selected.en}</p>
            </article>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1">
              <button type="button" className="flex min-h-12 items-center gap-3 bg-[#161510] px-4 font-bold text-[#f6edcf] outline-offset-4 focus-visible:outline-[#ff5026]!" onClick={toggleStudy}>
                <svg aria-hidden viewBox="0 0 16 16" className="size-4 fill-[#ff5026]"><path d={playing ? "M1 1h14v14H1Z" : "M2 0 16 8 2 16Z"} /></svg>
                {playLabel}
              </button>
              <a href="#room" className="inline-flex min-h-11 items-center font-bold underline">{zh ? "听分轨" : "Solo a part"}</a>
            </div>
            {audioError && <p>{zh ? "当前浏览器无法合成声音。" : "Audio synthesis is unavailable in this browser."}</p>}
          </div>
        </section>
        <section id="room" className={`${styles.room} ${playing ? styles.playing : ""} py-14 md:py-24`}>
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div className="min-w-0">
              <p className="mb-6 font-mono text-sm">OF–037 / {number} / 80 BPM</p>
              <h2>{zh ? "拆开听" : "In the room"}</h2>
              <p className="my-5 max-w-md leading-relaxed">
                {zh ? "每首曲目配一段原创的四小节合成小样，并非整首录音。试听时选择乐器，听听它在三重奏中的位置。" : "Each cut has an original four-bar synth sketch, not a full recording. Isolate one part as it plays, then bring the trio back in."}
              </p>
              <div role="group" aria-label={zh ? "选择声部" : "Monitor mix"} className="flex flex-wrap gap-1">
                <button className="min-h-11 border px-3 text-sm font-bold" aria-pressed={mix === "trio"} onClick={() => listenTo("trio")}>{zh ? "合奏" : "Trio"}</button>
                {credits.map(({ part, en, zh: cn }) => (
                  <button key={part} className="min-h-11 border px-3 text-sm font-bold" aria-pressed={mix === part} onClick={() => listenTo(part)}>{zh ? cn : en}</button>
                ))}
              </div>
              <p className="mt-5 min-h-20 max-w-lg text-lg leading-snug" aria-live="polite">
                {solo ? <><b className="text-[#ff5026]">{solo.name}</b> / {zh ? solo.noteZh : solo.note}</> : (zh ? "图上每个小格代表一拍。横线越高，管乐音高越高。" : "Read the horn line from left to right. One beat per cell, higher bars for higher notes.")}
              </p>
            </div>
            <figure className="min-w-0">
              <Trio mix={mix} />
              <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <label className="text-sm" htmlFor="studio-cut">{zh ? "换一首" : "Change cut"}</label>
                  <select id="studio-cut" className="ml-3 min-h-11 border bg-[#161510] px-2 text-base font-bold" value={number} onChange={(e) => select(e.target.value[0] as Side, Number(e.target.value[1]) - 1)}>
                    {sides.flatMap((face) => runningOrder[face].map((cut, i) => <option key={cut.title} value={face + (i + 1)}>{face}{i + 1} / {cut.title}</option>))}
                  </select>
                </div>
                <button className="min-h-11 bg-[#ff5026] px-4 font-bold text-[#161510]" onClick={toggleStudy}>{playLabel}</button>
              </figcaption>
              <div className={`${styles.band} mt-5`} aria-hidden>
                {selected.phrase.map((pitch, i) => <span key={i}>{pitch > 0 && <i style={{ marginBottom: `${(pitch - 50) * 0.14}rem` }} />}</span>)}
                {playing && <b />}
              </div>
              {audioError && <p role="alert">{zh ? "当前浏览器无法合成声音。" : "Audio synthesis is unavailable in this browser."}</p>}
            </figure>
          </div>
        </section>
        <Session zh={zh} />
        <PrintKey zh={zh} cut={number} />
        <InsertProof zh={zh} cut={number + " / " + selected.title} select={select} />
        <footer className="flex flex-wrap items-center justify-between gap-x-4 py-5 font-mono text-sm font-bold">
          <span>ODD FOLD / OF–037</span>
          <a href="#sleeve" className="inline-flex min-h-11 items-center underline">{zh ? "回到封套" : "Back to sleeve"}</a>
          <LocalizedLink href="/styles/record-sleeve" className="inline-flex min-h-11 items-center underline focus-visible:outline-2">
            {zh ? "黑胶唱片封套设计规范" : "Record Sleeve style guide"}
          </LocalizedLink>
        </footer>
      </div>
    </main>
  );
}

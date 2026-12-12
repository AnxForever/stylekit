"use client";

import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import { Pressing } from "@/lib/style-preview/styles/record-sleeve";

const sides = ["A", "B"] as const;
type Side = (typeof sides)[number];

type Cut = {
  title: string;
  duration: string;
  take: number;
  en: string;
  zh: string;
};

const runningOrder: Record<Side, Cut[]> = {
  A: [
    {
      title: "Shim",
      duration: "4:12",
      take: 2,
      en: "A folded bus ticket props up the drum stool. It still clicks on every fourth beat. Lin moved a microphone down to the floor and gave the stool a chorus.",
      zh: "鼓凳下面垫着一张折起的车票。每逢第四拍，凳子就响一声。林把话筒挪到地上，索性让鼓凳独奏了一段。",
    },
    {
      title: "North Stair",
      duration: "5:03",
      take: 1,
      en: "The stairwell echo takes the second saxophone part. Nera played from the top step. Downstairs, the engineer held the fire door open with his foot.",
      zh: "楼梯间的回声替萨克斯接上第二声部。内拉站在最上一级吹奏，楼下的录音师用脚撑着防火门。",
    },
    {
      title: "Hinges",
      duration: "6:24",
      take: 4,
      en: "Four bars swing open, three fold back. The trio kept losing a beat at the join until Kit began tapping the bass with the heel of her hand.",
      zh: "四小节推开，三小节折回。每到接缝处，三个人总少一拍，直到基特用掌根轻叩贝斯琴身。",
    },
  ],
  B: [
    {
      title: "Paper Kite",
      duration: "5:48",
      take: 3,
      en: "A torn corner of the chart lifted in the draft from the window. Nera waited for it to settle before each entrance. The longest pause lasts nine seconds.",
      zh: "窗缝来的风掀起破了角的谱纸。每次内拉都等纸角落下才进来，最长的一次停了九秒。",
    },
    {
      title: "Palm Measure",
      duration: "3:50",
      take: 1,
      en: "Kit marked a handspan of fingerboard with two strips of tape. Every note of her solo fits between them, except the low open string that ends it.",
      zh: "基特用两条胶带在指板上量出一拃。整段独奏都在这两条线之间，除了收尾的那个低音空弦。",
    },
    {
      title: "Last Ferry",
      duration: "6:09",
      take: 2,
      en: "The horn beyond the window was a ferry leaving the quay. Lin put down the brushes. The tape ran long enough to catch the slap of the wake against the steps.",
      zh: "窗外那声汽笛是渡轮离岸。林放下鼓刷，磁带还在走，刚好收进尾浪拍上石阶的声音。",
    },
  ],
};

const credits = [
  { name: "Nera Vale", zh: "次中音萨克斯", en: "Tenor saxophone" },
  { name: "Kit Marr", zh: "低音提琴", en: "Double bass" },
  { name: "Lin Roe", zh: "鼓与鼓刷", en: "Drums and brushes" },
];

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
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b-4 py-3">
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
        <a href="#session" className="inline-flex min-h-11 items-center hover:underline focus-visible:outline-2">
          {zh ? "录音人员" : "Session"}
        </a>
        <a href="#proof" className="inline-flex min-h-11 items-center hover:underline focus-visible:outline-2">
          {zh ? "试排内页" : "Make an insert"}
        </a>
      </nav>
    </header>
  );
}

function Session({ zh }: { zh: boolean }) {
  return (
    <section id="session" className="grid gap-8 border-t-4 py-8 md:grid-cols-2 md:gap-12">
      <div>
        <h2 className={title}>{zh ? "录音人员" : "On the date"}</h2>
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

function PrintKey({ zh }: { zh: boolean }) {
  return (
    <section className="mt-12 grid gap-8 border-y-2 py-8 md:grid-cols-2 md:gap-12">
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
          <span className={label}>OF–037 / A1 / 4:12</span>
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

function InsertProof({ zh, cut }: { zh: boolean; cut: string }) {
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

  async function copyInsert() {
    try {
      await navigator.clipboard.writeText(["OF–037 / Splay / " + cut, body, credit].join("\n"));
      setResult({ cut, draft: drafts[cut], status: "success" });
    } catch {
      setResult({ cut, draft: drafts[cut], status: "error" });
    }
  }

  return (
    <section id="proof" className={rule}>
      <h2 className={title}>{zh ? "试排内页" : "Make an insert"}</h2>
      <p className="mt-2 leading-6">
        {zh
          ? "写一段自己的曲目手记。每曲单独留稿，离开页面前请复制。"
          : "Write a liner note of your own. Each cut keeps a separate draft on this page. Copy it before leaving."}
      </p>
      <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="min-w-0 space-y-5">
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
          <article className={spot ? "border-2 bg-[#ff5026] p-4" : "border-2 bg-[#f6edcf] p-4"}>
            <header className="flex flex-wrap justify-between gap-3 border-b-2 pb-3 font-mono text-sm font-bold">
              <span>OF–037</span>
              <span>{cut}</span>
            </header>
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

  return (
    <main className="min-h-screen bg-[#f6edcf] px-4 text-[#161510] [font-family:Arial,sans-serif] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1280px]">
        <Masthead zh={zh} />
        <section aria-labelledby="release" className="grid items-center gap-6 py-8 lg:grid-cols-[minmax(0,1.8fr)_minmax(340px,1fr)] lg:gap-10 lg:py-12">
          <figure>
            <Pressing side={side} />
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
                  onClick={() => {
                    if (face !== side) {
                      setSide(face);
                      setIndex(0);
                    }
                  }}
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
                    onClick={() => setIndex(i)}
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
              <h2 className={label}>
                <span className="mr-2 inline-block bg-[#ff5026] px-2 py-1">{number}</span>
                {zh ? "曲目手记 / 第 " + selected.take + " 遍" : "TRACK NOTE / TAKE " + selected.take}
              </h2>
              <p className="mt-2 max-w-xl leading-6">{zh ? selected.zh : selected.en}</p>
            </article>
          </div>
        </section>
        <Session zh={zh} />
        <InsertProof zh={zh} cut={number + " / " + selected.title} />
        <PrintKey zh={zh} />
        <footer className="flex flex-wrap items-center justify-between gap-x-4 py-5 font-mono text-sm font-bold">
          <span>ODD FOLD / OF–037</span>
          <Link href="/styles/record-sleeve" className="inline-flex min-h-11 items-center underline focus-visible:outline-2">
            {zh ? "黑胶唱片封套设计规范" : "Record Sleeve style guide"}
          </Link>
        </footer>
      </div>
    </main>
  );
}

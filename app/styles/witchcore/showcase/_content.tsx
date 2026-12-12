"use client";

import { useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import { AlmanacDial, moonPath } from "@/lib/style-preview/styles/witchcore";

const phases = [
  ["New", "Moon", "新月", "The well has gone dark. A single cricket marks the rhythm of the rope.", "井口一片漆黑，只有一只蟋蟀在为井绳打着拍子。"],
  ["Waxing", "Crescent", "蛾眉月", "A sliver of light catches on the spindle. The first silk thread is almost invisible.", "一线月光缠住纺锤，第一根丝线细得几乎看不见。"],
  ["First", "Quarter", "上弦月", "Half the orchard lies in ink. The white moths keep to the other half.", "半座果园浸在墨中，白蛾只在另一半飞舞。"],
  ["Waxing", "Gibbous", "盈凸月", "Fine gold gathers on the wings of the silk moth. By the well, jasmine opens one flower at a time.", "蚕蛾的翅上积起细金。井边的茉莉，一朵接一朵地开了。"],
  ["Full", "Moon", "满月", "The well holds a second moon. A falling petal breaks it into rings.", "井里还住着一轮月。一片花瓣落下，把它分成许多圆环。"],
  ["Waning", "Gibbous", "亏凸月", "On the far wall, the pear tree’s shadow has lost a branch. Look for it in the water.", "远墙上，梨树的影子少了一枝。不妨去水里找找。"],
  ["Last", "Quarter", "下弦月", "A pale seam divides the roof. Below it, the nightjar folds a wing.", "一道淡色的缝分开屋顶。屋檐下，夜鹰收起一只翅膀。"],
  ["Waning", "Crescent", "残月", "The last silver shaving slips behind the hill. A thread still trails from the spindle.", "最后一片银屑滑到山后，纺锤上还垂着一缕丝。"],
];

const arcana = [
  ["XVIII", "The Moon", "月亮", "Which detail changed when you looked twice?", "再看一眼，哪处细节变了？"],
  ["XVII", "The Star", "星星", "What small thing would you carry into the next cycle?", "你愿意带哪件小东西走入下一个月轮？"],
  ["XVI", "The Tower", "高塔", "What would the garden look like without its walls?", "若撤去围墙，花园会是什么模样？"],
];

const days = Array.from({ length: 28 }, (_, i) => i);
const gilded = "text-xs font-semibold uppercase tracking-[.18em] text-[#e0bc7b]";
const link = "inline-flex min-h-11 items-center text-[#e3ceb0] underline decoration-[#a68959] underline-offset-4 hover:text-[#fff0c8]";

function phaseOf(index: number) {
  return phases[Math.floor(index / 7) * 2 + (index % 7 ? 1 : 0)];
}

function Bookplate({ card }: { card: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 180 250" fill="none" stroke="#d4b275" className="mx-auto w-32 sm:w-44">
      <path fill="#271931" d="M3 3h174v244H3z" />
      <path d="M11 237V89a79 79 0 0 1 158 0v148zM11 200h158M23 200v-99a67 67 0 0 1 134 0v99" />
      <circle cx="90" cy="115" r="58" strokeDasharray="2 5" />
      {card === 0 && <path fill="#f2daad" d="M99 68a48 48 0 1 0 36 68Q74 151 99 68" />}
      {card === 1 && <path fill="#efc382" d="M90 57l7 40 25-16-16 26 37 8-37 7 16 26-25-17-7 42-7-42-25 17 16-26-37-7 37-8-16-26 25 16z" />}
      {card === 2 && (
        <g fill="#473762">
          <path d="M57 200l11-88-9-9V87h12v8h12v-8h14v8h12v-8h12v16l-9 9 11 88z" />
          <path d="M68 112h44M66 124h48M86 151v-12a4 4 0 0 1 8 0v12zM81 200v-20a9 9 0 0 1 18 0v20M124 37L96 65h10L86 91" />
        </g>
      )}
      <path d="M16 199q23-14 43-11t45-4 60 15M16 191q20-20 46-12m59 3q23-5 43 8" />
      <text x="90" y="226" fontFamily="serif" fontSize="19" letterSpacing="4" textAnchor="middle" fill="#f6e0af" stroke="none">{arcana[card][0]}</text>
    </svg>
  );
}

export default function ShowcaseContent() {
  const zh = useI18n().locale === "zh";
  const [index, setIndex] = useState(10);
  const [card, setCard] = useState(0);
  const [specimen, setSpecimen] = useState<"button" | "card" | "input">("button");
  const [notes, setNotes] = useState<Record<number, string>>({});
  const phase = phaseOf(index);
  const night = (day: number) => zh ? `第 ${day + 1} 夜` : `Night ${String(day + 1).padStart(2, "0")}`;

  return (
    <main className="min-h-screen bg-[#0d0b14] bg-[radial-gradient(ellipse_at_27%_18%,#4a194282,transparent_53%)] text-[#f5e7cf] [&_button]:cursor-pointer [&_button]:touch-manipulation [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-[#ffe0a6]"
      style={{ fontFamily: "'Cormorant Garamond', Georgia, 'Songti SC', serif" }}>
      <div className="mx-auto max-w-[1152px] px-4 sm:px-10">
        <header className="flex flex-wrap items-center justify-between gap-x-4 border-b border-[#c9a74e]/45 py-4 sm:py-6">
          <h1 className="flex items-center gap-3 text-xl tracking-wide sm:text-2xl">
            <svg aria-hidden="true" viewBox="0 0 45 48" className="w-9 fill-none stroke-[#e0bc7b]">
              <path d="M2 24Q23 2 43 24Q23 46 2 24ZM22 3v11M7 8l6 8m25-8-6 8M22 34v11M7 40l6-8m25 8-6-8" />
              <circle cx="22.5" cy="24" r="9" /><circle cx="22.5" cy="24" r="3" fill="#e0bc7b" />
            </svg>
            {zh ? "夜鹰月历" : "Nightjar Almanac"}
          </h1>
          <nav className="flex flex-wrap gap-x-4 text-sm sm:gap-x-6 sm:text-base">
            <a className={link} href="#cycle">{zh ? "月轮" : "Cycle"}</a>
            <a className={link} href="#grimoire">{zh ? "手记" : "Field notes"}</a>
            <a className={link} href="#components">{zh ? "印记" : "Colophon"}</a>
            <Link className={link} href="/styles/witchcore">{zh ? "风格指南" : "Style guide"}</Link>
          </nav>
        </header>

        <section id="ritual" className="grid items-center gap-4 py-5 sm:py-10 md:grid-cols-[1.1fr_1fr] md:gap-8">
          <div className="relative mx-auto aspect-square w-full max-w-[min(70vw,350px)] md:max-w-none">
            <svg aria-hidden="true" className="absolute inset-0 size-full" viewBox="0 0 500 500" fill="#ffe8b5">
              <path d="M8 114L43 72l66 12 25-49M364 421l51 13 16-49 46 22" fill="none" stroke="#c9a74e" strokeOpacity=".5" />
              {[[8,114],[43,72],[109,84],[134,35],[364,421],[415,434],[431,385],[477,407]].map(([x,y]) => (
                <circle key={x} cx={x} cy={y} r="3" />
              ))}
              {days.map((i) => <circle key={i} cx={(i * 173 + 26) % 500} cy={(i * i * 18 + 52) % 500} r={i % 3 ? 1 : 1.8} />)}
            </svg>
            <div className="absolute inset-0"><AlmanacDial index={index} /></div>
          </div>
          <div className="text-center md:text-left">
            <div aria-live="polite" aria-atomic="true">
              <p className={gilded}>{night(index)} &nbsp; / &nbsp; {zh ? "共 28 夜" : "28"}</p>
              <h2 className="my-4 text-[clamp(3.5rem,7.5vw,6rem)] leading-[.97] tracking-[-.04em] text-[#faeacb] sm:my-6">
                {zh ? phase[2] : <>{phase[0]}<br /><i className="text-[#dfbd81]">{phase[1]}</i></>}
              </h2>
            </div>
            <p className="mx-auto min-h-20 max-w-sm text-lg leading-relaxed text-[#e5d9eb] sm:text-xl md:mx-0">{phase[zh ? 4 : 3]}</p>
            <div className="mx-auto mt-5 flex max-w-sm items-center justify-between border-y border-[#c9a74e]/40 py-1 md:mx-0">
              <button type="button" className="flex min-h-11 items-center gap-2 px-1 hover:text-[#ffcf7c]" onClick={() => setIndex((index + 27) % 28)}>
                <svg aria-hidden="true" viewBox="0 0 28 12" className="w-6 fill-none stroke-current"><path d="M27 6H1l6-5M1 6l6 5" /></svg>
                {zh ? "前一夜" : "Previous night"}
              </button>
              <span aria-hidden="true" className="size-2 rotate-45 bg-[#d7ad69]" />
              <button type="button" className="flex min-h-11 items-center gap-2 px-1 hover:text-[#ffcf7c]" onClick={() => setIndex((index + 1) % 28)}>
                {zh ? "后一夜" : "Next night"}
                <svg aria-hidden="true" viewBox="0 0 28 12" className="w-6 fill-none stroke-current"><path d="M1 6h26l-6-5m6 5-6 5" /></svg>
              </button>
            </div>
            <p className="mt-4 text-sm text-[#c5b5d0] italic">{zh ? "虚构的二十八夜，并非天文预报。" : "An imagined cycle of 28 nights, not an ephemeris."}</p>
          </div>
        </section>

        <section id="cycle" className="scroll-mt-4 border-t border-[#c9a74e]/40 pt-6">
          <h2 className={gilded}>{zh ? "一 · 选一夜" : "I. Choose a night"}</h2>
          <div className="mt-4 grid grid-cols-7 sm:grid-cols-14">
            {days.map((day) => {
              const label = phaseOf(day);
              return (
                <button type="button" key={day} onClick={() => setIndex(day)} aria-pressed={day === index}
                  aria-label={`${night(day)} · ${zh ? label[2] : `${label[0]} ${label[1]}`}${notes[day]?.trim() ? (zh ? "，有手记" : ", has a note") : ""}`}
                  className="relative flex min-h-20 flex-col items-center justify-center gap-2 border-y border-[#c9a74e]/20 text-base text-[#dcc9dc] tabular-nums hover:bg-[#7b68ae]/20 aria-pressed:border-[#e2bd7a] aria-pressed:bg-[#c9a74e]/15 aria-pressed:font-bold aria-pressed:text-[#ffdd99]">
                  <svg aria-hidden="true" viewBox="-112 -112 224 224" className="size-6 sm:size-7">
                    <circle r="100" fill="#342342" stroke="#bc9b79" strokeWidth="7" />
                    <path d={moonPath(day)} fill="#f2daa5" />
                  </svg>
                  {String(day + 1).padStart(2, "0")}
                  {notes[day]?.trim() && <span className="absolute top-1.5 right-1 size-1.5 rotate-45 bg-[#b9ddac]" />}
                </button>
              );
            })}
          </div>
        </section>

        <section id="grimoire" className="my-14 grid scroll-mt-8 gap-8 md:grid-cols-[1fr_1.05fr] md:gap-16">
          <div>
            <h2 className={gilded}>{zh ? "二 · 选一张牌" : "II. Choose an engraving"}</h2>
            <div className="mt-4 flex flex-wrap gap-x-6">
              {arcana.map((item, i) => (
                <button key={item[0]} type="button" onClick={() => setCard(i)} aria-pressed={card === i}
                  className="min-h-11 border-b border-transparent text-lg text-[#d3c0d8] hover:text-[#fff0c8] aria-pressed:border-[#e0bc7b] aria-pressed:text-[#e0bc7b]">
                  {item[zh ? 2 : 1]}
                </button>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-[auto_1fr] items-center gap-5 sm:gap-8">
              <Bookplate card={card} />
              <blockquote aria-live="polite" className="text-xl leading-snug text-[#e9d7b8] italic sm:text-2xl">{arcana[card][zh ? 4 : 3]}</blockquote>
            </div>
          </div>
          <div>
            <h2 className={gilded}>{zh ? "三 · 夜间手记" : "III. Field notes"}</h2>
            <label htmlFor="inscription" className="my-5 block text-2xl text-[#ffedcc]">{night(index)} / {zh ? phase[2] : `${phase[0]} ${phase[1]}`}</label>
            <textarea id="inscription" rows={5} maxLength={500} value={notes[index] ?? ""}
              onChange={(e) => setNotes({ ...notes, [index]: e.target.value })}
              placeholder={zh ? "记下所见……" : "What did you notice?"}
              className="w-full resize-y border-y border-[#c9a74e]/50 bg-[repeating-linear-gradient(transparent_0_31px,#b499c638_31px_32px)] px-2 text-lg leading-8 placeholder:text-[#aa9ab4]" />
            <p className="mt-3 text-base leading-relaxed text-[#cbb9d8]">
              {zh ? "菱形标出写过手记的夜晚。手记仅在此页保留，刷新即清除。" : "A diamond marks nights with notes. Entries stay on this page until you reload."}
            </p>
          </div>
        </section>
        <section id="components" className="mb-12 grid gap-6 border-t border-[#c9a74e]/40 pt-7 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className={gilded}>{zh ? "四 · 版式印记" : "IV. Colophon"}</h2>
            <div className="my-3 flex gap-5">
              {(["button", "card", "input"] as const).map((item, i) => (
                <button key={item} type="button" onClick={() => setSpecimen(item)} aria-pressed={specimen === item}
                  className="min-h-11 border-b border-transparent text-lg text-[#d3c0d8] hover:text-[#fff0c8] aria-pressed:border-[#e0bc7b] aria-pressed:text-[#e0bc7b]">
                  {(zh ? ["翻夜键", "版画", "书写栏"] : ["Navigation", "Plate", "Writing field"])[i]}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="max-w-md text-lg leading-relaxed text-[#e5d9eb]">
              {specimen === "button" && <p>{zh ? "箭头标示方向，两条细金线间留出指尖宽的空间。" : "Arrowheads show direction. Leave a fingertip of space between the two brass rules."} <a href="#ritual" className={link}>{zh ? "查看翻夜键" : "See the dial"}</a></p>}
              {specimen === "card" && <p>{zh ? "双拱框收住单幅线刻，罗马数字独占底栏。" : "A double arch holds one engraving. Reserve the foot of the plate for its Roman numeral."} <a href="#grimoire" className={link}>{zh ? "查看版画" : "See the plates"}</a></p>}
              {specimen === "input" && <p>{zh ? "行距与浅紫纸线同为 32px，每夜的笔记独立存放。" : "Match the line height to the 32px lavender ruling. Each night has a separate leaf."} <a href="#inscription" className={link}>{zh ? "查看书写栏" : "See the writing field"}</a></p>}
            </div>
          </div>
          <div>
            <p id="typography" className="text-2xl">{zh ? "宋体正文，浅金题签" : <>Roman text, <i className="text-[#dfbd81]">italic titles</i></>}</p>
            <dl id="palette" className="mt-5 grid grid-cols-2 gap-4">
              {[["#f5e7cf", "Ivory", "象牙"], ["#d4af69", "Brass", "黄铜"], ["#7b68ae", "Amethyst", "紫晶"], ["#4a1942", "Mulberry", "桑紫"]].map(([color, en, cn]) => (
                <div key={color} className="border-l-[10px] pl-3" style={{ borderColor: color }}>
                  <dt>{zh ? cn : en}</dt><dd className="text-sm text-[#cbb9d8]">{color}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <footer className="flex flex-wrap justify-between gap-4 border-t border-[#c9a74e]/40 py-6">
          <a href="#ritual" className={link}>{zh ? "回到月盘" : "Return to the dial"}</a>
          <nav className="flex gap-6"><Link href="/styles" className={link}>{zh ? "风格目录" : "All styles"}</Link><Link href="/" className={link}>StyleKit</Link></nav>
        </footer>
      </div>
    </main>
  );
}

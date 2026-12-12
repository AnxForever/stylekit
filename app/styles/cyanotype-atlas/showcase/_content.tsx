"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import { CoatedPaper, Impression, IrishMoss } from "@/lib/style-preview/styles/cyanotype-atlas";

function Bladderwrack() {
  const id = useId();
  return (
    <>
      <defs>
        <g id={`${id}-fork`}>
          <path opacity=".86" d="M-10 7C-4-48-24-47-24-83C-22-114-52-117-53-158Q-47-184-33-163C-25-144-29-137-17-119Q-3-102 2-125C9-156 18-149 18-177C20-205 47-201 42-175C37-143 21-144 19-114C18-78 6-70 14-37Q16-18 10 7Z" />
          <path d="M-2 7C7-48-14-53-9-92L-46-160L-6-100Q13-134 30-181C24-140 5-111-5-89C-9-52 11-33 2 7Z" />
          <path fill="#a5d2e1" d="M-44-132L-46-145L-42-150Q-38-142-44-132M31-184Q40-185 32-170Z" />
          <g transform="rotate(-10 0 -49)">
            <ellipse cx="-12" cy="-48" rx="10" ry="17" />
            <ellipse cx="8" cy="-50" rx="9" ry="15" />
            <path fill="#a5d2e1" opacity=".68" d="M-15-61Q-24-46-14-37Q-19-51-15-61M7-61Q-1-47 9-40Q4-51 7-61" />
          </g>
        </g>
      </defs>
      <path opacity=".85" d="M282 518C312 468 274 423 231 399S130 336 127 273L148 268Q165 346 217 355C194 325 202 300 184 252L205 243C229 270 208 345 265 379Q311 415 284 347C257 299 296 249 264 198L289 189C309 264 273 270 304 331Q324 371 326 328C328 279 383 262 360 204L387 197C407 254 364 277 352 327Q344 371 378 334C405 308 421 295 427 250L451 251C452 345 319 369 315 450Q333 422 389 408C429 397 437 340 483 338L492 357C441 379 469 393 393 429C328 461 330 441 292 519L316 528L295 525L282 536L284 526L262 531Z" />
      <path d="M284 513Q324 446 269 403Q153 359 138 265Q164 348 246 379Q212 339 194 241Q223 351 269 390Q313 436 296 370Q262 286 278 191Q269 300 312 384Q322 356 349 303Q343 338 312 406Q332 381 411 316Q340 383 311 432L303 470Q335 425 398 416Q314 454 291 515Z" />
      <use href={`#${id}-fork`} transform="translate(140 276) rotate(-24) scale(.91 .97)" />
      <use href={`#${id}-fork`} transform="translate(196 254) rotate(-11) scale(-1 .84)" opacity=".76" />
      <use href={`#${id}-fork`} transform="translate(278 202) rotate(-12) scale(1.06 .89)" />
      <use href={`#${id}-fork`} transform="translate(374 207) rotate(9) scale(-1 .98)" />
      <use href={`#${id}-fork`} transform="translate(439 259) rotate(27) scale(.97 .92)" opacity=".82" />
      <use href={`#${id}-fork`} transform="translate(482 353) rotate(18) scale(.84 .59)" />
      <use href={`#${id}-fork`} transform="translate(253 405) rotate(-72) scale(.88 1.12)" opacity=".68" />
    </>
  );
}

// Stagger the two ranks along an arching rachis. The blade narrows at both ends.
const pinnae = [
  [254, 394, 1.01, 9], [264, 362, 1.16, 5], [274, 330, 1.24, 1],
  [285, 298, 1.23, -2], [299, 266, 1.14, -6], [314, 235, 1, -8],
  [332, 205, .92, -9], [350, 178, .78, -12], [368, 151, .67, -16],
  [387, 126, .55, -17], [405, 105, .44, -20], [424, 85, .32, -23],
] as const;

function Polypody() {
  const id = useId();
  return (
    <>
      <defs>
        <g id={`${id}-pinna`}>
          <path d="M-4 7Q19 17 46 12L59 11L64 9L68 10L76 7L82 8L88 5L92 6L98 3L102 4L108 1L112 2L119-2L126-3L132-6L137-6Q169-14 177-27Q179-34 164-34L154-32L149-33L143-30L138-31L133-29L129-30L120-27L116-28L108-25L99-26L90-23L84-24L72-21L64-22L52-19L39-19Q3-18-4-10Z" />
          <path fill="none" stroke="#a5d2e1" strokeWidth="1.3" d="M-2-2Q75-3 168-29M19-2L39-15M34-4L58-18M51-7L75-19M69-10L92-20M89-12L109-23M38-6L58 8M57-7L79 5M83-12L104 0M106-15L124-6" />
        </g>
      </defs>
      <path d="M219 530C243 405 268 310 310 233Q373 123 467 44Q373 134 318 237C273 325 252 414 227 532Z" />
      <path d="M421 86Q444 46 503 22Q486 59 422 91" opacity=".81" />
      {pinnae.map(([x, y, length, angle], i) => (
        <g key={y} transform={`translate(${x} ${y}) rotate(${angle})`}>
          <use href={`#${id}-pinna`} transform={`rotate(${26 - i}) scale(${length} ${Math.sqrt(length)})`} opacity={.76 + (i % 3) * .09} />
          <use href={`#${id}-pinna`} transform={`translate(5 -14) rotate(${29 + i * 3}) scale(${-length * .97} ${Math.sqrt(length)})`} opacity={.92 - (i % 4) * .08} />
        </g>
      ))}
    </>
  );
}

const plates = [
  {
    number: "I", species: "Chondrus crispus", authority: "Stackhouse", family: "Gigartinaceae",
    group: "Rhodophyta", kind: "marine", en: "Irish moss", zh: "角叉菜",
    print: IrishMoss, crop: "109 34 318 297",
    observation: "Follow a flat blade outwards. It divides in two, then divides again, spreading into a fan with narrow blue clefts.",
    observationZh: "沿扁平的藻体向外看，每片分成两叉，随后再分，扇面之间露出狭窄的蓝色裂隙。",
    feature: "Forked tips", featureZh: "二叉状末端",
  },
  {
    number: "II", species: "Fucus vesiculosus", authority: "L.", family: "Fucaceae",
    group: "Phaeophyceae", kind: "marine", en: "Bladderwrack", zh: "墨角藻",
    print: Bladderwrack, crop: "118 86 291 272",
    observation: "Paired air bladders straddle the midrib. Their thick walls block more light than the narrow wings of the blade.",
    observationZh: "成对的气囊分列于中肋两侧。厚实的囊壁比两边的薄翼遮住更多光线。",
    feature: "Paired bladders", featureZh: "成对气囊",
  },
  {
    number: "III", species: "Polypodium vulgare", authority: "L.", family: "Polypodiaceae",
    group: "Polypodiopsida", kind: "fern", en: "Common polypody", zh: "普通水龙骨",
    print: Polypody, crop: "198 143 280 261",
    observation: "The midrib curves towards the tip. On either side, the rounded lobes grow shorter and closer together as the blade narrows.",
    observationZh: "主脉向叶尖弯去。沿主脉两侧，圆钝的裂片逐渐缩短，越到叶尖越密集。",
    feature: "Lobe venation", featureZh: "裂片叶脉",
  },
];

const swatches = [
  ["#082b55", "深墨", "Ink"],
  ["#083e78", "普鲁士蓝", "Prussian blue"],
  ["#a5d2e1", "水洗青", "Wash"],
  ["#d6e9e8", "薄膜", "Veil"],
  ["#f3f1de", "棉纸", "Cotton paper"],
];

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4";
const key = `min-h-11 rounded-none border px-4 font-mono text-sm hover:bg-[#d6e9e8] hover:text-[#082b55] active:bg-[#a5d2e1] focus-visible:outline-[#f3f1de] ${focus}`;
const field = `min-h-11 w-full min-w-0 rounded-none border border-[#083e78] bg-[#f3f1de] px-3 py-2 font-serif text-base text-[#082b55] ${focus}`;
const chapter = "border-t border-[#083e78] py-10 md:py-16";
const heading = "text-3xl font-normal leading-tight md:text-4xl";
const small = "font-mono text-xs tracking-[.1em]";

type Plate = (typeof plates)[number];

function Notebook({ plate, zh }: { plate: Plate; zh: boolean }) {
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [invalidPlate, setInvalidPlate] = useState<string>();
  const draft = drafts[plate.number] ?? "";
  const error = invalidPlate === plate.number;
  const saved = notes[plate.number];

  function updateDraft(text: string) {
    setDrafts({ ...drafts, [plate.number]: text });
    setInvalidPlate(undefined);
  }

  return (
    <section id="notes" className={`${chapter} grid gap-6 md:grid-cols-[2fr_3fr]`}>
      <div>
        <h2 className={heading}>{zh ? "观察笔记" : "Observation book"}</h2>
        <p className="mt-4"><i lang="la">{plate.species}</i></p>
        <p className="mt-2 max-w-sm text-sm" role="note">
          {zh ? "每张图版各有一页笔记。刷新或离开本页后笔记会清空。" : "Each plate has its own entry. Notes are cleared when you reload or leave this page."}
        </p>
      </div>
      <form
        className="grid gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          if (!draft.trim()) {
            setInvalidPlate(plate.number);
            return;
          }
          setNotes({ ...notes, [plate.number]: draft.trim() });
          updateDraft("");
        }}
      >
        <label className="grid gap-2">
          {zh ? "记录一个辨认特征" : "Describe a distinguishing feature"}
          <textarea
            className={field}
            rows={3}
            value={draft}
            maxLength={360}
            aria-invalid={error}
            aria-describedby={error ? "note-error" : undefined}
            onChange={(event) => updateDraft(event.target.value)}
          />
        </label>
        {error && <p id="note-error" role="alert">{zh ? "请先输入观察内容。" : "Enter an observation first."}</p>}
        <button type="submit" className={`${focus} min-h-11 justify-self-start border border-[#083e78] bg-[#083e78] px-5 font-mono text-sm text-[#f3f1de] hover:bg-[#082b55] focus-visible:outline-[#083e78]`}>
          {saved ? (zh ? "替换本条笔记" : "Replace entry") : (zh ? "记录本页" : "Record entry")}
        </button>
        <div role="status">
          {saved && (
            <article className="border-l-2 border-[#083e78] bg-[#d6e9e8] p-5">
              <h3 className={small}>{zh ? "已记录 · 图版" : "Recorded · Plate"} {plate.number}</h3>
              <p className="mt-2 whitespace-pre-wrap [overflow-wrap:anywhere]">{saved}</p>
            </article>
          )}
        </div>
      </form>
    </section>
  );
}

function PrintingNotes({ zh }: { zh: boolean }) {
  return (
    <section id="process" className={chapter}>
      <h2 className={heading}>{zh ? "接触印相" : "The contact print"}</h2>
      <blockquote className="my-8 max-w-3xl text-2xl leading-snug md:text-3xl">
        {zh ? "纸面越蓝，受到的光照越多。标本最厚之处，反倒留下最浅的印痕。" : "The bluest part of the paper received the most light. The thickest part of the plant left the palest mark."}
      </blockquote>
      <p className="max-w-3xl leading-relaxed">
        {zh ? "技法参照：安娜·阿特金斯，" : "Process reference: Anna Atkins, "}
        <a className={`${focus} underline underline-offset-4`} href="https://www.metmuseum.org/art/collection/search/291634">
          <i>Porphyra laciniata</i>
        </a>
        {zh ? "，约 1853 年，大都会艺术博物馆。本册是原创数字习作，并非实物等比例照片。" : ", ca. 1853, The Metropolitan Museum of Art. These plates are original digital studies, not life-size photographs."}
      </p>
      <section className="mt-10">
        <h3 className="text-2xl">{zh ? "从显蓝到留白" : "From exposed to uncoated"}</h3>
        <ul className="mt-4 grid grid-cols-2 gap-y-3 sm:grid-cols-5">
          {swatches.map(([hex, name, nameEn]) => (
            <li key={hex}>
              <div className="mb-2 h-20 border-y border-[#083e78]" style={{ backgroundColor: hex }} />
              <p>{zh ? name : nameEn}</p>
              <code className="text-sm">{hex}</code>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-10 grid gap-6 border-y border-[#083e78] py-6 md:grid-cols-2">
        <div>
          <h3 className="text-2xl">{zh ? "题签排字" : "Setting the label"}</h3>
          <p className="mt-3">{zh ? "双名用斜体，命名人保留正体，编号使用等宽字。" : "An italic binomial, an upright authority and a fixed-width plate number."}</p>
        </div>
        <article className="border border-[#a5d2e1] bg-[#083e78] p-5 text-[#f3f1de]">
          <p className={small}>{zh ? "图版 三" : "PL. III"}</p>
          <p className="mt-3 text-3xl"><i lang="la">Polypodium vulgare</i> <span className="text-lg">L.</span></p>
        </article>
      </section>
      <section className="mt-8 grid gap-8 sm:grid-cols-2">
        <article>
          <h3 className="mb-2 text-2xl">{zh ? "保留" : "Preserve"}</h3>
          <p>{zh ? "枝端的细微差别、枝间的蓝色空隙和清晰的纸边题签。" : "Unequal tips, blue channels between branches and sharp labels in the margin."}</p>
        </article>
        <article>
          <h3 className="mb-2 text-2xl">{zh ? "避免" : "Avoid"}</h3>
          <p>{zh ? "镜像复制整株、发光轮廓，以及在题签上叠加纸纹。" : "Mirroring the entire plant, outlining it with light or laying grain over the caption."}</p>
        </article>
      </section>
    </section>
  );
}

export default function CyanotypeAtlasShowcase() {
  const { locale } = useI18n();
  const zh = locale === "zh";
  const [index, setIndex] = useState(0);
  const [detail, setDetail] = useState(false);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");
  const plate = plates[index];
  const Print = plate.print;
  const [genus, epithet] = plate.species.split(" ");
  const term = query.trim().toLowerCase();
  const results = plates.filter((item) =>
    (group === "all" || item.kind === group) &&
    [item.species, item.en, item.zh, item.family, item.group].some((name) => name.toLowerCase().includes(term)),
  );

  function openPlate(position: number) {
    setIndex((position + plates.length) % plates.length);
    setDetail(false);
  }

  return (
    <main className="bg-[#f3f1de] p-2 text-[#082b55] [font-family:Georgia,'Times_New_Roman','Songti_SC',serif] sm:p-4">
      <div className="relative isolate bg-[#083e78] text-[#f3f1de]">
        <CoatedPaper />
        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-8">
          <header className="flex flex-wrap items-center justify-between gap-x-8 border-b border-[#a5d2e1] py-3 md:py-5">
            <h1 className="text-2xl font-normal md:text-3xl">{zh ? "蓝晒图鉴" : "Cyanotype Atlas"}</h1>
            <nav aria-label={zh ? "本卷目录" : "Volume contents"} className="flex flex-wrap gap-x-6">
              <a href="#index" className={`${focus} inline-flex min-h-11 items-center hover:underline`}>{zh ? "标本索引" : "Index"}</a>
              <a href="#notes" className={`${focus} inline-flex min-h-11 items-center hover:underline`}>{zh ? "笔记" : "Notes"}</a>
              <a href="#process" className={`${focus} inline-flex min-h-11 items-center hover:underline`}>{zh ? "印相技法" : "Process"}</a>
            </nav>
          </header>
          <section id="plate" tabIndex={-1} aria-labelledby="species" className="grid items-center gap-4 py-5 md:grid-cols-[58fr_42fr] md:gap-8 md:py-10 lg:gap-14">
            <figure className="min-w-0">
              <div className="aspect-[600/560] w-full">
                <Impression
                  label={zh ? plate.observationZh : plate.observation}
                  viewBox={detail ? plate.crop : undefined}
                >
                  <Print />
                </Impression>
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-x-3 text-sm">
                <span>{detail ? (zh ? plate.featureZh : plate.feature) : (zh ? "整株" : "Whole specimen")}</span>
                <button
                  type="button"
                  onClick={() => setDetail(!detail)}
                  className={`${focus} min-h-11 underline underline-offset-4 hover:text-[#d6e9e8]`}
                >
                  {detail ? (zh ? "查看整株" : "Show whole specimen") : (zh ? `放大${plate.featureZh}` : `Enlarge: ${plate.feature}`)}
                </button>
              </figcaption>
            </figure>
            <div className="min-w-0">
              <article aria-live="polite" aria-atomic="true">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#a5d2e1] pb-3">
                  <span className={small}>{zh ? "图版" : "PLATE"} {plate.number}</span>
                  <span>{plate.group}</span>
                </div>
                <h2 id="species" lang="la" className="my-5 text-[clamp(2.25rem,5.1vw,4rem)] font-normal leading-none tracking-tight italic [overflow-wrap:anywhere] lg:my-8">
                  {genus}<br />{epithet}
                </h2>
                <p className="text-lg">{plate.authority}</p>
                <div className="mt-6 flex flex-wrap justify-between gap-x-4 border-t border-[#a5d2e1] pt-4 text-lg">
                  <span>{zh ? plate.zh : plate.en}</span>
                  <span>{plate.family}</span>
                </div>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-[#d6e9e8]">{zh ? plate.observationZh : plate.observation}</p>
              </article>
              <nav className="mt-7 flex flex-wrap items-center gap-3" aria-label={zh ? "浏览全部图版" : "Browse all plates"}>
                <button type="button" onClick={() => openPlate(index - 1)} className={`${key} border-[#a5d2e1]`}>
                  {zh ? "上一张" : "Previous"}
                </button>
                <button type="button" onClick={() => openPlate(index + 1)} className={`${key} border-[#f3f1de] bg-[#f3f1de] text-[#082b55]`}>
                  {zh ? "下一张" : "Next plate"}
                </button>
                <span className="ml-auto font-mono text-sm tabular-nums">{index + 1} / {plates.length}</span>
              </nav>
            </div>
          </section>
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <section id="index" className="py-10 md:py-16">
          <h2 className={heading}>{zh ? "标本索引" : "Specimen index"}</h2>
          <div className="mt-6 grid items-end gap-4 sm:grid-cols-[2fr_1fr_auto]">
            <label className="grid min-w-0 gap-2">
              {zh ? "名称或科名" : "Name or family"}
              <input
                type="search"
                className={field}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
            <label className="grid gap-2">
              {zh ? "类群" : "Group"}
              <select className={field} value={group} onChange={(event) => setGroup(event.target.value)}>
                <option value="all">{zh ? "全部" : "All groups"}</option>
                <option value="marine">{zh ? "海藻" : "Seaweeds"}</option>
                <option value="fern">{zh ? "蕨类" : "Ferns"}</option>
              </select>
            </label>
            <button
              type="button"
              onClick={() => { setQuery(""); setGroup("all"); }}
              className={`${focus} min-h-11 border border-[#083e78] px-4 font-mono text-sm hover:bg-[#d6e9e8]`}
            >
              {zh ? "重置筛选" : "Reset filters"}
            </button>
          </div>
          <p className="my-4" role="status">
            {results.length === 0
              ? (zh ? "没有匹配图版，请重置筛选。" : "No matching plates. Reset filters to see the volume.")
              : (zh ? `找到 ${results.length} 张图版` : `${results.length} of ${plates.length} plates`)}
          </p>
          {results.length > 0 && (
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-y border-[#083e78]">
                  <th scope="col" className="py-3 pr-3 font-normal">{zh ? "图版" : "Plate"}</th>
                  <th scope="col" className="font-normal">{zh ? "学名" : "Species"}</th>
                  <th scope="col" className="hidden font-normal sm:table-cell">{zh ? "科" : "Family"}</th>
                  <th scope="col" className="font-normal"><span className="sr-only">{zh ? "阅读状态" : "Reading position"}</span></th>
                </tr>
              </thead>
              <tbody>
                {results.map((item) => (
                  <tr key={item.number} className={`border-b border-[#083e78] ${plate === item ? "bg-[#d6e9e8]" : ""}`}>
                    <td className="py-3 pl-1 font-mono text-sm">{item.number}</td>
                    <td className="py-2">
                      <a
                        href="#plate"
                        onClick={() => openPlate(plates.indexOf(item))}
                        aria-current={plate === item ? "true" : undefined}
                        className={`${focus} inline-flex min-h-11 items-center underline underline-offset-4`}
                      >
                        <i lang="la">{item.species}</i>
                      </a>
                      <span className="block text-sm sm:hidden">{item.family}</span>
                    </td>
                    <td className="hidden sm:table-cell">{item.family}</td>
                    <td className="pr-1 text-right text-sm">{plate === item && (zh ? "当前" : "Current")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
        <Notebook plate={plate} zh={zh} />
        <PrintingNotes zh={zh} />
        <footer className="flex flex-wrap items-center justify-between gap-x-4 border-t border-[#083e78] py-5 text-sm">
          <p>{zh ? "第一卷 · 海藻与蕨类" : "Volume I · Seaweeds and ferns"}</p>
          <Link className={`${focus} inline-flex min-h-11 items-center underline underline-offset-4`} href="/styles/cyanotype-atlas">
            {zh ? "蓝晒图鉴风格规范" : "Cyanotype Atlas style guide"}
          </Link>
        </footer>
      </div>
    </main>
  );
}

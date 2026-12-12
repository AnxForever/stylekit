"use client";

import { useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";

const figures = [
  {
    name: "Plate III", zh: "图版三", box: "0 0 620 620",
    note: "The first flower opened towards the glass. I turned the pot a little to see the two buds behind it.",
    noteZh: "第一朵花朝着窗玻璃开了。我把花盆稍稍转过来，才看清它背后的两枚花苞。",
  },
  {
    name: "i. Flower", zh: "i. 花", box: "43 15 355 355",
    note: "A little pollen came away on the brush. Look past the rolled edge of the nearest petal to the cluster of golden anthers.",
    noteZh: "笔尖沾了一点花粉。越过近处卷起的花瓣边缘，可以看到一簇金黄色的花药。",
  },
  {
    name: "ii. Bud", zh: "ii. 花苞", box: "374 27 187 187",
    note: "The upper bud is still held tight at its base. I left a sliver of paper between the overlapping scales.",
    noteZh: "上方的花苞，基部还包得很紧。我在相叠的鳞片之间留了一线纸白。",
  },
  {
    name: "iii. Leaf", zh: "iii. 叶", box: "306 314 297 297",
    note: "The leaf felt smooth under my thumb until I ran it back from the tip. Each tiny tooth points forwards.",
    noteZh: "指腹顺着叶片滑过，只觉光滑。若从叶尖往回摸，便触到一排朝前的细齿。",
  },
];

const plates = [
  {
    number: "I", latin: "Rosa × damascena", family: "Rosaceae", zh: "大马士革玫瑰",
    note: "Compare the leaflets in pairs along the stalk. The one at the tip has no partner.",
    noteZh: "沿叶轴成对观察两侧小叶。顶端一片单生。",
  },
  {
    number: "II", latin: "Polypodium vulgare", family: "Polypodiaceae", zh: "普通水龙骨",
    note: "Turn the frond over. On a fertile one, round clusters of spore cases line the backs of the lobes.",
    noteZh: "翻看能育叶片的背面，圆形孢子囊群沿裂片排列。",
  },
  {
    number: "III", latin: "Camellia japonica", family: "Theaceae", zh: "山茶",
    note: "Each leaf joins the twig on its own short stalk. Trace the small teeth along the margin in figure iii.",
    noteZh: "每片叶各有一根短叶柄。图 iii 可见叶缘细齿。",
  },
  {
    number: "IV", latin: "Iris × germanica", family: "Iridaceae", zh: "德国鸢尾",
    note: "Three inner segments stand upright. The three that bend down each carry a small beard.",
    noteZh: "内侧三枚花被片直立，外侧三枚下垂，各带一丛须毛。",
  },
  {
    number: "V", latin: "Helleborus niger", family: "Ranunculaceae", zh: "黑根铁筷子",
    note: "The broad white parts are sepals. Look inside for the small tubular petals that hold the nectar.",
    noteZh: "白色宽片是萼片。往里看，细小的筒形花瓣里藏着花蜜。",
  },
  {
    number: "VI", latin: "Magnolia grandiflora", family: "Magnoliaceae", zh: "广玉兰",
    note: "Beneath the gloss of an older leaf there is often a coat of fine rust-coloured hairs.",
    noteZh: "成熟叶片的正面有光泽，背面则常有细密的锈色绒毛。",
  },
];

const inks = [
  ["旧纸", "Paper", "#faf5ef"],
  ["枝叶", "Foliage", "#2d4a2d"],
  ["花瓣", "Petals", "#6b3a3a"],
  ["花药", "Anthers", "#8b6914"],
  ["叶脉", "Veins", "#3d5c3d"],
];

const button = "inline-flex min-h-11 items-center justify-center rounded-md border border-[#8b6914] bg-[#2d4a2d] px-5 py-2 text-[#faf5ef] tracking-wide transition-colors hover:bg-[#3d5c3d] active:bg-[#6b3a3a] motion-reduce:transition-none";
const textButton = "min-h-11 border-b border-[#8b6914] py-2 italic hover:text-[#6b3a3a]";
const field = "mt-2 block min-h-11 w-full rounded border border-[#3d5c3d]/70 bg-transparent px-3 py-2 text-base not-italic text-[#2d4a2d] focus:border-[#8b6914]";

function Rule() {
  return (
    <div aria-hidden="true" className="flex items-center gap-2">
      <span className="h-px flex-1 bg-[#8b6914]/60" />
      <svg viewBox="0 -1 64 24" className="w-14">
        <use href="/styles/victorian-botanical.svg#sprig" />
      </svg>
      <span className="h-px flex-1 bg-[#8b6914]/60" />
    </div>
  );
}

function Plate({ zh }: { zh: boolean }) {
  const [figure, setFigure] = useState(0);
  const current = figures[figure];

  return (
    <section id="plate" className="grid items-center gap-x-[5%] py-8 md:grid-cols-[54%_41%] md:py-12">
      <div className="md:col-start-2 md:row-start-1 md:self-end">
        <p className="text-sm uppercase tracking-[.22em] text-[#6b3a3a]">
          {zh ? "山茶科　图版三" : "Theaceae　·　Pl. III"}
        </p>
        <h1 className="mt-3 text-[clamp(2.15rem,6vw,5.5rem)] font-normal leading-[1.08]">
          <i>Camellia japonica</i> <span className="text-[.46em]">L.</span>
        </h1>
        <p className="mt-4 tracking-widest">{zh ? "山茶" : "Japanese camellia"}</p>
      </div>
      <figure className="my-4 md:col-start-1 md:row-span-2 md:row-start-1 md:my-0">
        <svg
          className="block aspect-square w-full overflow-hidden"
          viewBox={current.box}
          role="img"
          aria-label={figure === 0
            ? (zh ? "一枝山茶，一朵重瓣花，两枚花苞，深色锯齿叶片。" : "Camellia branch with one open flower, two closed buds and serrated leaves.")
            : (zh ? current.zh + "局部放大" : current.name + ", enlarged detail")}
        >
          <use href={figure === 0 ? "/styles/victorian-botanical.svg#plate" : "/styles/victorian-botanical.svg#spray"} />
        </svg>
      </figure>
      <div className="md:col-start-2 md:row-start-2 md:self-start">
        <div role="group" aria-label={zh ? "选择放大部位" : "Enlarge a figure"} className="mt-2 flex flex-wrap gap-x-4 border-y border-[#8b6914]/50 md:mt-8 lg:gap-x-6">
          {figures.map((item, index) => (
            <button
              type="button"
              key={item.name}
              onClick={() => setFigure(index)}
              aria-pressed={figure === index}
              className="min-h-12 border-b-2 border-transparent italic hover:text-[#6b3a3a] aria-pressed:border-[#8b6914] aria-pressed:text-[#6b3a3a]"
            >
              {zh ? item.zh : item.name}
            </button>
          ))}
        </div>
        <aside className="mt-7 text-[#6b3a3a]">
          <h2 className="text-sm tracking-widest">{zh ? "三月十二日，温室" : "12 March, in the glasshouse"}</h2>
          <p aria-live="polite" className="mt-2 min-h-[6.5em] max-w-[35ch] text-lg leading-relaxed italic lg:text-xl">
            {zh ? current.noteZh : current.note}
          </p>
        </aside>
      </div>
    </section>
  );
}

const recordFields = [
  ["latin", "植物学名", "Botanical name"],
  ["date", "采集日期", "Collection date"],
  ["locality", "生境与地点", "Habitat and locality"],
  ["collector", "采集人", "Collector"],
  ["notes", "观察手记", "Field notes"],
] as const;

function Register({ zh }: { zh: boolean }) {
  const [tab, setTab] = useState(0);
  const [draft, setDraft] = useState({ latin: "Camellia japonica L.", date: "", locality: "", collector: "", notes: "" });
  const tabs = zh ? ["选种", "题签", "登记"] : ["Choose", "Label", "Enter notes"];

  return (
    <section className="py-14 md:py-24" id="components">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-3 border-b border-[#2d4a2d]/30">
        <h2 className="text-3xl tracking-wide">{zh ? "标本题签" : "The specimen label"}</h2>
        <div role="group" aria-label={zh ? "登记步骤" : "Label sections"} className="flex flex-wrap gap-5">
          {tabs.map((title, index) => (
            <button
              key={title}
              type="button"
              onClick={() => setTab(index)}
              aria-pressed={tab === index}
              className="min-h-12 border-b-2 border-transparent hover:text-[#6b3a3a] aria-pressed:border-[#8b6914]"
            >
              {title}
            </button>
          ))}
        </div>
      </div>
      <div hidden={tab !== 0}>
        <p className="mb-5 italic">{zh ? "从图录选取学名，保留已写下的手记。" : "Take a name from the index. Your field notes will stay in place."}</p>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          {plates.map(({ number, latin }) => (
            <button
              key={number}
              type="button"
              className={textButton}
              onClick={() => {
                setDraft({ ...draft, latin: number === "III" ? latin + " L." : latin });
                setTab(2);
              }}
            >
              <span className="mr-3 text-sm not-italic text-[#6b3a3a]">{number}.</span>{latin}
            </button>
          ))}
        </div>
      </div>
      <div hidden={tab !== 1}>
        <article className="max-w-2xl rounded-lg border border-[#2d4a2d]/30 p-6 shadow-[0_2px_8px_rgba(45,74,45,.1)] sm:p-8">
          <h3 className="mb-5 text-2xl italic [overflow-wrap:anywhere]">{draft.latin.trim() || (zh ? "未定名" : "Undetermined")}</h3>
          <dl className="space-y-3">
            {recordFields.slice(1).map(([key, cn, en]) => (
              <div key={key} className="grid gap-1 sm:grid-cols-[11rem_1fr]">
                <dt className="italic text-[#6b3a3a]">{zh ? cn : en}</dt>
                <dd className="whitespace-pre-wrap [overflow-wrap:anywhere]">{draft[key] || "—"}</dd>
              </div>
            ))}
          </dl>
        </article>
        <button className={textButton + " mt-5"} type="button" onClick={() => setTab(2)}>{zh ? "修改题签" : "Amend label"}</button>
      </div>
      <div hidden={tab !== 2}>
        <form
          className="grid gap-6 sm:grid-cols-2"
          onSubmit={(event) => { event.preventDefault(); setTab(1); }}
          onReset={() => setDraft({ latin: "", date: "", locality: "", collector: "", notes: "" })}
        >
          {recordFields.map(([key, cn, en]) => (
            <label className={key === "notes" ? "italic sm:col-span-2" : "italic"} key={key}>
              {zh ? cn : en}
              {key === "notes" ? (
                <textarea rows={3} className={field} value={draft.notes} onChange={(event) => setDraft({ ...draft, notes: event.target.value })} />
              ) : (
                <input className={field} value={draft[key]} required={key === "latin"} onChange={(event) => setDraft({ ...draft, [key]: event.target.value })} />
              )}
            </label>
          ))}
          <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
            <button className={button} type="submit">{zh ? "制作题签" : "Set label"}</button>
            <button className={textButton} type="reset">{zh ? "清空" : "Clear fields"}</button>
            <p className="text-sm italic">{zh ? "只供本页预览，刷新后清除。" : "A working copy, cleared when you reload."}</p>
          </div>
        </form>
      </div>
    </section>
  );
}

export default function ShowcaseContent() {
  const zh = useI18n().locale === "zh";

  return (
    <main className="min-h-svh bg-[#faf5ef] px-5 font-serif text-[#2d4a2d] sm:px-[6vw] [&_button]:cursor-pointer [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-[#8b6914]">
      <div className="mx-auto max-w-[1200px]">
        <header className="flex flex-wrap items-center justify-between gap-x-6 border-b-4 border-double border-[#8b6914]/70 pt-5 pb-3 sm:pt-7">
          <Link href="/styles/victorian-botanical" className="py-3 text-lg tracking-wide hover:underline">
            {zh ? "维多利亚植物图谱" : "The Glasshouse Flora"}
          </Link>
          <nav aria-label={zh ? "图谱" : "Folio"} className="flex gap-6 text-sm tracking-wide sm:gap-9">
            <a href="#specimens" className="py-3 hover:underline">{zh ? "图录" : "Index"}</a>
            <a href="#components" className="py-3 hover:underline">{zh ? "题签" : "Labels"}</a>
            <a href="#principles" className="py-3 hover:underline">{zh ? "印制" : "Imprint"}</a>
          </nav>
        </header>
        <Plate zh={zh} />
        <Rule />
        <div className="mx-auto max-w-[1040px]">
          <section id="specimens" className="pt-16 md:pt-24">
            <h2 className="mb-8 text-3xl tracking-wide">{zh ? "六种植物图录" : "Index of six plants"}</h2>
            {plates.map((item) => (
              <details name="plant" key={item.number} className="group border-t border-[#2d4a2d]/30 last:border-b">
                <summary className="grid cursor-pointer list-none grid-cols-[2rem_1fr_auto] items-center gap-x-2 py-4 hover:text-[#6b3a3a] sm:grid-cols-[4rem_1fr_12rem_auto] [&::-webkit-details-marker]:hidden">
                  <span className="text-[#6b3a3a]">{item.number}.</span>
                  <i className="text-lg sm:text-xl">{item.latin}</i>
                  <span className="col-start-2 text-sm sm:col-start-3 sm:row-start-1">{zh ? item.zh : item.family}</span>
                  <span className="col-start-3 row-start-1 text-xl text-[#8b6914] sm:col-start-4" aria-hidden="true">
                    <span className="group-open:hidden">+</span><span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                <div className="max-w-2xl pb-6 pl-10 leading-loose sm:pl-[4.5rem]">
                  {zh && <p className="italic">{item.family}</p>}
                  <p>{zh ? item.noteZh : item.note}</p>
                  {item.number === "III" && <a className="inline-block py-2 underline underline-offset-4" href="#plate">{zh ? "查看图版三" : "Return to Plate III"}</a>}
                </div>
              </details>
            ))}
          </section>
          <Register zh={zh} />
          <Rule />
          <section id="principles" className="grid gap-x-12 gap-y-8 py-16 md:grid-cols-2 md:py-24">
            <div id="rules">
              <h2 className="mb-5 text-3xl tracking-wide">{zh ? "印制札记" : "Notes on the impression"}</h2>
              <p className="leading-[1.8]">
                {zh ? "这是一张按十九世纪图谱体例新绘的山茶图版。叶背的刻线密，花瓣的刻线疏。刻刀沿脉络走，到叶缘就停，保留纸白来画出光。" : "An original study after nineteenth-century botanical plates. The strokes sit close together on the shaded half of each leaf. On the petals they spread apart, leaving the paper to catch the light."}
              </p>
            </div>
            <dl id="palette" className="space-y-3">
              {inks.map(([cn, en, ink]) => (
                <div key={ink} className="flex items-center justify-between border-b border-[#2d4a2d]/20 pb-2">
                  <dt className="flex items-center gap-4 italic">
                    <svg aria-hidden="true" width="46" height="18" viewBox="0 0 46 18">
                      <path stroke="#8b6914" strokeWidth=".5" fill={ink} d="M1 4L43 1 39 6 45 9 37 13 41 15 2 17 6 12 1 9Z" />
                    </svg>
                    {zh ? cn : en}
                  </dt>
                  <dd>{ink}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
        <footer className="flex flex-wrap justify-between gap-5 border-t-4 border-double border-[#8b6914]/70 py-8">
          <Link href="/styles/victorian-botanical" className="hover:underline">{zh ? "查看风格说明" : "Victorian Botanical"}</Link>
          <Link href="/" className="hover:underline">StyleKit</Link>
        </footer>
      </div>
    </main>
  );
}

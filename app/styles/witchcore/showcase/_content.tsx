"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import { LocalizedLink as Link } from "@/components/i18n/localized-link";
import { useI18n } from "@/lib/i18n/context";
import { AlmanacDial, moonPath } from "@/components/style-preview/styles/witchcore";
import { Arrow, Bookplate, Chart, Crest, Eye, Frontispiece, Moon } from "./_sky";
import { days, digits, night, numerals, observations, phaseName, phaseOf, plates, stations } from "./_readings";
import s from "./nightjar.module.css";

type Entry = { card: number; line: number | null; text: string };
type Leaf = { saved?: Entry; draft?: Entry };
type Journal = Partial<Record<number, Leaf>>;
type SelectNight = (index: number) => void;
type Position = { index: number; from: number; rotation: number; backward: boolean };

const blank: Entry = { card: 0, line: null, text: "" };
const opening: Position = { index: 10, from: 10, rotation: 10, backward: false };
const chapters = [
  ["ritual", "Lunar dial", "月盘"], ["chart", "Sky chart", "星图"],
  ["engravings", "Engravings", "版画"], ["grimoire", "Field journal", "手记"],
];

function hasDraft(leaf?: Leaf) {
  return leaf?.draft && (leaf.saved || leaf.draft.text.trim() || leaf.draft.line !== null);
}

function status(leaf: Leaf | undefined, zh: boolean) {
  if (hasDraft(leaf)) return leaf?.saved ? (zh ? "修改未保存" : "Unsaved edits") : (zh ? "草稿" : "Draft");
  return leaf?.saved ? (zh ? "已保存" : "Saved") : "";
}

const Navigation = memo(function Navigation({ zh }: { zh: boolean }) {
  const [active, setActive] = useState("cover");
  useEffect(() => {
    const sections = ["cover", ...chapters.map(([anchor]) => anchor), "components"];
    let observer: IntersectionObserver;
    function watch() {
      observer?.disconnect();
      const inset = Math.max(0, innerHeight - 120);
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      }, { rootMargin: `-80px 0px -${inset}px` });
      for (const id of sections) {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
      }
    }
    watch();
    window.addEventListener("resize", watch);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", watch);
    };
  }, []);

  return (
    <header className={s.header}>
      <a className={s.brand} href="#cover" aria-label={zh ? "夜鹰月历封面" : "Nightjar cover"}>
        <Eye /><span>{zh ? "夜鹰月历" : "Nightjar"}</span>
      </a>
      <nav aria-label={zh ? "章节" : "Chapters"}>
        {chapters.map(([anchor, en, cn], i) => (
          <a key={anchor} href={`#${anchor}`} aria-current={active === anchor ? "location" : undefined}>
            <span>{numerals[i]}</span> {zh ? cn : en}
          </a>
        ))}
      </nav>
      <Link className={s.guide} href="/styles/witchcore">{zh ? "风格指南" : "Style guide"}<Arrow /></Link>
    </header>
  );
});

const Cover = memo(function Cover({ zh }: { zh: boolean }) {
  return (
    <section id="cover" className={s.cover}>
      <Frontispiece />
      <div className={s.titlePage}>
        <Crest />
        <p className={s.kicker}>{zh ? "果园夜话 · 二十八夜" : "Twenty-eight nights in the orchard"}</p>
        <h1>{zh ? "夜鹰" : "Nightjar"}<br /><i>{zh ? "月历" : "Almanac"}</i></h1>
        <p>{zh ? "一册虚构的月相故事，留出一半给你的手记。" : "A fictional moon cycle, with room for your field notes."}</p>
        <a className={s.seal} href="#ritual">{zh ? "翻开月历" : "Open the almanac"}<Arrow /></a>
      </div>
    </section>
  );
});

function TurnNight({ index, choose, zh }: { index: number; choose: SelectNight; zh: boolean }) {
  return (
    <div className={s.turnNight}>
      <button type="button" onClick={() => choose((index + 27) % 28)}><Arrow back />{zh ? "前一夜" : "Previous night"}</button>
      <span className={s.lozenge} />
      <button type="button" onClick={() => choose((index + 1) % 28)}>{zh ? "后一夜" : "Next night"}<Arrow /></button>
    </div>
  );
}

const Dial = memo(function Dial({ position, choose, zh }: { position: Position; choose: SelectNight; zh: boolean }) {
  const { index, from, rotation, backward } = position;
  const phase = phaseOf(index);
  const lines = observations[index];
  return (
    <div className={s.dialSpread}>
      <div className={s.dial}>
        <AlmanacDial index={index} />
        <svg aria-hidden="true" className={s.needle} viewBox="-250 -250 500 500" fill="#ffdc99" style={{ transform: `rotate(${rotation * 360 / 28}deg)` }}>
          <path d="M0-248l5 15-5 9-5-9Z" />
          <path fill="none" stroke="#e7bc6f" d="M-42-221Q0-230 42-221m-63-5Q0-230 21-226" />
        </svg>
        {from !== index && (
          <svg aria-hidden="true" key={rotation} viewBox="-250 -250 500 500" className={s.eclipse} data-backward={backward}>
            <circle r="99" fill="#322744" />
            <path d={moonPath(from)} fill="#f8e4b2" />
          </svg>
        )}
      </div>
      <div className={s.reading}>
        <div aria-live="polite" aria-atomic="true">
          <p className={s.kicker}>{night(index, zh)} &nbsp; / &nbsp; 28</p>
          <div key={index} className={s.unfold} data-backward={backward}>
            <h2>{zh ? phase[2] : <>{phase[0]}<br /><i>{phase[1]}</i></>}</h2>
            <p>{lines[zh ? 2 : 0]}{!zh && " "}{lines[zh ? 3 : 1]}</p>
          </div>
        </div>
        <TurnNight index={index} choose={choose} zh={zh} />
        <a className={s.link} href="#grimoire">{zh ? "翻到这一夜的手记" : "Open this night’s journal"}<Arrow /></a>
      </div>
    </div>
  );
});

function Register({ index, journal, choose, zh }: { index: number; journal: Journal; choose: SelectNight; zh: boolean }) {
  return (
    <div id="cycle" className={s.register}>
      <div className={s.row}>
        <h3>{zh ? "选一夜" : "Choose a night"}</h3>
        <div className={s.legend}>
          <span className={s.lozenge} />{zh ? "所选夜次" : "Selected"}
          <span className={s.draftMark} />{zh ? "草稿" : "Draft"}
          <span className={s.savedMark} />{zh ? "已保存" : "Saved"}
        </div>
      </div>
      <div className={s.calendar}>
        {days.map((day) => {
          const leaf = journal[day];
          const state = status(leaf, zh);
          return (
            <button type="button" key={day} onClick={() => choose(day)} aria-pressed={day === index}
              aria-label={`${night(day, zh)} · ${phaseName(day, zh)}${state ? ` · ${state}` : ""}`}>
              <Moon day={day} />{digits(day)}
              {state && <span className={hasDraft(leaf) ? s.draftMark : s.savedMark} />}
            </button>
          );
        })}
      </div>
      <div className={s.row}>
        <p className={s.fine} aria-live="polite">{night(index, zh)} · {phaseName(index, zh)} · {stations[Math.floor(index / 7)].name[zh ? 1 : 0]}</p>
        <a className={s.link} href="#chart">{zh ? "在星图中找这一夜" : "Find it on the sky chart"}<Arrow /></a>
      </div>
    </div>
  );
}

const Atlas = memo(function Atlas({ index, choose, zh }: { index: number; choose: SelectNight; zh: boolean }) {
  const quarter = Math.floor(index / 7);
  const station = stations[quarter];
  return (
    <section className={s.section} id="chart">
      <h2 className={s.rule}>II &nbsp; {zh ? "园中星图" : "The orchard sky chart"}</h2>
      <div className={s.skySpread}>
        <div>
          <Chart active={quarter} choose={choose} zh={zh} />
          <p className={s.fine}>{zh ? "点一幅星象，翻到它所守的第一夜。" : "Choose a constellation to turn to its first night."}</p>
        </div>
        <div>
          <div aria-live="polite" aria-atomic="true">
            <p className={s.kicker}>{zh ? "第" : "Nights"} {digits(quarter * 7)}–{digits(quarter * 7 + 6)}{zh && " 夜"}</p>
            <div key={quarter} className={s.unfold}>
              <h3>{station.name[zh ? 1 : 0]}</h3>
              <p>{station.text[zh ? 1 : 0]}</p>
            </div>
          </div>
          <a href="#ritual" className={s.link}><Moon day={index} />{night(index, zh)} · {phaseName(index, zh)}<Arrow /></a>
        </div>
      </div>
    </section>
  );
});

function Engravings({ card, select, index, zh }: { card: number; select: (card: number) => void; index: number; zh: boolean }) {
  const plate = plates[card];
  const lang = zh ? 1 : 0;
  return (
    <section id="engravings" className={s.section}>
      <h2 className={s.rule}>III &nbsp; {zh ? "选一幅版画" : "Choose an engraving"}</h2>
      <div className={s.plateOptions}>
        {plates.map((item, i) => (
          <button type="button" key={item.numeral} aria-pressed={i === card} onClick={() => select(i)}>{item.name[lang]}</button>
        ))}
      </div>
      <div className={s.plateSpread}>
        <figure className={s.copper}>
          <div key={card}><Bookplate card={card} /></div>
        </figure>
        <div>
          <div aria-live="polite" aria-atomic="true">
            <p className={s.kicker}>{night(index, zh)} &nbsp; / &nbsp; {plate.numeral} · {plate.name[lang]}</p>
            <div key={card} className={s.unfold}>
              <h3>{plate.title[lang]}</h3>
              <p>{plate.reading[lang]}</p>
              <blockquote>{plate.prompt[lang]}</blockquote>
            </div>
          </div>
          <a className={s.seal} href="#grimoire">{zh ? "带着这幅画写手记" : "Write with this plate"}<Arrow /></a>
        </div>
      </div>
    </section>
  );
}

type BookProps = {
  position: Position;
  entry: Entry;
  leaf?: Leaf;
  change: (leaf: Leaf) => void;
  choose: SelectNight;
  zh: boolean;
};

function Book({ position, entry, leaf, change, choose, zh }: BookProps) {
  const { index, backward } = position;
  const [pendingDelete, setPendingDelete] = useState<Position>();
  const editor = useRef<HTMLTextAreaElement>(null);
  const saved = leaf?.saved;
  const reading = !!saved && !leaf?.draft;
  const plate = plates[entry.card];
  const text = observations[index];
  const lang = zh ? 1 : 0;
  const state = status(leaf, zh);

  function edit(draft: Entry) {
    change({ saved, draft });
    setPendingDelete(undefined);
  }

  return (
    <div className={s.book} data-backward={backward}>
      <div className={s.verso}>
        <a href="#cycle" className={s.pageNumber}><Moon day={index} />{night(index, zh)} · {phaseName(index, zh)}</a>
        <h3>{stations[Math.floor(index / 7)].name[lang]}</h3>
        <p className={s.fine}>{reading ? (zh ? "所读段落" : "From the almanac") : (zh ? "选一句加上旁注，再点一次取消。" : "Mark a line to annotate. Select it again to unmark.")}</p>
        <div className={s.lines}>
          {[0, 1].map((line) => (
            <button key={line} type="button" aria-pressed={entry.line === line} disabled={reading}
              onClick={() => edit({ ...entry, line: line === entry.line ? null : line })}>
              {text[lang * 2 + line]}
            </button>
          ))}
        </div>
        <a className={s.link} href="#engravings">{plate.numeral} · {plate.name[lang]}<Arrow /></a>
        <blockquote>{plate.prompt[lang]}</blockquote>
      </div>
      <div className={s.recto}>
        <div className={s.row}>
          <label htmlFor="inscription">{zh ? "夜间手记" : "Field notes"}</label>
          <span className={s.state} role="status">{state || (zh ? "空白页" : "Blank page")}</span>
        </div>
        <textarea id="inscription" rows={6} maxLength={500} ref={editor} value={entry.text} readOnly={reading}
          aria-describedby="storage" onChange={(e) => edit({ ...entry, text: e.target.value })}
          placeholder={zh ? "记下所见……" : "What did you notice?"} />
        <div className={s.row}>
          <span className={s.fine}>{entry.line === null ? plate.name[lang] : (zh ? `第 ${entry.line + 1} 句旁注` : `On line ${entry.line + 1}`)}</span>
          <span className={s.fine}>{entry.text.length} / 500</span>
        </div>
        {reading ? (
          <div className={s.actions}>
            {pendingDelete === position ? (
              <>
                <p role="alert">{zh ? `删除${night(index, zh)}的手记和旁注？` : `Delete the note and mark for ${night(index, zh)}?`}</p>
                <button type="button" className={s.seal} onClick={() => setPendingDelete(undefined)}>{zh ? "取消" : "Cancel"}</button>
                <button type="button" className={s.link} onClick={() => { change({}); setPendingDelete(undefined); }}>{zh ? "确认删除" : "Confirm delete"}</button>
              </>
            ) : (
              <>
                <button type="button" className={s.seal} onClick={() => { edit(entry); editor.current?.focus(); }}>{zh ? "编辑手记" : "Edit note"}</button>
                <button type="button" className={s.link} onClick={() => setPendingDelete(position)}>{zh ? "删除" : "Delete"}</button>
              </>
            )}
          </div>
        ) : (
          <div className={s.actions}>
            <button type="button" className={s.seal} disabled={!entry.text.trim()} onClick={() => change({ saved: entry })}>
              {saved ? (zh ? "保存修改" : "Save changes") : (zh ? "保存手记" : "Save note")}
            </button>
            {leaf?.draft && <button type="button" className={s.link} onClick={() => change({ saved })}>
              {saved ? (zh ? "取消修改" : "Cancel edits") : (zh ? "舍弃草稿" : "Discard draft")}
            </button>}
          </div>
        )}
        <TurnNight index={index} choose={choose} zh={zh} />
      </div>
    </div>
  );
}

function Archive({ journal, choose, zh, reset }: { journal: Journal; choose: SelectNight; zh: boolean; reset: () => void }) {
  const [confirm, setConfirm] = useState(false);
  const written = days.filter((day) => journal[day]?.saved || hasDraft(journal[day]));
  return (
    <div className={s.archive}>
      <div className={s.row}>
        <h3>{zh ? "手记索引" : "Journal index"}</h3>
        <a className={s.link} href="#cycle">{zh ? "回到夜次表" : "Choose another night"}<Arrow /></a>
      </div>
      {!written.length && <p className={s.fine}>{zh ? "写下第一行，这里便会留下通往那一夜的书签。" : "Write a line to leave a bookmark here for that night."}</p>}
      {written.map((day) => {
        const leaf = journal[day];
        const entry = leaf?.draft ?? leaf?.saved;
        if (!entry) return null;
        return (
          <a href="#grimoire" key={day} onClick={() => choose(day)} className={s.bookmark}>
            <span><Moon day={day} />{night(day, zh)}</span>
            <i>{plates[entry.card].name[zh ? 1 : 0]}</i>
            <span>{entry.text.trim() || (zh ? "已标记段落" : "Marked passage")}</span>
            <span><b className={hasDraft(leaf) ? s.draftMark : s.savedMark} />{status(leaf, zh)}</span>
            <Arrow />
          </a>
        );
      })}
      {written.length > 0 && (
        <div className={s.actions}>
          {confirm ? <>
            <p role="alert">{zh ? "清空所有手记与草稿，回到第 11 夜？" : "Remove every saved note and draft and return to Night 11?"}</p>
            <button type="button" className={s.link} onClick={() => setConfirm(false)}>{zh ? "保留手记" : "Keep journal"}</button>
            <a href="#ritual" className={s.link} onClick={() => { reset(); setConfirm(false); }}>{zh ? "清空并重置" : "Erase and reset"}</a>
          </> : <button type="button" className={s.link} onClick={() => setConfirm(true)}>{zh ? "重置月历" : "Reset almanac"}</button>}
        </div>
      )}
    </div>
  );
}

const keyItems = [
  ["Navigation", "翻夜键", "The long brass point moves clockwise from the dark moon. After the last crescent, the dial returns to Night 01.", "铜针从新月起顺时针走，越过最后一弯残月，便回到第一夜。", "ritual", "See the dial", "查看月盘"],
  ["Plate", "版画", "A Roman numeral identifies the engraving bound to a note. Follow it back from the left page to reread the plate.", "每幅版画都有一个罗马数字。从手记左页点它，就能回看那幅画。", "engravings", "See the plates", "查看版画"],
  ["Writing field", "书写栏", "An open diamond keeps your place in a draft. Save the note to fill it with green and bind the marked line to the page.", "空心菱形标出草稿。保存后菱形填为浅绿，所选的句子也随手记一同装订。", "grimoire", "See the writing field", "查看书写栏"],
];

const Colophon = memo(function Colophon({ zh }: { zh: boolean }) {
  const [selected, setSelected] = useState(0);
  const item = keyItems[selected];
  return (
    <section id="components" className={s.colophon}>
      <Eye />
      <h2>{zh ? "月历印记" : "Colophon"}</h2>
      <p>{zh ? "夜鹰月历中的月相、星座与版画皆为虚构，只供阅读和写作，并非天文预报或占卜。" : "The moons, constellations and plates of Nightjar are fiction. Read them as writing prompts, not predictions or an ephemeris."}</p>
      <div className={s.plateOptions}>
        {keyItems.map(([en, cn], i) => <button key={en} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)}>{zh ? cn : en}</button>)}
      </div>
      <p className={s.fine} aria-live="polite">{item[zh ? 3 : 2]} <a className={s.link} href={`#${item[4]}`}>{item[zh ? 6 : 5]}</a></p>
    </section>
  );
});

export default function ShowcaseContent() {
  const zh = useI18n().locale === "zh";
  const [position, setPosition] = useState(opening);
  const [journal, setJournal] = useState<Journal>({});
  const { index } = position;
  const leaf = journal[index];
  const entry = leaf?.draft ?? leaf?.saved ?? blank;

  const choose = useCallback((index: number) => {
    setPosition((current) => {
      if (current.index === index) return current;
      // Keep the hand on the short arc, including the 28 ↔ 01 seam.
      const distance = index - current.index;
      const step = Math.abs(distance) > 14 ? distance - Math.sign(distance) * 28 : distance;
      return { index, from: current.index, rotation: current.rotation + step, backward: step < 0 };
    });
  }, []);

  function change(value: Leaf) {
    setJournal((pages) => ({ ...pages, [index]: value }));
  }

  return (
    <main className={s.almanac} lang={zh ? "zh-CN" : "en"}>
      <Navigation zh={zh} />
      <Cover zh={zh} />
      <div className={s.volume}>
        <section id="ritual" className={s.section}>
          <p className={s.rule}>I &nbsp; {zh ? "二十八夜月盘" : "The lunar dial"}</p>
          <Dial position={position} choose={choose} zh={zh} />
          <Register index={index} journal={journal} choose={choose} zh={zh} />
        </section>
        <Atlas index={index} choose={choose} zh={zh} />
        <Engravings card={entry.card} index={index} zh={zh} select={(card) => {
          if (card !== entry.card) change({ saved: leaf?.saved, draft: { ...entry, card } });
        }} />
        <section className={s.section} id="grimoire">
          <h2 className={s.rule}>IV &nbsp; {zh ? "夜间手记" : "Field journal"}</h2>
          <p id="storage" className={s.fine}>{zh ? "每夜各有一页。草稿和已保存的手记仅留在此页，刷新或离开即清空。" : "One page per night. Drafts and saved entries stay here only until you leave or reload."}</p>
          <Book position={position} entry={entry} leaf={leaf} change={change} choose={choose} zh={zh} />
          <Archive journal={journal} choose={choose} zh={zh} reset={() => { setJournal({}); setPosition(opening); }} />
        </section>
        <Colophon zh={zh} />
        <footer className={s.footer}>
          <a href="#ritual" className={s.link}>{zh ? "回到月盘" : "Return to the dial"}</a>
          <nav>
            <Link href="/styles/witchcore" className={s.link}>{zh ? "风格指南" : "Style guide"}</Link>
            <Link href="/styles" className={s.link}>{zh ? "风格目录" : "All styles"}</Link>
            <Link href="/" className={s.link}>StyleKit</Link>
          </nav>
        </footer>
      </div>
    </main>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useI18n } from "@/lib/i18n/context";
import { Bath, still } from "./bath";
import { BookSection } from "./book-section";
import { CounterSection } from "./counter-section";
import { GoodsSection } from "./goods-section";
import { LineSection } from "./line-section";
import { BOOK, NAMES, type Book, type Good, type Order } from "./order";
import { paletteOf, patternOf, type Paint, type Pattern } from "./patterns";
import { PatternsSection } from "./patterns-section";
import { hang, STOCK, type Sheet } from "./sheets";
import s from "./showcase.module.css";

const FONTS = "https://fonts.loli.net/css2?family=IM+Fell+Double+Pica:ital@0;1&family=Cabin:wght@400;600;700&family=Noto+Serif+SC:wght@700;900&display=swap";

export default function MarbledPaperShowcase() {
  const { locale } = useI18n();
  const zh = locale === "zh";
  const [pattern, setPattern] = useState(patternOf("bouquet"));
  // Counts requests from the pattern book, so asking for the pattern already in the bath makes it afresh.
  const [asked, setAsked] = useState(0);
  const [palette, setPalette] = useState(paletteOf("library"));
  const [line, setLine] = useState(STOCK);
  const [sheet, setSheet] = useState(STOCK[0]);
  const [edits, setEdits] = useState<Partial<Book>>({});
  const [bound, setBound] = useState(false);
  const [rest, setRest] = useState<Omit<Order, "book">>({ goods: { envelopes: 1 }, post: true, wrap: false });
  const book: Book = { ...BOOK, ...NAMES[zh ? "zh" : "en"], ...edits };
  const made = useRef(new Map<string, string>());

  // Printed sheets live in memory. Let go of the ones that have come off the line and are not in use.
  useEffect(() => {
    for (const [id, url] of made.current) {
      if (id === sheet.id || line.some((each) => each.id === id)) continue;
      URL.revokeObjectURL(url);
      made.current.delete(id);
    }
  }, [line, sheet]);
  useEffect(() => {
    const urls = made.current;
    return () => { for (const url of urls.values()) URL.revokeObjectURL(url); };
  }, []);

  const printed = (canvas: HTMLCanvasElement, from: Paint) => {
    canvas.toBlob((blob) => {
      if (!blob) return;
      const next: Sheet = { ...from, id: `print ${performance.now()}`, url: URL.createObjectURL(blob) };
      made.current.set(next.id, next.url);
      setLine((now) => hang(now, next));
      setSheet(next);
    });
  };
  const make = (next: Pattern) => {
    setPattern(next);
    setAsked((now) => now + 1);
    window.scrollTo({ top: 0, behavior: still() ? "auto" : "smooth" });
  };
  const setGood = (id: Good, count: number) => setRest((now) => ({ ...now, goods: { ...now.goods, [id]: count } }));
  const set = ({ book: kept, ...change }: Partial<Order>) => {
    if (kept === null) setBound(false);
    setRest((now) => ({ ...now, ...change }));
  };

  return (
    <main className={s.room} lang={zh ? "zh-CN" : "en"} style={{ "--sheet": `url("${sheet.url}")` } as CSSProperties}>
      <link rel="stylesheet" precedence="default" href={FONTS} />
      <header className={s.header}>
        <span className={s.brand}>Oxgall</span>
        <nav aria-label={zh ? "页内导航" : "On this page"}>
          <a href="#patterns">{zh ? "花样" : "Patterns"}</a>
          <a href="#bindery">{zh ? "装书" : "Bindery"}</a>
          <a href="#shelf">{zh ? "纸品" : "Shelf"}</a>
          <a href="#line">{zh ? "晾纸" : "Drying"}</a>
          <a href="#counter">{zh ? "订单" : "Order"}</a>
        </nav>
      </header>
      <Bath zh={zh} asked={asked} pattern={pattern} palette={palette} setPattern={setPattern} setPalette={setPalette} printed={printed} />
      <PatternsSection zh={zh} palette={palette} use={make} />
      <BookSection zh={zh} book={book} setBook={(change) => setEdits((now) => ({ ...now, ...change }))} added={bound} add={() => setBound(true)} />
      <GoodsSection zh={zh} goods={rest.goods} set={setGood} />
      <LineSection zh={zh} line={line} current={sheet} use={setSheet} />
      <CounterSection zh={zh} order={{ ...rest, book: bound ? book : null }} set={set} setGood={setGood} />
      <footer className={s.footer}>
        <p>{zh ? "Oxgall 纹纸坊，店名和价格均为虚构。" : "Oxgall, marblers and binders. The shop and its prices are fictional."}</p>
        <a href="#bath">{zh ? "再印一张" : "Marble another"}</a>
        <Link href="/styles/marbled-paper">{zh ? "大理石纹纸设计规范" : "Marbled Paper style guide"}</Link>
      </footer>
    </main>
  );
}

"use client";

import { useState, type CSSProperties } from "react";
import { BINDINGS, bookPrice, EDGES, LEATHERS, type Book } from "./order";
import s from "./showcase.module.css";

/** Width of the longest word in ems, so a label can be set as large as it fits. */
const longest = (text: string) => Math.max(3, ...text.split(/\s+/).map((word) => [...word].reduce((sum, ch) => sum + (ch.charCodeAt(0) > 0x2e7f ? 1 : /[MWmw]/.test(ch) ? 0.85 : 0.55), 0)));

type Props = { zh: boolean; book: Book; setBook(change: Partial<Book>): void; added: boolean; add(): void };

export function BookSection({ zh, book, setBook, added, add }: Props) {
  const lang = zh ? "zh" : "en";
  const [open, setOpen] = useState(false);
  const untitled = !book.title.trim();

  return (
    <section id="bindery" className={s.bindery} aria-labelledby="bindery-title">
      <div className={s.inner}>
        <div className={s.press} style={{ "--skin": book.leather.colour } as CSSProperties}>
          <div className={s.book} data-open={open || undefined} data-binding={book.binding.id} data-edge={book.edge.id} role="img" aria-label={zh ? `《${book.title}》，${book.leather.zh}${book.binding.zh}，${open ? "翻开着，两页环衬" : "合着"}` : `“${book.title}” in ${book.leather.en.toLowerCase()} ${book.binding.en.toLowerCase()}, ${open ? "open at the endpapers" : "closed"}`}>
            <i className={s.back} />
            <i className={s.foot} />
            <i className={s.fore} />
            <i className={s.flyleaf} />
            <div className={s.cover}>
              <div className={s.front}>
                <span className={s.titleLabel} style={{ "--units": longest(book.title) } as CSSProperties}><b>{book.title || "\u00a0"}</b></span>
              </div>
              <div className={s.pastedown}>
                <span className={s.plateLabel} style={{ "--units": longest(book.owner) } as CSSProperties}>Ex libris<b>{book.owner || "\u00a0"}</b></span>
              </div>
            </div>
          </div>
        </div>

        <form className={s.binder} onSubmit={(event) => { event.preventDefault(); if (!untitled) add(); }}>
          <h2 id="bindery-title">{zh ? "拿它装一本书" : "Bind a book in it"}</h2>
          <label>
            <span>{zh ? "书名" : "Title"}</span>
            <input value={book.title} maxLength={18} autoComplete="off" spellCheck={false} aria-invalid={untitled} onFocus={() => setOpen(false)} onChange={(event) => setBook({ title: event.target.value })} />
          </label>
          <label>
            <span>{zh ? "藏书票上的名字" : "Name on the bookplate"}</span>
            <input value={book.owner} maxLength={18} autoComplete="off" spellCheck={false} onFocus={() => setOpen(true)} onChange={(event) => setBook({ owner: event.target.value })} />
          </label>
          <div role="radiogroup" aria-labelledby="binding-title" className={s.tabs}>
            <span id="binding-title">{zh ? "装法" : "Binding"}</span>
            {BINDINGS.map((item) => (
              <label key={item.id}><input type="radio" name="binding" checked={book.binding.id === item.id} onChange={() => { setOpen(false); setBook({ binding: item }); }} /><b>{item[lang]}</b></label>
            ))}
          </div>
          <div role="radiogroup" aria-labelledby="leather-title" className={s.leathers} aria-disabled={book.binding.id === "paper" || undefined}>
            <span id="leather-title">{zh ? "皮色" : "Leather"}<em>{book.binding.id === "paper" ? (zh ? "全纸面不用皮" : "None on paper boards") : book.leather[lang]}</em></span>
            {LEATHERS.map((item) => (
              <label key={item.id}><input type="radio" name="leather" disabled={book.binding.id === "paper"} checked={book.leather.id === item.id} onChange={() => setBook({ leather: item })} /><i style={{ backgroundColor: item.colour }} aria-hidden="true" /><span className="sr-only">{item[lang]}</span></label>
            ))}
          </div>
          <div role="radiogroup" aria-labelledby="edge-title" className={s.tabs}>
            <span id="edge-title">{zh ? "书口" : "Page edges"}</span>
            {EDGES.map((item) => (
              <label key={item.id}><input type="radio" name="edge" checked={book.edge.id === item.id} onChange={() => { setOpen(false); setBook({ edge: item }); }} /><b>{item[lang]}</b></label>
            ))}
          </div>
          <div className={s.act}>
            <output aria-live="polite">£{bookPrice(book)}</output>
            <button type="button" className={s.quiet} aria-pressed={open} onClick={() => setOpen(!open)}>{open ? (zh ? "合上" : "Close it") : (zh ? "翻开看环衬" : "Open it")}</button>
            <button type="submit" className={s.primary} aria-disabled={untitled}>{untitled ? (zh ? "先写书名" : "Add a title first") : added ? (zh ? "已在订单里" : "In your order") : (zh ? "加进订单" : "Add to order")}</button>
          </div>
        </form>
      </div>
    </section>
  );
}

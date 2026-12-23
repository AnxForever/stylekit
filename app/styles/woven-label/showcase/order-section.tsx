import { useState, type CSSProperties } from "react";
import type { Colourway } from "./colourways";
import { FOLDS, QUANTITIES, rollRadius, tapeLength, type Fold } from "./order";
import s from "./showcase.module.css";

const PROFILE: Record<Fold["id"], string> = {
  cut: "M4 14H60",
  ends: "M4 14H60M4 14q-4 5 0 6h9M60 14q4 5 0 6h-9",
  loop: "M8 10H60M8 10q-7 4 0 9H60",
};

export function OrderSection({ zh, name, colourway, facts, problem }: {
  zh: boolean;
  name: string;
  colourway: Colourway;
  facts: { label: string; value: string }[];
  problem: { text: string; href: string } | null;
}) {
  const [fold, setFold] = useState<Fold>(FOLDS[1]);
  const [quantity, setQuantity] = useState<number>(1000);
  const [booked, setBooked] = useState("");
  const language = zh ? "zh" : "en";
  const metres = tapeLength(quantity, fold);
  const radius = rollRadius(metres);
  const [, ground, word, gold] = colourway.yarns;
  const count = quantity.toLocaleString("en-US");
  const rows = [
    ...facts,
    { label: zh ? "折法" : "Fold", value: fold[language] },
    { label: zh ? "数量" : "Quantity", value: zh ? `${count} 枚` : `${count} labels` },
    { label: zh ? "织带" : "Tape", value: zh ? `${metres} 米` : `${metres} m` },
  ];
  // A booking stands for exactly what was on the sheet. Any change needs booking again.
  const sheet = rows.map(({ value }) => value).join("|");
  const done = booked === sheet && !problem;

  return (
    <section id="order" className={s.order} aria-labelledby="order-title">
      <h2 id="order-title">{zh ? "下单" : "Order the run"}</h2>
      <div className={s.ribbon} aria-hidden="true" style={{ "--ground": ground, "--word": word, "--gold": gold, "--r": radius } as CSSProperties}>
        <span className={s.run}>{Array.from({ length: 12 }, (_, i) => <b key={i}>{name}<i>◆</i></b>)}</span>
        <span className={s.roll}><i /></span>
      </div>
      <div className={s.inner}>
        <div className={s.orderForm}>
          <fieldset>
            <legend>{zh ? "数量" : "Quantity"}</legend>
            <div className={s.quantities}>
              {QUANTITIES.map((item) => (
                <label key={item}><input type="radio" name="quantity" checked={quantity === item} onChange={() => setQuantity(item)} /><i>{item.toLocaleString("en-US")}</i></label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>{zh ? "折法" : "Fold"}</legend>
            <div className={s.folds}>
              {FOLDS.map((item) => (
                <label key={item.id}>
                  <input type="radio" name="fold" checked={fold.id === item.id} onChange={() => setFold(item)} />
                  <i><svg viewBox="0 0 64 26" aria-hidden="true"><path d={PROFILE[item.id]} /></svg>{item[language]}</i>
                </label>
              ))}
            </div>
            <p>{fold.note[language]}</p>
          </fieldset>
        </div>

        <div className={s.sheet}>
          <h3>{zh ? "打样汇总" : "Sample sheet"}</h3>
          <dl>{rows.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          {done && <span className={s.patch} aria-hidden="true" />}
          <p aria-live="polite" data-problem={problem ? true : undefined}>
            {problem ? <a href={problem.href}>{problem.text}</a>
              : done ? (zh ? "记好了。这是演示页，不会真的下单。" : "Booked. This is a demo, so nothing has been ordered.")
              : (zh ? "核对一遍，没问题就记进打样簿。" : "Check it through, then enter it in the sample book.")}
          </p>
          <button type="button" className={s.primary} aria-disabled={Boolean(problem) || done} onClick={() => { if (!problem) setBooked(sheet); }}>
            {done ? (zh ? "已记入打样簿" : "In the sample book") : (zh ? "记入打样簿" : "Enter in the sample book")}
          </button>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { still } from "./bath";
import { Stepper } from "./goods-section";
import { bill, FREE_FROM, WRAP, type Good, type Order } from "./order";
import s from "./showcase.module.css";

type Props = { zh: boolean; order: Order; set(change: Partial<Order>): void; setGood(id: Good, count: number): void };
type Stage = "open" | "sending" | "taken";

export function CounterSection({ zh, order: open, set, setGood }: Props) {
  // An order that has gone in is settled. Whatever is picked up afterwards belongs to the next one.
  const [sent, setSent] = useState<Order | null>(null);
  const order = sent ?? open;
  const [name, setName] = useState("");
  const [tried, setTried] = useState(false);
  const [stage, setStage] = useState<Stage>("open");
  const { lines, postage, untilFree, total } = bill(order);
  const nameless = tried && !name.trim(), empty = !lines.length;

  useEffect(() => {
    if (stage !== "sending") return;
    const done = setTimeout(() => setStage("taken"), still() ? 0 : 1800);
    return () => clearTimeout(done);
  }, [stage]);

  const problem = empty ? (zh ? "订单还是空的，先从上面挑一件。" : "Nothing on the order yet. Pick something above.") : nameless ? (zh ? "写上名字，好知道给谁。" : "Add a name so we know whose it is.") : null;

  return (
    <section id="counter" className={s.counter} aria-labelledby="counter-title">
      <div className={s.inner}>
        <form className={s.invoice} noValidate onSubmit={(event) => {
          event.preventDefault();
          setTried(true);
          if (empty || !name.trim() || stage !== "open") return;
          setSent(order);
          setStage("sending");
          set({ book: null, goods: {} });
        }}>
          <h2 id="counter-title">{zh ? "订单" : "Your order"}</h2>
          <fieldset disabled={stage !== "open"}>
            <legend className="sr-only">{zh ? "订单内容" : "Order details"}</legend>
            {empty ? <p className={s.empty}>{zh ? "还没有东西。" : "Nothing here yet."}</p> : (
              <ul className={s.lines}>
                {lines.map((line) => (
                  <li key={line.id}>
                    <span>{line[zh ? "zh" : "en"]}</span>
                    {line.id === "book"
                      ? <button type="button" className={s.quiet} onClick={() => set({ book: null })}>{zh ? "去掉" : "Remove"}</button>
                      : <Stepper zh={zh} label={line[zh ? "zh" : "en"]} count={line.count} set={(count) => setGood(line.id as Good, count)} />}
                    <b>£{line.amount}</b>
                  </li>
                ))}
              </ul>
            )}
            <div className={s.handover}>
              <div role="radiogroup" aria-labelledby="post-title" className={s.tabs}>
                <span id="post-title">{zh ? "怎么拿" : "Delivery"}</span>
                {[false, true].map((post) => (
                  <label key={String(post)}><input type="radio" name="post" checked={order.post === post} onChange={() => set({ post })} /><b>{post ? (zh ? "寄给我" : "Post it") : (zh ? "到店取" : "Collect")}</b></label>
                ))}
              </div>
              <label>
                <span>{zh ? "名字" : "Name"}</span>
                <input value={name} maxLength={40} autoComplete="name" aria-invalid={nameless && !empty} aria-describedby="order-note" onChange={(event) => setName(event.target.value)} />
              </label>
            </div>
            <label className={s.tick}>
              <input type="checkbox" checked={order.wrap} onChange={(event) => set({ wrap: event.target.checked })} />
              <i aria-hidden="true" />
              {zh ? `用这张纸包好，加 £${WRAP}` : `Wrap it in the same paper, £${WRAP}`}
            </label>
          </fieldset>
          <p id="order-note" aria-live="polite" data-problem={tried && problem ? true : undefined}>
            {stage === "taken" ? (zh ? `收到了，${name.trim()}。纸干透就开工，大约十天。` : `Thank you, ${name.trim()}. We start once the paper is dry, about ten days.`)
              : stage === "sending" ? (zh ? "正在记下来…" : "Writing it down…")
              : (tried && problem) || (!order.post || empty ? (zh ? "到店取不收运费。" : "Collecting from the shop is free.")
              : postage ? (zh ? `运费 £${postage}。再加 £${untilFree} 就免运费。` : `Postage is £${postage}. Spend £${untilFree} more and it is free.`)
              : (zh ? `满 £${FREE_FROM}，免运费。` : `Free postage from £${FREE_FROM}.`))}
          </p>
          {stage !== "open" && <span className={s.combed} role="progressbar" aria-label={zh ? "提交进度" : "Sending the order"} aria-valuetext={stage === "taken" ? (zh ? "完成" : "Done") : (zh ? "进行中" : "In progress")} />}
          <div className={s.act}>
            <output aria-live="polite">£{total}</output>
            {stage === "taken"
              ? <button type="button" className={s.primary} onClick={() => { setStage("open"); setTried(false); setSent(null); }}>{zh ? "再开一单" : "Start another"}</button>
              : <button type="submit" className={s.primary} aria-disabled={stage === "sending"}>{zh ? "下单" : "Place the order"}</button>}
          </div>
        </form>
        <div className={s.parcel} data-wrapped={order.wrap || undefined} data-empty={empty || undefined} aria-hidden="true"><i /><i /><b>{name.trim() || "Oxgall"}</b></div>
      </div>
    </section>
  );
}

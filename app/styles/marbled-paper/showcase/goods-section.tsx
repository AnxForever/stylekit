import { GOODS, MOST, type Good } from "./order";
import s from "./showcase.module.css";

const OBJECTS: Record<Good, React.ReactNode> = {
  envelopes: <span className={s.envelope}><i /><i /><i /></span>,
  notebook: <span className={s.notebook}><i /></span>,
  box: <span className={s.giftBox}><i /><i /><i /></span>,
  bookmarks: <span className={s.bookmarks}><i /><i /><i /></span>,
  roll: <span className={s.roll}><i /><i /></span>,
};

type Props = { zh: boolean; goods: Partial<Record<Good, number>>; set(id: Good, count: number): void };

export function Stepper({ label, count, set, zh, least = 0 }: { label: string; count: number; set(count: number): void; zh: boolean; least?: number }) {
  return (
    <div className={s.stepper} role="group" aria-label={label}>
      <button type="button" aria-label={zh ? "减一件" : "One fewer"} disabled={count <= least} onClick={() => set(count - 1)}>−</button>
      <output aria-live="polite">{count}</output>
      <button type="button" aria-label={zh ? "加一件" : "One more"} disabled={count >= MOST} onClick={() => set(count + 1)}>+</button>
    </div>
  );
}

export function GoodsSection({ zh, goods, set }: Props) {
  const lang = zh ? "zh" : "en";
  return (
    <section id="shelf" className={s.shelf} aria-labelledby="shelf-title">
      <div className={s.inner}>
        <h2 id="shelf-title">{zh ? "同一张纸，还能做这些" : "Cut from the same sheet"}</h2>
        <ul>
          {GOODS.map((item) => (
            <li key={item.id}>
              <div aria-hidden="true">{OBJECTS[item.id]}</div>
              <h3>{item[lang]}</h3>
              <p>£{item.price}</p>
              <Stepper zh={zh} label={item[lang]} count={goods[item.id] ?? 0} set={(count) => set(item.id, count)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

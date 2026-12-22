import { useState } from "react";
import { CASES, type Painted } from "./consignment";
import { balance, COLUMNS, isCovered, plan, refuse, type Freight, type Load, type Refusal } from "./stowage";
import { Mark } from "./mark";
import s from "./showcase.module.css";

const REFUSALS: Record<Refusal, { zh: string; en: string }> = {
  taken: { zh: "这个位置已经有箱子了。", en: "That place is taken." },
  floating: { zh: "下面还是空的，先放底层。", en: "Nothing underneath yet. Fill the floor first." },
  "fragile-below": { zh: "下面是易碎箱，上面不能压货。", en: "The case below is fragile. Nothing goes on top." },
  "heavier-above": { zh: "比下面的箱子重，要放底层。", en: "Heavier than the case below. It belongs on the floor." },
  "floor-only": { zh: "这箱要用吊链搬，只能放底层。", en: "This case is moved by chain, so it stays on the floor." },
};

export function Container({ zh, consignee, painted, load, setLoad }: {
  zh: boolean;
  consignee: string;
  painted: Record<number, Painted>;
  load: Load;
  setLoad: (load: Load) => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const [notice, setNotice] = useState<{ text: string; marked: number } | null>(null);
  const freight: Freight[] = Object.entries(painted).map(([number, { gross, handling }]) => ({ number: Number(number), gross, handling }));
  const waiting = freight.filter(({ number }) => !load.includes(number));
  const held = waiting.find(({ number }) => number === picked) ?? null;
  const unmarked = CASES.length - freight.length;
  const weight = balance(load, freight);
  const total = weight.front + weight.doors;
  // A notice is about the cases on hand. Marking another one makes it out of date.
  const message = notice?.marked === freight.length ? notice.text : null;
  const setMessage = (text: string | null) => setNotice(text === null ? null : { text, marked: freight.length });
  const caseName = (number: number) => (zh ? `第 ${number} 箱` : `case ${number}`);

  const status = message ?? (held
    ? (zh ? `拿着第 ${held.number} 箱，${held.gross} 公斤。点一个空位放下。` : `Holding case ${held.number}, ${held.gross} kg. Choose an empty place.`)
    : !freight.length
      ? (zh ? "还没有喷好的箱子。先去工位喷第一箱。" : "Nothing is marked yet. Start with the first case on the bench.")
    : waiting.length
      ? (zh ? "先点一只等着装的箱子，再点柜里的空位。" : "Pick a waiting case, then choose a place in the container.")
      : unmarked
        ? (zh ? `喷好的都装了，还有 ${unmarked} 箱没喷唛头。` : `Every marked case is in. ${unmarked} still need their marks.`)
        : (zh ? `${CASES.length} 箱全部装好，共 ${total} 公斤，前后相差 ${Math.abs(weight.front - weight.doors)} 公斤。可以关门了。` : `All ${CASES.length} cases are in: ${total} kg, with ${Math.abs(weight.front - weight.doors)} kg between the two halves. Close the doors.`));

  const press = (place: number) => {
    const number = load[place];
    if (number !== null) {
      if (isCovered(load, place)) return setMessage(zh ? "上面还压着一箱，先搬上面的。" : "There is a case on top. Move that one first.");
      setLoad(load.map((other, i) => (i === place ? null : other)));
      setPicked(number);
      return setMessage(null);
    }
    if (!held) return setMessage(zh ? "先从下面选一只箱子。" : "Pick a waiting case first.");
    const refusal = refuse(load, freight, held, place);
    if (refusal) return setMessage(REFUSALS[refusal][zh ? "zh" : "en"]);
    setLoad(load.map((other, i) => (i === place ? held.number : other)));
    setPicked(null);
    setMessage(null);
  };

  const stow = () => {
    const next = plan(freight);
    const left = freight.length - next.filter((number) => number !== null).length;
    setLoad(next);
    setPicked(null);
    setMessage(left ? (zh ? `按规矩只能装下这些，剩 ${left} 箱要等下一柜。` : `That is all the rules allow. ${left} must wait for the next container.`) : null);
  };

  // Upper row first in the document, as it is on screen.
  const places = [...load.keys()].sort((a, b) => Math.floor(b / COLUMNS) - Math.floor(a / COLUMNS) || a - b);

  return (
    <section id="load" className={s.loading} aria-labelledby="load-title">
      <div className={s.loadHead}>
        <h2 id="load-title" className={s.floor}>{zh ? "装柜" : "Load the container"}</h2>
        <ul>
          <li>{zh ? "重的在下，轻的在上。" : "Heavy below, light above."}</li>
          <li>{zh ? "易碎箱上面不压货。" : "Nothing on top of a fragile case."}</li>
          <li>{zh ? "前后两半尽量一样重。" : "Keep the two halves close in weight."}</li>
        </ul>
      </div>

      <div className={s.container}>
        <div className={s.roof} aria-hidden="true"><span>{consignee}</span><span>20 FT</span></div>
        <div className={s.hold}>
          {places.map((place) => {
            const number = load[place];
            const item = freight.find((other) => other.number === number);
            const where = zh
              ? `${place < COLUMNS ? "底层" : "上层"}第 ${(place % COLUMNS) + 1} 格`
              : `${place < COLUMNS ? "Floor" : "Upper"} place ${(place % COLUMNS) + 1}`;
            return (
              <button
                key={place}
                type="button"
                className={item ? s.stowed : s.place}
                data-open={!item && held && !refuse(load, freight, held, place) ? true : undefined}
                aria-label={item ? `${where}${zh ? "，" : ", "}${caseName(item.number)}` : `${where}${zh ? "，空" : ", empty"}`}
                onClick={() => press(place)}
              >
                {item && (
                  <span key={item.number} aria-hidden="true">
                    <small>{consignee}</small>
                    <b>{item.number}</b>
                    <i>{item.handling.map((key) => <Mark key={key} name={key} />)}</i>
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <div className={s.deck}>
          <span>{zh ? "前半" : "Front"}<b>{weight.front} KG</b></span>
          <span>{zh ? "柜门侧" : "Doors"}<b>{weight.doors} KG</b></span>
        </div>
      </div>

      <div className={s.dock}>
        <div className={s.waiting} role="group" aria-label={zh ? "等着装柜的箱子" : "Cases waiting to load"}>
          {waiting.map((item) => (
            <button key={item.number} type="button" aria-pressed={picked === item.number} onClick={() => { setPicked(picked === item.number ? null : item.number); setMessage(null); }}>
              <b>{item.number}</b><span>{item.gross} KG</span><i>{item.handling.map((key) => <Mark key={key} name={key} />)}</i>
              <span className="sr-only">{caseName(item.number)}</span>
            </button>
          ))}
          {!waiting.length && <p>{zh ? "没有等着装的箱子" : "No cases waiting"}</p>}
        </div>
        <p className={s.dockStatus} aria-live="polite">{status}</p>
        <div className={s.dockActions}>
          {unmarked > 0 && !waiting.length && <a className={s.outline} href="#bench">{zh ? "回去喷下一箱" : "Mark the next case"}</a>}
          <button type="button" className={s.primary} disabled={!freight.length} onClick={stow}>{zh ? "按规矩码好" : "Stow by the rules"}</button>
        </div>
      </div>
    </section>
  );
}

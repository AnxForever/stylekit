import type { HandlingMark } from "./handling-marks";

export type Freight = { number: number; gross: number; handling: readonly HandlingMark[] };
/** Eight places, four across. The first four are on the floor, the next four on top of them. */
export type Load = readonly (number | null)[];
export type Refusal = "taken" | "floating" | "fragile-below" | "heavier-above" | "floor-only";

export const COLUMNS = 4;
export const EMPTY: Load = Array<null>(COLUMNS * 2).fill(null);
const isUpper = (place: number) => place >= COLUMNS;

const find = (freight: readonly Freight[], number: number | null) => freight.find((item) => item.number === number);

/** Why a case cannot stand in a place, or null when it can. */
export function refuse(load: Load, freight: readonly Freight[], item: Freight, place: number): Refusal | null {
  if (load[place] !== null) return "taken";
  if (!isUpper(place)) return null;
  const below = find(freight, load[place - COLUMNS]);
  if (!below) return "floating";
  if (item.handling.includes("sling")) return "floor-only";
  if (below.handling.includes("fragile")) return "fragile-below";
  return item.gross > below.gross ? "heavier-above" : null;
}

export const isCovered = (load: Load, place: number) => !isUpper(place) && load[place + COLUMNS] !== null;

/** Weight in the front half and in the half by the doors. */
export function balance(load: Load, freight: readonly Freight[]) {
  const weight = { front: 0, doors: 0 };
  load.forEach((number, place) => {
    weight[place % COLUMNS < COLUMNS / 2 ? "front" : "doors"] += find(freight, number)?.gross ?? 0;
  });
  return weight;
}

/** Load as many cases as the rules allow, then even out the two halves. */
export function plan(freight: readonly Freight[]): Load {
  // Whatever can end up underneath goes first: heaviest, then floor-only cases, with fragile ones last.
  const rank = ({ handling }: Freight) => (handling.includes("fragile") ? 2 : handling.includes("sling") ? 0 : 1);
  const queue = [...freight].sort((a, b) => b.gross - a.gross || rank(a) - rank(b));
  let best = { load: EMPTY, count: -1, gap: Infinity };
  const place = (index: number, load: Load, count: number) => {
    if (count + queue.length - index < best.count) return;
    if (index === queue.length) {
      const { front, doors } = balance(load, freight);
      const gap = Math.abs(front - doors);
      if (count > best.count || gap < best.gap) best = { load, count, gap };
      return;
    }
    const item = queue[index];
    for (let at = 0; at < load.length; at++) {
      if (refuse(load, freight, item, at)) continue;
      place(index + 1, load.map((other, i) => (i === at ? item.number : other)), count + 1);
    }
    place(index + 1, load, count);
  };
  place(0, EMPTY, 0);
  return best.load;
}

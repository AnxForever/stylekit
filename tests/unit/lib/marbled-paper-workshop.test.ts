import { describe, expect, it } from "vitest";
import { random, Tank, type Blob, type Rgb } from "@/app/styles/marbled-paper/showcase/marbling";
import { BINDINGS, bill, BOOK, bookPrice, EDGES, type Order } from "@/app/styles/marbled-paper/showcase/order";
import { begin, finish, PALETTES, PATTERNS, Study } from "@/app/styles/marbled-paper/showcase/patterns";
import { hang, ROOM, STOCK } from "@/app/styles/marbled-paper/showcase/sheets";

const RED: Rgb = [200, 40, 40];
const area = ({ p, n }: Blob) => {
  let sum = 0;
  for (let i = 0; i < n; i++) { const j = ((i + 1) % n) * 2; sum += p[i * 2] * p[j + 1] - p[j] * p[i * 2 + 1]; }
  return Math.abs(sum) / 2;
};
const bath = () => new Tank(300, 200, 0.5, random("bath"), 200);
const outline = (tank: Tank) => tank.blobs.map(({ p, fill, rim }) => [fill, rim, ...p]);

describe("Marbled Paper workshop", () => {
  it("keeps the area of paint that is pushed or raked", () => {
    const tank = bath();
    const first = tank.drop(150, 100, 20, RED);
    const before = area(first);
    tank.drop(182, 100, 25, RED);
    tank.rake(Math.PI / 2, 40, 0, 30, 6);
    tank.sway(0, 90, 12);
    expect(area(first) / before).toBeCloseTo(1, 1);
    expect(first.n).toBeGreaterThan(50);
  });

  it("grows a held drop to the same place as one that falls at full size", () => {
    const held = bath(), whole = bath();
    for (const tank of [held, whole]) tank.drop(120, 100, 18, RED);
    held.swell(held.drop(150, 100, 5, RED), 20);
    whole.drop(150, 100, 20, RED);
    expect(area(held.blobs[0])).toBeCloseTo(area(whole.blobs[0]), -1);
    expect(held.blobs[0].box[0]).toBeCloseTo(whole.blobs[0].box[0], 0);
  });

  it("ends on the same sheet whether or not the making is shown", () => {
    const args = [120, 90, 1.5, PATTERNS.find(({ id }) => id === "bouquet")!, PALETTES[0], "same"] as const;
    const { tank, making } = begin(...args, true);
    while (!making.next().done);
    expect(outline(tank)).toEqual(outline(finish(...args)));
  });

  it("winds a pattern back and forth without leaving a trace", () => {
    const study = new Study(120, 90, 1.5, PATTERNS.find(({ id }) => id === "nonpareil")!, PALETTES[1], "study");
    const early = outline(study.seek(0.5));
    const late = outline(study.seek(3.4));
    expect(late).not.toEqual(early);
    study.seek(4);
    expect(outline(study.seek(3.4))).toEqual(late);
    expect(outline(study.seek(0.5))).toEqual(early);
    expect(study.seek(0).blobs).toEqual([]);
  });

  it("adds up an order", () => {
    const book = { ...BOOK, title: "Notes", owner: "", binding: BINDINGS[2], edge: EDGES[2] };
    const order: Order = { book: null, goods: { envelopes: 2 }, post: true, wrap: true };
    expect(bill(order)).toMatchObject({ postage: 5, untilFree: 52, total: 36 });
    expect(bill({ ...order, post: false, wrap: false }).total).toBe(28);
    expect(bookPrice(book)).toBe(66);
    expect(bill({ ...order, book })).toMatchObject({ postage: 0, untilFree: 0, total: 97 });
    expect(bill({ ...order, book: { ...book, title: " " } }).lines[0].en).toContain("Untitled");
    expect(bill({ ...order, goods: {} })).toMatchObject({ lines: [], total: 0 });
  });

  it("hangs new sheets first and takes the oldest down", () => {
    const line = [1, 2, 3].reduce((now, i) => hang(now, { ...STOCK[0], id: `print ${i}` }), STOCK);
    expect(line).toHaveLength(ROOM);
    expect(line[0].id).toBe("print 3");
    expect(line).not.toContain(STOCK[3]);
  });
});

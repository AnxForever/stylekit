import { random, SIZE, Tank, type Blob, type Random, type Rgb } from "./marbling";

export const PIGMENTS = {
  ivory: { rgb: [236, 228, 207], en: "Ivory", zh: "牙白" },
  ochre: { rgb: [207, 156, 70], en: "Ochre", zh: "赭黄" },
  sienna: { rgb: [160, 78, 46], en: "Sienna", zh: "赭石" },
  madder: { rgb: [166, 52, 55], en: "Madder", zh: "茜红" },
  rose: { rgb: [212, 146, 138], en: "Rose", zh: "藕粉" },
  indigo: { rgb: [37, 56, 94], en: "Indigo", zh: "靛青" },
  prussian: { rgb: [27, 76, 110], en: "Prussian blue", zh: "普蓝" },
  slate: { rgb: [98, 120, 136], en: "Slate", zh: "石板灰" },
  olive: { rgb: [104, 116, 70], en: "Olive", zh: "橄榄绿" },
  teal: { rgb: [40, 102, 98], en: "Teal", zh: "孔雀绿" },
  black: { rgb: [38, 35, 34], en: "Lamp black", zh: "灯黑" },
} as const satisfies Record<string, { rgb: Rgb; en: string; zh: string }>;
export type Pigment = keyof typeof PIGMENTS;

/** Five jars on the bench. The first four go into the bath, in this order. */
export type Palette = { id: string; en: string; zh: string; jars: [Pigment, Pigment, Pigment, Pigment, Pigment] };
export const PALETTES: Palette[] = [
  { id: "library", en: "Library", zh: "藏书", jars: ["ivory", "ochre", "madder", "indigo", "olive"] },
  { id: "harbour", en: "Harbour", zh: "海港", jars: ["ochre", "ivory", "slate", "prussian", "madder"] },
  { id: "orchard", en: "Orchard", zh: "果园", jars: ["olive", "ivory", "rose", "sienna", "ochre"] },
  { id: "lagoon", en: "Lagoon", zh: "潟湖", jars: ["ochre", "black", "ivory", "teal", "rose"] },
];

type Drop = [x: number, y: number, r: number, colour: Rgb];
type Words = { en: string; zh: string };
/** Paint is dropped, or the whole bath is worked once. `part` runs from 0 to 1 as the hand moves. */
export type Step = Words & ({ drops(tank: Tank, pick: Random, colours: Rgb[]): Drop[] } | { stroke(tank: Tank, part: number): void });
export type Pattern = Words & { id: string; note: Words; steps: Step[] };

const DOWN = Math.PI / 2;

function scatter({ w, h }: Tank, pick: Random, colours: Rgb[], size: number, cover: number): Drop[] {
  const unit = Math.sqrt(w * h);
  return colours.flatMap((colour, i) => {
    const r = unit * size * (1 - (0.35 * i) / (colours.length - 1));
    return Array.from({ length: Math.round((cover * w * h * 1.67) / (Math.PI * r * r)) }, (): Drop => [w * (pick() * 1.1 - 0.05), h * (pick() * 1.1 - 0.05), r * (0.5 + pick() * 0.75), colour]);
  });
}

const sprinkle: Step = { en: "Sprinkle the paints", zh: "洒颜料", drops: (tank, pick, colours) => scatter(tank, pick, colours, 0.075, 0.3) };
const down: Step = { en: "Rake down", zh: "往下耙", stroke: (tank, part) => tank.rake(DOWN, tank.w / 11, 0, tank.h * 0.32 * part, tank.w / 50) };
const up: Step = { en: "Rake back up", zh: "错开往上耙", stroke: (tank, part) => tank.rake(-DOWN, tank.w / 11, tank.w / 22, tank.h * 0.32 * part, tank.w / 50) };
const fine: Step = { en: "Draw a fine comb across", zh: "细梳横着拉", stroke: (tank, part) => tank.rake(0, tank.h / 46, 0, tank.w * 0.05 * part, tank.h / 153) };

export const PATTERNS: Pattern[] = [
  {
    id: "stone", en: "Stone", zh: "石纹",
    note: { en: "No comb at all. Each drop squeezes the ones before it into veins.", zh: "完全不梳。后滴的把先滴的挤成细脉。" },
    steps: [
      { en: "Sprinkle the vein colours", zh: "洒脉纹的颜色", drops: (tank, pick, colours) => scatter(tank, pick, colours.slice(0, -1), 0.09, 0.6) },
      {
        en: "Drop the stones", zh: "滴石子",
        drops({ w, h }, pick, colours) {
          const gap = Math.sqrt(w * h) * 0.085, stones: Drop[] = [];
          for (let y = -gap / 2, row = 0; y < h + gap; y += gap * 0.87, row++) {
            for (let x = row % 2 ? 0 : -gap / 2; x < w + gap; x += gap) stones.push([x + (pick() - 0.5) * gap / 2, y + (pick() - 0.5) * gap / 2, gap * (0.46 + pick() * 0.08), colours[colours.length - 1]]);
          }
          return stones.map((stone) => ({ stone, order: pick() })).sort((a, b) => a.order - b.order).map(({ stone }) => stone);
        },
      },
      { en: "Spatter", zh: "弹一层小点", drops: ({ w, h }, pick, colours) => Array.from({ length: 40 }, (): Drop => [pick() * w, pick() * h, Math.sqrt(w * h) * (0.003 + pick() * 0.008), colours[0]]) },
    ],
  },
  {
    id: "suminagashi", en: "Suminagashi", zh: "墨流",
    note: { en: "The older Japanese way: rings of ink on plain water, moved by breath.", zh: "更早的日本做法：清水上一圈圈点墨，用气吹动。" },
    steps: [
      {
        en: "Touch in the rings", zh: "一圈圈点墨",
        drops({ w, h }, _pick, colours) {
          const unit = Math.sqrt(w * h), centres = [[0.24, 0.36], [0.62, 0.62], [0.9, 0.2]];
          return Array.from({ length: 78 }, (_, i): Drop => {
            const [x, y] = centres[i % 3], ring = Math.floor(i / 3);
            return [x * w, y * h, unit * 0.075, ring % 2 ? SIZE : colours[ring % 8 === 4 ? 2 : 3]];
          });
        },
      },
      {
        en: "Blow across the water", zh: "对着水面吹",
        stroke(tank, part) {
          const { w, h } = tank;
          tank.sway(0.4, h * 0.9, w * 0.05 * part);
          tank.sway(1.9, w * 0.5, h * 0.07 * part);
          tank.sway(2.7, h * 0.42, w * 0.018 * part);
        },
      },
    ],
  },
  { id: "gelgit", en: "Gel-git", zh: "来回纹", note: { en: "Turkish for “come and go”, which is all the rake does.", zh: "土耳其语里是“来来去去”，耙子就只来回走一趟。" }, steps: [sprinkle, down, up] },
  { id: "nonpareil", en: "Nonpareil", zh: "细梳纹", note: { en: "Gel-git, then one pull of a fine comb. A favourite endpaper of the 1800s.", zh: "来回纹上再拉一遍细梳，十九世纪常见的环衬。" }, steps: [sprinkle, down, up, fine] },
  {
    id: "arches", en: "Arches", zh: "拱纹", note: { en: "Nonpareil, drawn back by a rake with wide teeth.", zh: "细梳纹上再用宽齿耙子拉回去。" },
    steps: [sprinkle, down, up, fine, { en: "Pull a wide rake back", zh: "宽耙往回拉", stroke: (tank, part) => tank.rake(-DOWN, tank.w / 8, tank.w / 16, tank.h * 0.2 * part, tank.w / 42) }],
  },
  {
    id: "bouquet", en: "Bouquet", zh: "花束纹", note: { en: "The last rake sways from side to side as it comes down.", zh: "最后一耙边往下走边左右摆。" },
    steps: [sprinkle, down, up, fine, {
      en: "Sway a wide rake down", zh: "宽耙摆着往下走",
      stroke(tank, part) {
        const gap = tank.w / 7;
        tank.sway(0, tank.h / 3.2, gap * 0.28);
        tank.rake(DOWN, gap, gap / 4, tank.h * 0.12 * part, gap * 0.12);
        tank.sway(0, tank.h / 3.2, gap * -0.28);
      },
    }],
  },
  {
    id: "peacock", en: "Peacock", zh: "孔雀纹", note: { en: "Two staggered rows of teeth weave past each other and leave rows of eyes.", zh: "两排错开的齿交替摆动，留下一排排眼纹。" },
    steps: [sprinkle, down, up, fine, {
      en: "Weave a double rake", zh: "双排耙交错走",
      stroke(tank, part) {
        const gap = tank.w / 9, length = gap * 1.1;
        for (const side of [1, -1]) {
          tank.sway(0, length, side * gap * 0.25);
          tank.rake(DOWN, gap, side > 0 ? 0 : gap / 2, tank.h * 0.07 * part, gap * 0.07);
          tank.sway(0, length, side * gap * -0.25);
        }
      },
    }],
  },
  {
    id: "snail", en: "French curl", zh: "法国卷", note: { en: "Pegs on a board, set down together and turned once.", zh: "一板木钉同时落进水里，一起转一圈。" },
    steps: [sprinkle, down, up, fine, {
      en: "Turn the pegs", zh: "转木钉",
      stroke(tank, part) {
        const gap = tank.w / 6;
        for (let y = gap * 0.45, row = 0; y < tank.h + gap / 2; y += gap * 0.84, row++) {
          for (let x = row % 2 ? 0 : gap / 2; x < tank.w + gap / 2; x += gap) tank.curl(x, y, gap * 0.56, 6 * part);
        }
      },
    }],
  },
];
/** What a sheet was made from. */
export type Paint = { pattern: Pattern; palette: Palette };
export const patternOf = (id: string) => PATTERNS.find((pattern) => pattern.id === id)!;
export const paletteOf = (id: string) => PALETTES.find((palette) => palette.id === id)!;

const FRAMES = 17;
/** How far a stroke has gone after `frame` frames. It starts and stops gently. */
const eased = (t: number) => t * t * (3 - 2 * t);

export type Making = Generator<number, void>;
/** One yield is one small movement, worth the share of a frame it takes. `live` shows every movement of a stroke. */
function* work(tank: Tank, pattern: Pattern, colours: Rgb[], pick: Random, live: boolean): Making {
  for (const step of pattern.steps) {
    if ("drops" in step) {
      for (const [i, drop] of step.drops(tank, pick, colours).entries()) {
        tank.drop(...drop);
        if (i % 16 === 15) tank.prune();
        yield 0.35;
      }
      continue;
    }
    // Every frame starts again from the bath as it was, so no error builds up on the way.
    const held = tank.hold();
    for (let frame = live ? 1 : FRAMES; frame <= FRAMES; frame++) {
      tank.restore(held);
      step.stroke(tank, eased(frame / FRAMES));
      yield 1;
    }
  }
}

const inks = (palette: Palette) => palette.jars.slice(0, 4).map((jar) => PIGMENTS[jar].rgb as Rgb);
const fill = (w: number, h: number, step: number, pattern: Pattern, seed: string) => {
  const pick = random(seed);
  // Combs pull paint back in from outside the bath, so it has to stay fine out there too.
  return { pick, tank: new Tank(w, h, step, pick, Math.max(w, h) * (pattern.id === "stone" ? 0.05 : 0.4)) };
};

/** A fresh bath and the hand that will work it. */
export function begin(w: number, h: number, step: number, pattern: Pattern, palette: Palette, seed: string, live = false): { tank: Tank; making: Making } {
  const { tank, pick } = fill(w, h, step, pattern, seed);
  return { tank, making: work(tank, pattern, inks(palette), pick, live) };
}

/** The finished bath, all at once. */
export function finish(...args: Parameters<typeof begin>): Tank {
  const { tank, making } = begin(...args);
  while (!making.next().done);
  return tank;
}

/** A pattern that can be wound back and forth. `at` counts steps: 2.5 is halfway through the third. */
export class Study {
  readonly tank: Tank;
  /** Each with its load of paint, so a drop looks the same every time it falls. */
  private readonly drops: ([...Drop, number][] | null)[];
  /** The bath at the start of each step, and every few drops within one. */
  private readonly held = new Map<string, Blob[]>();

  constructor(w: number, h: number, step: number, private readonly pattern: Pattern, palette: Palette, seed: string) {
    const { tank, pick } = fill(w, h, step, pattern, seed);
    this.tank = tank;
    this.drops = pattern.steps.map((each) => ("drops" in each ? each.drops(tank, pick, inks(palette)).map((drop): [...Drop, number] => [...drop, pick()]) : null));
    this.held.set("0 0", []);
  }

  private lay(step: number, count: number) {
    let from = Math.floor(count / 20) * 20;
    while (!this.held.has(`${step} ${from}`)) from -= 20;
    this.tank.restore(this.held.get(`${step} ${from}`)!);
    for (let i = from; i < count; i++) {
      this.tank.drop(...this.drops[step]![i]);
      if (i % 20 === 19) { this.tank.prune(); this.held.set(`${step} ${i + 1}`, this.tank.hold()); }
    }
  }

  seek(at: number): Tank {
    const { steps } = this.pattern, last = Math.min(Math.floor(at), steps.length - 1);
    for (let i = 0; i <= last; i++) {
      const part = Math.min(1, at - i), step = steps[i], next = `${i + 1} 0`;
      if (part === 1 && this.held.has(next)) { if (i === last) this.tank.restore(this.held.get(next)!); continue; }
      if ("stroke" in step) {
        this.tank.restore(this.held.get(`${i} 0`)!);
        if (part) step.stroke(this.tank, eased(part));
      } else this.lay(i, Math.round(part * this.drops[i]!.length));
      if (part === 1) this.held.set(next, this.tank.hold());
    }
    return this.tank;
  }
}

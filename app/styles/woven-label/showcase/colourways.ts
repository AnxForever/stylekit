import type { Weave } from "./weaves";

/** Four yarns to a label: warp, ground weft, the weft that draws the name, and an accent. */
export const COLOURWAYS = [
  { id: "ink", zh: "墨黑", en: "Ink", yarns: ["#141311", "#191816", "#a89f8f", "#b59350"] },
  { id: "ivory", zh: "本白", en: "Ivory", yarns: ["#d9d2c3", "#d3ccbc", "#1c2b4d", "#9c2f2c"] },
  { id: "claret", zh: "酒红", en: "Claret", yarns: ["#5e1b26", "#6a1f2b", "#e2c79a", "#e2c79a"] },
  { id: "bottle", zh: "墨绿", en: "Bottle", yarns: ["#16302a", "#1b3a32", "#ddd3ba", "#c4934a"] },
  { id: "mustard", zh: "芥黄", en: "Mustard", yarns: ["#a8762a", "#b27d2c", "#1d1b18", "#5e1b26"] },
] as const;

export type Colourway = (typeof COLOURWAYS)[number];
export type Design = { name: string; line: string; colourway: Colourway; weave: Weave };

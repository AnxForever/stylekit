/** How the ends are finished, and how much tape one label uses. A label shows 48 mm. */
export const FOLDS = [
  { id: "cut", zh: "热切", en: "Heat cut", length: 48, note: { zh: "两头直接切断，四边都要缝。", en: "Both ends cut flush. Sew all four sides." } },
  { id: "ends", zh: "两头折", en: "End fold", length: 64, note: { zh: "两头各往后折 8 毫米，缝两头就行。", en: "8 mm turned under at each end. Sew the ends." } },
  { id: "loop", zh: "对折", en: "Centre fold", length: 108, note: { zh: "对折成环，开口夹进领口或侧缝里。", en: "Folded into a loop, with the open end caught in a seam." } },
] as const;
export type Fold = (typeof FOLDS)[number];

export const QUANTITIES = [500, 1000, 3000, 5000] as const;

const THICKNESS = 0.35;
const CORE = 20;

/** Metres of tape for an order. */
export const tapeLength = (quantity: number, fold: Pick<Fold, "length">) => (quantity * fold.length) / 1000;

/** Radius in millimetres of a roll of tape: its edge-on area is length times thickness. */
export const rollRadius = (metres: number) => Math.sqrt(CORE ** 2 + (metres * 1000 * THICKNESS) / Math.PI);

import type { Design } from "./colourways";

const NAME = (px: number) => `900 ${px}px Fraunces, "Noto Serif SC", Georgia, "Songti SC", serif`;
const LINE = (px: number) => `600 ${px}px "IBM Plex Mono", "Noto Serif SC", Consolas, monospace`;
const CJK = /[⺀-鿿豈-﫿]/;

export const loadFaces = ({ name, line }: Design) => Promise.all([
  document.fonts.load(NAME(36), name),
  document.fonts.load(LINE(36), line),
]);

/** Break a name in two at the space nearest the middle, or halve a long Chinese one. */
function halves(name: string) {
  const letters = [...name];
  const spaces = [...name.matchAll(/\s+/g)].map((match) => match.index);
  if (spaces.length) {
    const middle = name.length / 2;
    const at = spaces.reduce((best, index) => (Math.abs(index - middle) < Math.abs(best - middle) ? index : best));
    return [name.slice(0, at), name.slice(at).trim()];
  }
  if (!CJK.test(name) || letters.length < 4) return [name];
  const at = Math.ceil(letters.length / 2);
  return [letters.slice(0, at).join(""), letters.slice(at).join("")];
}

type Box = { x: number; y: number; w: number; h: number };

/** Fit lines into a box centred on x, y. Returns the height of one line. */
function fit(ctx: CanvasRenderingContext2D, lines: string[], face: (px: number) => string, box: Box, grow: number, dry = false) {
  // Fraunces thins its strokes as the size goes up, and a hairline cannot be woven. Draw at text size and enlarge.
  ctx.font = face(36);
  const sizes = lines.map((text) => ctx.measureText(text));
  const up = Math.max(...sizes.map((m) => m.actualBoundingBoxAscent));
  const down = Math.max(...sizes.map((m) => m.actualBoundingBoxDescent));
  const widths = sizes.map((m) => m.actualBoundingBoxLeft + m.actualBoundingBoxRight);
  const row = up + down;
  const step = row * 1.28;
  const height = row + step * (lines.length - 1);
  const scale = Math.min(box.w / Math.max(1, ...widths), box.h / Math.max(1, height));
  if (!dry) lines.forEach((text, i) => {
    ctx.save();
    ctx.translate(box.x + (sizes[i].actualBoundingBoxLeft - widths[i] / 2) * scale, box.y + (up + i * step - height / 2) * scale);
    ctx.scale(scale, scale);
    ctx.fillText(text, 0, 0);
    if (grow) { ctx.lineWidth = (grow * 2) / scale; ctx.lineJoin = "round"; ctx.strokeText(text, 0, 0); }
    ctx.restore();
  });
  return row * scale;
}

/**
 * The card that tells the loom which weft to bring up in each cell:
 * red for the name, green for the small line and its diamonds, blue for the frame.
 */
export function drawCard({ name, line }: Design, width: number, height: number, pick: number, mm: number) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width);
  canvas.height = Math.round(height);
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  const { width: w, height: h } = canvas;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "lighter";

  const paint = (colour: string) => { ctx.fillStyle = colour; ctx.strokeStyle = colour; };
  paint("#f00");
  // Horizontal strokes of Chinese serif type are under one pick wide, so they are thickened.
  const grow = CJK.test(name) ? pick * 0.3 : 0;
  const middle = line ? 0.44 : 0.5;
  const one = { x: w / 2, y: h * middle, w: w * 0.72, h: h * 0.44 };
  const two = { ...one, h: h * (line ? 0.52 : 0.62) };
  const split = halves(name);
  const stacked = split.length > 1 && fit(ctx, split, NAME, two, 0, true) > fit(ctx, [name], NAME, one, 0, true) * 1.15;
  if (name) fit(ctx, stacked ? split : [name], NAME, stacked ? two : one, grow);

  if (line) {
    paint("#0f0");
    const size = Math.max(h * 0.12, pick * 9);
    ctx.font = LINE(size);
    ctx.letterSpacing = `${size * 0.26}px`;
    const text = line.toUpperCase();
    const long = ctx.measureText(text).width - size * 0.26;
    const scale = Math.min(1, (w * 0.74) / long);
    const y = h * 0.805;
    ctx.save();
    ctx.translate(w / 2 - (long * scale) / 2, y);
    ctx.scale(scale, 1);
    ctx.textBaseline = "middle";
    ctx.fillText(text, 0, 0);
    ctx.lineWidth = pick * 0.35;
    ctx.strokeText(text, 0, 0);
    ctx.restore();
    for (const side of [-1, 1]) {
      const x = w / 2 + side * ((long * scale) / 2 + size);
      const r = size * 0.32;
      ctx.beginPath();
      ctx.moveTo(x, y - r); ctx.lineTo(x + r, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r, y);
      ctx.fill();
    }
  }

  paint("#00f");
  const x = mm * 2.6;
  const y = h * 0.09;
  ctx.lineWidth = pick * 1.6;
  ctx.strokeRect(x, y, w - 2 * x, h - 2 * y);
  const inner = pick * 3;
  ctx.lineWidth = pick * 0.9;
  ctx.strokeRect(x + inner, y + inner, w - 2 * (x + inner), h - 2 * (y + inner));
  return ctx.getImageData(0, 0, w, h);
}

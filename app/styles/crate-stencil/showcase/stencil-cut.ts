/**
 * Stencil lettering needs bridges: the inside of an O falls out of the plate unless a strip
 * holds it. Latin stencil fonts already carry theirs. Chinese has no common stencil face, so
 * this finds each enclosed counter in the drawn glyphs and cuts the shortest strip through it.
 */
const INK = -1;
const OUTSIDE = 1;
const DIRECTIONS = [[0, -1], [0, 1], [-1, 0], [1, 0]] as const;

type Hole = { id: number; pixels: number[]; cx: number; cy: number };
type Cut = { length: number; score: number; direction: number; x0: number; y0: number; x1: number; y1: number };

export function cutBridges(canvas: HTMLCanvasElement, bridge: number) {
  const { width: w, height: h } = canvas;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx || !w || !h) return;

  const size = w * h;
  const image = ctx.getImageData(0, 0, w, h);
  const label = new Int32Array(size);
  for (let i = 0; i < size; i++) label[i] = image.data[i * 4 + 3] > 110 ? INK : 0;

  const stack = new Int32Array(size);
  const flood = (seed: number, id: number) => {
    const found: number[] = [];
    let top = 0;
    stack[top++] = seed;
    label[seed] = id;
    const visit = (i: number) => {
      if (label[i] !== 0) return;
      label[i] = id;
      stack[top++] = i;
    };
    while (top) {
      const i = stack[--top];
      const x = i % w;
      found.push(i);
      if (x > 0) visit(i - 1);
      if (x < w - 1) visit(i + 1);
      if (i >= w) visit(i - w);
      if (i < size - w) visit(i + w);
    }
    return found;
  };

  for (let x = 0; x < w; x++) for (const i of [x, size - w + x]) if (!label[i]) flood(i, OUTSIDE);
  for (let y = 0; y < h; y++) for (const i of [y * w, y * w + w - 1]) if (!label[i]) flood(i, OUTSIDE);

  // Slivers too small to survive as plate become part of the opening.
  const smallest = Math.max(4, bridge * bridge * 0.6);
  let holes: Hole[] = [];
  let id = OUTSIDE + 1;
  let filled = false;
  for (let i = 0; i < size; i++) {
    if (label[i] !== 0) continue;
    const pixels = flood(i, id);
    if (pixels.length < smallest) {
      for (const p of pixels) { image.data[p * 4 + 3] = 255; label[p] = INK; }
      filled = true;
    } else {
      let cx = 0;
      let cy = 0;
      for (const p of pixels) { cx += p % w; cy += Math.floor(p / w); }
      holes.push({ id, pixels, cx: cx / pixels.length, cy: cy / pixels.length });
    }
    id++;
  }
  if (filled) ctx.putImageData(image, 0, 0);

  const held = new Set([OUTSIDE]);
  const shortest = (hole: Hole, directions: readonly number[]) => {
    let best: Cut | null = null;
    for (const p of hole.pixels) {
      const x0 = p % w;
      const y0 = Math.floor(p / w);
      for (const direction of directions) {
        const [dx, dy] = DIRECTIONS[direction];
        let x = x0 + dx;
        let y = y0 + dy;
        let length = 0;
        const inside = () => x >= 0 && y >= 0 && x < w && y < h;
        while (inside() && label[y * w + x] === INK) { x += dx; y += dy; length++; }
        if (!length) continue;
        const target = inside() ? label[y * w + x] : OUTSIDE;
        if (target === hole.id || !held.has(target)) continue;
        const score = length + 0.08 * Math.abs(dx ? y0 - hole.cy : x0 - hole.cx);
        if (!best || score < best.score) best = { length, score, direction, x0, y0, x1: x - dx, y1: y - dy };
      }
    }
    return best;
  };

  const cuts: [number, number, number, number][] = [];
  const cut = (c: Cut) => {
    const past = bridge * 0.7;
    const left = Math.min(c.x0, c.x1);
    const top = Math.min(c.y0, c.y1);
    const across = Math.abs(c.x1 - c.x0) + 1 + 2 * past;
    const down = Math.abs(c.y1 - c.y0) + 1 + 2 * past;
    cuts.push(DIRECTIONS[c.direction][0] !== 0
      ? [left - past, c.y0 + 0.5 - bridge / 2, across, bridge]
      : [c.x0 + 0.5 - bridge / 2, top - past, bridge, down]);
  };

  while (holes.length) {
    let next: { hole: Hole; cut: Cut } | null = null;
    for (const hole of holes) {
      const found = shortest(hole, [0, 1, 2, 3]);
      if (found && (!next || found.score < next.cut.score)) next = { hole, cut: found };
    }
    if (!next) break;
    const { hole, cut: first } = next;
    cut(first);
    held.add(hole.id);
    holes = holes.filter((other) => other !== hole);
    // A large counter gets a second strip on the far side, like the O of a cut alphabet.
    if (hole.pixels.length > bridge * bridge * 2.5) {
      const far = shortest(hole, [first.direction ^ 1]);
      if (far && far.length < first.length * 2.4 + 2) cut(far);
    }
  }

  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "destination-out";
  for (const rect of cuts) ctx.fillRect(...rect);
  ctx.restore();
}

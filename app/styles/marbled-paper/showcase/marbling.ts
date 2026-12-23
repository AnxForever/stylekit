/**
 * Paint floating on thickened water, after Lu, Jaffer et al., "Mathematical Marbling" (IEEE CG&A, 2012).
 *
 * A new drop of radius r pushes a point P away from its centre C to C + (P − C)·√(1 + r²/|P − C|²), which keeps every area.
 * A tine that travels along M shifts P along M by an amount that halves with distance from the tine.
 *
 * Each blob of paint is one closed outline. The maps are one-to-one, so outlines stretch and bend but never cross. Wherever
 * a segment bends too far, its midpoint is taken from the curve before the map, so the edges stay sharp at any size.
 */
export type Rgb = readonly [number, number, number];
type Box = [number, number, number, number];
export type Blob = { p: Float64Array; n: number; cx: number; cy: number; r: number; colour: Rgb; fill: string; rim: string; box: Box };
export type Random = () => number;

export const rgb = (c: Rgb, alpha = 1) => `rgb(${c.map(Math.round).join(" ")} / ${alpha})`;
export const shade = (c: Rgb, k: number): Rgb => [Math.min(255, c[0] * k), Math.min(255, c[1] * k), Math.min(255, c[2] * k)];

/** The same seed always gives the same sheet. */
export function random(seed: string | number): Random {
  let a = 2166136261;
  for (const ch of String(seed)) a = Math.imul(a ^ ch.codePointAt(0)!, 16777619);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Size: water thickened with carrageen, a little milky. */
export const SIZE: Rgb = [222, 218, 203];

// Maps write their result here, which saves an array for every point.
let X = 0;
let Y = 0;
type Warp = (x: number, y: number) => void;

let out = new Float64Array(1 << 16);
let used = 0;
let moved = new Float64Array(1 << 16);
const push = (x: number, y: number) => {
  if (used + 2 > out.length) {
    const more = new Float64Array(out.length * 2);
    more.set(out);
    out = more;
  }
  out[used++] = x;
  out[used++] = y;
};

function bounds(p: Float64Array, n: number): Box {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i < n * 2; i += 2) {
    if (p[i] < x0) x0 = p[i];
    if (p[i] > x1) x1 = p[i];
    if (p[i + 1] < y0) y0 = p[i + 1];
    if (p[i + 1] > y1) y1 = p[i + 1];
  }
  return [x0, y0, x1, y1];
}

export class Tank {
  blobs: Blob[] = [];
  /** What has changed since the last drawing: nothing, one area, or everything. */
  dirty: Box | "all" | null = "all";

  /** `step` is the longest error-free segment, about one device pixel. `margin` is how far outside the tank paint is kept. */
  constructor(readonly w: number, readonly h: number, readonly step: number, private readonly pick: Random, public margin: number) {}

  clone() {
    const copy = new Tank(this.w, this.h, this.step, this.pick, this.margin);
    copy.blobs = this.hold();
    return copy;
  }

  /** The bath as it is now. Maps replace outlines rather than edit them, so a shallow copy is enough. */
  hold() {
    return this.blobs.map((blob) => ({ ...blob }));
  }

  restore(held: Blob[]) {
    this.blobs = held.map((blob) => ({ ...blob }));
    this.dirty = "all";
  }

  clear() {
    this.blobs = [];
    this.dirty = "all";
  }

  /** Move every outline through `warp`. Points outside `area` are known to stay put. */
  private map(warp: Warp, area?: Box, skip?: Blob) {
    const { step, margin } = this;
    const flat = (step * 0.16) ** 2, merge = flat * 0.0625, long = (step * 12) ** 2, far = (step * 40) ** 2, tiny = (step * 0.25) ** 2;
    const left = -margin, top = -margin, right = this.w + margin, bottom = this.h + margin;
    const near = (ax: number, ay: number, bx: number, by: number) =>
      Math.max(ax, bx) >= left && Math.min(ax, bx) <= right && Math.max(ay, by) >= top && Math.min(ay, by) <= bottom;

    let qx = 0, qy = 0, lx = 0, ly = 0, count = 0;
    const put = (x: number, y: number) => {
      if ((x - lx) ** 2 + (y - ly) ** 2 < tiny) return;
      if (count >= 2) {
        // The last point is dropped when it lies on the chord to this one.
        const ex = x - qx, ey = y - qy, length = ex * ex + ey * ey;
        if (length < (near(qx, qy, x, y) ? long : far)) {
          const off = (lx - qx) * ey - (ly - qy) * ex;
          if (off * off < merge * length) {
            out[used - 2] = lx = x;
            out[used - 1] = ly = y;
            return;
          }
        }
      }
      push(x, y);
      qx = lx; qy = ly; lx = x; ly = y; count++;
    };
    const split = (ax: number, ay: number, bx: number, by: number, amx: number, amy: number, bmx: number, bmy: number, depth: number) => {
      if (area && depth === 0 && ax === amx && ay === amy && bx === bmx && by === bmy) return;
      const length = (bmx - amx) ** 2 + (bmy - amy) ** 2;
      if (depth > 14 || length < tiny * 4) return;
      const seen = near(amx, amy, bmx, bmy);
      if (!seen && length < far) return;
      const cx = (ax + bx) / 2, cy = (ay + by) / 2;
      warp(cx, cy);
      const mx = X, my = Y;
      const off = (mx - (amx + bmx) / 2) ** 2 + (my - (amy + bmy) / 2) ** 2;
      if (off < (seen ? flat : flat * 400) && length < (seen ? long : far)) return;
      split(ax, ay, cx, cy, amx, amy, mx, my, depth + 1);
      put(mx, my);
      split(cx, cy, bx, by, mx, my, bmx, bmy, depth + 1);
    };

    this.blobs = this.blobs.filter((blob) => {
      const { p, n, box } = blob;
      if (blob === skip || (area && (box[2] < area[0] || box[0] > area[2] || box[3] < area[1] || box[1] > area[3]))) return true;
      if (moved.length < n * 2) moved = new Float64Array(n * 2 + 4096);
      let changed = !area;
      for (let i = 0; i < n * 2; i += 2) {
        const x = p[i], y = p[i + 1];
        X = x; Y = y;
        if (!area || (x >= area[0] && x <= area[2] && y >= area[1] && y <= area[3])) warp(x, y);
        moved[i] = X;
        moved[i + 1] = Y;
        if (X !== x || Y !== y) changed = true;
      }
      if (!changed) return true;
      used = 0; count = 0; lx = moved[0] + 1e9; ly = 0;
      for (let i = 0; i < n; i++) {
        const a = i * 2, b = i + 1 < n ? a + 2 : 0;
        put(moved[a], moved[a + 1]);
        split(p[a], p[a + 1], p[b], p[b + 1], moved[a], moved[a + 1], moved[b], moved[b + 1], 0);
      }
      if (used < 6) return false;
      blob.p = out.slice(0, used);
      blob.n = used / 2;
      blob.box = bounds(blob.p, blob.n);
      return true;
    });
    const d = this.dirty;
    if (!area) this.dirty = "all";
    else if (d !== "all") this.dirty = d ? [Math.min(d[0], area[0]), Math.min(d[1], area[1]), Math.max(d[2], area[2]), Math.max(d[3], area[3])] : area;
  }

  private pushFrom(cx: number, cy: number, area: number, skip?: Blob) {
    this.map((x, y) => {
      const dx = x - cx, dy = y - cy, k = Math.sqrt(1 + area / Math.max(dx * dx + dy * dy, 1e-12));
      X = cx + dx * k;
      Y = cy + dy * k;
    }, undefined, skip);
  }

  private circle(cx: number, cy: number, r: number) {
    const n = Math.max(18, Math.ceil(Math.PI / Math.acos(Math.max(0.5, 1 - (this.step * 0.16) / r))));
    const p = new Float64Array(n * 2);
    for (let i = 0; i < n; i++) {
      p[i * 2] = cx + Math.cos((i / n) * Math.PI * 2) * r;
      p[i * 2 + 1] = cy + Math.sin((i / n) * Math.PI * 2) * r;
    }
    return { p, n, box: [cx - r, cy - r, cx + r, cy + r] as Box };
  }

  /** Let one drop fall. No two carry quite the same `load` of paint, from 0 to 1. */
  drop(cx: number, cy: number, r: number, colour: Rgb, load = this.pick()): Blob {
    this.pushFrom(cx, cy, r * r);
    const tone = shade(colour, 0.95 + load * 0.09 - Math.min(0.05, r * 0.0006));
    const blob = { ...this.circle(cx, cy, r), cx, cy, r, colour, fill: rgb(tone), rim: rgb(shade(tone, 0.8), 0.45) };
    this.blobs.push(blob);
    this.dirty = "all";
    return blob;
  }

  /** The drop just laid keeps spreading, out to radius `r`. */
  swell(blob: Blob, r: number) {
    if (r <= blob.r) return;
    this.pushFrom(blob.cx, blob.cy, r * r - blob.r * blob.r, blob);
    Object.assign(blob, this.circle(blob.cx, blob.cy, r), { r });
  }

  /** Drag a row of tines by (dx, dy). Each leaves a point of fixed length behind it, however far it goes. */
  comb(tines: [number, number][], dx: number, dy: number, bend: number, drift: number) {
    const length = Math.hypot(dx, dy), last = tines.length - 1;
    if (length < 1e-9) return;
    const decay = Math.LN2 / bend, wide = Math.max(bend, drift / 2.2), q = 1.702 / wide;
    const steps = Math.ceil(length / (wide * 1.5)), z = length / steps;
    const mx = dx / length, my = dy / length;
    const reach = Math.max(bend, Math.log(drift / (this.step * 0.1)) / decay), fade = reach * 0.6, back = wide * 3.6;
    const from = tines.map(([x, y]) => [x, y] as const);
    const [x0, y0] = from[0];
    const spread = last ? Math.hypot(from[last][0] - x0, from[last][1] - y0) : 1;
    const ux = (from[last][0] - x0) / spread, uy = (from[last][1] - y0) / spread, perUnit = last / spread;
    const pad = Math.max(reach, back);
    const xs = from.flatMap(([x]) => [x, x + dx]), ys = from.flatMap(([, y]) => [y, y + dy]);
    const area: Box = [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) + pad, Math.max(...ys) + pad];
    const rise = (v: number) => 1 / (1 + Math.exp(-v));
    this.map((x, y) => {
      for (let s = 0; s < steps; s++) {
        const ox = (dx / steps) * s, oy = (dy / steps) * s;
        const at = ((x - x0 - ox) * ux + (y - y0 - oy) * uy) * perUnit;
        let pull = 0;
        for (let i = Math.max(0, Math.ceil(at - reach * perUnit)); i <= Math.min(last, Math.floor(at + reach * perUnit)); i++) {
          const px = x - from[i][0] - ox, py = y - from[i][1] - oy, along = px * mx + py * my;
          if (along > back || along < -back - z) continue;
          const aside = Math.hypot(px - mx * along, py - my * along);
          if (aside >= reach) continue;
          const r = Math.max(0, (aside - fade) / (reach - fade));
          pull += Math.exp(-aside * decay) * (1 - r * r * (3 - 2 * r)) * (rise(along * q) - rise((along - z) * q));
        }
        x += drift * pull * mx;
        y += drift * pull * my;
      }
      X = x;
      Y = y;
    }, area);
    for (const tine of tines) { tine[0] += dx; tine[1] += dy; }
  }

  /** A rake as wide as the tank: tines `gap` apart, starting at `offset`, drawn by `pull` along `angle`. Pulls add up. */
  rake(angle: number, gap: number, offset: number, pull: number, bend: number) {
    const mx = Math.cos(angle), my = Math.sin(angle), decay = Math.LN2 / bend, all = 1 / (1 - Math.exp(-gap * decay));
    this.map((x, y) => {
      let t = (y * mx - x * my - offset) % gap;
      if (t < 0) t += gap;
      const w = pull * all * (Math.exp(-t * decay) + Math.exp((t - gap) * decay));
      X = x + w * mx;
      Y = y + w * my;
    });
  }

  /** Sway the whole bath. Sway it, rake it straight, sway it back, and the rake has gone in waves. */
  sway(angle: number, length: number, by: number) {
    const mx = Math.cos(angle), my = Math.sin(angle), k = (Math.PI * 2) / length;
    this.map((x, y) => {
      const w = by * Math.sin((y * mx - x * my) * k);
      X = x + w * mx;
      Y = y + w * my;
    });
  }

  /** Curl the paint around a stylus turned on the spot. */
  curl(cx: number, cy: number, r: number, turn: number) {
    this.map((x, y) => {
      const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) / r;
      const a = d < 1 ? turn * (1 - d * d) ** 2 : 0, cos = Math.cos(a), sin = Math.sin(a);
      X = a ? cx + dx * cos - dy * sin : x;
      Y = a ? cy + dx * sin + dy * cos : y;
    }, [cx - r, cy - r, cx + r, cy + r]);
  }

  /** Forget paint that has drifted out of reach. */
  prune() {
    const m = this.margin;
    this.blobs = this.blobs.filter(({ box }) => box[2] >= -m && box[0] <= this.w + m && box[3] >= -m && box[1] <= this.h + m);
  }

  /** Paint the bath at `scale` pixels per unit. `ground` is what shows where there is no paint. */
  draw(g: CanvasRenderingContext2D, scale: number, ground: Rgb = SIZE, view: Box = [0, 0, this.w, this.h]) {
    g.save();
    g.scale(scale, scale);
    g.beginPath();
    g.rect(view[0], view[1], view[2] - view[0], view[3] - view[1]);
    g.clip();
    g.fillStyle = rgb(ground);
    g.fillRect(view[0], view[1], view[2] - view[0], view[3] - view[1]);
    g.lineWidth = 0.75 / scale;
    g.lineJoin = "round";
    for (const { p, n, box, fill, rim } of this.blobs) {
      if (box[2] < view[0] || box[0] > view[2] || box[3] < view[1] || box[1] > view[3]) continue;
      g.beginPath();
      g.moveTo(p[0], p[1]);
      for (let i = 2; i < n * 2; i += 2) g.lineTo(p[i], p[i + 1]);
      g.closePath();
      g.fillStyle = fill;
      g.fill();
      g.strokeStyle = rim;
      g.stroke();
    }
    g.restore();
  }
}

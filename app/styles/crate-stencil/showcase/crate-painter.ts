import { HANDLING_MARKS, type HandlingMark } from "./handling-marks";
import { cutBridges } from "./stencil-cut";

export type ShippingMark = {
  consignee: string;
  port: string;
  data: string[];
  handling: HandlingMark[];
  ink: string;
};

const NAME_FACE = '"Stardos Stencil", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", serif';
const DATA_FACE = '"Allerta Stencil", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif';
const CJK = /[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]/;
/** Share of the lettering that has to be covered before the plate can come off. */
export const COVERED = 0.9;
const CELL = 6;

const clamp = (value: number, low: number, high: number) => Math.min(Math.max(value, low), high);

function random(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function surface(width: number, height: number, readable = false) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const ctx = canvas.getContext("2d", { willReadFrequently: readable });
  if (!ctx) throw new Error("2D canvas is unavailable");
  return { canvas, ctx };
}

type Layer = ReturnType<typeof surface>;
type Drip = { x: number; y: number; length: number; width: number };

/**
 * Two stacked canvases over a picture of a bare crate. The lower one holds paint on the wood,
 * the upper one the oiled-card plate with the lettering cut out. Paint reaches the wood only
 * through the openings and past the plate's edge, which is the whole point of a stencil.
 */
export class CratePainter {
  private width = 0;
  private height = 0;
  private scale = 1;
  private mark: ShippingMark | null = null;
  private openings: Layer | null = null;
  private haze: Layer | null = null;
  private coat: Layer | null = null;
  private board: Layer | null = null;
  private grain: Layer | null = null;
  private nozzle: Layer | null = null;
  private plateBox = { x: 0, y: 0, w: 0, h: 0 };
  private baselines: { y: number; left: number; right: number; room: number }[] = [];
  private wet = new Float32Array(0);
  private cut = new Uint8Array(0);
  private columns = 0;
  private rows = 0;
  private cutCells = 0;
  private last: { x: number; y: number } | null = null;
  private sprayed = false;
  private drips: Drip[] = [];
  private frame = 0;
  private spin = random(29);

  constructor(private readonly wood: HTMLCanvasElement, private readonly plate: HTMLCanvasElement) {}

  /** Cut a new plate. Any paint from the previous one is gone. */
  prepare(mark: ShippingMark) {
    this.stop();
    this.mark = mark;
    const box = this.wood.getBoundingClientRect();
    this.width = box.width;
    this.height = box.height;
    if (!this.width || !this.height) return;
    this.scale = Math.min(window.devicePixelRatio || 1, 2);
    const w = this.width * this.scale;
    const h = this.height * this.scale;
    for (const canvas of [this.wood, this.plate]) {
      canvas.width = Math.round(w);
      canvas.height = Math.round(h);
    }
    this.openings = surface(w, h, true);
    this.coat = surface(w, h);
    this.drips = [];
    this.last = null;
    this.sprayed = false;
    this.spin = random(29);
    this.setType();
    this.makeHaze();
    this.makeBoard();
    this.makeNozzle();
    this.measure();
    this.draw();
  }

  /** Cut the same plate at a new size and keep the paint, unless the layout turned between wide and tall. */
  resize(mark: ShippingMark) {
    const { coat, wet, columns, rows, sprayed } = this;
    const tall = this.height > this.width;
    this.prepare(mark);
    if (!coat || !sprayed || tall !== this.height > this.width) return;
    this.coat!.ctx.drawImage(coat.canvas, 0, 0, this.coat!.canvas.width, this.coat!.canvas.height);
    for (let r = 0; r < this.rows; r++) {
      const from = Math.floor((r * rows) / this.rows) * columns;
      for (let c = 0; c < this.columns; c++) this.wet[r * this.columns + c] = wet[from + Math.floor((c * columns) / this.columns)];
    }
    this.sprayed = true;
    this.draw();
  }

  /** No paint yet. Coverage can still read zero after a first light pass. */
  get untouched() {
    return !this.sprayed;
  }

  get coverage() {
    if (!this.cutCells) return 0;
    let covered = 0;
    for (let i = 0; i < this.cut.length; i++) if (this.cut[i] && this.wet[i] >= 0.8) covered++;
    return covered / this.cutCells;
  }

  /** Hold or drag the can. Coordinates are CSS pixels inside the crate. */
  spray(x: number, y: number, seconds: number, reach = 1) {
    const from = this.last ?? { x, y };
    const radius = this.radius * reach;
    const distance = Math.hypot(x - from.x, y - from.y);
    const steps = clamp(Math.ceil(distance / (radius * 0.22)), 1, 40);
    const amount = (seconds * 3.4 + distance / radius * 0.62) / steps;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      this.dab(from.x + (x - from.x) * t, from.y + (y - from.y) * t, radius, amount);
    }
    this.last = { x, y };
    this.draw();
  }

  release() {
    this.last = null;
  }

  /** Spray the whole plate row by row: the keyboard route and the one-press route. */
  sweep(still: boolean, progress: () => void, done: () => void) {
    this.stop();
    const { x, y, w, h } = this.plateBox;
    const reach = 1.7;
    const radius = this.radius * reach;
    const inset = radius * 0.62;
    const lanes = Math.ceil((h - 2 * inset) / (radius * 0.62)) + 1;
    const length = lanes * (w - 2 * inset);
    const at = (d: number) => {
      const lane = Math.min(lanes - 1, Math.floor(d / (w - 2 * inset)));
      const along = d - lane * (w - 2 * inset);
      return { x: lane % 2 ? x + w - inset - along : x + inset + along, y: y + inset + (lane * (h - 2 * inset)) / (lanes - 1) };
    };
    const finish = () => {
      this.sprayed = true;
      this.wet.forEach((value, i) => { if (this.cut[i] && value < 0.85) this.wet[i] = 0.85; });
      const { ctx } = this.coat!;
      ctx.fillStyle = "#000";
      const s = this.scale;
      ctx.fillRect((x + 8) * s, (y + 8) * s, (w - 16) * s, (h - 16) * s);
      this.last = null;
      this.draw();
      done();
    };
    if (still) return finish();

    const duration = 1900;
    let start = 0;
    let travelled = 0;
    const step = (now: number) => {
      start ||= now;
      const target = Math.min(1, (now - start) / duration) * length;
      while (travelled < target) {
        travelled = Math.min(target, travelled + radius * 0.5);
        const p = at(Math.min(travelled, length - 0.01));
        this.sprayQuiet(p.x, p.y, reach);
      }
      this.draw();
      progress();
      if (target < length) this.frame = requestAnimationFrame(step);
      else finish();
    };
    this.frame = requestAnimationFrame(step);
  }

  /** The plate is off. Paint that was laid on too thick now runs. */
  run(still: boolean) {
    this.stop();
    const next = random(17);
    const drips: Drip[] = [];
    const { data, width } = this.openings!.ctx.getImageData(0, 0, this.openings!.canvas.width, this.openings!.canvas.height);
    for (const { y, left, right, room } of this.baselines) {
      const row = Math.round((y - 2) * this.scale) * width;
      let x = left;
      while (x < right) {
        x += 20 + next() * 34;
        const solid = [-4, 0, 4].every((dx) => data[(row + Math.round((x + dx) * this.scale)) * 4 + 3] > 200);
        if (!solid) continue;
        const depth = this.wetAt(x, y - 6);
        const length = Math.min(room, (depth - 1.1) * 26 * (0.35 + next()));
        if (length > 8) drips.push({ x, y: y - 2, length, width: 1.5 + next() * 1.3 });
        x += 30;
      }
    }
    this.drips = drips;
    if (still || !drips.length) return this.draw();
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 1500);
      this.draw(1 - Math.pow(1 - t, 3));
      if (t < 1) this.frame = requestAnimationFrame(step);
    };
    this.draw(0);
    this.frame = requestAnimationFrame(step);
  }

  stop() {
    cancelAnimationFrame(this.frame);
  }

  private get radius() {
    return clamp(Math.min(this.width, this.height) * 0.075, 26, 52);
  }

  private wetAt(x: number, y: number) {
    return this.wet[Math.floor(y / CELL) * this.columns + Math.floor(x / CELL)] ?? 0;
  }

  private sprayQuiet(x: number, y: number, reach: number) {
    const radius = this.radius * reach;
    const from = this.last ?? { x, y };
    const distance = Math.hypot(x - from.x, y - from.y);
    this.dab(x, y, radius, (distance / radius) * 0.75);
    this.last = { x, y };
  }

  private dab(x: number, y: number, radius: number, amount: number) {
    this.sprayed = true;
    const { ctx } = this.coat!;
    const size = radius * 2.6;
    ctx.save();
    ctx.scale(this.scale, this.scale);
    ctx.translate(x, y);
    ctx.rotate(this.spin() * Math.PI * 2);
    ctx.globalAlpha = clamp(amount * 3.2, 0, 1);
    ctx.drawImage(this.nozzle!.canvas, -size / 2, -size / 2, size, size);
    ctx.restore();

    const sigma = radius * 0.5;
    const reachCells = Math.ceil((sigma * 2.6) / CELL);
    const cx = Math.floor(x / CELL);
    const cy = Math.floor(y / CELL);
    for (let r = Math.max(0, cy - reachCells); r <= Math.min(this.rows - 1, cy + reachCells); r++) {
      for (let c = Math.max(0, cx - reachCells); c <= Math.min(this.columns - 1, cx + reachCells); c++) {
        const dx = (c + 0.5) * CELL - x;
        const dy = (r + 0.5) * CELL - y;
        this.wet[r * this.columns + c] += amount * 1.5 * Math.exp(-(dx * dx + dy * dy) / (2 * sigma * sigma));
      }
    }
  }

  /** Consignee large, port and case data under it, handling marks on the right or below. */
  private setType() {
    const { width: W, height: H, scale } = this;
    const mark = this.mark!;
    const { ctx } = this.openings!;
    const tall = H > W;
    const frameX = W * (tall ? 0.085 : 0.057);
    const frameY = H * (tall ? 0.063 : 0.0855);
    const inner = { x: frameX, y: frameY, w: W - 2 * frameX, h: H - 2 * frameY };
    const gap = Math.max(8, inner.w * 0.022);
    this.plateBox = { x: inner.x + gap, y: inner.y + gap, w: inner.w - 2 * gap, h: inner.h - 2 * gap };
    const pad = this.plateBox.w * (tall ? 0.07 : 0.06);
    const left = this.plateBox.x + pad;
    const span = this.plateBox.w - 2 * pad;
    const top = this.plateBox.y + pad * (tall ? 1.1 : 0.85);
    const bottom = this.plateBox.y + this.plateBox.h - pad * 0.85;
    const depth = bottom - top;

    const width = (text: string, font: string) => { ctx.font = font; return ctx.measureText(text).width; };
    const cap = (text: string, font: string) => {
      ctx.font = font;
      return ctx.measureText(CJK.test(text) ? "国" : "H").actualBoundingBoxAscent;
    };
    const piece = (x: number, y: number, w: number, h: number, bridge: number, paint: (c: CanvasRenderingContext2D) => void) => {
      const part = surface((w + 16) * scale, (h + 16) * scale, true);
      part.ctx.scale(scale, scale);
      part.ctx.translate(8 - x, 8 - y);
      part.ctx.fillStyle = "#000";
      paint(part.ctx);
      if (bridge) cutBridges(part.canvas, Math.max(2, bridge * scale));
      ctx.drawImage(part.canvas, (x - 8) * scale, (y - 8) * scale);
    };
    const line = (text: string, x: number, y: number, size: number, weight: number, face: string) => {
      const font = `${weight} ${size}px ${face}`;
      const height = cap(text, font);
      // Bridges in small characters close up into blots, so only large ones are cut.
      const bridge = CJK.test(text) && size * scale >= 44 ? size * 0.045 : 0;
      piece(x, y, width(text, font) + size * 0.2, height * 1.4, bridge, (c) => {
        c.font = font;
        c.fillText(text, x, y + height);
      });
      return height;
    };

    // Consignee: one line or two, whichever sets larger.
    const words = mark.consignee.toLocaleUpperCase("en-US").split(/\s+/).filter(Boolean);
    const options = [[words.join(" ")]];
    for (let i = 1; i < words.length; i++) options.push([words.slice(0, i).join(" "), words.slice(i).join(" ")]);
    const nameWeight = CJK.test(mark.consignee) ? 900 : 700;
    let best = { lines: options[0], size: 0 };
    for (const lines of options) {
      const font = `${nameWeight} 200px ${NAME_FACE}`;
      const widest = Math.max(1, ...lines.map((text) => width(text, font)));
      const room = depth * (tall ? 0.36 : 0.56);
      const size = 200 * Math.min(span / widest, room / (cap(lines[0], font) * (lines.length * 1.32 - 0.32)));
      if (size > best.size * (lines.length > best.lines.length ? 1.12 : 1)) best = { lines, size };
    }
    let y = top;
    const nameLines: { y: number; right: number; height: number }[] = [];
    for (const text of best.lines) {
      const height = line(text, left, y, best.size, nameWeight, NAME_FACE);
      nameLines.push({ y: y + height, right: left + width(text, `${nameWeight} ${best.size}px ${NAME_FACE}`), height });
      y += height * 1.32;
    }
    const nameBottom = nameLines.at(-1)!.y;

    const icon = (key: HandlingMark, x: number, iconY: number, size: number) =>
      piece(x, iconY, size, size, 0, (c) => {
        c.translate(x, iconY);
        c.scale(size / 100, size / 100);
        c.fill(new Path2D(HANDLING_MARKS[key].path), "evenodd");
      });

    const count = mark.handling.length;
    const iconSize = tall ? Math.min(span / 4.6, depth * 0.15) : Math.min(depth * 0.22, (span * 0.46) / Math.max(count, 2.6));
    const iconGap = iconSize * 0.16;
    const textSpan = tall ? span : span - (count ? count * iconSize + (count - 1) * iconGap + span * 0.05 : 0);
    const port = mark.port.toLocaleUpperCase("en-US");
    const portWeight = CJK.test(port) ? 900 : 400;
    const portSize = Math.min(depth * (tall ? 0.105 : 0.15), (textSpan / Math.max(1, width(port, `${portWeight} 100px ${DATA_FACE}`))) * 100);
    const rows = tall ? mark.data : [mark.data.join("   ")];
    const dataSize = Math.min(depth * (tall ? 0.056 : 0.07), ...rows.map((text) => (textSpan / width(text, `400 100px ${DATA_FACE}`)) * 100));
    const portCap = cap(port, `${portWeight} ${portSize}px ${DATA_FACE}`);
    const dataCap = cap("H", `400 ${dataSize}px ${DATA_FACE}`);
    const blockHeight = portCap + rows.length * dataCap * 1.75;
    let textY = bottom - blockHeight - (tall && count ? iconSize + depth * 0.045 : 0);
    const portTop = textY;
    if (port) line(port, left, textY, portSize, portWeight, DATA_FACE);
    textY += portCap;
    for (const text of rows) {
      textY += dataCap * 0.75;
      line(text, left, textY, dataSize, 400, DATA_FACE);
      textY += dataCap;
    }
    mark.handling.forEach((key, i) => icon(
      key,
      tall ? left + i * (iconSize + iconGap) : left + span - (count - i) * iconSize - (count - 1 - i) * iconGap,
      bottom - iconSize * (tall ? 0.96 : 0.95),
      iconSize,
    ));

    this.baselines = nameLines.map((row, i) => ({
      y: row.y,
      left,
      right: row.right,
      room: Math.max(0, (nameLines[i + 1] ? nameLines[i + 1].y - nameLines[i + 1].height : portTop) - (i === nameLines.length - 1 ? nameBottom : row.y) - 10),
    }));
  }

  /** A soft copy of the openings, made by shrinking and enlarging so it works without canvas filters. */
  private blurred(radius: number) {
    const { canvas } = this.openings!;
    const factor = radius * this.scale;
    const small = surface(canvas.width / factor, canvas.height / factor);
    small.ctx.imageSmoothingQuality = "high";
    small.ctx.drawImage(canvas, 0, 0, small.canvas.width, small.canvas.height);
    const soft = surface(canvas.width, canvas.height);
    soft.ctx.imageSmoothingQuality = "high";
    soft.ctx.drawImage(small.canvas, 0, 0, canvas.width, canvas.height);
    return soft;
  }

  /** Overspray that creeps under the plate, kept only as specks. */
  private makeHaze() {
    const haze = this.blurred(5);
    const { canvas } = haze;
    haze.ctx.globalCompositeOperation = "destination-in";
    haze.ctx.fillStyle = haze.ctx.createPattern(this.specks(), "repeat")!;
    haze.ctx.fillRect(0, 0, canvas.width, canvas.height);
    this.haze = haze;
  }

  private specks() {
    if (!this.grain) {
      const grain = surface(256, 256);
      const image = grain.ctx.createImageData(256, 256);
      const next = random(9);
      for (let i = 0; i < 256 * 256; i++) image.data[i * 4 + 3] = next() < 0.2 ? 90 + next() * 165 : 0;
      grain.ctx.putImageData(image, 0, 0);
      this.grain = grain;
    }
    return this.grain.canvas;
  }

  /** Oiled manila board, brown from years of use, held by two bits of masking tape. */
  private makeBoard() {
    const { canvas } = this.openings!;
    const board = surface(canvas.width, canvas.height);
    const { ctx } = board;
    const { x, y, w, h } = this.plateBox;
    ctx.scale(this.scale, this.scale);
    const fill = ctx.createLinearGradient(x, y, x + w * 0.7, y + h);
    fill.addColorStop(0, "#c39a5a");
    fill.addColorStop(0.5, "#b18647");
    fill.addColorStop(1, "#a0753a");
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 5);
    ctx.fill();
    ctx.globalCompositeOperation = "source-atop";
    ctx.globalAlpha = 0.09;
    ctx.fillStyle = ctx.createPattern(this.specks(), "repeat")!;
    ctx.fillRect(x, y, w, h);
    // Old jobs left a dark rim of paint around every opening, which also makes the lettering readable.
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 0.4;
    ctx.drawImage(this.blurred(8).canvas, 0, 0);
    ctx.globalAlpha = 0.7;
    ctx.drawImage(this.blurred(3).canvas, 0, 0);
    ctx.restore();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "rgb(255 236 196 / .35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    ctx.globalCompositeOperation = "source-over";
    const tape = clamp(this.width / 760, 0.62, 1);
    for (const [tx, ty, turn] of [[x + 6, y + 8, -0.72], [x + w - 6, y + 8, 0.72], [x + 6, y + h - 8, 0.72], [x + w - 6, y + h - 8, -0.72]]) {
      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(turn);
      ctx.scale(tape, tape);
      ctx.fillStyle = "rgb(236 226 198 / .94)";
      ctx.fillRect(-34, -10, 68, 20);
      ctx.fillStyle = "rgb(120 96 50 / .1)";
      for (let i = -30; i < 34; i += 7) ctx.fillRect(i, -10, 1, 20);
      ctx.restore();
    }
    this.board = board;
  }

  /** One burst from the can: dense in the middle, separate droplets at the rim. */
  private makeNozzle() {
    if (this.nozzle) return;
    const nozzle = surface(240, 240);
    const next = random(41);
    const { ctx } = nozzle;
    const core = ctx.createRadialGradient(120, 120, 0, 120, 120, 76);
    core.addColorStop(0, "rgb(0 0 0 / .85)");
    core.addColorStop(0.45, "rgb(0 0 0 / .5)");
    core.addColorStop(1, "rgb(0 0 0 / 0)");
    ctx.fillStyle = core;
    ctx.fillRect(0, 0, 240, 240);
    ctx.fillStyle = "#000";
    for (let i = 0; i < 1500; i++) {
      const distance = 48 * Math.sqrt(-2 * Math.log(1 - next() * 0.96));
      const angle = next() * Math.PI * 2;
      const size = 0.7 + next() * next() * 2.2;
      ctx.globalAlpha = 0.35 + next() * 0.5;
      ctx.beginPath();
      ctx.arc(120 + Math.cos(angle) * distance, 120 + Math.sin(angle) * distance, size, 0, Math.PI * 2);
      ctx.fill();
    }
    this.nozzle = nozzle;
  }

  private measure() {
    this.columns = Math.ceil(this.width / CELL);
    this.rows = Math.ceil(this.height / CELL);
    this.wet = new Float32Array(this.columns * this.rows);
    this.cut = new Uint8Array(this.columns * this.rows);
    this.cutCells = 0;
    const { canvas, ctx } = this.openings!;
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.columns; c++) {
        const x = Math.min(canvas.width - 1, Math.round((c + 0.5) * CELL * this.scale));
        const y = Math.min(canvas.height - 1, Math.round((r + 0.5) * CELL * this.scale));
        if (data[(y * canvas.width + x) * 4 + 3] < 128) continue;
        this.cut[r * this.columns + c] = 1;
        this.cutCells++;
      }
    }
  }

  private draw(run = 1) {
    if (!this.openings || !this.coat || !this.haze || !this.board || !this.mark) return;
    const { width, height } = this.wood;
    const { x, y, w, h } = this.plateBox;
    const s = this.scale;

    const wood = this.wood.getContext("2d")!;
    wood.setTransform(1, 0, 0, 1, 0, 0);
    wood.globalCompositeOperation = "source-over";
    wood.clearRect(0, 0, width, height);
    wood.fillStyle = "#000";
    wood.beginPath();
    wood.rect(0, 0, width, height);
    wood.roundRect(x * s, y * s, w * s, h * s, 5 * s);
    wood.fill("evenodd");
    wood.globalAlpha = 0.5;
    wood.drawImage(this.haze.canvas, 0, 0);
    wood.globalAlpha = 1;
    wood.drawImage(this.openings.canvas, 0, 0);
    wood.globalCompositeOperation = "destination-in";
    wood.drawImage(this.coat.canvas, 0, 0);
    // The grain keeps a little of the paint off the raised fibres.
    wood.globalCompositeOperation = "destination-out";
    wood.globalAlpha = 0.06;
    wood.fillStyle = wood.createPattern(this.specks(), "repeat")!;
    wood.fillRect(0, 0, width, height);
    wood.globalAlpha = 1;
    wood.globalCompositeOperation = "source-over";
    for (const drip of this.drips) this.drawDrip(wood, drip, run);
    wood.setTransform(1, 0, 0, 1, 0, 0);
    wood.globalCompositeOperation = "source-in";
    wood.fillStyle = this.mark.ink;
    wood.fillRect(0, 0, width, height);

    const plate = this.plate.getContext("2d")!;
    plate.setTransform(1, 0, 0, 1, 0, 0);
    plate.globalCompositeOperation = "source-over";
    plate.clearRect(0, 0, width, height);
    plate.drawImage(this.coat.canvas, 0, 0);
    plate.globalCompositeOperation = "source-in";
    plate.fillStyle = this.mark.ink;
    plate.fillRect(0, 0, width, height);
    plate.globalCompositeOperation = "destination-in";
    plate.drawImage(this.board.canvas, 0, 0);
    plate.globalCompositeOperation = "destination-over";
    plate.drawImage(this.board.canvas, 0, 0);
    plate.globalCompositeOperation = "destination-out";
    plate.drawImage(this.openings.canvas, 0, 0);
  }

  /** Thin at the letter, wider on the way down, with a bead where it stopped. */
  private drawDrip(ctx: CanvasRenderingContext2D, drip: Drip, run: number) {
    const length = drip.length * run;
    if (length < 1) return;
    ctx.setTransform(this.scale, 0, 0, this.scale, 0, 0);
    ctx.fillStyle = "#000";
    const { x, y, width } = drip;
    ctx.beginPath();
    ctx.moveTo(x - width * 1.1, y);
    ctx.quadraticCurveTo(x - width * 0.5, y + 4, x - width * 0.5, y + length * 0.4);
    ctx.lineTo(x - width, y + length);
    ctx.arc(x, y + length, width, Math.PI, 0, true);
    ctx.lineTo(x + width * 0.5, y + length * 0.4);
    ctx.quadraticCurveTo(x + width * 0.5, y + 4, x + width * 1.1, y);
    ctx.fill();
  }
}

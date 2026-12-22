import * as bench from "./bench-tools";
import { rgb, SIZE, type Blob, type Tank } from "./marbling";
import { grainTile, overlay, print } from "./paper";
import { begin, finish, PALETTES, PATTERNS, PIGMENTS, type Making, type Paint, type Palette, type Pattern } from "./patterns";
import { STOCK } from "./sheets";
import { TANK_SHADER } from "./tank-shader";

type Point = [number, number];
export type Tool = "stylus" | "comb" | 0 | 1 | 2 | 3 | 4;
/** Pixels on the stage. `turn` is in degrees, about the middle of the left edge. */
export type Spot = { left: number; top: number; width: number; height: number; turn?: number };
export type Layout = { tank: Spot; tools: Record<Tool, Spot>; card: Spot | null; advice: Spot };
export type Phase = "making" | "ready" | "printing" | "bare";
type Listener = { layout(layout: Layout): void; phase(phase: Phase): void; printed(sheet: HTMLCanvasElement, from: Paint): void };

/** Millimetres. The water lies 50 mm below the rim, seen from 2.4 m up, so it looks slightly smaller than the bench. */
const TANK = { w: 500, h: 350, rim: 15, depth: 50, camera: 2400 };
const { w: SW, h: SH } = bench.SHEET;
const SHEET_AT: Point = [(TANK.w - SW) / 2, (TANK.h - SH) / 2];
type Scene = { size: Point; tray: Point; jars: Point[]; brush: { angle: number; length: number }; comb: Point; rest: Point; stack: Point; pile: [number, number, number][]; card: Spot | null; advice: Spot };
const rad = (degrees: number) => (degrees * Math.PI) / 180;
const row = (x: number, y: number, gap: number): Point[] => [0, 1, 2, 3, 4].map((i) => [x + i * gap, y]);
const SCENES: Record<"wide" | "tall", Scene> = {
  wide: {
    size: [1000, 572], tray: [46, 60], jars: row(80, 506, 68), brush: { angle: rad(-38), length: 74 }, comb: [410, 494], rest: [292, 26],
    stack: [806, 436], pile: [[806, 122, -4], [796, 128, 2.6], [803, 124, -0.8]], card: { left: 672, top: 190, width: 268, height: 356 }, advice: { left: 412, top: 530, width: 226, height: 36 },
  },
  tall: {
    size: [620, 886], tray: [45, 78], jars: row(74, 518, 66), brush: { angle: rad(-38), length: 64 }, comb: [40, 580], rest: [372, 24],
    stack: [180, 768], pile: [[438, 772, 3.4], [430, 766, -1.5], [434, 770, 1]], card: null, advice: { left: 288, top: 558, width: 304, height: 60 },
  },
};
/** The way tools point in the hand, and the way the stylus leans on the rim. */
const HAND = rad(45);
const LEAN = rad(-62);
const PRINTING = [["carry", 0.6], ["lay", 0.8], ["rest", 0.35], ["peel", 1.15], ["away", 0.7], ["skim", 1.05]] as const;
/** The step that puts the sheet on the pile. */
const AWAY = 4;
type Printing = { step: number; t: number; wet: HTMLCanvasElement; sheet: HTMLCanvasElement };
type Stroke = { drop?: Blob; age: number; at: Point; tines?: Point[]; along?: Point };

const ease = (t: number) => t * t * (3 - 2 * t);
const canvasOf = (w: number, h: number) => Object.assign(document.createElement("canvas"), { width: w, height: h });

export class TankScene {
  private gl: WebGL2RenderingContext | null;
  private at: Record<string, WebGLUniformLocation | null> = {};
  private benchTexture: WebGLTexture | null = null;
  private paintTexture: WebGLTexture | null = null;
  private buffer: WebGLFramebuffer | null = null;
  /** Stands in where there is no WebGL: a flat bench and tray. */
  private flat: CanvasRenderingContext2D | null = null;
  private spare: HTMLCanvasElement | null = null;
  private readonly props: CanvasRenderingContext2D;
  private readonly hand: CanvasRenderingContext2D;
  private readonly paint = canvasOf(1, 1);

  private scene = SCENES.wide;
  private scale = 1;
  private ratio = 1;
  private origin: Point = [0, 0];
  private tank: Tank | null = null;
  private making: Making | null = null;
  private made: Paint = { pattern: PATTERNS[0], palette: PALETTES[0] };
  private tool: Tool = "stylus";
  private pointer: Point | null = null;
  private stroke: Stroke | null = null;
  private trail: Point[] = [];
  private ripples: { at: Point; age: number; height: number }[] = [];
  private pile: HTMLCanvasElement[] = [];
  private readonly old: HTMLCanvasElement[] = [];
  private printing: Printing | null = null;
  private stale = { paint: true, props: true, hand: true };
  private frame = 0;
  private last = 0;
  private clock = 0;
  private seen = true;
  private readonly watch: IntersectionObserver;

  constructor(private view: HTMLCanvasElement, props: HTMLCanvasElement, hand: HTMLCanvasElement, private readonly tell: Listener) {
    this.props = props.getContext("2d")!;
    this.hand = hand.getContext("2d")!;
    this.gl = view.getContext("webgl2", { antialias: false, alpha: false });
    if (this.gl && !this.build(this.gl)) this.gl = null;
    if (!this.gl) {
      this.flat = view.getContext("2d");
      if (!this.flat) {
        // The shader failed after the canvas had become a WebGL one for good. Lay a plain canvas over it.
        this.spare = canvasOf(1, 1);
        view.after(this.spare);
        this.view = this.spare;
        this.flat = this.spare.getContext("2d");
      }
    }
    this.watch = new IntersectionObserver((entries) => { this.seen = entries[entries.length - 1].isIntersecting; });
    this.watch.observe(this.view);
    this.fillPile();
    this.frame = requestAnimationFrame(this.tick);
  }

  dispose() {
    cancelAnimationFrame(this.frame);
    this.watch.disconnect();
    this.spare?.remove();
    for (const texture of [this.benchTexture, this.paintTexture]) this.gl?.deleteTexture(texture);
  }

  private build(gl: WebGL2RenderingContext): boolean {
    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, "#version 300 es\nin vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }"], [gl.FRAGMENT_SHADER, TANK_SHADER]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.bindAttribLocation(program, 0, "a");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
    gl.useProgram(program);
    for (const name of ["uRes", "uO", "uScene", "uS", "uT", "uRim", "uDepth", "uTray", "uLiq", "uCam", "uPass", "uBg", "uPat", "uRip", "uDim"]) this.at[name] = gl.getUniformLocation(program, name);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    [this.benchTexture, this.paintTexture] = [0, 1].map((unit) => {
      const texture = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      for (const key of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, key, gl.LINEAR);
      for (const key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, key, gl.CLAMP_TO_EDGE);
      return texture;
    });
    this.buffer = gl.createFramebuffer();
    gl.uniform1i(this.at.uBg, 0);
    gl.uniform1i(this.at.uPat, 1);
    return true;
  }

  // ---------- Layout ----------

  /** Where the water's corner is on the bench, and how much smaller it looks from up there. */
  private water() {
    const { size, tray } = this.scene, k = TANK.camera / (TANK.camera + TANK.depth);
    return { x: size[0] / 2 + (tray[0] + TANK.rim - size[0] / 2) * k, y: size[1] / 2 + (tray[1] + TANK.rim - size[1] / 2) * k, k };
  }
  private toWater([x, y]: Point): Point { const q = this.water(); return [(x - q.x) / q.k, (y - q.y) / q.k]; }

  resize(width: number, height: number) {
    const fit = ({ size }: Scene) => Math.min(width / size[0], height / size[1]);
    this.scene = fit(SCENES.wide) >= fit(SCENES.tall) ? SCENES.wide : SCENES.tall;
    this.scale = fit(this.scene);
    this.ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.origin = [(width - this.scene.size[0] * this.scale) / 2, (height - this.scene.size[1] * this.scale) / 2];
    for (const canvas of [this.view, this.props.canvas, this.hand.canvas]) {
      canvas.width = Math.round(width * this.ratio);
      canvas.height = Math.round(height * this.ratio);
    }
    const s = this.scale * this.ratio;
    this.paint.width = Math.round(TANK.w * s);
    this.paint.height = Math.round(TANK.h * s);
    this.stale = { paint: true, props: true, hand: true };
    this.drawBench();
    this.tell.layout(this.layout());
  }

  private layout(): Layout {
    const { jars, comb, card, advice } = this.scene, q = this.water(), [ox, oy] = this.origin, k = this.scale;
    const spot = (left: number, top: number, width: number, height: number): Spot => ({ left: ox + left * k, top: oy + top * k, width: width * k, height: height * k });
    const round = ([x, y]: Point) => spot(x - 30, y - 30, 60, 60);
    const [rx, ry] = this.resting(), out = { x: rx + Math.cos(LEAN) * 40, y: ry + Math.sin(LEAN) * 40 };
    return {
      tank: spot(q.x, q.y, TANK.w * q.k, TANK.h * q.k),
      tools: {
        0: round(jars[0]), 1: round(jars[1]), 2: round(jars[2]), 3: round(jars[3]), 4: round(jars[4]),
        comb: spot(comb[0] - 4, comb[1] - 14, bench.COMB.length + 8, 52),
        stylus: { ...spot(out.x, out.y - 9, 140, 18), turn: (LEAN * 180) / Math.PI },
      },
      advice: spot(advice.left, advice.top, advice.width, advice.height),
      card: card && spot(card.left, card.top, card.width, card.height),
    };
  }

  private resting(): Point { const q = this.water(), { rest } = this.scene; return [q.x + rest[0] * q.k, q.y + rest[1] * q.k]; }
  private get stylusRests() { return !this.printing && (this.tool !== "stylus" || !this.pointer); }

  // ---------- Commands ----------

  /** Empty the bath and make a pattern in it, movement by movement. */
  make(pattern: Pattern, palette: Palette, still: boolean) {
    // A sheet already on the paint is still a print: put it on the pile first.
    if (this.printing && this.printing.step <= AWAY) this.stackSheet(this.printing.sheet, false);
    this.printing = null;
    this.stroke = null;
    this.made = { pattern, palette };
    const args = [TANK.w, TANK.h, 2 / (this.scale * this.ratio), pattern, palette, `${pattern.id} ${palette.id}`] as const;
    if (still) {
      this.tank = finish(...args);
      this.making = null;
      this.settle();
    } else {
      const bath = begin(...args, true);
      this.tank = bath.tank;
      this.making = bath.making;
      this.tell.phase("making");
    }
    this.stale = { paint: true, props: true, hand: true };
  }

  private settle() {
    if (!this.tank) return;
    this.tank.margin = 25;
    this.tank.prune();
    this.tell.phase("ready");
  }

  /** Sheets already drying when the page opens. */
  private fillPile() {
    STOCK.slice(1, 3).forEach(({ url }, i) => {
      const image = new Image();
      image.onload = () => {
        const sheet = canvasOf(image.naturalWidth, image.naturalHeight);
        sheet.getContext("2d")!.drawImage(image, 0, 0);
        this.old[i] = sheet;
        this.stale.props = true;
      };
      image.src = url;
    });
  }

  pick(tool: Tool) {
    this.tool = tool;
    this.stale.props = this.stale.hand = true;
  }

  /** Lay a sheet on the paint and lift it off with the pattern on it. */
  lay(still: boolean) {
    if (!this.tank || this.making || this.printing) return;
    const sheet = print(this.tank, [...SHEET_AT, SW, SH], 4, String(this.clock));
    if (still) return this.stackSheet(sheet, true);
    const wet = canvasOf(this.paint.width, this.paint.height);
    wet.getContext("2d")!.drawImage(this.paint, 0, 0);
    this.stroke = null;
    this.printing = { step: 0, t: 0, wet, sheet };
    this.tell.phase("printing");
  }

  private stackSheet(sheet: HTMLCanvasElement, done: boolean) {
    this.pile = [sheet, ...this.pile].slice(0, 3);
    this.stale.props = true;
    this.tell.printed(sheet, this.made);
    if (done) this.clear();
  }
  private clear() {
    this.tank?.clear();
    this.printing = null;
    this.stale.paint = this.stale.hand = true;
    this.tell.phase("bare");
  }

  // ---------- The hand ----------

  private local(x: number, y: number): Point { return this.toWater([(x - this.origin[0]) / this.scale, (y - this.origin[1]) / this.scale]); }
  hover(x: number, y: number) {
    const was = this.pointer;
    this.pointer = this.local(x, y);
    this.stale.hand = true;
    if (!was) this.stale.props = true;
    if (this.stroke) this.trail.push(this.pointer);
  }
  leave() {
    this.pointer = null;
    this.stale.hand = this.stale.props = true;
  }
  press(x: number, y: number) {
    this.hover(x, y);
    if (!this.tank || this.making || this.printing) return;
    const at = this.local(x, y);
    this.trail = [];
    this.stroke = { at, age: 0 };
    if (typeof this.tool === "number") this.letFall(at);
  }
  release(gone: boolean) {
    this.follow();
    if (this.stroke) this.tank?.prune();
    this.stroke = null;
    this.stale.hand = true;
    if (gone) this.leave();
  }

  private letFall(at: Point) {
    const colour = PIGMENTS[this.made.palette.jars[this.tool as number]].rgb;
    this.stroke = { at, age: 0, drop: this.tank!.drop(at[0], at[1], 2.6, colour) };
    this.ripples = [...this.ripples.slice(-11), { at, age: 0, height: 0.045 }];
    this.touched();
  }
  private touched() {
    this.stale.paint = this.stale.hand = true;
    this.tell.phase("ready");
  }

  /** Move the tool in hand along the path the pointer has taken since the last frame. */
  private follow() {
    const { stroke, tank, trail } = this;
    if (!stroke || !tank || !trail.length) return;
    this.trail = [];
    const [x, y] = trail[trail.length - 1];
    if (stroke.drop) {
      if (Math.hypot(x - stroke.drop.cx, y - stroke.drop.cy) > Math.max(7, stroke.drop.r * 1.1)) this.letFall([x, y]);
    } else if (this.tool === "stylus") {
      for (const [px, py] of trail) {
        const dx = px - stroke.at[0], dy = py - stroke.at[1];
        if (Math.hypot(dx, dy) < 0.8) continue;
        tank.comb([[...stroke.at]], dx, dy, 3, 20);
        stroke.at = [px, py];
      }
      this.touched();
    } else {
      const reach = Math.hypot(x - stroke.at[0], y - stroke.at[1]);
      if (!stroke.tines) {
        if (reach < 4) return;
        const [ux, uy] = (stroke.along = [(x - stroke.at[0]) / reach, (y - stroke.at[1]) / reach]);
        stroke.tines = Array.from({ length: bench.COMB.teeth }, (_, i): Point => {
          const aside = (i - (bench.COMB.teeth - 1) / 2) * bench.COMB.gap;
          return [stroke.at[0] - uy * aside, stroke.at[1] + ux * aside];
        });
      }
      // The size is thick: a comb pulled too fast lags behind the hand and catches up.
      for (const start = performance.now(); performance.now() - start < 12;) {
        const dx = x - stroke.at[0], dy = y - stroke.at[1], left = Math.hypot(dx, dy), part = Math.min(1, 6 / left);
        if (left < 0.3) break;
        tank.comb(stroke.tines, dx * part, dy * part, 1.6, 9);
        stroke.at = [stroke.at[0] + dx * part, stroke.at[1] + dy * part];
      }
      if (Math.hypot(x - stroke.at[0], y - stroke.at[1]) >= 0.3) this.trail.push([x, y]);
      this.touched();
    }
  }

  // ---------- Each frame ----------

  private tick = (now: number) => {
    this.frame = requestAnimationFrame(this.tick);
    const dt = Math.min(0.05, (now - (this.last || now)) / 1000);
    this.last = now;
    if (!this.tank) return;
    if (!this.seen) return this.hurry();
    this.clock += dt;
    if (this.making) this.work();
    this.follow();
    const drop = this.stroke?.drop;
    if (drop && this.stroke) {
      this.stroke.age += dt;
      const r = Math.min(32, Math.sqrt(7 + 560 * this.stroke.age));
      if (r - drop.r > 0.7) { this.tank.swell(drop, r); this.stale.paint = true; }
    }
    if (this.printing) this.advance(dt);
    this.ripples = this.ripples.filter((ripple) => (ripple.age += dt) < 2.5);
    if (this.stale.paint) this.drawPaint();
    if (this.stale.props) this.drawProps();
    if (this.stale.hand) this.drawHand();
    this.drawWater();
    this.stale = { paint: false, props: false, hand: false };
    this.view.dataset.drawn = "";
  };

  /** Nobody is watching: finish what was started, so the result is there without the show. */
  private hurry() {
    if (this.making) {
      while (!this.making.next().done);
      this.making = null;
      this.settle();
      this.stale.paint = true;
    }
    if (this.printing) {
      if (this.printing.step > AWAY) this.clear();
      else this.stackSheet(this.printing.sheet, true);
    }
  }

  private work() {
    for (let spent = 0; spent < 1;) {
      const next = this.making!.next();
      if (next.done) { this.making = null; this.settle(); break; }
      spent += next.value;
    }
    this.stale.paint = true;
  }

  private advance(dt: number) {
    const job = this.printing!;
    job.t += dt;
    const [name, length] = PRINTING[job.step];
    if (name === "peel" || name === "away" || name === "skim") this.stale.paint = true;
    this.stale.hand = true;
    if (job.t < length) return;
    job.step++;
    job.t = 0;
    if (name === "away") this.stackSheet(job.sheet, false);
    if (name === "skim") this.clear();
  }

  // ---------- Drawing ----------

  private uniforms(gl: WebGL2RenderingContext, pass: number) {
    const { at, scene, ratio, origin } = this, q = this.water();
    gl.viewport(0, 0, this.view.width, this.view.height);
    gl.uniform2f(at.uRes, this.view.width, this.view.height);
    gl.uniform2f(at.uO, origin[0] * ratio, origin[1] * ratio);
    gl.uniform2f(at.uScene, ...scene.size);
    gl.uniform1f(at.uS, this.scale * ratio);
    gl.uniform1f(at.uRim, TANK.rim);
    gl.uniform1f(at.uDepth, TANK.depth);
    gl.uniform4f(at.uTray, ...scene.tray, TANK.w + TANK.rim * 2, TANK.h + TANK.rim * 2);
    gl.uniform3f(at.uLiq, q.x, q.y, q.k);
    gl.uniform3f(at.uCam, scene.size[0] / 2, scene.size[1] / 2, TANK.camera);
    gl.uniform1i(at.uPass, pass);
  }

  private drawBench() {
    const { gl, view } = this;
    if (!gl) return;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, null);
    gl.bindTexture(gl.TEXTURE_2D, this.benchTexture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, view.width, view.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.buffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.benchTexture, 0);
    gl.bindTexture(gl.TEXTURE_2D, this.paintTexture);
    this.uniforms(gl, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.bindTexture(gl.TEXTURE_2D, this.benchTexture);
  }

  private drawPaint() {
    const { paint, tank, gl } = this, s = this.scale * this.ratio, g = paint.getContext("2d")!;
    g.resetTransform();
    tank!.draw(g, s);
    // Where the sheet has come away, or the skimmer has passed, only a trace of paint is left.
    const job = this.printing;
    if (job && job.step >= 3) {
      const [x, y] = SHEET_AT, name = PRINTING[job.step][0], t = ease(Math.min(1, job.t / PRINTING[job.step][1]));
      g.save();
      g.scale(s, s);
      g.beginPath();
      const lifted = name === "peel" ? this.halves(t).lifted : this.corners();
      lifted.forEach((p) => g.lineTo(...p));
      if (name === "skim") g.rect(-10, -10, TANK.w + 20, (TANK.h + 60) * t - 20);
      g.clip("nonzero");
      g.fillStyle = rgb(SIZE, 0.93);
      g.fillRect(Math.min(0, x), Math.min(0, y), TANK.w, TANK.h);
      g.restore();
    }
    overlay(g, grainTile(), paint.width, paint.height, 0.4);
    if (!gl) return;
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.paintTexture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paint);
  }

  private drawWater() {
    const { gl, at } = this;
    if (!gl) {
      if (this.flat && this.stale.paint) this.drawFlat(this.flat);
      return;
    }
    this.uniforms(gl, 1);
    gl.uniform1f(at.uT, this.clock);
    const rings = new Float32Array(48);
    this.ripples.forEach(({ at: [x, y], age, height }, i) => rings.set([x, y, age, height], i * 4));
    gl.uniform4fv(at.uRip, rings);
    gl.uniform3f(at.uDim, ...this.scene.rest, this.stylusRests ? 0.16 : 0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.benchTexture);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  private drawFlat(g: CanvasRenderingContext2D) {
    const [x, y] = this.scene.tray, q = this.water();
    this.layer(g);
    g.fillStyle = "#4a3021";
    g.fillRect(x, y, TANK.w + TANK.rim * 2, TANK.h + TANK.rim * 2);
    g.drawImage(this.paint, q.x, q.y, TANK.w * q.k, TANK.h * q.k);
  }

  /** Start a layer in bench millimetres. */
  private layer(g: CanvasRenderingContext2D) {
    const s = this.scale * this.ratio;
    g.resetTransform();
    g.clearRect(0, 0, g.canvas.width, g.canvas.height);
    g.setTransform(s, 0, 0, s, this.origin[0] * this.ratio, this.origin[1] * this.ratio);
  }

  private drawProps() {
    const g = this.props, { scene } = this, centre: Point = [scene.size[0] / 2, scene.size[1] / 2];
    this.layer(g);
    for (let i = 0; i < 9; i++) {
      const [x, y] = scene.stack, wobble = Math.sin(i * 12.9) * 2.2, turn = Math.sin(i * 7.3) * 0.02 + 0.012;
      if (i === 0) bench.place(g, null, x, y, turn, 4);
      g.save();
      g.translate(x + wobble, y + Math.cos(i * 5.1) * 2 - i * 0.2);
      g.rotate(turn);
      g.fillStyle = "rgb(120 108 88 / .55)";
      g.fillRect(-SW / 2 + 0.5, -SH / 2 + 0.5, SW, SH);
      bench.sheet(g, 0.93 + i * 0.008);
      g.restore();
    }
    const pile = [...this.pile, ...this.old.filter(Boolean)].slice(0, scene.pile.length);
    for (let i = pile.length - 1; i >= 0; i--) {
      const [x, y, turn] = scene.pile[i];
      bench.place(g, pile[i], x, y, rad(turn), 0);
    }
    scene.jars.forEach(([x, y], i) => bench.jar(g, x, y, centre, PIGMENTS[this.made.palette.jars[i]].rgb, this.tool === i && this.pointer ? null : scene.brush, `jar ${i}`));
    if (this.tool !== "comb" || !this.pointer) bench.comb(g, ...scene.comb, 0, true, 1);
    if (this.stylusRests) bench.stylus(g, ...this.resting(), LEAN, 7);
  }

  private drawHand() {
    const g = this.hand, q = this.water();
    this.layer(g);
    g.translate(q.x, q.y);
    g.scale(q.k, q.k);
    if (this.printing) return this.drawPrinting(g, this.printing);
    if (!this.pointer) return;
    const [x, y] = this.pointer, down = !!this.stroke;
    if (this.tool === "stylus") bench.stylus(g, x, y, HAND, down ? 1 : 12);
    else if (this.tool === "comb") {
      const along = this.stroke?.along, turn = along ? Math.atan2(along[1], along[0]) + Math.PI / 2 : 0;
      const [cx, cy] = along && this.stroke ? this.stroke.at : [x, y];
      bench.comb(g, cx - (Math.cos(turn) * bench.COMB.length) / 2, cy - (Math.sin(turn) * bench.COMB.length) / 2, turn, false, down ? 0 : 7);
    } else bench.brush(g, x, y, HAND, PIGMENTS[this.made.palette.jars[this.tool]].rgb, 118, down ? 2 : 14);
  }

  // ---------- Laying and lifting a sheet ----------

  private corners(): Point[] {
    const [x, y] = SHEET_AT;
    return [[x, y], [x + SW, y], [x + SW, y + SH], [x, y + SH]];
  }

  /** The sheet is peeled from its lower right corner. At `t` it has a fold; one side still lies on the water. */
  private halves(t: number) {
    const [x, y] = SHEET_AT, length = Math.hypot(SW, SH), dir: Point = [-SW / length, -SH / length];
    const run = ((SW * SW + SH * SH) / length) * 1.02 * t, fold: Point = [x + SW + dir[0] * run, y + SH + dir[1] * run];
    const side = ([px, py]: Point) => (px - fold[0]) * dir[0] + (py - fold[1]) * dir[1];
    const cut = (keep: 1 | -1) => {
      const part: Point[] = [], all = this.corners();
      all.forEach((a, i) => {
        const b = all[(i + 1) % 4], sa = side(a) * keep, sb = side(b) * keep;
        if (sa >= 0) part.push(a);
        if (sa >= 0 !== sb >= 0) { const k = sa / (sa - sb); part.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
      });
      return part;
    };
    const mirror = (p: Point): Point => { const d = side(p) * 2; return [p[0] - d * dir[0], p[1] - d * dir[1]]; };
    return { lying: cut(1), lifted: cut(-1), mirror, fold, dir };
  }

  private drawPrinting(g: CanvasRenderingContext2D, { step, t, wet, sheet }: Printing) {
    const [name, length] = PRINTING[step], e = ease(Math.min(1, t / length)), q = this.water();
    const centre: Point = [SHEET_AT[0] + SW / 2, SHEET_AT[1] + SH / 2], bigger = 1 / q.k;
    const outline = (points: Point[]) => { g.beginPath(); points.forEach((p) => g.lineTo(...p)); g.closePath(); };
    const between = (a: Point, b: Point): Point => [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e];
    // Damp paper lying on the paint lets a little colour through.
    const damp = (points: Point[], soaked: number) => {
      const s = this.scale * this.ratio;
      g.save();
      outline(points);
      g.clip();
      g.translate(...centre);
      bench.sheet(g, 0.97);
      g.globalCompositeOperation = "multiply";
      g.globalAlpha = 0.3 * soaked;
      g.drawImage(wet, SHEET_AT[0] * s, SHEET_AT[1] * s, SW * s, SH * s, -SW / 2, -SH / 2, SW, SH);
      g.restore();
    };
    if (name === "carry") {
      bench.place(g, null, ...between(this.toWater(this.scene.stack), centre), 0.012 * (1 - e), 34 * Math.sin(Math.PI * Math.min(1, e * 1.15)) + 12 * e, bigger + (1 - bigger) * e);
    } else if (name === "lay") {
      const [x, y] = SHEET_AT, edge = x + SW * Math.min(1, e * 1.1);
      bench.place(g, null, ...centre, 0, 12 * (1 - e));
      damp([[x, y], [edge, y], [edge, y + SH], [x, y + SH]], e);
    } else if (name === "rest") damp(this.corners(), 1);
    else if (name === "peel") {
      const { lying, lifted, mirror, fold, dir } = this.halves(e);
      if (lying.length > 2) damp(lying, 1);
      if (lifted.length < 3) return;
      const flap = lifted.map(mirror), turn = Math.atan2(2 * dir[0] * dir[1], 2 * dir[0] * dir[0] - 1);
      bench.shadow(g, () => { flap.forEach((p) => g.lineTo(...p)); g.closePath(); }, 0.42, 7, 4, 6);
      g.save();
      outline(flap);
      g.clip();
      g.save();
      g.translate(...mirror(centre));
      g.rotate(turn);
      g.drawImage(sheet, -SW / 2, -SH / 2, SW, SH);
      g.restore();
      const curl = g.createLinearGradient(...fold, fold[0] + dir[0] * 22, fold[1] + dir[1] * 22);
      curl.addColorStop(0, "rgb(40 28 18 / .35)");
      curl.addColorStop(0.25, "rgb(255 255 255 / .4)");
      curl.addColorStop(1, "rgb(255 255 255 / 0)");
      g.fillStyle = curl;
      g.fillRect(-TANK.w, -TANK.h, TANK.w * 3, TANK.h * 3);
      g.restore();
    } else if (name === "away") {
      const { mirror, dir } = this.halves(1), [px, py, end] = this.scene.pile[0], from = Math.atan2(2 * dir[0] * dir[1], 2 * dir[0] * dir[0] - 1);
      bench.place(g, sheet, ...between(mirror(centre), this.toWater([px, py])), from + (rad(end) - from) * e, 24 * Math.sin(Math.PI * e) + 4 * (1 - e), 1 + (bigger - 1) * e);
    } else {
      // A strip of newsprint drawn down the bath takes the rest of the paint with it.
      const y = (TANK.h + 60) * e - 30;
      bench.shadow(g, () => g.rect(-14, y - 22, TANK.w + 28, 22), 0.4, 4, 3, 4);
      g.fillStyle = "#d8d3c7";
      g.fillRect(-14, y - 22, TANK.w + 28, 22);
      g.fillStyle = "rgb(70 60 50 / .2)";
      g.fillRect(-14, y - 2.4, TANK.w + 28, 2.4);
    }
  }
}

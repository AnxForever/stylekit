import type { Design } from "./colourways";
import { drawCard } from "./label-card";
import { LABEL_SHADER } from "./label-shader";

export type Place = { x: number; y: number; w: number; h: number };
type Uniforms = Record<string, WebGLUniformLocation | null>;
type Program = { program: WebGLProgram; at: Uniforms };

const NAMES = ["uArt", "uPrev", "uTop", "uDpr", "uSS", "uExpo", "uSeam", "uMM", "uLow", "uFell", "uBare", "uSewn", "uAround",
  "uSeat", "uTurn", "uBase", "uWasBase", "uLight", "uCam", "uLab", "uPit", "uDen", "uYarn", "uWas"];
/** How far a loose label is turned, in radians. */
const LOOSE = -0.045;

const linear = (hex: string) => [1, 3, 5].map((i) => {
  const v = parseInt(hex.slice(i, i + 2), 16) / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
});
const yarns = ({ colourway }: Design) => new Float32Array(colourway.yarns.flatMap(linear));
const ease = (t: number) => t * t * (3 - 2 * t);

/** Weaves a label row by row, then stitches it onto denim. The pointer is the lamp. */
export class LabelLoom {
  private readonly gl: WebGL2RenderingContext;
  private readonly programs: Program[];
  private readonly cards: WebGLTexture[];
  private width = 0;
  private height = 0;
  private ratio = 1;
  private samples = 1;
  private place: Place = { x: 0, y: 0, w: 1, h: 1 };
  private seam = 0;
  private mm = 1;
  private pitch = [1, 1];
  private denim = [3, 3];
  private design: Design | null = null;
  private was: Design | null = null;
  private fell = 0;
  private seat = 0;
  private sewn = 0;
  private around = false;
  private lamp = { x: 0, y: 0, toX: 0, toY: 0, low: 0, toLow: 0 };
  private frame = 0;
  private last = 0;
  private jobs = new Map<string, (now: number) => boolean>();
  /** Ends the weave in progress, if there is one. */
  private finishWeave: (() => void) | null = null;
  private disposed = false;

  constructor(private readonly canvas: HTMLCanvasElement) {
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false });
    if (!gl) throw new Error("WebGL 2 is unavailable");
    this.gl = gl;
    this.programs = [0, 1].map((part) => this.build(part));
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    this.cards = [0, 1].map(() => {
      const texture = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      for (const key of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, key, gl.LINEAR);
      for (const key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, key, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
      return texture;
    });
  }

  private build(part: number): Program {
    const { gl } = this;
    const program = gl.createProgram()!;
    const add = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      return shader;
    };
    add(gl.VERTEX_SHADER, "#version 300 es\nin vec2 a;\nvoid main() { gl_Position = vec4(a, 0., 1.); }");
    const fragment = add(gl.FRAGMENT_SHADER, LABEL_SHADER.replace("#version 300 es", `#version 300 es\n#define PART ${part}`));
    gl.bindAttribLocation(program, 0, "a");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getShaderInfoLog(fragment) || gl.getProgramInfoLog(program) || "Shader failed to link");
    }
    return { program, at: Object.fromEntries(NAMES.map((name) => [name, gl.getUniformLocation(program, name)])) };
  }

  /** Lay the cloth out in CSS pixels. The label stands for one 48 mm wide. */
  resize(width: number, height: number, place: Place, seam: number) {
    this.width = width;
    this.height = height;
    this.ratio = Math.min(devicePixelRatio || 1, 2);
    this.samples = this.ratio < 1.5 ? 2 : 1;
    this.place = place;
    this.seam = seam;
    this.mm = place.w / 48;
    // Yarns land on whole samples. Otherwise every few gaps line up with a pixel column and show as stripes.
    const grid = this.ratio * this.samples;
    const snap = (value: number, half: number) => Math.max(2, Math.round(value * grid * half)) / (grid * half);
    const warp = snap(Math.max(place.w / 340, Math.min(place.w / 150, this.mm * 0.15)), 1);
    this.pitch = [warp, snap(warp * 1.24, 2)];
    this.denim = [snap(Math.max(3, this.mm * 0.42), 1), snap(Math.max(3.4, this.mm * 0.48), 2)];
    this.canvas.width = Math.round(width * this.ratio);
    this.canvas.height = Math.round(height * this.ratio);
    if (!this.lamp.x) Object.assign(this.lamp, { x: place.x + place.w * 0.18, toX: place.x + place.w * 0.18, y: place.y - place.h * 0.45, toY: place.y - place.h * 0.45 });
    if (this.design) {
      this.jobs.delete("weave");
      this.cut(this.design, 0);
      this.was = null;
      this.fell = this.rows;
      this.finishWeave?.();
      // A new size takes a different number of stitches. A label being sewn counts them as it goes.
      if (this.seat === 1 && !this.jobs.has("sew")) this.sewn = this.stitches;
    }
    this.wake();
  }

  private get rows() {
    return Math.ceil(this.place.h / this.pitch[1]) + 1;
  }

  private cut(design: Design, slot: number) {
    const { gl } = this;
    const card = drawCard(design, this.place.w, this.place.h, this.pitch[1], this.mm);
    gl.bindTexture(gl.TEXTURE_2D, this.cards[slot]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, card.width, card.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(card.data.buffer));
  }

  /** Draw the current design again, for lettering whose font has just arrived. */
  redraw() {
    if (!this.design) return;
    this.cut(this.design, 0);
    this.wake();
  }

  /** Weave a design from the top down, over the previous one or over bare warp. */
  weave(design: Design, still: boolean, done: () => void) {
    const before = this.design;
    if (before) this.cut(before, 1);
    this.was = before;
    this.design = design;
    this.cut(design, 0);
    const finish = this.finishWeave = () => { this.finishWeave = null; this.fell = this.rows; done(); };
    if (still) { this.jobs.delete("weave"); finish(); return this.wake(); }
    this.fell = 0;
    this.run("weave", before ? 1100 : 1900, (t) => { this.fell = Math.floor(this.rows * t); }, finish);
  }

  /** Press the label flat, then sew it down a stitch at a time. */
  sew(around: boolean, still: boolean, done: () => void) {
    this.around = around;
    const finish = () => { this.seat = 1; this.sewn = this.stitches; done(); };
    if (still) { this.jobs.delete("sew"); finish(); return this.wake(); }
    this.run("sew", 320 + this.stitches * (around ? 26 : 60), (t, elapsed) => {
      this.seat = ease(Math.min(1, elapsed / 320));
      this.sewn = Math.floor(this.stitches * Math.max(0, (t - 0.12) / 0.88));
    }, finish);
  }

  unpick(still: boolean, done: () => void) {
    const from = this.sewn;
    const finish = () => { this.seat = 0; this.sewn = 0; done(); };
    if (still) { this.jobs.delete("sew"); finish(); return this.wake(); }
    this.run("sew", 520, (t) => { this.sewn = Math.floor(from * (1 - Math.min(1, t / 0.6))); this.seat = 1 - ease(Math.max(0, (t - 0.6) / 0.4)); }, finish);
  }

  private get stitches() {
    const { mm, place } = this;
    const count = (length: number, spare: number) => Math.floor((length - mm * spare) / (mm * 2.95));
    return 2 * count(place.h, 1.2) + (this.around ? 2 * count(place.w, 3.4) : 0);
  }

  light(x: number, y: number) {
    this.lamp.toX = x;
    this.lamp.toY = y;
    this.wake();
  }

  /** Hold the lamp low so the yarns stand out in relief. */
  lower(low: boolean) {
    this.lamp.toLow = low ? 1 : 0;
    this.wake();
  }

  private run(name: string, duration: number, step: (t: number, elapsed: number) => void, done: () => void) {
    let start = 0;
    this.jobs.set(name, (now) => {
      start ||= now;
      const elapsed = now - start;
      if (elapsed < duration) { step(elapsed / duration, elapsed); return true; }
      done();
      return false;
    });
    this.wake();
  }

  private wake() {
    if (this.frame || this.disposed) return;
    this.last = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    this.frame = 0;
    const dt = Math.min(50, Math.max(0, now - this.last)) / 1000;
    this.last = now;
    for (const [name, job] of [...this.jobs]) if (!job(now) && this.jobs.get(name) === job) this.jobs.delete(name);
    const { lamp } = this;
    const follow = 1 - Math.exp(-dt * 14);
    lamp.x += (lamp.toX - lamp.x) * follow;
    lamp.y += (lamp.toY - lamp.y) * follow;
    lamp.low += (lamp.toLow - lamp.low) * (1 - Math.exp(-dt * 6));
    const moving = Math.hypot(lamp.toX - lamp.x, lamp.toY - lamp.y) > 0.4 || Math.abs(lamp.toLow - lamp.low) > 0.004;
    this.draw();
    if (moving || this.jobs.size) this.frame = requestAnimationFrame(this.tick);
  };

  private draw() {
    if (!this.width || !this.design) return;
    const { gl, canvas, place, mm, lamp, ratio } = this;
    const low = ease(lamp.low);
    const loose = 1 - this.seat;
    const turn = LOOSE * loose;
    const x = place.x;
    const y = place.y + mm * 1.2 * loose;
    gl.viewport(0, 0, canvas.width, canvas.height);
    [gl.TEXTURE0, gl.TEXTURE1].forEach((unit, i) => { gl.activeTexture(unit); gl.bindTexture(gl.TEXTURE_2D, this.cards[i]); });
    gl.activeTexture(gl.TEXTURE0);
    // Denim first, then the label over it within its own box.
    for (const part of [1, 0]) {
      const { program, at } = this.programs[part];
      gl.useProgram(program);
      gl.uniform1i(at.uArt, 0);
      gl.uniform1i(at.uPrev, 1);
      const numbers: Record<string, number> = {
        uTop: canvas.height, uDpr: ratio, uSS: this.samples + (part === 0 && loose ? 1 : 0), uExpo: 1.6 * (1 + 1.3 * low), uSeam: this.seam, uMM: mm, uLow: low,
        uFell: this.fell, uBare: this.was ? 0 : 1, uSewn: this.sewn, uAround: this.around ? 1 : 0, uSeat: this.seat, uTurn: turn,
        uBase: this.design.weave.code ?? 2, uWasBase: (this.was ?? this.design).weave.code ?? 2,
      };
      for (const [name, value] of Object.entries(numbers)) gl.uniform1f(at[name], value);
      gl.uniform3f(at.uLight, lamp.x, lamp.y, 400 - 290 * low);
      gl.uniform3f(at.uCam, this.width / 2, this.height * 0.45, Math.max(this.width, this.height) * 1.7);
      gl.uniform4f(at.uLab, x, y, place.w / 2, place.h / 2);
      gl.uniform2f(at.uPit, this.pitch[0], this.pitch[1]);
      gl.uniform2f(at.uDen, this.denim[0], this.denim[1]);
      gl.uniform3fv(at.uYarn, yarns(this.design));
      gl.uniform3fv(at.uWas, yarns(this.was ?? this.design));
      if (part === 0) {
        const reach = Math.abs(Math.sin(turn)) * place.w + 4;
        gl.enable(gl.BLEND);
        gl.enable(gl.SCISSOR_TEST);
        gl.scissor(
          Math.floor((x - place.w / 2 - reach) * ratio), Math.floor(canvas.height - (y + place.h / 2 + reach) * ratio),
          Math.ceil((place.w + 2 * reach) * ratio), Math.ceil((place.h + 2 * reach) * ratio),
        );
      }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    gl.disable(gl.BLEND);
    gl.disable(gl.SCISSOR_TEST);
    canvas.dataset.drawn = "";
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.jobs.clear();
    for (const { program } of this.programs) this.gl.deleteProgram(program);
    for (const card of this.cards) this.gl.deleteTexture(card);
  }
}

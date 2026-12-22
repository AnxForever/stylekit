import { random, rgb, type Random, type Rgb, type Tank } from "./marbling";

export const PAPER: Rgb = [242, 236, 222];

type Noise = (x: number, y: number) => number;
/** Smooth noise that repeats every `size` pixels. */
function noise(pick: Random, size: number, cells: number): Noise {
  const v = Float32Array.from({ length: cells * cells }, pick);
  return (x, y) => {
    const fx = (x / size) * cells, fy = (y / size) * cells, ix = Math.floor(fx), iy = Math.floor(fy);
    const at = (i: number, j: number) => v[((iy + j) % cells) * cells + ((ix + i) % cells)];
    const ease = (t: number) => t * t * (3 - 2 * t), sx = ease(fx - ix), sy = ease(fy - iy);
    return (at(0, 0) * (1 - sx) + at(1, 0) * sx) * (1 - sy) + (at(0, 1) * (1 - sx) + at(1, 1) * sx) * sy;
  };
}

function tile(size: number, tone: (x: number, y: number) => number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const g = canvas.getContext("2d")!, image = g.createImageData(size, size);
  for (let y = 0, i = 0; y < size; y++) for (let x = 0; x < size; x++, i += 4) {
    image.data[i] = image.data[i + 1] = image.data[i + 2] = tone(x, y);
    image.data[i + 3] = 255;
  }
  g.putImageData(image, 0, 0);
  return canvas;
}

const once = <T,>(make: () => T) => { let made: T | undefined; return () => (made ??= make()); };

/** Grey tiles laid over the colour in soft light: laid paper with its fibres, undissolved pigment, damp paper cockling. */
export const paperTile = once(() => {
  const size = 320, pick = random("paper");
  const a = noise(pick, size, 8), b = noise(pick, size, 32), c = noise(pick, size, 80);
  const canvas = tile(size, (x, y) => 128 + (a(x, y) - 0.5) * 14 + (b(x, y) - 0.5) * 12 + (c(x, y) - 0.5) * 10 + (pick() - 0.5) * 9);
  const g = canvas.getContext("2d")!;
  for (let k = 0; k < 420; k++) {
    const x = pick() * size, y = pick() * size, turn = pick() * Math.PI * 2, length = 3 + pick() * 12, bend = (pick() - 0.5) * 5;
    const dx = Math.cos(turn) * length, dy = Math.sin(turn) * length;
    g.strokeStyle = pick() < 0.6 ? rgb([255, 255, 255], 0.12 + pick() * 0.2) : rgb([60, 50, 40], 0.05 + pick() * 0.08);
    g.lineWidth = 0.5 + pick() * 0.6;
    for (const ox of [-size, 0, size]) for (const oy of [-size, 0, size]) {
      g.beginPath();
      g.moveTo(x + ox, y + oy);
      g.quadraticCurveTo(x + ox + dx / 2 - bend, y + oy + dy / 2 + bend, x + ox + dx, y + oy + dy);
      g.stroke();
    }
  }
  return canvas;
});
export const grainTile = once(() => {
  const pick = random("grain"), a = noise(pick, 256, 64);
  return tile(256, (x, y) => 128 + (a(x, y) - 0.5) * 18 + (pick() - 0.5) * 22);
});
export const cockleTile = once(() => {
  const pick = random("cockle"), a = noise(pick, 128, 6), b = noise(pick, 128, 14);
  return tile(128, (x, y) => 128 + 52 * (Math.sin((x * 0.75 + y * 0.66) * 0.117 + a(x, y) * 5) * 0.6 + (b(x, y) - 0.5) * 0.8));
});

export function overlay(g: CanvasRenderingContext2D, source: HTMLCanvasElement, w: number, h: number, alpha: number) {
  g.save();
  g.globalCompositeOperation = "soft-light";
  g.globalAlpha = alpha;
  g.fillStyle = g.createPattern(source, "repeat")!;
  g.fillRect(0, 0, w, h);
  g.restore();
}

/** Lift part of the bath onto paper. The sheet lies face down on the paint, so the pattern comes off mirrored. */
export function print(tank: Tank, [x, y, w, h]: [number, number, number, number], scale: number, seed: string): HTMLCanvasElement {
  const canvas = document.createElement("canvas"), pick = random(seed);
  const cw = (canvas.width = Math.round(w * scale)), ch = (canvas.height = Math.round(h * scale));
  const g = canvas.getContext("2d")!;
  g.setTransform(-1, 0, 0, 1, cw + x * scale, -y * scale);
  tank.draw(g, scale, PAPER, [x, y, x + w, y + h]);
  g.resetTransform();
  g.fillStyle = rgb(PAPER, 0.07);
  g.fillRect(0, 0, cw, ch);
  // Air caught under the sheet leaves bare specks.
  for (let k = 3 + Math.floor(pick() * 5); k > 0; k--) {
    const r = scale * (0.6 + pick() * pick() * 2.2);
    g.beginPath();
    g.ellipse(cw * (0.08 + pick() * 0.84), ch * (0.08 + pick() * 0.84), r, r * (0.75 + pick() * 0.25), pick() * 3, 0, Math.PI * 2);
    g.fillStyle = rgb(PAPER);
    g.fill();
  }
  overlay(g, paperTile(), cw, ch, 0.95);
  g.globalCompositeOperation = "soft-light";
  g.globalAlpha = 0.7;
  g.drawImage(cockleTile(), 0, 0, cw, ch);
  return canvas;
}

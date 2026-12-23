import { random, rgb, shade, type Rgb } from "./marbling";
import { PAPER, paperTile } from "./paper";

/** Everything here is drawn in millimetres, seen from above, lit from the upper left. */
type G = CanvasRenderingContext2D;
type Path = () => void;
const TURN = Math.PI * 2;

export const COMB = { teeth: 24, gap: 9, length: 230 };
export const SHEET = { w: 297, h: 210 };

/** Canvas shadows ignore the transform, so millimetres are turned into pixels here. */
const pixels = (g: G) => { const m = g.getTransform(); return Math.hypot(m.a, m.b); };

/** The shadow of a shape without the shape: draw it far off the canvas and let the shadow fall back. */
export function shadow(g: G, path: Path, alpha: number, blur: number, dx: number, dy: number) {
  const m = g.getTransform(), k = pixels(g), away = 40000;
  g.save();
  g.setTransform(m.a, m.b, m.c, m.d, m.e - away, m.f);
  g.beginPath();
  path();
  g.shadowColor = rgb([14, 9, 6], alpha);
  g.shadowBlur = blur * k;
  g.shadowOffsetX = away + dx * k;
  g.shadowOffsetY = dy * k;
  g.fillStyle = "#000";
  g.fill();
  g.restore();
}

/** Rounds a flat strip into a rod, `w` thick, lying along x. */
function round(g: G, length: number, w: number, dark = 0.45) {
  const light = g.createLinearGradient(0, -w / 2, 0, w / 2);
  light.addColorStop(0, rgb([255, 235, 210], 0.32));
  light.addColorStop(0.35, rgb([255, 235, 210], 0.06));
  light.addColorStop(0.7, rgb([0, 0, 0], 0.16));
  light.addColorStop(1, rgb([0, 0, 0], dark));
  g.fillStyle = light;
  g.fillRect(-2, -w / 2 - 1, length + 6, w + 2);
}

function grain(g: G, length: number, w: number, wood: Rgb, lines: number, seed: string) {
  const pick = random(seed);
  g.fillStyle = rgb(wood);
  g.fillRect(-2, -w / 2 - 1, length + 6, w + 2);
  for (let i = 0; i < lines; i++) {
    const y = (pick() - 0.5) * w, start = pick() * length * 0.6;
    g.strokeStyle = rgb(shade(wood, 0.45), 0.08 + pick() * 0.16);
    g.lineWidth = 0.25 + pick() * 0.5;
    g.beginPath();
    g.moveTo(start, y);
    g.quadraticCurveTo(start + length * 0.2, y + (pick() - 0.5) * w * 0.2, start + length * (0.3 + pick() * 0.7), y);
    g.stroke();
  }
}

/** A whisk of horsehair bound to a rose twig, bristle tips at the origin, handle running along +x. */
export function brush(g: G, x: number, y: number, angle: number, colour: Rgb, handle: number, lift: number) {
  const pick = random("whisk"), long = 38;
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  shadow(g, () => { g.moveTo(0, -8); g.lineTo(long, -5.5); g.lineTo(44 + handle, -3.4); g.lineTo(44 + handle, 3.4); g.lineTo(long, 5.5); g.lineTo(0, 8); }, 0.45, 2 + lift * 0.5, 1 + lift * 0.7, 1.4 + lift * 0.8);
  g.fillStyle = "#24170f";
  g.beginPath();
  g.moveTo(long, -5); g.lineTo(1.5, -7); g.lineTo(1.5, 7); g.lineTo(long, 5);
  g.fill();
  g.lineCap = "round";
  for (let i = 0; i < 90; i++) {
    const t = (i + pick()) / 90 - 0.5, tip = t * 16 + (pick() - 0.5) * 1.4, wet = long * 0.68 * (0.85 + pick() * 0.3), mid = t * 11 + (tip - t * 11) * (1 - wet / long), tone = pick();
    g.lineWidth = 0.32 + pick() * 0.3;
    g.strokeStyle = tone < 0.3 ? "#1b120c" : tone < 0.75 ? "#3a2618" : "#5a3d28";
    g.beginPath(); g.moveTo(long, t * 11); g.lineTo(wet, mid); g.stroke();
    g.strokeStyle = rgb(shade(colour, tone < 0.25 ? 0.62 : tone < 0.8 ? 0.86 : 1.12));
    g.beginPath(); g.moveTo(wet, mid); g.quadraticCurveTo(wet / 2, (mid + tip) / 2 + (pick() - 0.5) * 0.8, pick() * 2.6, tip); g.stroke();
  }
  g.lineCap = "butt";
  // Waxed thread, wound tight.
  g.translate(37, 0);
  g.fillStyle = "#cdbf9f";
  g.fillRect(0, -5.75, 7, 11.5);
  g.strokeStyle = "rgb(80 62 40 / .55)";
  g.lineWidth = 0.4;
  for (let i = 0; i < 10; i++) { g.beginPath(); g.moveTo(0.35 + i * 0.66, -5.75); g.lineTo(0.1 + i * 0.66, 5.75); g.stroke(); }
  g.save(); g.beginPath(); g.rect(0, -5.75, 7, 11.5); g.clip(); round(g, 7, 11.5); g.restore();
  // The twig is not straight, and swells at the nodes.
  g.translate(7, 0);
  const edge = (side: number) => Array.from({ length: 11 }, (_, i): [number, number] => [(i / 10) * handle, side * (3.8 - i * 0.08 + (i === 4 || i === 8 ? 0.7 : 0) + (pick() - 0.5) * 0.35)]);
  g.beginPath();
  for (const [px, py] of [...edge(-1), ...edge(1).reverse()]) g.lineTo(px, py);
  g.closePath();
  g.clip();
  grain(g, handle, 9, [84, 42, 28], 26, "twig");
  round(g, handle, 7.6);
  g.restore();
}

/** A glazed jar. The camera hangs over the middle of the bench, so jars near the edge show a little of their side. */
export function jar(g: G, x: number, y: number, [cx, cy]: [number, number], colour: Rgb, handle: { angle: number; length: number } | null, seed: string) {
  const pick = random(seed), r = 25, glaze: Rgb = [224, 214, 192];
  const f = 2400 / (2400 - 56), tx = cx + (x - cx) * f, ty = cy + (y - cy) * f, top = r * f;
  const disc = (px: number, py: number, pr: number) => { g.beginPath(); g.arc(px, py, pr, 0, TURN); };
  shadow(g, () => g.arc(x + 4, y + 4, r * 1.05, 0, TURN), 0.6, 12, 10, 11);
  shadow(g, () => g.arc(x, y, r, 0, TURN), 0.65, 2.5, 1.5, 2);
  const side = Math.atan2(ty - y, tx - x);
  g.beginPath();
  g.arc(x, y, r, side + Math.PI / 2, side - Math.PI / 2);
  g.arc(tx, ty, top, side - Math.PI / 2, side + Math.PI / 2);
  g.closePath();
  const wall = g.createLinearGradient(x - r, y - r * 0.6, x + r, y + r * 0.6);
  wall.addColorStop(0, rgb(shade(glaze, 0.98)));
  wall.addColorStop(0.5, rgb(shade(glaze, 0.76)));
  wall.addColorStop(1, rgb(shade(glaze, 0.46)));
  g.fillStyle = wall;
  g.fill();
  const lip = g.createLinearGradient(tx - top, ty - top, tx + top, ty + top);
  lip.addColorStop(0, rgb(shade(glaze, 1.1)));
  lip.addColorStop(0.55, rgb(shade(glaze, 0.92)));
  lip.addColorStop(1, rgb(shade(glaze, 0.68)));
  g.fillStyle = lip;
  disc(tx, ty, top); g.fill();
  // Iron specks, and clay showing where the lip has worn.
  for (let i = 0; i < 26; i++) {
    const a = pick() * TURN, d = top - pick() * 4;
    g.fillStyle = rgb([90, 60, 35], 0.25 + pick() * 0.4);
    disc(tx + Math.cos(a) * d, ty + Math.sin(a) * d, 0.15 + pick() * 0.45); g.fill();
  }
  for (let i = 0; i < 3; i++) {
    const a = pick() * TURN;
    g.fillStyle = "rgb(150 118 86 / .85)";
    g.beginPath(); g.ellipse(tx + Math.cos(a) * (top - 2), ty + Math.sin(a) * (top - 2), 1 + pick() * 2.6, 0.9, a + Math.PI / 2, 0, TURN); g.fill();
  }
  // Paint pulled over the lip, and the level inside.
  for (let i = 0; i < 3; i++) {
    const a = pick() * TURN;
    g.strokeStyle = rgb(shade(colour, 0.9)); g.lineCap = "round"; g.lineWidth = 1.6 + pick() * 2.4;
    g.beginPath(); g.moveTo(tx + Math.cos(a) * (top - 5), ty + Math.sin(a) * (top - 5)); g.lineTo(tx + Math.cos(a) * (top - 0.6 - pick() * 2), ty + Math.sin(a) * (top - 0.6 - pick() * 2)); g.stroke(); g.lineCap = "butt";
  }
  const inside = top - 4.2;
  g.save();
  disc(tx, ty, inside); g.clip();
  g.fillStyle = rgb(shade(glaze, 0.45)); g.fillRect(tx - r, ty - r, r * 2, r * 2);
  const px = cx + (x - cx) * 1.02, py = cy + (y - cy) * 1.02;
  const pool = g.createRadialGradient(px - 3, py - 4, 1, px, py, 21);
  pool.addColorStop(0, rgb(shade(colour, 1.03))); pool.addColorStop(0.8, rgb(colour)); pool.addColorStop(1, rgb(shade(colour, 0.68)));
  g.fillStyle = pool; disc(px, py, 21); g.fill();
  for (let i = 0; i < 14; i++) {
    const a = pick() * TURN, d = pick() * 16, qx = px + Math.cos(a) * d, qy = py + Math.sin(a) * d, l = 2 + pick() * 4, t = pick() * TURN;
    g.strokeStyle = rgb(shade(colour, pick() < 0.55 ? 0.74 : 1.18), 0.5); g.lineWidth = 0.3 + pick() * 0.4;
    g.beginPath(); g.moveTo(qx - Math.cos(t) * l, qy - Math.sin(t) * l); g.quadraticCurveTo(qx + pick() * 3, qy + pick() * 3, qx + Math.cos(t) * l, qy + Math.sin(t) * l); g.stroke();
  }
  const gleam = g.createRadialGradient(px - 7, py - 8, 0, px - 7, py - 8, 9);
  gleam.addColorStop(0, "rgb(255 255 255 / .22)"); gleam.addColorStop(1, "rgb(255 255 255 / 0)");
  g.fillStyle = gleam; g.fillRect(px - 20, py - 20, 40, 40);
  g.restore();
  g.strokeStyle = "rgb(255 255 255 / .7)"; g.lineWidth = 0.9;
  g.beginPath(); g.arc(tx, ty, top - 1.2, Math.PI * 1.08, Math.PI * 1.36); g.stroke();
  if (handle) brush(g, tx - Math.cos(handle.angle) * 15, ty - Math.sin(handle.angle) * 15, handle.angle, colour, handle.length, 6);
}

/** An ash batten set with steel pins. On the bench it lies on its side; in the hand only the pin heads show. */
export function comb(g: G, x: number, y: number, angle: number, lying: boolean, lift: number) {
  const w = 16, at = (i: number) => 7 + (i + 0.5) * COMB.gap;
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  shadow(g, () => {
    g.rect(0, -w / 2, COMB.length, w);
    if (lying) for (let i = 0; i < COMB.teeth; i++) g.rect(at(i) - 0.8, w / 2, 1.6, 23);
  }, 0.48, 2.5 + lift * 0.4, 2.5 + lift, 3 + lift);
  if (lying) for (let i = 0; i < COMB.teeth; i++) {
    const px = at(i), steel = g.createLinearGradient(px - 0.8, 0, px + 0.8, 0);
    [["0", "#2b2f34"], [".3", "#f7f9fb"], [".55", "#aab1b8"], ["1", "#23272b"]].forEach(([stop, tone]) => steel.addColorStop(+stop, tone));
    g.fillStyle = steel;
    g.beginPath(); g.moveTo(px - 0.8, w / 2); g.lineTo(px + 0.8, w / 2); g.lineTo(px, w / 2 + 23); g.fill();
  }
  g.save();
  g.beginPath(); g.roundRect(0, -w / 2, COMB.length, w, 2.2); g.clip();
  grain(g, COMB.length, w, [201, 168, 121], 22, "ash");
  round(g, COMB.length, w, 0.32);
  g.restore();
  for (let i = 0; i < COMB.teeth; i++) {
    const pin = g.createRadialGradient(at(i) - 0.35, -0.35, 0, at(i), 0, 1.05);
    pin.addColorStop(0, "#fff"); pin.addColorStop(0.4, "#c4cad0"); pin.addColorStop(1, "#4b5157");
    g.fillStyle = "rgb(30 25 20 / .5)"; g.beginPath(); g.arc(at(i) + 0.3, 0.35, 1.2, 0, TURN); g.fill();
    g.fillStyle = pin; g.beginPath(); g.arc(at(i), 0, 1, 0, TURN); g.fill();
  }
  g.restore();
}

/** A needle in a boxwood handle, point at the origin. */
export function stylus(g: G, x: number, y: number, angle: number, lift: number) {
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  shadow(g, () => { g.moveTo(0, 0); g.lineTo(26, -1.1); g.lineTo(34, -4); g.lineTo(176, -3.6); g.lineTo(176, 3.6); g.lineTo(34, 4); g.lineTo(26, 1.1); }, 0.45, 2 + lift * 0.45, 1 + lift * 0.7, 1.2 + lift * 0.8);
  const rod = (stops: string[], w: number) => { const f = g.createLinearGradient(0, -w, 0, w); stops.forEach((tone, i) => f.addColorStop(i / (stops.length - 1), tone)); return f; };
  g.fillStyle = rod(["#f2f4f6", "#a3a9b0", "#4a4f55"], 1.2);
  g.beginPath(); g.moveTo(0, 0); g.lineTo(26, -1.15); g.lineTo(26, 1.15); g.fill();
  g.fillStyle = rod(["#f3d79a", "#b98a3c", "#5e4016"], 4);
  g.beginPath(); g.moveTo(26, -2.2); g.lineTo(34, -4); g.lineTo(34, 4); g.lineTo(26, 2.2); g.fill();
  g.translate(34, 0);
  g.beginPath(); g.moveTo(0, -4); g.lineTo(140, -3.6); g.quadraticCurveTo(144, 0, 140, 3.6); g.lineTo(0, 4); g.clip();
  grain(g, 145, 8, [209, 173, 110], 12, "box");
  round(g, 145, 8);
  g.restore();
}

/** A blank sheet centred on the origin. */
export function sheet(g: G, tone = 1) {
  const { w, h } = SHEET;
  g.fillStyle = rgb(shade(PAPER, tone));
  g.fillRect(-w / 2, -h / 2, w, h);
  g.save();
  g.globalCompositeOperation = "soft-light";
  g.globalAlpha = 0.8;
  const fibres = g.createPattern(paperTile(), "repeat")!;
  fibres.setTransform(new DOMMatrix().scale(1 / pixels(g)));
  g.fillStyle = fibres;
  g.fillRect(-w / 2, -h / 2, w, h);
  g.restore();
  daylight(g);
}

export function daylight(g: G) {
  const { w, h } = SHEET, light = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
  light.addColorStop(0, "rgb(255 250 240 / .16)");
  light.addColorStop(0.6, "rgb(255 250 240 / 0)");
  light.addColorStop(1, "rgb(40 25 10 / .1)");
  g.fillStyle = light;
  g.fillRect(-w / 2, -h / 2, w, h);
}

/** A printed or blank sheet somewhere on the bench, `lift` millimetres up. */
export function place(g: G, art: HTMLCanvasElement | null, x: number, y: number, angle: number, lift: number, scale = 1) {
  const { w, h } = SHEET;
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  g.scale(scale, scale);
  shadow(g, () => g.rect(-w / 2, -h / 2, w, h), 0.48, 5 + lift * 0.5, 3 + lift * 0.6, 4 + lift * 0.7);
  if (art) { g.drawImage(art, -w / 2, -h / 2, w, h); daylight(g); } else sheet(g);
  g.restore();
}

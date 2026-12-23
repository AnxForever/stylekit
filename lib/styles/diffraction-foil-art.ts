/**
 * Spectrum strip for the Diffraction Foil CSS fallback: t from -1.25 to 1.25, each stop
 * colored by the grating at |t| (groove period 1500 nm, orders 1-3 weighted 1, 0.5, 0.3,
 * CIE 1931 fit, ACES tone mapping). Silver shows through the black middle, where the
 * diffracted wavelengths fall below the visible range.
 */
export const DIFFRACTION_FOIL_SPECTRUM =
  "linear-gradient(90deg, #d2052d 0%, #dc463f 1.25%, #db8c4e 2.5%, #ceb557 3.75%, #abc75b 5%, #43ce5a 6.25%, #00cd57 7.5%, #00bd55 8.75%, #009562 10%, #005e8f 11.25%, #0417be 12.5%, #5504cc 13.75%, #b200cc 15%, #df00a7 16.25%, #eb6573 17.5%, #e8c479 18.75%, #cade7e 20%, #00e37b 21.25%, #00d777 22.5%, #00a09a 23.75%, #0022d8 25%, #6600e1 26.25%, #4200bb 27.5%, #01001e 28.75%, #000000 30%, #0a0301 31.25%, #cc0027 32.5%, #f7968e 33.75%, #e5f0af 35%, #00eca8 36.25%, #003ded 37.5%, #6d00dd 38.75%, #000000 40%, #000000 60%, #6d00dd 61.25%, #003ded 62.5%, #00eca8 63.75%, #e5f0af 65%, #f7968e 66.25%, #cc0027 67.5%, #0a0301 68.75%, #000000 70%, #01001e 71.25%, #4200bb 72.5%, #6600e1 73.75%, #0022d8 75%, #00a09a 76.25%, #00d777 77.5%, #00e37b 78.75%, #cade7e 80%, #e8c479 81.25%, #eb6573 82.5%, #df00a7 83.75%, #b200cc 85%, #5504cc 86.25%, #0417be 87.5%, #005e8f 88.75%, #009562 90%, #00bd55 91.25%, #00cd57 92.5%, #43ce5a 93.75%, #abc75b 95%, #ceb557 96.25%, #db8c4e 97.5%, #dc463f 98.75%, #d2052d 100%)";

export type Rgb = [number, number, number];

/** Wavelength in nm to linear sRGB: Wyman et al. piecewise-Gaussian fit of CIE 1931. */
export function cie(l: number): Rgb {
  if (l < 380 || l > 780) return [0, 0, 0];
  const g = (x: number, m: number, a: number, b: number) => {
    const t = (x - m) / (x < m ? a : b);
    return Math.exp(-0.5 * t * t);
  };
  const X = 1.056 * g(l, 599.8, 37.9, 31) + 0.362 * g(l, 442, 16, 26.7) - 0.065 * g(l, 501.1, 20.4, 26.2);
  const Y = 0.821 * g(l, 568.8, 46.9, 40.5) + 0.286 * g(l, 530.9, 16.3, 31.1);
  const Z = 1.217 * g(l, 437, 11.8, 36) + 0.681 * g(l, 459, 26, 13.8);
  const rgb = [
    3.2406 * X - 1.5372 * Y - 0.4986 * Z,
    -0.9689 * X + 1.8758 * Y + 0.0415 * Z,
    0.0557 * X - 0.204 * Y + 1.057 * Z,
  ];
  // Pure spectral colors fall outside sRGB: pull toward the gray of equal luminance, then clamp.
  return rgb.map((c) => Math.max(0, Y + (c - Y) * 0.66) * 0.8) as Rgb;
}

const aces = (x: number) => Math.min(1, Math.max(0, (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14)));
const encode = (x: number) => Math.round(255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055));

/** Displayable color of one wavelength, tone-mapped like the foil. */
export function wavelengthColor(l: number, gain = 1.6): Rgb {
  return cie(l).map((v) => encode(aces(v * gain))) as Rgb;
}

/**
 * Grating color for s = |dot(h, k)|: groove period 1500 nm, orders 1-3 weighted 1, 0.5, 0.3.
 */
export function grating(s: number, period = 1500): Rgb {
  const u = s * period;
  const a = cie(u);
  const b = cie(u / 2);
  const c = cie(u / 3);
  return a.map((v, i) => encode(aces((v + 0.5 * b[i] + 0.3 * c[i]) * 1.6))) as Rgb;
}

export const rgbCss = (c: Rgb) => `rgb(${c[0]} ${c[1]} ${c[2]})`;

interface FoilFacet {
  /** Angle of the groove normal, in degrees. */
  groove: number;
  /** Groove period in nm. */
  period: number;
  /** How far the facet leans, added to the light direction. */
  tilt: [number, number];
  /** Outline in percent of the panel. Neighbors stop short of each other, which leaves the crack. */
  points: Array<[number, number]>;
}

/** Cracked-ice film: one panel split into facets, laid out for a 1.8:1 box. */
export const FOIL_FACETS: FoilFacet[] = [
  { groove: 169, period: 1476, tilt: [-0.31, -0.27], points: [[0, 0], [14.6, 0], [10.3, 32.2], [0, 43.8]] },
  { groove: 167, period: 1486, tilt: [0.04, -0.07], points: [[15, 0], [32.3, 0], [38, 31.8], [37.7, 32.6], [23, 38.5], [10.6, 32.2]] },
  { groove: 143, period: 1409, tilt: [0.13, 0.07], points: [[32.7, 0], [55.4, 0], [50.6, 23], [38.3, 31.4]] },
  { groove: 112, period: 1370, tilt: [0.31, 0.11], points: [[55.8, 0], [74.5, 0], [75, 19.1], [62.9, 39.2], [51, 23.1]] },
  { groove: 95, period: 1381, tilt: [-0.14, -0.31], points: [[74.9, 0], [100, 0], [100, 27.1], [87.3, 39.7], [75.4, 19.1]] },
  { groove: 113, period: 1714, tilt: [-0.02, -0.11], points: [[0, 58.3], [0, 44.5], [10.4, 32.8], [22.8, 39.1], [25.2, 67.4], [17, 77.8]] },
  { groove: 47, period: 1631, tilt: [-0.2, 0.09], points: [[25.6, 67.2], [23.2, 39.1], [37.7, 33.3], [41.8, 55.7], [36.3, 70.9]] },
  { groove: 164, period: 1404, tilt: [0.2, 0.07], points: [[42.2, 55.5], [38, 33], [38.3, 32.1], [50.8, 23.6], [62.7, 39.7], [62.8, 51.7], [53.9, 61.6]] },
  { groove: 157, period: 1376, tilt: [0.13, -0.09], points: [[63.1, 51.7], [63.1, 39.7], [75.2, 19.7], [87, 40.3], [85.9, 52.4], [75.2, 67.1]] },
  { groove: 22, period: 1245, tilt: [0.2, 0.13], points: [[100, 27.9], [100, 72.4], [86.3, 52.5], [87.4, 40.3]] },
  { groove: 93, period: 1634, tilt: [-0.09, -0.31], points: [[19.7, 100], [0, 100], [0, 59.1], [16.8, 78.4]] },
  { groove: 33, period: 1555, tilt: [0.09, -0.23], points: [[38.9, 100], [20, 100], [17.2, 78.3], [25.5, 67.9], [36.2, 71.5]] },
  { groove: 93, period: 1572, tilt: [-0.31, 0.25], points: [[55, 100], [39.3, 100], [36.6, 71.3], [42.1, 56.2], [53.8, 62.2]] },
  { groove: 66, period: 1634, tilt: [0.31, -0.02], points: [[74.3, 100], [55.4, 100], [54.2, 62.2], [62.9, 52.2], [75, 67.6]] },
  { groove: 168, period: 1556, tilt: [0.32, -0.04], points: [[100, 73.2], [100, 100], [74.7, 100], [75.4, 67.6], [86.1, 53]] },
];

export interface FoilLamp {
  x: number;
  y: number;
}

const LAMP_HEIGHT = 300;
const radians = (degrees: number) => (degrees * Math.PI) / 180;

/** One grating in linear light: color along k, fading as the light leaves the plane of k. */
function gratingLight(along: number, across: number, period: number): Rgb {
  const strength = Math.exp(-((across / 0.27) ** 2));
  const orders = [cie(Math.abs(along) * period), cie((Math.abs(along) * period) / 2), cie((Math.abs(along) * period) / 3)];
  return [0, 1, 2].map((i) => strength * (orders[0][i] + 0.5 * orders[1][i] + 0.3 * orders[2][i])) as Rgb;
}

const SILVER_TINT = [0.97, 0.97, 1.08];

/** Foil color at one point: brushed silver under two crossed gratings, the first with its normal along k. */
function foilColor(hx: number, hy: number, groove: number, period: number, light: boolean): Rgb {
  const kx = Math.cos(radians(groove));
  const ky = Math.sin(radians(groove));
  const along = hx * kx + hy * ky;
  const across = hy * kx - hx * ky;
  // The brushing scatters white where the light has no component along k.
  const sheen = Math.exp(-((along / 0.14) ** 2));
  const silver = light ? 0.5 + 0.4 * sheen : 0.05 + 0.4 * sheen;
  const gain = light ? 0.32 : 1.5;
  const first = gratingLight(along, across, period);
  const second = gratingLight(across, along, period * 1.07);
  return [0, 1, 2].map((i) => encode(aces(silver * SILVER_TINT[i] + gain * (first[i] + 0.5 * second[i])))) as Rgb;
}

/**
 * Gradient across a width x height box for one groove direction, sampled along k between
 * `from` and `to` (px from the center). The lamp position is relative to the box.
 */
function foilGradient(
  facet: Pick<FoilFacet, "groove" | "period" | "tilt">,
  lamp: FoilLamp,
  width: number,
  height: number,
  [from, to]: [number, number],
  [ox, oy]: [number, number] = [0, 0],
  light = false,
): string {
  const kx = Math.cos(radians(facet.groove));
  const ky = Math.sin(radians(facet.groove));
  // CSS measures a gradient angle from "up", and its line spans the projected box.
  const line = Math.abs(width * kx) + Math.abs(height * ky);
  const base = ox * kx + oy * ky;
  const steps = 8;
  const stops: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const d = from + ((to - from) * i) / steps;
    const dx = lamp.x - (width / 2 + ox + (d - base) * kx);
    const dy = lamp.y - (height / 2 + oy + (d - base) * ky);
    const reach = Math.hypot(dx, dy, LAMP_HEIGHT);
    const color = foilColor(dx / reach + facet.tilt[0], dy / reach + facet.tilt[1], facet.groove, facet.period, light);
    stops.push(`${rgbCss(color)} ${(50 + (100 * d) / line).toFixed(1)}%`);
  }
  return `linear-gradient(${facet.groove + 90}deg, ${stops.join(", ")})`;
}

/** Background of one facet, painted on a layer that covers the whole panel. */
export function facetBackground(facet: FoilFacet, lamp: FoilLamp, width: number, height: number): string {
  const kx = Math.cos(radians(facet.groove));
  const ky = Math.sin(radians(facet.groove));
  const local = facet.points.map(([x, y]) => [((x - 50) / 100) * width, ((y - 50) / 100) * height]);
  const reach = local.map(([x, y]) => x * kx + y * ky);
  const center = [0, 1].map((axis) => local.reduce((sum, p) => sum + p[axis], 0) / local.length) as [number, number];
  const grooves = `repeating-linear-gradient(${facet.groove + 90}deg, rgb(255 255 255 / 0.035) 0 1px, rgb(0 0 0 / 0.035) 1px 3px)`;
  return `${grooves}, ${foilGradient(facet, lamp, width, height, [Math.min(...reach), Math.max(...reach)], center)}`;
}

export const facetClipPath = (facet: FoilFacet) =>
  `polygon(${facet.points.map(([x, y]) => `${x}% ${y}%`).join(", ")})`;

/** Lamp and box used wherever the foil is a still: detail previews and catalog components. */
const STILL = { lamp: { x: 313, y: 16 }, width: 360, height: 200 };

export const stillFacetBackground = (facet: FoilFacet) =>
  facetBackground(facet, STILL.lamp, STILL.width, STILL.height);

/** Cracked-ice panel content for static HTML previews, where no lamp script runs. */
export const foilPanelPreview = FOIL_FACETS.map(
  (facet) =>
    `<span aria-hidden="true" class="absolute inset-0" style="clip-path: ${facetClipPath(facet)}; background: ${stillFacetBackground(facet)}"></span>`,
).join("");

/** Light foil that carries ink, for static previews: silver under the type, color toward one end. */
export const foilLightPreviewStyle = `background: ${foilGradient(
  { groove: 24, period: 1500, tilt: [0, 0] }, { x: 60, y: -10 }, 300, 60, [-150, 150], [0, 0], true)}`;

// Show the strip from `from` to `to` (fractions of its width) across the element.
function spectrumWindow(from: number, to: number) {
  const span = to - from;
  return { size: `${(100 / span).toFixed(1)}% 100%`, position: `${((100 * from) / (1 - span)).toFixed(1)}% 0` };
}

/**
 * Inline style for still foil type: vertical grooves, so the spectrum runs across the letters.
 * Small type needs a smaller `glow`, or the lamp highlight washes the whole word white.
 */
export function foilTextPreviewStyle(from: number, to: number, glow = 120): string {
  const strip = spectrumWindow(from, to);
  return [
    `background-image: radial-gradient(circle at 70% 0%, rgb(255 255 255 / 0.9), rgb(255 255 255 / 0) ${glow}px), ${DIFFRACTION_FOIL_SPECTRUM}, linear-gradient(#e2e1ea, #8f8e9b 55%, #cfced9)`,
    `background-size: 100% 100%, ${strip.size}, 100% 100%`,
    `background-position: 0 0, ${strip.position}, 0 0`,
    "background-repeat: no-repeat",
    "background-blend-mode: screen, screen, normal",
    "-webkit-background-clip: text",
    "background-clip: text",
    "color: transparent",
  ].join("; ");
}

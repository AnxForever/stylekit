import type { Metadata } from "next";
import { canonicalizeEnglishMetadata } from "@/lib/i18n/metadata";
import { getSiteBaseUrl } from "@/lib/site-url";
import { contrastRatio, hexToRgb, normalizeHexInput, type ColorDetail } from "@/lib/styles/color-detail";
import { getAllStyleColors } from "@/lib/styles/colors";

export const COLOR_REFERENCE_PALETTE = "Tailwind CSS 4.1.18, converted from OKLCH to sRGB hex";
export const COLOR_REFERENCE_SOURCES = [
  { name: "Tailwind CSS color documentation", href: "https://tailwindcss.com/docs/colors" },
  { name: "Tailwind CSS 4.1.18 reference palette", href: "https://github.com/tailwindlabs/tailwindcss/blob/v4.1.18/packages/tailwindcss/theme.css" },
  { name: "Tailwind CSS 3.4.17 default colors", href: "https://github.com/tailwindlabs/tailwindcss/blob/v3.4.17/src/public/colors.js" },
  { name: "WCAG 2.2: Contrast (Minimum)", href: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" },
] as const;

const FEATURED_TAILWIND_V3_TOKENS: Partial<Record<string, string>> = {
  "#f8fafc": "slate-50",
  "#f1f5f9": "slate-100",
  "#64748b": "slate-500",
  "#1e293b": "slate-800",
  "#0f172a": "slate-900",
  "#f3f4f6": "gray-100",
  "#6b7280": "gray-500",
  "#ef4444": "red-500",
  "#fbbf24": "amber-400",
  "#38bdf8": "sky-400",
  "#c4b5fd": "violet-300",
  "#a78bfa": "violet-400",
  "#8b5cf6": "violet-500",
  "#f472b6": "pink-400",
  "#ec4899": "pink-500",
};

const FEATURED_COLOR_NAMES: Partial<Record<string, string>> = {
  "#e63946": "Vivid Red",
  "#ccff00": "Electric Lime",
  "#2a9d8f": "Teal",
  "#2c2c2c": "Charcoal Gray",
  "#f5f3ee": "Warm Off-White",
};

function colorLabel(hex: string) {
  const token = FEATURED_TAILWIND_V3_TOKENS[hex];
  return token ? `Tailwind v3 ${token}` : FEATURED_COLOR_NAMES[hex];
}

export interface ColorPairing {
  hex: string;
  contrast: number;
  passesNormalText: boolean;
  styles: { slug: string; name: string }[];
}

/** Co-occurrence is provenance, not a claim of universal aesthetic compatibility. */
export function getActualColorPairings(hex: string): ColorPairing[] {
  const normalized = normalizeHexInput(hex);
  const rgb = normalized ? hexToRgb(normalized) : null;
  if (!rgb || !normalized) return [];
  const pairs = new Map<string, ColorPairing>();
  for (const style of getAllStyleColors()) {
    const swatches = [...new Set(style.swatches.map(normalizeHexInput).filter((value): value is string => value !== null))];
    if (!swatches.includes(normalized)) continue;
    for (const other of swatches) {
      if (other === normalized) continue;
      const otherRgb = hexToRgb(other);
      if (!otherRgb) continue;
      const ratio = contrastRatio(rgb, otherRgb);
      const pair = pairs.get(other) ?? { hex: other, contrast: Number(ratio.toFixed(2)), passesNormalText: ratio >= 4.5, styles: [] };
      pair.styles.push({ slug: style.slug, name: style.nameEn });
      pairs.set(other, pair);
    }
  }
  return [...pairs.values()].sort((a, b) => b.styles.length - a.styles.length || a.hex.localeCompare(b.hex)).slice(0, 6);
}

export function isExactTailwindHex(detail: ColorDetail): boolean {
  // A rounded perceptual distance can be zero even when the hex values differ.
  return detail.hex === detail.tailwind.hex;
}

export function getPreferredTextColor(detail: ColorDetail) {
  const black = { r: 0, g: 0, b: 0 };
  const white = { r: 255, g: 255, b: 255 };
  const blackRatio = contrastRatio(detail.rgb, black);
  const whiteRatio = contrastRatio(detail.rgb, white);
  return blackRatio >= whiteRatio
    ? { hex: "#000000", name: "black", ratio: blackRatio }
    : { hex: "#ffffff", name: "white", ratio: whiteRatio };
}

export function getColorAnswer(detail: ColorDetail) {
  const label = colorLabel(detail.hex);
  const text = getPreferredTextColor(detail);
  const lead = label ? `${detail.hex} (${label})` : detail.hex;
  const match = isExactTailwindHex(detail)
    ? `It exactly matches the sRGB hex approximation of ${detail.tailwind.token} in the reference Tailwind v4 palette.`
    : `The nearest reference Tailwind v4 token is ${detail.tailwind.token} (${detail.tailwind.hex}), not an exact match.`;
  return `${lead} is ${detail.rgbCss}, or ${detail.hslCss}. On this background, ${text.name} text gives ${text.ratio.toFixed(2)}:1 contrast. ${match} ${getColorUsageSummary(detail)}`;
}

/** A concise, source-backed statement of where this exact hex occurs. */
export function getColorUsageSummary(detail: ColorDetail): string {
  if (detail.usedBy.length === 0) {
    return "No curated StyleKit style palette currently uses this color.";
  }

  if (detail.usedBy.length === 1) {
    const usage = detail.usedBy[0];
    const article = usage.role === "accent" ? "an" : "a";
    return `Used as ${article} ${usage.role} color in the ${usage.nameEn} palette.`;
  }

  const roleCounts = new Map<string, number>();
  for (const usage of detail.usedBy) {
    roleCounts.set(usage.role, (roleCounts.get(usage.role) ?? 0) + 1);
  }
  const roles = [...roleCounts.entries()];
  if (roles.length === 1) {
    const [role] = roles[0];
    const article = role === "accent" ? "an" : "a";
    return `Used as ${article} ${role} color in ${detail.usedBy.length} curated StyleKit style palettes.`;
  }

  const roleSummary = roles
    .map(([role, count]) => {
      const article = role === "accent" ? "an" : "a";
      const paletteWord = count === 1 ? "palette" : "palettes";
      const verb = count === 1 ? "uses" : "use";
      return `${count} ${paletteWord} ${verb} it as ${article} ${role} color`;
    })
    .join(" and ");

  return `Used in ${detail.usedBy.length} curated StyleKit style palettes; ${roleSummary}.`;
}

function getColorMetadataUsageSummary(detail: ColorDetail): string {
  if (detail.usedBy.length === 0) {
    return "Not currently used in a curated style palette.";
  }

  if (detail.usedBy.length === 1) {
    const usage = detail.usedBy[0];
    const article = usage.role === "accent" ? "an" : "a";
    return `Used as ${article} ${usage.role} in ${usage.nameEn}.`;
  }

  return `Used in ${detail.usedBy.length} style palettes.`;
}

export function getColorFaq(detail: ColorDetail) {
  const text = getPreferredTextColor(detail);
  return [
    { question: `What color is ${detail.hex}?`, answer: getColorAnswer(detail) },
    { question: `What text color should I use on ${detail.hex}?`, answer: `${text.name[0].toUpperCase()}${text.name.slice(1)} (${text.hex}) has the higher black-or-white contrast against ${detail.hex}: ${text.ratio.toFixed(2)}:1. This calculation assumes opaque, flat sRGB colors. Normal text requires 4.5:1 and large text 3:1 under WCAG 2.2 SC 1.4.3; it is not a complete accessibility assessment.` },
    { question: `How can I use exactly ${detail.hex} in Tailwind CSS?`, answer: `Use bg-[${detail.hex}], text-[${detail.hex}], or a CSS custom property instead of substituting a nearby named token. The reference palette is ${COLOR_REFERENCE_PALETTE}; newer Tailwind versions and custom themes can differ.` },
  ];
}

export function buildColorDetailMetadata(detail: ColorDetail): Metadata {
  const exactToken = isExactTailwindHex(detail) ? detail.tailwind.token : null;
  const tailwindLead = exactToken
    ? `Exact Tailwind v4: ${exactToken}.`
    : `Nearest Tailwind v4: ${detail.tailwind.token} (not exact).`;
  const label = colorLabel(detail.hex);
  const text = getPreferredTextColor(detail);
  const title = label
    ? `${detail.hex} ${label}: RGB, CSS & Contrast`
    : `${detail.hex} Hex Color Code: RGB, CSS & Contrast`;
  const description = `${detail.hex}: ${detail.rgbCss}; ${detail.hslCss}. Use ${text.name} text for ${text.ratio.toFixed(2)}:1 contrast. ${tailwindLead} ${getColorMetadataUsageSummary(detail)}`;
  return canonicalizeEnglishMetadata({
    title, description,
    openGraph: { title: `${title} | StyleKit`, description, type: "website" },
    twitter: { card: "summary", title: `${title} | StyleKit`, description },
  }, `/colors/${detail.hex.slice(1)}`);
}

export function buildColorDetailJsonLd(detail: ColorDetail) {
  const base = getSiteBaseUrl();
  const url = `${base}/en/colors/${detail.hex.slice(1)}`;
  return {
    "@context": "https://schema.org", "@type": "WebPage", "@id": `${url}#webpage`,
    name: `${detail.hex} hex color, pairings, and contrast`, description: getColorAnswer(detail),
    url, inLanguage: "en", citation: COLOR_REFERENCE_SOURCES.map((source) => source.href),
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Colors", item: `${base}/en/colors` },
        { "@type": "ListItem", position: 2, name: detail.hex, item: url },
      ],
    },
  };
}

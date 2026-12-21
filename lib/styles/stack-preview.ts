import { getStyleTokens } from "./tokens-registry";
import type { DesignStyle } from "./types";

export interface StackPreviewTokens {
  surface: string;
  surfaceAlt: string;
  surfaceInk: string;
  ink: string;
  inkMuted: string;
  border: string;
  borderColor: string;
  radius: string;
  shadow: string;
  heading: string;
  body: string;
  button: string;
  primaryHex: string;
  secondaryHex: string;
  accentHex: string;
  accentInk: string;
}

function withoutVariants(value: string | undefined): string {
  if (!value) return "";
  return value
    .split(/\s+/)
    .filter((token) => token && !/^[a-z-]+:/i.test(token))
    .join(" ");
}

function firstBaseClass(value: string | undefined, fallback: string): string {
  if (!value) return fallback;
  return value.split(/\s+/).find((token) => token && !/^[a-z-]+:/i.test(token)) ?? fallback;
}

function readableInk(hex: string): string {
  const normalized = hex.replace("#", "");
  if (normalized.length !== 6 || !/^[0-9a-f]{6}$/i.test(normalized)) return "#111111";
  const red = Number.parseInt(normalized.slice(0, 2), 16);
  const green = Number.parseInt(normalized.slice(2, 4), 16);
  const blue = Number.parseInt(normalized.slice(4, 6), 16);
  const luminance = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
  return luminance > 0.58 ? "#111111" : "#ffffff";
}

/**
 * Compact, non-responsive style tokens for the composed stack preview.
 *
 * The style tokens are authored for full pages, so responsive variants are
 * removed here: the preview is a controlled miniature, not another breakpoint.
 */
export function getStackPreviewTokens(style: DesignStyle): StackPreviewTokens {
  const tokens = getStyleTokens(style.slug);
  const primaryHex = style.colors.primary;
  const secondaryHex = style.colors.secondary;
  const accentHex = style.colors.accent[0] ?? primaryHex;
  const borderWidth = firstBaseClass(tokens?.border.width, "border");
  const borderColor = firstBaseClass(tokens?.border.color, "border-zinc-200");
  const buttonClasses = [
    withoutVariants(tokens?.colors.button.primary),
    withoutVariants(tokens?.required.button.join(" ")),
    firstBaseClass(tokens?.border.radius, "rounded-lg"),
  ]
    .filter(Boolean)
    .join(" ");

  return {
    surface: withoutVariants(tokens?.colors.background.primary) || "bg-white",
    surfaceAlt: withoutVariants(tokens?.colors.background.secondary) || "bg-zinc-50",
    surfaceInk: withoutVariants(tokens?.colors.text.secondary) || "text-zinc-50",
    ink: withoutVariants(tokens?.colors.text.primary) || "text-zinc-900",
    inkMuted: withoutVariants(tokens?.colors.text.muted) || "text-zinc-500",
    border: `${borderWidth} ${borderColor}`.trim(),
    borderColor,
    radius: firstBaseClass(tokens?.border.radius, "rounded-lg"),
    shadow: firstBaseClass(tokens?.shadow.md, "shadow-sm"),
    heading: withoutVariants(tokens?.typography.heading) || "font-semibold tracking-tight",
    body: withoutVariants(tokens?.typography.body) || "font-normal",
    button: buttonClasses || "rounded-lg",
    primaryHex,
    secondaryHex,
    accentHex,
    accentInk: readableInk(accentHex),
  };
}

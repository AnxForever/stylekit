import { createStyleTokens } from "./token-defaults";

export const recordSleeveTokens = createStyleTokens({
  border: { width: "border-2", color: "border-[#161510]", radius: "rounded-none" },
  shadow: {
    sm: "shadow-none",
    md: "shadow-none",
    lg: "shadow-none",
    hover: "hover:underline",
    focus: "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#161510]",
  },
  interaction: { transition: "transition-none", active: "active:underline active:decoration-2" },
  typography: {
    heading: "font-sans font-black tracking-tighter leading-none",
    mono: "font-mono tabular-nums",
    sizes: { hero: "text-6xl md:text-8xl", body: "text-base", small: "text-xs" },
  },
  spacing: { section: "py-12", card: "p-4" },
  colors: {
    background: { primary: "bg-[#f6edcf]", secondary: "bg-[#ede1bd]", accent: ["bg-[#ff5026]"] },
    text: { primary: "text-[#161510]", secondary: "text-[#161510]", muted: "text-[#161510]/75" },
    button: {
      primary: "bg-[#ff5026] text-[#161510]",
      secondary: "bg-[#f6edcf] text-[#161510]",
    },
  },
  required: {
    button: ["rounded-none", "border-2", "font-mono", "focus-visible:ring-2"],
    card: ["rounded-none", "border-2"],
    input: ["rounded-none", "border-b-2", "font-mono", "focus-visible:ring-2"],
  },
  forbidden: {
    classes: ["rounded-full", "shadow-lg", "animate-spin", "backdrop-blur", "bg-white"],
    patterns: ["^rounded-(?:sm|md|lg|xl|2xl|3xl)$", "^bg-(?:gradient|linear|radial)-", "^shadow-(?:md|xl|2xl)$"],
    reasons: {
      "rounded-full": "Cut controls square. Keep the circle for the disc itself.",
      "shadow-lg": "Only physical sheets cast a short contact shadow.",
      "animate-spin": "The record is an illustration, not a playback indicator.",
      "backdrop-blur": "Print on opaque paper.",
      "bg-white": "Leave unprinted areas the color of the stock.",
    },
  },
});

import { createStyleTokens } from "./token-defaults";

export const cyanotypeAtlasTokens = createStyleTokens({
  border: { color: "border-[#a5d2e1]", radius: "rounded-none" },
  shadow: {
    sm: "shadow-none", md: "shadow-none", lg: "shadow-none",
    hover: "hover:border-[#f3f1de]", focus: "focus-visible:outline-2 focus-visible:outline-offset-4",
  },
  interaction: { transition: "transition-none", active: "active:bg-[#a5d2e1] active:text-[#082b55]" },
  typography: {
    heading: "font-serif font-normal italic", body: "font-serif", mono: "font-mono tabular-nums",
    sizes: { hero: "text-4xl md:text-6xl", body: "text-base md:text-lg", small: "text-xs" },
  },
  spacing: { section: "py-12 md:py-16", card: "p-4 md:p-6" },
  colors: {
    // Light emulsion belongs to the print, not behind the light plate labels.
    background: { primary: "bg-[#083e78]", secondary: "bg-[#082b55]", accent: ["bg-[#124e84]"] },
    text: { primary: "text-[#f3f1de]", secondary: "text-[#d6e9e8]", muted: "text-[#a5d2e1]" },
    button: {
      primary: "bg-[#f3f1de] text-[#082b55] rounded-none border border-[#f3f1de]",
      secondary: "rounded-none border border-[#a5d2e1] bg-[#083e78] text-[#f3f1de]",
    },
  },
  forbidden: {
    classes: ["rounded-full", "rounded-lg", "shadow-lg", "backdrop-blur", "animate-pulse"],
    patterns: ["^rounded-(?:sm|md|xl|2xl|3xl)$", "^shadow-(?:md|xl|2xl)$", "^bg-(?:gradient|linear)-"],
    reasons: {
      "rounded-full": "A plate number belongs on a ruled margin, not a pill.",
      "rounded-lg": "Keep cut paper corners square.",
      "shadow-lg": "Separate sheets by their exposed edge, not depth.",
      "backdrop-blur": "Keep small field labels sharp.",
      "animate-pulse": "A contact print stays still during inspection.",
    },
  },
  required: {
    button: ["rounded-none", "border", "font-mono", "focus-visible:outline-2"],
    card: ["rounded-none", "border", "font-serif"],
    input: ["rounded-none", "border", "font-serif", "focus-visible:outline-2"],
  },
});

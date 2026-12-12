import { createStyleTokens } from "./token-defaults";

export const transitWayfindingTokens = createStyleTokens({
  border: { width: "border-2", color: "border-[#101d32]", radius: "rounded-none" },
  shadow: {
    sm: "shadow-none", md: "shadow-none", lg: "shadow-none",
    hover: "hover:underline",
    focus: "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#101d32]",
  },
  interaction: { transition: "transition-none", active: "active:underline" },
  typography: {
    heading: "font-sans font-bold tracking-tight",
    mono: "font-sans tabular-nums",
    sizes: {
      hero: "text-4xl md:text-6xl", h1: "text-4xl md:text-6xl",
      h2: "text-2xl md:text-3xl", h3: "text-xl md:text-2xl",
      body: "text-base md:text-lg", small: "text-sm",
    },
  },
  spacing: { section: "py-6 md:py-8", card: "p-4 md:p-6" },
  colors: {
    background: {
      // Full-strength route colors are for lines and signs with reversed type.
      primary: "bg-[#f8f7ee]", secondary: "bg-[#e9eef3]",
      accent: ["bg-[#ffda39]", "bg-[#fae4e1]", "bg-[#e0ebff]", "bg-[#d8f1e8]"],
    },
    text: { primary: "text-[#101d32]", secondary: "text-[#40516a]", muted: "text-[#40516a]" },
    button: {
      primary: "bg-[#ffda39] text-[#101d32] rounded-none font-bold focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#101d32]",
      secondary: "rounded-none font-bold bg-[#101d32] text-[#f8f7ee] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#101d32]",
    },
  },
  forbidden: {
    classes: ["rounded-full", "rounded-xl", "shadow-lg", "animate-pulse", "text-xs", "uppercase"],
    patterns: ["^bg-(?:gradient|linear)-", "^backdrop-blur", "^animate-(?:spin|bounce)$"],
    reasons: {
      "rounded-full": "Reserve round marks for map stops, not interface panels.",
      "rounded-xl": "Keep sign faces square.",
      "shadow-lg": "Separate faces with a solid rule.",
      "animate-pulse": "Arrival information must stay steady.",
      "text-xs": "Keep directions legible at a glance.",
      uppercase: "Preserve the word shapes of mixed-case place names.",
    },
  },
  required: {
    button: ["rounded-none", "font-bold", "focus-visible:ring-2"],
    card: ["rounded-none", "border-2"],
    input: ["rounded-none", "border-2", "focus-visible:ring-2"],
  },
});

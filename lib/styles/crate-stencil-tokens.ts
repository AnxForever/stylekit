import { createStyleTokens } from "./token-defaults";

export const crateStencilTokens = createStyleTokens({
  border: { width: "border-4", color: "border-[#c99d62]", radius: "rounded-[3px]" },
  shadow: {
    sm: "shadow-none", md: "shadow-[0_3px_0_#80592a]", lg: "shadow-[0_18px_26px_-20px_rgba(23,21,18,0.7)]",
    hover: "hover:shadow-[0_3px_0_#80592a]",
    focus: "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171512]",
  },
  interaction: { transition: "transition-none", active: "active:translate-y-[3px] active:shadow-none" },
  typography: {
    heading: "font-['Stardos_Stencil','Noto_Sans_SC',serif] font-bold uppercase",
    mono: "font-['Allerta_Stencil','Noto_Sans_SC',sans-serif] tracking-wide",
    sizes: {
      hero: "text-6xl md:text-8xl", h1: "text-5xl md:text-7xl",
      h2: "text-4xl md:text-5xl", h3: "text-2xl md:text-3xl",
      body: "text-base", small: "text-sm",
    },
  },
  spacing: { section: "py-12 md:py-20", card: "p-5 md:p-6" },
  colors: {
    background: {
      primary: "bg-[#c4c1b8]", secondary: "bg-[#dcc49c]",
      accent: ["bg-[#e0b11c]", "bg-[#efe4c8]"],
    },
    text: { primary: "text-[#171512]", secondary: "text-[#4b3a22]", muted: "text-[#4b3a22]" },
    button: {
      primary: "bg-[#e0b11c] text-[#171512] rounded-[3px] border-4 border-[#c99d62] shadow-[0_3px_0_#80592a] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171512]",
      secondary: "bg-[#171512] text-[#efe4c8] rounded-[3px] border-4 border-[#c99d62] shadow-[0_3px_0_#80592a] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171512]",
      danger: "bg-[#a5211a] text-[#fbf6e6] rounded-[3px] border-4 border-[#c99d62] shadow-[0_3px_0_#80592a] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171512]",
    },
  },
  forbidden: {
    classes: ["rounded-full", "rounded-xl", "rounded-2xl", "shadow-lg", "shadow-xl", "italic", "animate-pulse"],
    patterns: ["^bg-(?:gradient|linear)-", "^backdrop-blur", "^-?rotate-", "^-?skew-"],
    reasons: {
      "rounded-full": "Boards and plates have sawn corners.",
      "rounded-xl": "Boards and plates have sawn corners.",
      "rounded-2xl": "Boards and plates have sawn corners.",
      "shadow-lg": "Blocks cast a hard 3px underside, not a soft card shadow.",
      "shadow-xl": "Blocks cast a hard 3px underside, not a soft card shadow.",
      italic: "Stencil plates are cut upright.",
      "animate-pulse": "Paint dries. Marks on a crate do not blink.",
    },
  },
  required: {
    button: ["rounded-[3px]", "border-4", "focus-visible:ring-2"],
    card: ["rounded-[3px]", "border-4"],
    input: ["rounded-[2px]", "border-2", "focus-visible:ring-2"],
  },
});

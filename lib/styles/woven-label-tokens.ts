import { createStyleTokens } from "./token-defaults";

const focus = "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1d1b18]";
const stitched = "relative before:absolute before:inset-y-1.5 before:left-2 before:border-l-2 before:border-dashed before:border-[#e0b56c] after:absolute after:inset-y-1.5 after:right-2 after:border-r-2 after:border-dashed after:border-[#e0b56c]";

export const wovenLabelTokens = createStyleTokens({
  border: { width: "border-2", color: "border-[#1d1b18]", radius: "rounded-[1px]" },
  shadow: {
    sm: "shadow-[0_2px_3px_rgba(40,24,6,0.5)]", md: "shadow-[0_3px_5px_rgba(40,24,6,0.5)]", lg: "shadow-[0_14px_18px_-10px_rgba(40,24,6,0.7)]",
    hover: "hover:shadow-[0_3px_5px_rgba(40,24,6,0.5)]",
    focus,
  },
  interaction: { transition: "transition-none", active: "active:translate-y-px active:shadow-[0_1px_2px_rgba(40,24,6,0.7)]" },
  typography: {
    heading: "font-['Fraunces','Noto_Serif_SC',serif] font-black",
    mono: "font-['IBM_Plex_Mono',ui-monospace,monospace] font-semibold",
    sizes: {
      hero: "text-5xl md:text-7xl", h1: "text-4xl md:text-6xl",
      h2: "text-4xl md:text-5xl", h3: "text-2xl",
      body: "text-base", small: "text-sm",
    },
  },
  spacing: { section: "py-10 md:py-14", card: "p-5 md:p-6" },
  colors: {
    background: {
      primary: "bg-[#ece5d6]", secondary: "bg-[#c9a772]",
      // Grounds that take dark text. Claret and bottle green carry ivory text only.
      accent: ["bg-[#b98d43]", "bg-[#f3f0ea]"],
    },
    text: { primary: "text-[#1d1b18]", secondary: "text-[#332a1e]", muted: "text-[#332a1e]" },
    button: {
      primary: `bg-[#1d1b18] ${stitched} text-[#f3ecdd] rounded-[1px] shadow-[0_3px_5px_rgba(40,24,6,0.5)] ${focus}`,
      secondary: `bg-[#f3ecdd] ${stitched} text-[#1d1b18] rounded-[1px] shadow-[0_3px_5px_rgba(40,24,6,0.5)] ${focus}`,
      danger: `bg-[#671f2c] ${stitched} text-[#f3ecdd] rounded-[1px] shadow-[0_3px_5px_rgba(40,24,6,0.5)] ${focus}`,
    },
  },
  forbidden: {
    classes: ["rounded-full", "rounded-xl", "rounded-2xl", "shadow-lg", "shadow-xl", "italic", "animate-pulse"],
    patterns: ["^bg-(?:gradient|linear)-", "^backdrop-blur", "^-?skew-"],
    reasons: {
      "rounded-full": "Labels are cut from tape, so their corners are square.",
      "rounded-xl": "Labels are cut from tape, so their corners are square.",
      "rounded-2xl": "Labels are cut from tape, so their corners are square.",
      "shadow-lg": "A label lies almost flat on the cloth and casts a short, tight shadow.",
      "shadow-xl": "A label lies almost flat on the cloth and casts a short, tight shadow.",
      italic: "Letters are drawn on a grid of yarns and stand upright.",
      "animate-pulse": "Thread does not blink. Motion comes from weaving, sewing or light.",
    },
  },
  required: {
    button: ["rounded-[1px]", "before:border-dashed", "focus-visible:ring-2"],
    card: ["rounded-[1px]"],
    input: ["border-b-2", "border-dashed", "focus-visible:ring-2"],
  },
});

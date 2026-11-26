import { createStyleTokens } from "./token-defaults";

export const editorialZineTokens = createStyleTokens({
  border: {
    width: "border",
    color: "border-[#D9D1C1]",
    radius: "rounded-none",
    style: "border-solid",
  },
  shadow: {
    sm: "shadow-none",
    md: "shadow-none",
    lg: "shadow-none",
    none: "shadow-none",
    hover: "hover:bg-[#C93B2B] hover:text-[#F7F3EA]",
    focus: "focus-visible:ring-2 focus-visible:ring-[#C93B2B]",
    colored: {},
  },
  interaction: {
    transition: "transition-colors duration-150 motion-reduce:transition-none",
    active: "active:bg-[#A62E20] active:text-[#F7F3EA]",
  },
  typography: {
    heading: "font-serif font-bold tracking-tight",
    body: "font-sans",
    mono: "font-mono tabular-nums",
    sizes: {
      hero: "text-4xl md:text-6xl",
      h1: "text-3xl md:text-5xl",
      h2: "text-xl md:text-3xl",
      h3: "text-lg md:text-xl",
      body: "text-sm md:text-base",
      small: "text-xs",
    },
  },
  spacing: {
    section: "py-10 md:py-16",
    container: "px-4 md:px-8",
    card: "p-5 md:p-6",
    gap: { sm: "gap-2", md: "gap-4", lg: "gap-6" },
  },
  colors: {
    background: {
      primary: "bg-[#F7F3EA]",
      secondary: "bg-[#FBF8F1]",
      accent: ["bg-[#EFE8D8]", "bg-[#F9E6E3]", "bg-[#E6EEF5]"],
    },
    text: {
      primary: "text-[#141311]",
      secondary: "text-[#3B3832]",
      muted: "text-[#59544B]",
    },
    button: {
      primary: "rounded-none border border-[#141311] bg-[#141311] text-[#F7F3EA]",
      secondary: "rounded-none border border-[#141311] bg-[#FBF8F1] text-[#141311]",
    },
  },
  forbidden: {
    classes: [
      "rounded-md",
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-full",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "backdrop-blur",
      "bg-gradient-to-r",
    ],
    patterns: [
      "^rounded-(?:sm|md|lg|xl|2xl|3xl|full)$",
      "^shadow-(?:sm|md|lg|xl|2xl)$",
      "^backdrop-blur",
      "^bg-gradient-",
    ],
    reasons: {
      "rounded-lg": "Broadsheet print monographs use crisp square sheet edges (rounded-none).",
      "rounded-full": "Use Roman-numeral folio tags and hairline rules instead of pills.",
      "shadow-lg": "Printed pages stay flat on archival stock without drop shadows.",
      "backdrop-blur": "Print zine surfaces avoid frosted blur.",
      "bg-gradient-to-r": "Use archival ink rules and solid paper surfaces instead of gradients.",
    },
  },
  required: {
    button: ["rounded-none", "font-mono", "focus-visible:ring-2"],
    card: ["rounded-none", "border"],
    input: ["rounded-none", "border", "focus-visible:ring-2"],
  },
});

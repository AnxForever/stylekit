import { createStyleTokens } from "./token-defaults";

export const blueprintCadTokens = createStyleTokens({
  border: {
    width: "border",
    color: "border-[#0E2A4D]",
    radius: "rounded-none",
    style: "border-solid",
  },
  shadow: {
    sm: "shadow-none",
    md: "shadow-none",
    lg: "shadow-none",
    none: "shadow-none",
    hover: "hover:bg-[#1D5BB8] hover:text-[#F4F7FB]",
    focus: "focus-visible:ring-2 focus-visible:ring-[#1D5BB8]",
    colored: {},
  },
  interaction: {
    transition: "transition-colors duration-150 motion-reduce:transition-none",
    active: "active:bg-[#164A96] active:text-[#F4F7FB]",
  },
  typography: {
    heading: "font-mono font-extrabold tracking-tight",
    body: "font-sans",
    mono: "font-mono tabular-nums",
    sizes: {
      hero: "text-4xl md:text-5xl",
      h1: "text-3xl md:text-4xl",
      h2: "text-xl md:text-2xl",
      h3: "text-base md:text-lg",
      body: "text-sm md:text-base",
      small: "text-xs",
    },
  },
  spacing: {
    section: "py-10 md:py-16",
    container: "px-4 md:px-8",
    card: "p-4 md:p-5",
    gap: { sm: "gap-2", md: "gap-4", lg: "gap-6" },
  },
  colors: {
    background: {
      primary: "bg-[#F4F7FB]",
      secondary: "bg-[#EDF3FA]",
      accent: ["bg-[#DCE8F7]", "bg-[#D4E1F0]", "bg-[#E3ECF6]"],
    },
    text: {
      primary: "text-[#0E2A4D]",
      secondary: "text-[#1E3F6B]",
      muted: "text-[#355377]",
    },
    button: {
      primary: "rounded-none border border-[#0E2A4D] bg-[#0E2A4D] text-[#F4F7FB]",
      secondary: "rounded-none border border-[#1D5BB8] bg-[#F4F7FB] text-[#0E2A4D]",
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
      "backdrop-blur-sm",
      "bg-gradient-to-r",
    ],
    patterns: [
      "^rounded-(?:sm|md|lg|xl|2xl|3xl|full)$",
      "^shadow-(?:sm|md|lg|xl|2xl)$",
      "^backdrop-blur",
      "^bg-gradient-",
    ],
    reasons: {
      "rounded-lg": "CAD drafting sheets use 0px square corners and 45-degree chamfered tags.",
      "rounded-full": "Avoid pill shapes on engineering schematics; use chamfered or square tags.",
      "backdrop-blur": "CAD sheets rely on crisp coordinate rules without blur.",
      "shadow-lg": "Engineering drawings stay flat on vellum or Prussian paper.",
      "bg-gradient-to-r": "Use solid sheet surfaces and 12px/48px line grids instead of gradients.",
    },
  },
  required: {
    button: ["rounded-none", "font-mono", "focus-visible:ring-2"],
    card: ["rounded-none", "border"],
    input: ["rounded-none", "border", "focus-visible:ring-2"],
  },
});

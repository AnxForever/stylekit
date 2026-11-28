import { createStyleTokens } from "./token-defaults";

export const swissBauhausPixelTokens = createStyleTokens({
  border: {
    width: "border",
    color: "border-[#0A0A0A]",
    radius: "rounded-none",
    style: "border-solid",
  },
  shadow: {
    sm: "shadow-[2px_2px_0_#0A0A0A]",
    md: "shadow-[4px_4px_0_#0A0A0A]",
    lg: "shadow-[6px_6px_0_#0A0A0A]",
    none: "shadow-none",
    hover: "hover:bg-[#2370E8] hover:text-white",
    focus: "focus-visible:ring-2 focus-visible:ring-[#2370E8]",
    colored: {
      cobalt: "shadow-[4px_4px_0_#2370E8]",
      sky: "shadow-[4px_4px_0_#7CC4FA]",
    },
  },
  interaction: {
    transition: "transition-colors duration-150 motion-reduce:transition-none",
    active: "active:translate-x-[1px] active:translate-y-[1px]",
  },
  typography: {
    heading: "font-mono font-extrabold tracking-tight",
    body: "font-sans",
    mono: "font-mono tabular-nums",
    sizes: {
      hero: "text-4xl md:text-6xl",
      h1: "text-3xl md:text-5xl",
      h2: "text-xl md:text-3xl",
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
      primary: "bg-[#FAF9F5]",
      secondary: "bg-white",
      accent: ["bg-[#7CC4FA]", "bg-[#F3ACF0]", "bg-[#F5B700]"],
    },
    text: {
      primary: "text-[#0A0A0A]",
      secondary: "text-[#27272A]",
      muted: "text-[#52525B]",
    },
    button: {
      primary: "rounded-none border border-[#0A0A0A] bg-[#0A0A0A] text-[#FAF9F5]",
      secondary: "rounded-none border border-[#0A0A0A] bg-white text-[#0A0A0A]",
    },
  },
  forbidden: {
    classes: [
      "rounded-sm",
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
      "bg-gradient-to-l",
    ],
    patterns: [
      "^rounded-(?:sm|md|lg|xl|2xl|3xl|full)$",
      "^shadow-(?:sm|md|lg|xl|2xl)$",
      "^backdrop-blur",
      "^bg-gradient-",
    ],
    reasons: {
      "rounded-md": "Swiss-Bauhaus Pixel enforces strict 0px architectural corners (rounded-none).",
      "rounded-full": "Use square 0px containers and pixel badges instead of pills.",
      "shadow-lg": "Replace soft blurred shadows with hard Bauhaus offset rules like shadow-[4px_4px_0_#0A0A0A].",
      "backdrop-blur": "Crisp poster geometry avoids glass blur.",
      "bg-gradient-to-r": "Use solid poster grounds and 6px orthogonal pixel weaves instead of gradients.",
    },
  },
  required: {
    button: ["rounded-none", "font-mono", "focus-visible:ring-2"],
    card: ["rounded-none", "border"],
    input: ["rounded-none", "border", "focus-visible:ring-2"],
  },
});

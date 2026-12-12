import { createStyleTokens } from "./token-defaults";

export const crtTerminalTokens = createStyleTokens({
  border: {
    width: "border",
    color: "border-[#22313D]",
    radius: "rounded-none",
    style: "border-solid",
  },
  shadow: {
    sm: "shadow-none",
    md: "shadow-none",
    lg: "shadow-none",
    none: "shadow-none",
    hover: "hover:bg-[#38BDF8] hover:text-[#0A0F12]",
    focus: "focus-visible:ring-2 focus-visible:ring-[#34D399]",
    colored: {},
  },
  interaction: {
    transition: "transition-colors duration-150 motion-reduce:transition-none",
    active: "active:bg-[#22C55E] active:text-[#0A0F12]",
  },
  typography: {
    heading: "font-mono font-bold tracking-tight",
    body: "font-mono",
    mono: "font-mono tabular-nums",
    sizes: {
      hero: "text-3xl md:text-5xl",
      h1: "text-2xl md:text-4xl",
      h2: "text-lg md:text-2xl",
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
      primary: "bg-[#0A0F12]",
      secondary: "bg-[#0E151A]",
      accent: ["bg-[#11181E]", "bg-[#112A24]", "bg-[#112332]"],
    },
    text: {
      primary: "text-[#E6F1F5]",
      secondary: "text-[#B8CCD8]",
      muted: "text-[#9CB3C2]",
    },
    button: {
      primary: "rounded-none border border-[#34D399] bg-[#34D399] text-[#0A0F12]",
      secondary: "rounded-none border border-[#22313D] bg-[#0E151A] text-[#E6F1F5]",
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
      "rounded-lg": "tmux panes and TUI controls keep crisp 0px terminal cell boundaries (rounded-none).",
      "rounded-full": "Avoid rounded pills inside TUI split panes.",
      "shadow-lg": "Terminal panes are flat cells separated by 1px borders.",
      "backdrop-blur": "TUI surfaces do not use frosted glass blur.",
      "bg-gradient-to-r": "Use ANSI color blocks and solid pane surfaces instead of gradients.",
    },
  },
  required: {
    button: ["rounded-none", "font-mono", "focus-visible:ring-2"],
    card: ["rounded-none", "border"],
    input: ["rounded-none", "border", "focus-visible:ring-2"],
  },
});

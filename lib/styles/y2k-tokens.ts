// Y2K Style Tokens - Precise class mappings for AI
import { createStyleTokens } from "./token-defaults";

export const y2kTokens = createStyleTokens({
  border: {
    width: "border-2",
    color: "border-[#c0c0c0]",
    radius: "rounded-2xl",
    style: "border-solid",
  },

  shadow: {
    sm: "shadow-[0_2px_8px_rgba(255,105,180,0.3)] md:shadow-[0_4px_12px_rgba(255,105,180,0.3)]",
    md: "shadow-[0_4px_16px_rgba(255,105,180,0.4)] md:shadow-[0_6px_24px_rgba(255,105,180,0.4)]",
    lg: "shadow-[0_8px_32px_rgba(255,105,180,0.5)] md:shadow-[0_12px_48px_rgba(255,105,180,0.5)]",
    none: "shadow-none",
    hover: "hover:shadow-[0_8px_32px_rgba(192,192,192,0.6)]",
    focus: "focus:shadow-[0_4px_20px_rgba(255,105,180,0.5)]",
    colored: {
      pink: "shadow-[0_4px_20px_rgba(255,105,180,0.5)]",
      silver: "shadow-[0_4px_20px_rgba(192,192,192,0.5)]",
      blue: "shadow-[0_4px_20px_rgba(0,191,255,0.5)]",
    },
  },

  interaction: {
    hoverScale: "hover:scale-105",
    transition: "transition-all duration-300 ease-out",
    active: "active:scale-95",
  },

  typography: {
    heading: "font-bold tracking-wide",
    body: "font-sans",
    mono: "font-mono",
    sizes: {
      hero: "text-4xl md:text-6xl lg:text-7xl",
      h1: "text-3xl md:text-5xl",
      h2: "text-2xl md:text-3xl",
      h3: "text-xl md:text-2xl",
      body: "text-sm md:text-base",
      small: "text-xs md:text-sm",
    },
  },

  spacing: {
    section: "py-10 md:py-20 lg:py-28",
    container: "px-4 md:px-8 lg:px-12",
    card: "p-5 md:p-7",
    gap: {
      sm: "gap-2 md:gap-4",
      md: "gap-4 md:gap-6",
      lg: "gap-6 md:gap-8",
    },
  },

  colors: {
    background: {
      primary: "bg-gradient-to-br from-[#e0e0e0] to-[#f5f5f5]",
      secondary: "bg-[#c0c0c0]",
      accent: ["bg-[#ff69b4]", "bg-[#00bfff]", "bg-[#c0c0c0]", "bg-[#ff6ec7]"],
    },
    text: {
      primary: "text-[#333333]",
      secondary: "text-[#ff69b4]",
      muted: "text-[#808080]",
    },
    button: {
      primary: "bg-gradient-to-r from-[#ff69b4] to-[#ff6ec7] text-white",
      secondary: "bg-gradient-to-b from-[#e8e8e8] to-[#c0c0c0] text-[#333333]",
      danger: "bg-red-500 text-white",
    },
  },

  forbidden: {
    classes: [
      "rounded-none", "rounded-sm",
      "border-black", "border-4",
      "bg-[#1a1a2e]", "bg-black",
      "text-black",
      "shadow-[2px_2px_0px", "shadow-[4px_4px_0px", "font-mono",
      "bg-amber-", "bg-stone-", "bg-yellow-900",
    ],
    patterns: [
      "^rounded-none$",
      "^shadow-\\[\\d+px_\\d+px_0px",
      "^bg-amber-",
      "^bg-stone-",
      "^bg-yellow-(?:[7-9])",
      "^text-amber-",
    ],
    reasons: {
      "rounded-none": "Y2K uses bubble-like rounded shapes (rounded-2xl or rounded-full)",
      "border-black": "Y2K uses metallic silver borders, not solid black",
      "shadow-[4px_4px_0px": "Y2K uses soft metallic/pink glowing shadows, not hard-edge",
      "bg-amber-700": "Y2K avoids muted earth tones, uses pinks and silvers",
    },
  },

  required: {
    button: [
      "rounded-full",
      "border",
      "border-white/50",
      "hover:scale-105",
      "transition-all",
      "duration-300",
      "font-bold",
    ],
    card: [
      "rounded-3xl",
      "border",
      "border-white/60",
      "shadow-[0_8px_32px_rgba(0,0,0,0.1)]",
    ],
    input: [
      "rounded-full",
      "border",
      "border-gray-200",
      "focus:shadow-[inset_0_2px_4px_rgba(0,0,0,0.05),0_0_0_3px_rgba(255,105,180,0.2)]",
      "focus:outline-none",
    ],
    chromeButton: [
      "font-bold",
      "border-white/50",
    ],
    bubbleFrame: [
      "backdrop-blur-md",
      "border-white/60",
    ],
    holographicBadge: [
      "font-bold",
      "border-white/50",
    ],
  },
});

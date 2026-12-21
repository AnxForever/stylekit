// Shoujo Manga Style Tokens - Precise class mappings for AI
import { createStyleTokens } from "./token-defaults";

export const shoujoMangaTokens = createStyleTokens({
  border: {
    width: "border-2",
    color: "border-[#ffb7c5]/20",
    radius: "rounded-2xl",
    style: "border-solid",
  },

  shadow: {
    sm: "shadow-[0_2px_10px_#ffb7c520]",
    md: "shadow-[0_4px_15px_#ffb7c530]",
    lg: "shadow-[0_4px_20px_#ffb7c540]",
    none: "shadow-none",
    hover: "hover:shadow-[0_8px_30px_#ffb7c540]",
    focus: "focus:shadow-[0_0_12px_#ffb7c540]",
    colored: {
      pink: "shadow-[0_4px_15px_#ffb7c560]",
      lavender: "shadow-[0_4px_15px_#c4b5fd60]",
      gold: "shadow-[0_4px_15px_#fde68a60]",
    },
  },

  interaction: {
    hoverScale: "hover:scale-105",
    transition: "transition-all duration-300 ease-in-out",
    active: "active:scale-95",
  },

  typography: {
    heading: "font-sans font-bold",
    body: "font-sans leading-relaxed",
    sizes: {
      hero: "text-5xl md:text-7xl lg:text-8xl",
      h1: "text-3xl md:text-5xl",
      h2: "text-2xl md:text-4xl",
      h3: "text-xl md:text-2xl",
      body: "text-sm md:text-base",
      small: "text-xs md:text-sm",
    },
  },

  spacing: {
    section: "py-12 md:py-20 lg:py-28",
    container: "px-4 md:px-8 lg:px-12",
    card: "p-5 md:p-8",
    gap: {
      sm: "gap-3 md:gap-4",
      md: "gap-4 md:gap-6",
      lg: "gap-6 md:gap-10",
    },
  },

  colors: {
    background: {
      primary: "bg-[#fff5f7]",
      secondary: "bg-white",
      accent: ["bg-[#ffb7c5]", "bg-[#c4b5fd]", "bg-[#fde68a]", "bg-[#fecdd3]"],
    },
    text: {
      primary: "text-[#4a5568]",
      secondary: "text-[#ffb7c5]",
      muted: "text-[#4a5568]/40",
    },
    button: {
      primary: "bg-[#ffb7c5] text-white shadow-[0_4px_15px_#ffb7c560]",
      secondary: "bg-[#c4b5fd] text-white shadow-[0_4px_15px_#c4b5fd60]",
      danger: "bg-[#fde68a] text-[#4a5568] shadow-[0_4px_15px_#fde68a60]",
    },
  },

  forbidden: {
    classes: [
      "rounded-none", "rounded-sm",
      "border-4", "border-8",
      "font-mono",
      "bg-black", "bg-[#0a0a0a]", "bg-gray-900", "bg-slate-900",
      "shadow-[3px_3px", "shadow-[4px_4px",
      "border-l-2 border-[",
      "uppercase tracking-widest",
    ],
    patterns: [
      "^rounded-(?:none|sm)$",
      "^border-(?:4|8)$",
      "^font-mono$",
      "^bg-(?:black|gray-900|slate-900|\\[#0a0a0a\\])$",
      "^shadow-\\[\\d+px_\\d+px_0px",
      "^text-\\[#(?:00ffff|ff00ff)\\]$",
    ],
    reasons: {
      "rounded-none": "Shoujo Manga uses soft rounded shapes (rounded-full, rounded-2xl, rounded-3xl)",
      "border-4": "Shoujo Manga uses subtle borders (border or border-2), not heavy ones",
      "font-mono": "Shoujo Manga uses rounded sans-serif fonts exclusively",
      "bg-black": "Shoujo Manga uses light pastel backgrounds only (pearl white, sakura pink)",
      "shadow-[3px_3px": "Shoujo Manga uses soft diffused shadows with color tinting, not hard offset ones",
      "uppercase tracking-widest": "Used sparingly for ribbon banners only, never for main content",
    },
  },

  required: {
    button: [
      "rounded-full",
      "font-sans",
      "font-medium",
      "transition-all",
      "duration-300",
      "ease-in-out",
    ],
    card: [
      "rounded-2xl",
      "bg-[#fff5f7]",
      "border-2",
      "border-[#ffb7c5]/20",
      "shadow-[0_4px_20px_#ffb7c520]",
    ],
    input: [
      "rounded-full",
      "border",
      "border-[#ffb7c5]/25",
      "bg-[#fff5f7]",
      "font-sans",
      "focus:outline-none",
      "focus:border-[#ffb7c5]",
      "focus:shadow-[0_0_12px_#ffb7c540]",
    ],
    sakuraBadge: [
      "font-medium",
      "font-sans",
    ],
  sparklePanel: [
      "border-2",
      "border-[#ffb7c5]/25",
    ],
  ribbonBanner: [
      "font-sans",
      "font-semibold",
    ],
  heartProgress: [
      "border-[#ffb7c5]/20",
      "rounded-full",
    ],
  flowFrame: [
      "border-2",
      "border-[#ffb7c5]/25",
    ],
  },
});

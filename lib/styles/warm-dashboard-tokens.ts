// Warm Dashboard Style Tokens - Precise class mappings for AI
import { createStyleTokens } from "./token-defaults";

export const warmDashboardTokens = createStyleTokens({
  border: {
    width: "border",
    color: "border-gray-200/50",
    radius: "rounded-2xl",
  },

  shadow: {
    sm: "shadow-lg shadow-black/5",
    md: "shadow-xl shadow-black/8",
    lg: "shadow-2xl shadow-black/10",
    none: "shadow-none",
    hover: "hover:shadow-2xl hover:-translate-y-1",
    focus: "focus:ring-2 focus:ring-[#4a9d9a]/30",
    colored: {
      teal: "shadow-lg shadow-[#4a9d9a]/25",
      coral: "shadow-lg shadow-[#c17767]/25",
      gold: "shadow-lg shadow-[#e8b86d]/25",
    },
  },

  interaction: {
    hoverOpacity: "hover:-translate-y-0.5",
    transition: "transition-all duration-200",
    active: "active:scale-[0.98]",
  },

  typography: {
    heading: "font-semibold text-gray-800",
    body: "text-gray-600",
    mono: "font-mono text-gray-700",
    sizes: {
      hero: "text-3xl md:text-4xl",
      h1: "text-2xl md:text-3xl",
      h2: "text-xl md:text-2xl",
      h3: "text-lg md:text-xl",
      small: "text-xs",
    },
  },

  spacing: {
    section: "py-12 md:py-16",
    container: "px-6 md:px-8 lg:px-10",
    card: "p-5 md:p-6 lg:p-8",
    gap: {
      sm: "gap-3",
    },
  },

  colors: {
    background: {
      primary: "bg-[#d4a088]",
      secondary: "bg-[#faf8f5]",
      accent: [
        "bg-[#4a9d9a]",
        "bg-[#e8b86d]",
        "bg-[#c17767]",
        "bg-[#6b8e8e]",
      ],
    },
    text: {
      primary: "text-gray-800",
      secondary: "text-gray-600",
      muted: "text-gray-400",
    },
    button: {
      primary: "bg-[#4a9d9a] text-white",
      secondary: "bg-white text-gray-700",
    },
  },

  forbidden: {
    classes: [
      "bg-blue-500", "bg-blue-600", "bg-purple-500", "bg-purple-600",
      "text-black",
      "rounded-none", "rounded-sm",
      "shadow-[0px_0px_0px",
      "border-2", "border-4",
      "bg-[#00ffff]", "bg-[#ff00ff]", "text-[#00ffff]",
    ],
    patterns: [
      "^rounded-none$",
      "^rounded-sm$",
      "^text-black$",
      "^border-[2-4]$",
    ],
    reasons: {
      "rounded-none": "Warm Dashboard uses large rounded corners (rounded-2xl or rounded-3xl)",
      "rounded-sm": "Warm Dashboard uses large rounded corners (rounded-2xl or rounded-3xl)",
      "text-black": "Warm Dashboard uses text-gray-800 for primary text, not pure black",
      "border-2": "Warm Dashboard uses subtle single-pixel borders",
      "bg-blue-500": "Warm Dashboard uses warm color palette, avoid cold backgrounds",
    },
  },

  required: {
    button: [
      "rounded-xl",
      "shadow-lg",
      "hover:shadow-xl",
      "hover:-translate-y-0.5",
      "transition-all",
      "duration-200",
      "font-medium",
    ],
    card: [
      "bg-[#faf8f5]",
      "rounded-2xl",
      "md:rounded-3xl",
      "shadow-xl",
      "shadow-black/8",
      "transition-all",
      "duration-300",
    ],
    input: [
      "w-full",
      "bg-white",
      "border",
      "border-gray-200",
      "rounded-xl",
      "text-gray-800",
      "placeholder:text-gray-400",
      "focus:outline-none",
      "focus:ring-2",
      "focus:ring-[#4a9d9a]/30",
      "focus:border-[#4a9d9a]",
      "transition-all",
      "duration-200",
    ],
    sidebar: [
      "backdrop-blur-xl",
      "border-gray-200/50",
    ],
  statCard: [
      "rounded-2xl",
      "shadow-black/8",
    ],
  navItem: [
      "rounded-xl",
      "duration-200",
    ],
  channelCard: [
      "rounded-2xl",
      "shadow-black/5",
    ],
  },
});

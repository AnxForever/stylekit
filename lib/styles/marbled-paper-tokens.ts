import { createStyleTokens } from "./token-defaults";

const focus = "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2a2522]";
const ruled = "relative before:absolute before:inset-x-0 before:top-1 before:border-t before:border-[#dcb765] after:absolute after:inset-x-0 after:bottom-1 after:border-b after:border-[#dcb765]";

export const marbledPaperTokens = createStyleTokens({
  border: { width: "border-2", color: "border-[#2a2522]", radius: "rounded-[2px]" },
  shadow: {
    sm: "shadow-[0_1px_3px_rgba(42,30,16,0.5)]", md: "shadow-[0_2px_3px_rgba(30,12,6,0.5)]", lg: "shadow-[0_12px_20px_-10px_rgba(42,30,16,0.7)]",
    hover: "hover:shadow-[0_2px_3px_rgba(30,12,6,0.5)]",
    focus,
  },
  interaction: { transition: "transition-none", active: "active:translate-y-px" },
  typography: {
    heading: "font-['IM_Fell_Double_Pica','Noto_Serif_SC',serif] font-normal",
    body: "font-['Cabin','PingFang_SC',sans-serif]",
    sizes: {
      hero: "text-5xl md:text-7xl", h1: "text-4xl md:text-6xl",
      h2: "text-4xl md:text-5xl", h3: "text-2xl",
      body: "text-base", small: "text-sm",
    },
  },
  spacing: { section: "py-10 md:py-14", card: "p-5 md:p-6" },
  colors: {
    background: {
      primary: "bg-[#f2ecde]", secondary: "bg-[#d6ae68]",
      // Grounds that take dark text. Navy and green carry ivory text only.
      accent: ["bg-[#d8ddd6]", "bg-[#dcb765]"],
    },
    text: { primary: "text-[#2a2522]", secondary: "text-[#40372f]", muted: "text-[#40372f]" },
    button: {
      primary: `bg-[#8e2a2e] ${ruled} text-[#f6dea0] rounded-[2px] shadow-[0_2px_3px_rgba(30,12,6,0.5)] ${focus}`,
      secondary: `bg-[#2d4a3a] ${ruled} text-[#f6dea0] rounded-[2px] shadow-[0_2px_3px_rgba(30,12,6,0.5)] ${focus}`,
      danger: `bg-[#2a2522] ${ruled} text-[#f6dea0] rounded-[2px] shadow-[0_2px_3px_rgba(30,12,6,0.5)] ${focus}`,
    },
  },
  forbidden: {
    classes: ["rounded-full", "rounded-xl", "rounded-2xl", "shadow-xl", "blur-3xl", "animate-pulse"],
    patterns: ["^bg-(?:gradient|linear)-", "^backdrop-blur", "^-?skew-"],
    reasons: {
      "rounded-full": "Labels and boards are cut with a knife, so corners are square.",
      "rounded-xl": "Labels and boards are cut with a knife, so corners are square.",
      "rounded-2xl": "Labels and boards are cut with a knife, so corners are square.",
      "shadow-xl": "Paper lies close to whatever it is pasted on.",
      "blur-3xl": "Floating paint meets at a clean edge. Blurred colour is not marbling.",
      "animate-pulse": "Motion comes from dropping, combing or lifting a sheet, and then stops.",
    },
  },
  required: {
    button: ["rounded-[2px]", "before:border-t", "focus-visible:ring-2"],
    card: ["rounded-[2px]"],
    input: ["border-b-2", "focus-visible:ring-2"],
  },
});

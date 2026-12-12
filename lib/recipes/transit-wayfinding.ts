import {
  buttonSlots, cardSlots, createStyleRecipes, fullWidthParam,
  inputSlots, paddingParam, sizeParam, variant,
} from "./factory";

const focus = ["focus-visible:ring-2", "focus-visible:ring-offset-2", "focus-visible:ring-[#101d32]"];
const disabled = ["disabled:cursor-not-allowed", "disabled:opacity-60"];

export const transitWayfindingRecipes = createStyleRecipes("transit-wayfinding", "Transit Wayfinding", {
  button: {
    id: "button", name: "Direction key", nameZh: "指路按钮",
    description: "A square direction key with a fixed reading position on press.",
    skeleton: {
      element: "button",
      baseClasses: ["min-h-11", "rounded-none", "font-bold", ...focus],
    },
    parameters: [
      sizeParam({ sm: "px-3 py-2 text-base", md: "px-5 py-3 text-lg", lg: "px-6 py-4 text-xl" }),
      fullWidthParam,
    ],
    variants: {
      primary: variant("primary", "Signal", "指引黄", ["bg-[#ffda39]", "text-[#101d32]"]),
      secondary: variant("secondary", "Hall", "大厅蓝", ["bg-[#101d32]", "text-[#f8f7ee]"]),
      outline: variant("outline", "Outline", "轮廓", ["border-2", "border-[#101d32]", "bg-[#f8f7ee]", "text-[#101d32]"]),
    },
    slots: buttonSlots("All lines"),
    states: { hover: ["hover:underline"], active: ["active:underline"], disabled },
  },
  card: {
    id: "card", name: "Platform sign", nameZh: "站台牌",
    description: "A destination and one walking instruction on a flat sign face.",
    skeleton: {
      element: "section",
      baseClasses: ["rounded-none", "border-2", "border-[#101d32]", "tabular-nums"],
    },
    parameters: [paddingParam({ sm: "p-3", md: "p-5", lg: "p-6" })],
    variants: {
      default: variant("default", "Platform", "站台", ["bg-[#101d32]", "text-[#f8f7ee]"]),
      exit: variant("exit", "Exit", "出口", ["bg-[#ffda39]", "text-[#101d32]"]),
      map: variant("map", "Map key", "图例", ["bg-[#f8f7ee]", "text-[#101d32]"]),
    },
    slots: cardSlots("A · East Pier", "Turn right for platform 2 · 3 min walk"),
    states: { focus: ["focus-visible:outline-2", "focus-visible:outline-offset-2"] },
  },
  input: {
    id: "input", name: "Stop lookup", nameZh: "车站检索",
    description: "A high-contrast field for a station name or route code.",
    skeleton: {
      element: "input",
      baseClasses: [
        "min-h-11", "rounded-none", "border-2", "border-[#101d32]", "bg-[#f8f7ee]",
        "text-[#101d32]", "placeholder:text-[#40516a]", ...focus,
      ],
    },
    parameters: [sizeParam({ sm: "px-3 py-2 text-base", md: "px-4 py-3 text-lg", lg: "px-5 py-4 text-xl" }), fullWidthParam],
    variants: {
      default: variant("default", "Station", "站名", ["font-sans"]),
      code: variant("code", "Route code", "线路代号", ["font-bold", "tracking-wide"]),
    },
    slots: inputSlots("Find a stop"),
    states: { focus: ["focus:border-[#155cca]"], disabled },
  },
});

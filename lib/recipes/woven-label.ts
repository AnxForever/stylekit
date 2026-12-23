import {
  buttonSlots, cardSlots, createStyleRecipes, fullWidthParam,
  inputSlots, paddingParam, sizeParam, variant,
} from "./factory";

const nameFace = "font-['Fraunces','Noto_Serif_SC',serif]";
const dataFace = "font-['IBM_Plex_Mono',ui-monospace,monospace]";
const focus = ["focus-visible:ring-2", "focus-visible:ring-offset-2", "focus-visible:ring-[#1d1b18]"];
const disabled = ["disabled:cursor-not-allowed", "disabled:opacity-60"];
const stitches = [
  "relative", "before:absolute", "before:inset-y-1.5", "before:left-2", "before:border-l-2", "before:border-dashed", "before:border-[#e0b56c]",
  "after:absolute", "after:inset-y-1.5", "after:right-2", "after:border-r-2", "after:border-dashed", "after:border-[#e0b56c]",
];

export const wovenLabelRecipes = createStyleRecipes("woven-label", "Woven Label", {
  button: {
    id: "button", name: "Sewn label", nameZh: "缝住的织标",
    description: "A strip of label tape held down by a row of stitches at each end.",
    skeleton: {
      element: "button",
      baseClasses: ["min-h-11", "rounded-[1px]", nameFace, "font-black", "shadow-[0_3px_5px_rgba(40,24,6,0.5)]", ...stitches, ...focus],
    },
    parameters: [
      sizeParam({ sm: "px-6 py-1 text-base", md: "px-8 py-2 text-lg", lg: "px-10 py-3 text-xl" }),
      fullWidthParam,
    ],
    variants: {
      primary: variant("primary", "Ink", "墨黑", ["bg-[#1d1b18]", "text-[#f3ecdd]", "hover:bg-[#3a332c]"]),
      secondary: variant("secondary", "Ivory", "本白", ["bg-[#f3ecdd]", "text-[#1d1b18]", "hover:bg-[#fffaf0]"]),
      danger: variant("danger", "Claret", "酒红", ["bg-[#671f2c]", "text-[#f3ecdd]", "hover:bg-[#7d2a38]"]),
    },
    slots: buttonSlots("Sew it on"),
    states: { active: ["active:translate-y-px", "active:shadow-[0_1px_2px_rgba(40,24,6,0.7)]"], disabled },
  },
  card: {
    id: "card", name: "Label", nameZh: "标",
    description: "White satin for care details, kraft for a hang tag, or black tape for a name.",
    skeleton: {
      element: "section",
      baseClasses: ["rounded-[1px]", "tabular-nums", "shadow-[0_14px_18px_-10px_rgba(40,24,6,0.7)]"],
    },
    parameters: [paddingParam({ sm: "p-4", md: "p-6", lg: "p-8" })],
    variants: {
      default: variant("default", "Satin care label", "白缎洗标", ["bg-[#f3f0ea]", "text-[#1d1b18]"]),
      ticket: variant("ticket", "Kraft ticket", "牛皮纸吊牌", ["bg-[#c9a772]", "text-[#1d1b18]"]),
      tape: variant("tape", "Black tape", "黑色标带", ["bg-[#1d1b18]", "text-[#f3ecdd]"]),
    },
    slots: cardSlots("Osier", "98% cotton, 2% elastane. Wash at 30°C or below."),
    states: { focus: ["focus-visible:outline-2", "focus-visible:outline-offset-2"] },
  },
  input: {
    id: "input", name: "Ticket field", nameZh: "打样单栏位",
    description: "An entry written on a running stitch.",
    skeleton: {
      element: "input",
      baseClasses: ["min-h-11", "border-b-2", "border-dashed", "border-[#1d1b18]", "bg-transparent", "text-[#1d1b18]", "placeholder:text-[#332a1e]", dataFace, "font-semibold", ...focus],
    },
    parameters: [sizeParam({ sm: "py-1 text-base", md: "py-2 text-lg", lg: "py-3 text-xl" }), fullWidthParam],
    variants: {
      default: variant("default", "Name", "名字", []),
      number: variant("number", "Number", "数字", ["tabular-nums", "text-right"]),
    },
    slots: inputSlots("Osier"),
    states: { disabled },
  },
});

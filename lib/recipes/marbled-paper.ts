import {
  buttonSlots, cardSlots, createStyleRecipes, fullWidthParam,
  inputSlots, paddingParam, sizeParam, variant,
} from "./factory";

const nameFace = "font-['IM_Fell_Double_Pica','Noto_Serif_SC',serif]";
const focus = ["focus-visible:ring-2", "focus-visible:ring-offset-2", "focus-visible:ring-[#2a2522]"];
const disabled = ["disabled:cursor-not-allowed", "disabled:opacity-60"];
const giltRules = [
  "relative", "before:absolute", "before:inset-x-0", "before:top-1", "before:border-t", "before:border-[#dcb765]",
  "after:absolute", "after:inset-x-0", "after:bottom-1", "after:border-b", "after:border-[#dcb765]",
];

export const marbledPaperRecipes = createStyleRecipes("marbled-paper", "Marbled Paper", {
  button: {
    id: "button", name: "Spine label", nameZh: "书脊皮签",
    description: "A leather title label with a gilt rule at top and bottom.",
    skeleton: {
      element: "button",
      baseClasses: ["min-h-11", "rounded-[2px]", nameFace, "text-[#f6dea0]", "shadow-[0_2px_3px_rgba(30,12,6,0.5)]", ...giltRules, ...focus],
    },
    parameters: [
      sizeParam({ sm: "px-5 py-1 text-lg", md: "px-8 py-2 text-xl", lg: "px-10 py-3 text-2xl" }),
      fullWidthParam,
    ],
    variants: {
      primary: variant("primary", "Madder", "茜红", ["bg-[#8e2a2e]", "hover:bg-[#a5353a]"]),
      secondary: variant("secondary", "Forest", "松绿", ["bg-[#2d4a3a]", "hover:bg-[#3a5c49]"]),
      danger: variant("danger", "Black", "墨黑", ["bg-[#2a2522]", "hover:bg-[#443c37]"]),
    },
    slots: buttonSlots("Lay a sheet"),
    states: { active: ["active:translate-y-px"], disabled },
  },
  card: {
    id: "card", name: "Paper", nameZh: "纸面",
    description: "Plain stock for reading, bookcloth or morocco for a dark panel.",
    skeleton: {
      element: "section",
      baseClasses: ["rounded-[2px]", "shadow-[0_12px_20px_-10px_rgba(42,30,16,0.7)]"],
    },
    parameters: [paddingParam({ sm: "p-4", md: "p-6", lg: "p-8" })],
    variants: {
      default: variant("default", "Plain stock", "素纸", ["bg-[#f2ecde]", "text-[#2a2522]"]),
      label: variant("label", "Ruled label", "双线贴签", ["border-4", "border-double", "border-[#2a2522]", "bg-[#f2ecde]", "text-[#2a2522]"]),
      cloth: variant("cloth", "Navy bookcloth", "藏青书布", ["bg-[#2c3f66]", "text-[#f6efdf]"]),
    },
    slots: cardSlots("Commonplace", "Half leather, 192 pages, marbled edges."),
    states: { focus: ["focus-visible:outline-2", "focus-visible:outline-offset-2"] },
  },
  input: {
    id: "input", name: "Order field", nameZh: "订单栏位",
    description: "An entry written on a single ink rule.",
    skeleton: {
      element: "input",
      baseClasses: ["min-h-11", "border-b-2", "border-[#2a2522]", "bg-transparent", "text-[#2a2522]", "placeholder:text-[#5d534a]", ...focus],
    },
    parameters: [sizeParam({ sm: "py-1 text-base", md: "py-2 text-xl", lg: "py-3 text-2xl" }), fullWidthParam],
    variants: {
      default: variant("default", "Name", "名字", [nameFace]),
      number: variant("number", "Number", "数字", ["tabular-nums", "text-right"]),
    },
    slots: inputSlots("Commonplace"),
    states: { disabled },
  },
});

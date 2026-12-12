import {
  buttonSlots, cardSlots, createStyleRecipes, fullWidthParam, inputSlots,
  paddingParam, sizeParam, variant,
} from "./factory";

const focus = ["focus-visible:outline-2", "focus-visible:outline-offset-4"];
const disabled = ["disabled:cursor-not-allowed", "disabled:opacity-60"];

export const cyanotypeAtlasRecipes = createStyleRecipes("cyanotype-atlas", "Cyanotype Atlas", {
  button: {
    id: "button", name: "Plate turn", nameZh: "翻页键",
    description: "Turn the folio with a cut-paper tab against the exposed field.",
    skeleton: {
      element: "button",
      baseClasses: ["rounded-none", "font-mono", "border", "min-h-11", ...focus],
    },
    parameters: [sizeParam({ sm: "px-3 py-2 text-xs", md: "px-5 py-2 text-sm", lg: "px-6 py-3 text-base" }), fullWidthParam],
    variants: {
      primary: variant("primary", "Paper", "纸白", ["bg-[#f3f1de] text-[#082b55] border-[#f3f1de] focus-visible:outline-[#f3f1de]"]),
      secondary: variant("secondary", "Exposed", "显蓝", ["bg-[#083e78] text-[#f3f1de] border-[#a5d2e1]"]),
    },
    slots: buttonSlots("Next plate →"),
    states: { hover: ["hover:bg-[#d6e9e8]", "hover:text-[#082b55]"], active: ["active:bg-[#a5d2e1]", "active:text-[#082b55]"], disabled },
  },
  card: {
    id: "card", name: "Specimen label", nameZh: "标本题签",
    description: "A flat caption for the scientific name, family and plate number.",
    skeleton: { element: "section", baseClasses: ["rounded-none", "font-serif", "border"] },
    parameters: [paddingParam({ sm: "p-3", md: "p-5", lg: "p-6" })],
    variants: {
      default: variant("default", "Plate", "图版", ["border-[#a5d2e1] bg-[#083e78] text-[#f3f1de]"]),
      margin: variant("margin", "Margin", "页边", ["border-[#083e78] bg-[#f3f1de] text-[#082b55]"]),
      annotation: variant("annotation", "Observation", "观察记录", ["border-[#083e78] bg-[#d6e9e8] text-[#082b55]"]),
    },
    slots: cardSlots("Chondrus crispus", "Pl. I · Gigartinaceae"),
    states: { focus },
  },
  input: {
    id: "input", name: "Index lookup", nameZh: "检索栏",
    description: "An uncoated strip for finding plates by family or species.",
    skeleton: {
      element: "input",
      baseClasses: ["min-h-11", "rounded-none", "border", "border-[#083e78]", "font-serif", "text-[#082b55]", "placeholder:text-[#083e78]", ...focus],
    },
    parameters: [sizeParam({ sm: "px-2 py-2 text-base", md: "px-3 py-3 text-base", lg: "px-4 py-4 text-lg" }), fullWidthParam],
    variants: {
      default: variant("default", "Paper", "纸白", ["bg-[#f3f1de]"]),
      wash: variant("wash", "Wash", "浅青", ["bg-[#d6e9e8]"]),
    },
    slots: inputSlots("Species or family"),
    states: { focus: ["focus:border-[#082b55]"], disabled },
  },
});

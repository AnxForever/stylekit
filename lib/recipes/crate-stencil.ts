import {
  buttonSlots, cardSlots, createStyleRecipes, fullWidthParam,
  inputSlots, paddingParam, sizeParam, variant,
} from "./factory";

const dataFace = "font-['Allerta_Stencil','Noto_Sans_SC',sans-serif]";
const focus = ["focus-visible:ring-2", "focus-visible:ring-offset-2", "focus-visible:ring-[#171512]"];
const disabled = ["disabled:cursor-not-allowed", "disabled:opacity-60"];

export const crateStencilRecipes = createStyleRecipes("crate-stencil", "Crate Stencil", {
  button: {
    id: "button", name: "Painted block", nameZh: "漆面木块",
    description: "A pine block with a painted face and a hard underside that disappears on press.",
    skeleton: {
      element: "button",
      baseClasses: [
        "min-h-11", "rounded-[3px]", "border-4", "border-[#c99d62]", dataFace, "tracking-wide",
        "shadow-[0_3px_0_#80592a]", ...focus,
      ],
    },
    parameters: [
      sizeParam({ sm: "px-4 py-1 text-base", md: "px-6 py-2 text-lg", lg: "px-8 py-3 text-xl" }),
      fullWidthParam,
    ],
    variants: {
      primary: variant("primary", "Caution yellow", "警示黄", ["bg-[#e0b11c]", "text-[#171512]"]),
      secondary: variant("secondary", "Black paint", "黑漆", ["bg-[#171512]", "text-[#efe4c8]"]),
      danger: variant("danger", "Red paint", "红漆", ["bg-[#a5211a]", "text-[#fbf6e6]"]),
      bare: variant("bare", "Bare ply", "素板", ["bg-[#dcc49c]", "text-[#171512]"]),
    },
    slots: buttonSlots("Lift the plate"),
    states: { hover: ["hover:brightness-105"], active: ["active:translate-y-[3px]", "active:shadow-none"], disabled },
  },
  card: {
    id: "card", name: "Case side", nameZh: "箱面",
    description: "A framed panel for a main mark, or a manila docket for the details.",
    skeleton: {
      element: "section",
      baseClasses: ["rounded-[3px]", "border-4", "tabular-nums"],
    },
    parameters: [paddingParam({ sm: "p-4", md: "p-6", lg: "p-8" })],
    variants: {
      default: variant("default", "Plywood", "胶合板", ["border-[#c99d62]", "bg-[#dcc49c]", "text-[#171512]"]),
      docket: variant("docket", "Docket", "单据", ["border-[#efe4c8]", "bg-[#efe4c8]", "text-[#171512]"]),
      painted: variant("painted", "Black paint", "黑漆", ["border-[#c99d62]", "bg-[#171512]", "text-[#efe4c8]"]),
    },
    slots: cardSlots("NORTH QUAY", "C/NO. 4/6 · G.W. 48 KG · N.W. 42 KG"),
    states: { focus: ["focus-visible:outline-2", "focus-visible:outline-offset-2"] },
  },
  input: {
    id: "input", name: "Docket field", nameZh: "单据栏",
    description: "A ruled field that shows the entry the way the plate will be cut.",
    skeleton: {
      element: "input",
      baseClasses: [
        "min-h-11", "rounded-[2px]", "border-2", "border-[#171512]", "bg-[#fbf6e6]",
        "text-[#171512]", "placeholder:text-[#4b3a22]", dataFace, "tracking-wide", ...focus,
      ],
    },
    parameters: [sizeParam({ sm: "px-3 py-1 text-base", md: "px-3 py-2 text-xl", lg: "px-4 py-3 text-2xl" }), fullWidthParam],
    variants: {
      default: variant("default", "Mark", "唛头", ["uppercase"]),
      weight: variant("weight", "Weight", "重量", ["tabular-nums"]),
    },
    slots: inputSlots("ROTTERDAM"),
    states: { focus: ["focus:bg-white"], disabled },
  },
});

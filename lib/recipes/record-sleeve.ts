import {
  buttonSlots, cardSlots, createStyleRecipes, fullWidthParam,
  inputSlots, paddingParam, sizeParam, variant,
} from "./factory";

export const recordSleeveRecipes = createStyleRecipes("record-sleeve", "Record Sleeve", {
  button: {
    id: "button",
    name: "Side selector",
    nameZh: "唱片选面键",
    description: "A square tab printed in one solid pass with a mono legend.",
    skeleton: {
      element: "button",
      baseClasses: ["min-h-11", "rounded-none", "border-2", "border-[#161510]", "font-mono", "font-bold", "focus-visible:ring-2", "focus-visible:ring-offset-2", "focus-visible:ring-[#161510]"],
    },
    parameters: [sizeParam({ sm: "px-3 py-2 text-xs", md: "px-5 py-3 text-sm", lg: "px-6 py-4 text-base" }), fullWidthParam],
    variants: {
      primary: variant("primary", "Vermilion", "朱红", ["bg-[#ff5026]", "text-[#161510]"]),
      secondary: variant("secondary", "Stock", "纸色", ["bg-[#f6edcf]", "text-[#161510]"]),
      inverse: variant("inverse", "Knockout", "反白", ["bg-[#161510]", "text-[#f6edcf]"]),
    },
    slots: buttonSlots("Side A"),
    states: {
      hover: ["hover:underline"],
      active: ["active:underline", "active:decoration-2"],
      disabled: ["disabled:cursor-not-allowed", "disabled:line-through"],
    },
  },
  card: {
    id: "card",
    name: "Liner insert",
    nameZh: "内页插纸",
    description: "Printed title and listening note inside a square-cut keyline.",
    skeleton: {
      element: "section",
      baseClasses: ["rounded-none", "border-2", "border-[#161510]"],
    },
    parameters: [paddingParam({ sm: "p-3", md: "p-4", lg: "p-6" })],
    variants: {
      default: variant("default", "Insert", "内页", ["bg-[#f6edcf]", "text-[#161510]"]),
      stamp: variant("stamp", "Press slip", "印签", ["bg-[#ff5026]", "text-[#161510]"]),
      inverse: variant("inverse", "Reverse", "反色", ["bg-[#161510]", "text-[#f6edcf]"]),
    },
    slots: cardSlots("A2 / North Stair", "The stairwell echo takes the second saxophone part."),
  },
  input: {
    id: "input",
    name: "Byline rule",
    nameZh: "署名横线",
    description: "A typewritten credit above a double-weight baseline.",
    skeleton: {
      element: "input",
      baseClasses: ["min-h-11", "rounded-none", "border-b-2", "border-[#161510]", "bg-[#f6edcf]", "px-2", "font-mono", "text-[#161510]", "placeholder:text-[#161510]/75", "focus-visible:ring-2", "focus-visible:ring-offset-2", "focus-visible:ring-[#161510]"],
    },
    parameters: [sizeParam({ sm: "py-1 text-base", md: "py-2 text-base", lg: "py-3 text-lg" }), fullWidthParam],
    variants: {
      default: variant("default", "Signature", "署名", []),
      code: variant("code", "Catalogue number", "唱片编号", ["tracking-wider", "tabular-nums"]),
    },
    slots: inputSlots("N. Vale"),
    states: { focus: ["focus:border-dashed"], disabled: ["disabled:cursor-not-allowed", "disabled:opacity-75"] },
  },
});

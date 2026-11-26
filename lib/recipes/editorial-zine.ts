import {
  sizeParam,
  paddingParam,
  fullWidthParam,
  buttonSlots,
  cardSlots,
  inputSlots,
  variant,
  createStyleRecipes,
} from "./factory";

export const editorialZineRecipes = createStyleRecipes(
  "editorial-zine",
  "Editorial Broadsheet Zine",
  {
    button: {
      id: "button",
      name: "Roman Folio Button",
      nameZh: "罗马书目索引按钮",
      description: "Broadsheet monograph index button with vermilion ink hover state.",
      skeleton: {
        element: "button",
        baseClasses: [
          "inline-flex",
          "items-center",
          "justify-center",
          "min-h-11",
          "rounded-none",
          "border",
          "font-mono",
          "font-semibold",
          "tracking-wide",
          "transition-colors",
          "duration-150",
          "focus-visible:outline-none",
          "focus-visible:ring-2",
          "focus-visible:ring-offset-2",
          "focus-visible:ring-[#C93B2B]",
        ],
      },
      parameters: [
        sizeParam({
          sm: "px-3 py-2 text-xs",
          md: "px-4 py-2.5 text-xs",
          lg: "px-6 py-3.5 text-sm",
        }),
        fullWidthParam,
      ],
      variants: {
        primary: variant("primary", "Editorial Ink", "刊印黑主按钮", [
          "border-[#141311] bg-[#141311] text-[#F7F3EA]",
        ]),
        secondary: variant("secondary", "Archival Paper", "宣纸线框", [
          "border-[#141311] bg-[#FBF8F1] text-[#141311]",
        ]),
        vermilion: variant("vermilion", "Vermilion Stamp", "朱红印章", [
          "border-[#C93B2B] bg-[#C93B2B] text-[#F7F3EA]",
        ]),
      },
      slots: buttonSlots("I. READ MONOGRAPH"),
      states: {
        hover: ["hover:bg-[#C93B2B]", "hover:text-[#F7F3EA]", "hover:border-[#C93B2B]"],
        active: ["active:bg-[#A62E20]", "active:text-[#F7F3EA]"],
        disabled: ["disabled:cursor-not-allowed", "disabled:opacity-60"],
      },
    },
    card: {
      id: "card",
      name: "Monograph Plate Card",
      nameZh: "杂志专题图版卡",
      description: "Broadsheet feature plate topped with a 3px editorial ink rule.",
      skeleton: {
        element: "section",
        baseClasses: [
          "rounded-none",
          "border",
          "border-[#D9D1C1]",
          "border-t-[3px]",
          "bg-[#FBF8F1]",
          "text-[#141311]",
        ],
      },
      parameters: [paddingParam({ sm: "p-4", md: "p-5", lg: "p-6" })],
      variants: {
        vermilion: variant("vermilion", "Plate I Vermilion", "朱红墨条", [
          "border-t-[#C93B2B]",
        ]),
        cobalt: variant("cobalt", "Plate II Cobalt", "群青墨条", [
          "border-t-[#1F4E79]",
        ]),
        forest: variant("forest", "Plate III Forest", "森绿墨条", [
          "border-t-[#2D6A4F]",
        ]),
      },
      slots: cardSlots("PLATE I · CloudLink", "Local infrastructure switchboard for coding agents."),
      states: {
        hover: ["hover:border-[#141311]"],
      },
    },
    input: {
      id: "input",
      name: "Broadsheet Archive Input",
      nameZh: "报刊检索输入框",
      description: "Archival paper search field with vermilion focus outline.",
      skeleton: {
        element: "input",
        baseClasses: [
          "w-full",
          "min-h-11",
          "rounded-none",
          "border",
          "border-[#141311]",
          "bg-[#FBF8F1]",
          "px-3.5",
          "py-2.5",
          "font-mono",
          "text-[#141311]",
          "placeholder:text-[#59544B]",
          "focus-visible:outline-none",
          "focus-visible:ring-2",
          "focus-visible:ring-offset-1",
          "focus-visible:ring-[#C93B2B]",
        ],
      },
      parameters: [
        sizeParam({ sm: "text-xs", md: "text-sm", lg: "text-base" }),
        fullWidthParam,
      ],
      variants: {
        default: variant("default", "Archival Paper", "宣纸底框", []),
      },
      slots: inputSlots("Search monograph plates or issues..."),
      states: {
        focus: ["focus:border-[#C93B2B]"],
        disabled: ["disabled:cursor-not-allowed", "disabled:opacity-60"],
      },
    },
  },
);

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

export const swissBauhausPixelRecipes = createStyleRecipes(
  "swiss-bauhaus-pixel",
  "Swiss-Bauhaus Pixel Poster",
  {
    button: {
      id: "button",
      name: "Pixel Block Button",
      nameZh: "像素方块按钮",
      description: "0px architectural button with high-contrast ink and Bauhaus accent hover.",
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
          "font-bold",
          "tracking-wide",
          "transition-colors",
          "duration-150",
          "focus-visible:outline-none",
          "focus-visible:ring-2",
          "focus-visible:ring-offset-2",
          "focus-visible:ring-[#2370E8]",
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
        primary: variant("primary", "Ink Solid", "墨黑主按钮", [
          "border-[#0A0A0A] bg-[#0A0A0A] text-[#FAF9F5]",
        ]),
        secondary: variant("secondary", "Gallery Outline", "画廊线框", [
          "border-[#0A0A0A] bg-white text-[#0A0A0A]",
        ]),
        cobalt: variant("cobalt", "Cobalt Block", "钴蓝主题", [
          "border-[#0A0A0A] bg-[#2370E8] text-white",
        ]),
      },
      slots: buttonSlots("DEPLOY SPEC"),
      states: {
        hover: ["hover:bg-[#2370E8]", "hover:text-white", "hover:border-[#0A0A0A]"],
        active: ["active:translate-x-[1px]", "active:translate-y-[1px]"],
        disabled: ["disabled:cursor-not-allowed", "disabled:opacity-60"],
      },
    },
    card: {
      id: "card",
      name: "Weave-Band Project Card",
      nameZh: "编织顶带项目卡",
      description: "Crisp 0px Swiss-grid panel with 4px hard Bauhaus offset shadow.",
      skeleton: {
        element: "section",
        baseClasses: [
          "rounded-none",
          "border",
          "border-[#0A0A0A]",
          "bg-white",
          "text-[#0A0A0A]",
          "shadow-[4px_4px_0_#0A0A0A]",
        ],
      },
      parameters: [paddingParam({ sm: "p-3", md: "p-4", lg: "p-6" })],
      variants: {
        default: variant("default", "Poster White", "纯白画廊面板", ["bg-white"]),
        sky: variant("sky", "Hydro Sky Accent", "晴空色块强调", [
          "border-t-4 border-t-[#2370E8]",
        ]),
        orchid: variant("orchid", "Orchid Accent", "兰紫强调", [
          "border-t-4 border-t-[#F3ACF0]",
        ]),
      },
      slots: cardSlots("(01) CloudLink", "Local infrastructure switchboard with crisp 0px rules."),
      states: {
        hover: ["hover:border-[#2370E8]"],
      },
    },
    input: {
      id: "input",
      name: "Grid Query Input",
      nameZh: "网格检索输入框",
      description: "Square-edged monospace input with cobalt keyboard focus ring.",
      skeleton: {
        element: "input",
        baseClasses: [
          "w-full",
          "min-h-11",
          "rounded-none",
          "border",
          "border-[#0A0A0A]",
          "bg-white",
          "px-3.5",
          "py-2.5",
          "font-mono",
          "text-[#0A0A0A]",
          "placeholder:text-[#52525B]",
          "focus-visible:outline-none",
          "focus-visible:ring-2",
          "focus-visible:ring-offset-1",
          "focus-visible:ring-[#2370E8]",
        ],
      },
      parameters: [
        sizeParam({ sm: "text-xs", md: "text-sm", lg: "text-base" }),
        fullWidthParam,
      ],
      variants: {
        default: variant("default", "Poster White", "纯白底框", []),
      },
      slots: inputSlots("Filter skins or repository slug..."),
      states: {
        focus: ["focus:border-[#2370E8]"],
        disabled: ["disabled:cursor-not-allowed", "disabled:opacity-60"],
      },
    },
  },
);

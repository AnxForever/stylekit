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

export const blueprintCadRecipes = createStyleRecipes(
  "blueprint-cad",
  "Architectural Blueprint CAD",
  {
    button: {
      id: "button",
      name: "Chamfered CAD Button",
      nameZh: "CAD 倒角索引按钮",
      description: "Drafting-sheet command button with square frame and cobalt focus outline.",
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
          "focus-visible:ring-[#1D5BB8]",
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
        primary: variant("primary", "Prussian Ink", "普鲁士墨主按钮", [
          "border-[#0E2A4D] bg-[#0E2A4D] text-[#F4F7FB]",
        ]),
        secondary: variant("secondary", "Vellum Sheet", "硫酸纸线框", [
          "border-[#1D5BB8] bg-[#F4F7FB] text-[#0E2A4D]",
        ]),
        cobalt: variant("cobalt", "Cobalt Action", "钴蓝标注", [
          "border-[#1D5BB8] bg-[#1D5BB8] text-[#F4F7FB]",
        ]),
      },
      slots: buttonSlots("[01] INSPECT SCHEMATIC"),
      states: {
        hover: ["hover:bg-[#1D5BB8]", "hover:text-[#F4F7FB]", "hover:border-[#1D5BB8]"],
        active: ["active:bg-[#164A96]", "active:text-[#F4F7FB]"],
        disabled: ["disabled:cursor-not-allowed", "disabled:opacity-60"],
      },
    },
    card: {
      id: "card",
      name: "Schematic Sheet Card",
      nameZh: "原理图纸卡片",
      description: "Nested vellum sheet panel with engineering coordinates and dashed rules.",
      skeleton: {
        element: "section",
        baseClasses: [
          "rounded-none",
          "border",
          "border-[#0E2A4D]",
          "bg-[#F4F7FB]",
          "text-[#0E2A4D]",
        ],
      },
      parameters: [paddingParam({ sm: "p-3", md: "p-4", lg: "p-6" })],
      variants: {
        default: variant("default", "Vellum Sheet", "硫酸纸图纸", ["bg-[#F4F7FB]"]),
        prussian: variant("prussian", "Prussian Blueprint", "深蓝图模式", [
          "bg-[#0A1E38] text-[#EAF4FF] border-[#5EA8F0]",
        ]),
      },
      slots: cardSlots("DWG-01 · CloudLink", "SCALE 1:1 · Deterministic SSH tunnel schematic."),
      states: {
        hover: ["hover:border-[#1D5BB8]"],
      },
    },
    input: {
      id: "input",
      name: "CAD Datum Input",
      nameZh: "图签参数输入框",
      description: "Drafting coordinate input with square corners and cobalt focus ring.",
      skeleton: {
        element: "input",
        baseClasses: [
          "w-full",
          "min-h-11",
          "rounded-none",
          "border",
          "border-[#0E2A4D]",
          "bg-[#F4F7FB]",
          "px-3.5",
          "py-2.5",
          "font-mono",
          "text-[#0E2A4D]",
          "placeholder:text-[#355377]",
          "focus-visible:outline-none",
          "focus-visible:ring-2",
          "focus-visible:ring-offset-1",
          "focus-visible:ring-[#1D5BB8]",
        ],
      },
      parameters: [
        sizeParam({ sm: "text-xs", md: "text-sm", lg: "text-base" }),
        fullWidthParam,
      ],
      variants: {
        default: variant("default", "Vellum", "硫酸纸底框", []),
      },
      slots: inputSlots("DWG-NO or subsystem identifier..."),
      states: {
        focus: ["focus:border-[#1D5BB8]"],
        disabled: ["disabled:cursor-not-allowed", "disabled:opacity-60"],
      },
    },
  },
);

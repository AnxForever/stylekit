// Nocturne Glassmorphism Component Recipes
import { createStyleRecipes } from "./factory";

export const glassmorphismRecipes = createStyleRecipes("glassmorphism", "Glassmorphism", {
  button: {
    id: "button",
    name: "Button",
    nameZh: "按钮",
    description: "Nocturne glass button with directional edge light, saturation boost, and champagne primary action",
    skeleton: {
      element: "button",
      baseClasses: [
        "font-medium",
        "backdrop-blur-[40px] backdrop-saturate-[180%]",
        "rounded-2xl",
        "border",
        "shadow-[0_4px_16px_rgba(3,7,18,0.45),inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(2,6,16,0.3)]",
        "transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
      ],
    },
    parameters: [
      {
        id: "size",
        label: "Size",
        labelZh: "尺寸",
        type: "select",
        options: [
          { value: "sm", label: "Small", labelZh: "小", classes: "px-4 py-2 text-sm" },
          { value: "md", label: "Medium", labelZh: "中", classes: "px-5 py-2.5 md:px-6 md:py-3 text-sm md:text-base" },
          { value: "lg", label: "Large", labelZh: "大", classes: "px-6 py-3 md:px-8 md:py-4 text-base md:text-lg" },
        ],
        default: "md",
      },
      {
        id: "fullWidth",
        label: "Full Width",
        labelZh: "全宽",
        type: "boolean",
        default: false,
        trueClasses: "w-full",
      },
    ],
    variants: {
      primary: {
        id: "primary",
        label: "Primary",
        labelZh: "主要",
        classes: [
          "bg-white/10 text-white",
          "border-white/20",
        ],
      },
      secondary: {
        id: "secondary",
        label: "Secondary",
        labelZh: "次要",
        classes: [
          "bg-white/8 text-white/85",
          "border-white/15",
        ],
      },
      accent: {
        id: "accent",
        label: "Champagne",
        labelZh: "香槟金",
        classes: [
          "bg-[#E4B863]/15 text-[#F3DCA8]",
          "border-[#E4B863]/40",
          "shadow-[0_4px_20px_rgba(228,184,99,0.15),inset_0_1px_0_rgba(243,220,168,0.35),inset_0_-1px_0_rgba(2,6,16,0.3)]",
        ],
      },
      outline: {
        id: "outline",
        label: "Outline",
        labelZh: "轮廓",
        classes: [
          "bg-transparent text-white",
          "border-white/25",
        ],
      },
    },
    slots: [
      { id: "icon", label: "Icon", labelZh: "图标", required: false, type: "icon" },
      { id: "label", label: "Label", labelZh: "文字", required: true, default: "Click Me", type: "text" },
    ],
    states: {
      hover: [
        "hover:bg-white/15",
        "hover:border-white/35",
        "hover:-translate-y-0.5",
      ],
      active: ["active:scale-[0.97]"],
      disabled: ["opacity-50 cursor-not-allowed"],
    },
  },

  card: {
    id: "card",
    name: "Card",
    nameZh: "卡片",
    description: "Colorless nocturne glass card with directional edge light and deep night contrast",
    skeleton: {
      element: "div",
      baseClasses: [
        "bg-white/8",
        "backdrop-blur-[60px] backdrop-saturate-[180%]",
        "rounded-3xl",
        "border border-white/15",
        "shadow-[0_16px_40px_rgba(3,7,18,0.5),inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(2,6,16,0.35)]",
        "transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
      ],
    },
    parameters: [
      {
        id: "padding",
        label: "Padding",
        labelZh: "内边距",
        type: "select",
        options: [
          { value: "sm", label: "Small", labelZh: "小", classes: "p-4 md:p-5" },
          { value: "md", label: "Medium", labelZh: "中", classes: "p-6 md:p-7" },
          { value: "lg", label: "Large", labelZh: "大", classes: "p-6 md:p-8" },
        ],
        default: "md",
      },
      {
        id: "interactive",
        label: "Interactive",
        labelZh: "可交互",
        type: "boolean",
        default: true,
        trueClasses: "hover:-translate-y-1 cursor-pointer",
      },
    ],
    variants: {
      default: {
        id: "default",
        label: "Default",
        labelZh: "默认",
        classes: [],
      },
      elevated: {
        id: "elevated",
        label: "Elevated",
        labelZh: "浮起",
        classes: [
          "bg-white/12",
          "border-white/25",
        ],
      },
      dark: {
        id: "dark",
        label: "Deep",
        labelZh: "深层",
        classes: [
          "bg-white/5",
          "border-white/12",
        ],
      },
      accent: {
        id: "accent",
        label: "Champagne Rim",
        labelZh: "香槟金边",
        classes: [
          "border-[#E4B863]/35",
          "shadow-[0_16px_40px_rgba(3,7,18,0.5),inset_0_1px_0_rgba(243,220,168,0.28),inset_0_-1px_0_rgba(2,6,16,0.35)]",
        ],
      },
    },
    slots: [
      { id: "title", label: "Title", labelZh: "标题", required: false, default: "Card Title", type: "text" },
      { id: "children", label: "Content", labelZh: "内容", required: true, default: "Card content goes here", type: "children" },
    ],
    states: {
      hover: [
        "hover:border-white/30",
        "hover:shadow-[0_24px_64px_rgba(3,7,18,0.6),inset_0_1px_0_rgba(255,255,255,0.32),inset_0_-1px_0_rgba(2,6,16,0.35)]",
      ],
    },
  },

  input: {
    id: "input",
    name: "Input",
    nameZh: "输入框",
    description: "Nocturne glass input with inner shade and quiet champagne focus ring",
    skeleton: {
      element: "input",
      baseClasses: [
        "w-full",
        "bg-white/6",
        "backdrop-blur-[40px] backdrop-saturate-[180%]",
        "rounded-2xl",
        "border border-white/15",
        "text-white",
        "placeholder:text-white/35",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.15),inset_0_-1px_0_rgba(2,6,16,0.3)]",
        "focus:outline-none",
        "focus:border-white/35",
        "focus:bg-white/10",
        "transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
      ],
    },
    parameters: [
      {
        id: "size",
        label: "Size",
        labelZh: "尺寸",
        type: "select",
        options: [
          { value: "sm", label: "Small", labelZh: "小", classes: "px-3.5 py-2 text-sm" },
          { value: "md", label: "Medium", labelZh: "中", classes: "px-4 py-3 md:px-5 md:py-3.5 text-sm md:text-base" },
          { value: "lg", label: "Large", labelZh: "大", classes: "px-5 py-3.5 md:px-6 md:py-4 text-base md:text-lg" },
        ],
        default: "md",
      },
    ],
    variants: {
      default: {
        id: "default",
        label: "Default",
        labelZh: "默认",
        classes: [],
      },
      filled: {
        id: "filled",
        label: "Elevated",
        labelZh: "加厚",
        classes: ["bg-white/10"],
      },
    },
    slots: [
      { id: "placeholder", label: "Placeholder", labelZh: "占位符", required: false, default: "Type here...", type: "text" },
    ],
    states: {
      focus: [
        "focus:bg-white/10",
        "focus:border-white/35",
        "focus:shadow-[0_0_0_3px_rgba(228,184,99,0.15),inset_0_1px_0_rgba(255,255,255,0.25)]",
      ],
      disabled: ["opacity-50 cursor-not-allowed"],
    },
  },

  modal: {
    id: "modal",
    name: "Modal",
    nameZh: "模态框",
    description: "Nocturne glass modal with directional edge highlights and deep backdrop contrast",
    skeleton: {
      element: "div",
      baseClasses: [
        "bg-white/10",
        "backdrop-blur-[60px] backdrop-saturate-[180%]",
        "rounded-3xl",
        "border border-white/15",
        "shadow-[0_24px_64px_rgba(3,7,18,0.65),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(2,6,16,0.35)]",
      ],
    },
    parameters: [
      {
        id: "size",
        label: "Size",
        labelZh: "尺寸",
        type: "select",
        options: [
          { value: "sm", label: "Small", labelZh: "小", classes: "max-w-sm p-5" },
          { value: "md", label: "Medium", labelZh: "中", classes: "max-w-md p-6" },
          { value: "lg", label: "Large", labelZh: "大", classes: "max-w-lg p-8" },
        ],
        default: "md",
      },
    ],
    variants: {
      default: {
        id: "default",
        label: "Default",
        labelZh: "默认",
        classes: [],
      },
    },
    slots: [
      { id: "title", label: "Title", labelZh: "标题", required: false, default: "Modal Title", type: "text" },
      { id: "children", label: "Content", labelZh: "内容", required: true, type: "children" },
    ],
    states: {},
  },

  pill: {
    id: "pill",
    name: "Pill Badge",
    nameZh: "胶囊徽章",
    description: "Capsule-shaped colorless glass badge with directional top highlight",
    skeleton: {
      element: "div",
      baseClasses: [
        "inline-flex items-center gap-1.5",
        "bg-white/8",
        "backdrop-blur-[40px] backdrop-saturate-[180%]",
        "rounded-full",
        "border border-white/15",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(2,6,16,0.3)]",
        "text-white",
      ],
    },
    parameters: [
      {
        id: "size",
        label: "Size",
        labelZh: "尺寸",
        type: "select",
        options: [
          { value: "sm", label: "Small", labelZh: "小", classes: "px-2.5 py-1 text-xs" },
          { value: "md", label: "Medium", labelZh: "中", classes: "px-4 py-1.5 text-sm" },
        ],
        default: "sm",
      },
    ],
    variants: {
      default: {
        id: "default",
        label: "Default",
        labelZh: "默认",
        classes: [],
      },
      champagne: {
        id: "champagne",
        label: "Champagne",
        labelZh: "香槟金",
        classes: ["bg-[#E4B863]/15 border-[#E4B863]/40 text-[#F3DCA8]"],
      },
      moonlight: {
        id: "moonlight",
        label: "Moonlight",
        labelZh: "月光蓝",
        classes: ["bg-[#7C9CC4]/15 border-[#7C9CC4]/35 text-white"],
      },
    },
    slots: [
      { id: "icon", label: "Icon", labelZh: "图标", required: false, type: "icon" },
      { id: "label", label: "Label", labelZh: "文字", required: true, default: "Badge", type: "text" },
    ],
    states: {},
  },

  toggle: {
    id: "toggle",
    name: "Toggle Switch",
    nameZh: "开关",
    description: "Nocturne glass toggle switch with restrained champagne active state",
    skeleton: {
      element: "button",
      baseClasses: [
        "relative",
        "w-12 h-7",
        "bg-white/10",
        "backdrop-blur-[40px] backdrop-saturate-[180%]",
        "rounded-full",
        "border border-white/20",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.2),inset_0_-1px_0_rgba(2,6,16,0.3)]",
        "transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
      ],
    },
    parameters: [
      {
        id: "visible",
        label: "Visible",
        labelZh: "可见",
        type: "boolean",
        default: true,
        trueClasses: "opacity-100",
        falseClasses: "opacity-0",
      },
    ],
    variants: {
      default: {
        id: "default",
        label: "Default",
        labelZh: "默认",
        classes: [],
      },
    },
    slots: [{ id: "children", label: "Content", labelZh: "内容", required: false, type: "children" }],
    states: {
      active: [
        "[&.active]:bg-[#E4B863]/20",
        "[&.active]:border-[#E4B863]/45",
        "[&.active]:shadow-[0_0_16px_rgba(228,184,99,0.25),inset_0_1px_0_rgba(243,220,168,0.3)]",
      ],
    },
  },

  nav: {
    id: "nav",
    name: "Navigation",
    nameZh: "导航栏",
    description: "Fixed nocturne glass navigation bar with subtle top light edge",
    skeleton: {
      element: "nav",
      baseClasses: [
        "bg-white/6",
        "backdrop-blur-[60px] backdrop-saturate-[180%]",
        "border-b border-white/10",
        "shadow-[0_1px_0_rgba(255,255,255,0.08)]",
        "px-4 md:px-8",
        "py-3 md:py-4",
      ],
    },
    parameters: [
      {
        id: "sticky",
        label: "Sticky",
        labelZh: "固定",
        type: "boolean",
        default: false,
        trueClasses: "fixed top-0 left-0 right-0 z-50",
      },
    ],
    variants: {
      default: {
        id: "default",
        label: "Default",
        labelZh: "默认",
        classes: [],
      },
      elevated: {
        id: "elevated",
        label: "Elevated",
        labelZh: "加厚",
        classes: ["bg-white/10"],
      },
    },
    slots: [
      { id: "logo", label: "Logo", labelZh: "Logo", required: true, default: "BRAND", type: "text" },
      { id: "children", label: "Links", labelZh: "链接", required: false, type: "children" },
    ],
    states: {},
  },

  slider: {
    id: "slider",
    name: "Slider",
    nameZh: "滑块",
    description: "Nocturne glass slider with subtle moonlight or champagne fill",
    skeleton: {
      element: "div",
      baseClasses: [
        "relative",
        "h-2",
        "bg-white/10",
        "backdrop-blur-[40px]",
        "rounded-full",
        "border border-white/15",
      ],
    },
    parameters: [
      {
        id: "visible",
        label: "Visible",
        labelZh: "可见",
        type: "boolean",
        default: true,
        trueClasses: "opacity-100",
        falseClasses: "opacity-0",
      },
    ],
    variants: {
      default: {
        id: "default",
        label: "Default",
        labelZh: "默认",
        classes: [],
      },
      accent: {
        id: "accent",
        label: "Champagne",
        labelZh: "香槟金",
        classes: ["[&>.fill]:bg-[#E4B863]/80"],
      },
    },
    slots: [{ id: "children", label: "Content", labelZh: "内容", required: false, type: "children" }],
    states: {},
  },

  controlGrid: {
    id: "controlGrid",
    name: "Control Grid",
    nameZh: "控制网格",
    description: "Colorless glass control panel grid over deep night backdrop",
    skeleton: {
      element: "div",
      baseClasses: [
        "grid grid-cols-2 gap-3",
        "p-4",
        "bg-white/8",
        "backdrop-blur-[60px] backdrop-saturate-[180%]",
        "rounded-3xl",
        "border border-white/15",
        "shadow-[0_16px_40px_rgba(3,7,18,0.5),inset_0_1px_0_rgba(255,255,255,0.2)]",
      ],
    },
    parameters: [
      {
        id: "visible",
        label: "Visible",
        labelZh: "可见",
        type: "boolean",
        default: true,
        trueClasses: "opacity-100",
        falseClasses: "opacity-0",
      },
    ],
    variants: {
      default: {
        id: "default",
        label: "Default",
        labelZh: "默认",
        classes: [],
      },
    },
    slots: [
      { id: "children", label: "Controls", labelZh: "控制项", required: true, type: "children" },
    ],
    states: {},
  },

  controlTile: {
    id: "controlTile",
    name: "Control Tile",
    nameZh: "控制磁贴",
    description: "Single control tile for nocturne glass control grids",
    skeleton: {
      element: "button",
      baseClasses: [
        "flex flex-col items-center justify-center",
        "aspect-square",
        "bg-white/8",
        "backdrop-blur-[40px] backdrop-saturate-[180%]",
        "rounded-2xl",
        "border border-white/15",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.2),inset_0_-1px_0_rgba(2,6,16,0.3)]",
        "text-white",
        "transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
      ],
    },
    parameters: [
      {
        id: "visible",
        label: "Visible",
        labelZh: "可见",
        type: "boolean",
        default: true,
        trueClasses: "opacity-100",
        falseClasses: "opacity-0",
      },
    ],
    variants: {
      default: {
        id: "default",
        label: "Default",
        labelZh: "默认",
        classes: [],
      },
      active: {
        id: "active",
        label: "Active",
        labelZh: "激活",
        classes: [
          "bg-[#E4B863]/15",
          "border-[#E4B863]/40",
          "text-[#F3DCA8]",
          "shadow-[0_0_16px_rgba(228,184,99,0.2),inset_0_1px_0_rgba(243,220,168,0.3)]",
        ],
      },
    },
    slots: [
      { id: "icon", label: "Icon", labelZh: "图标", required: true, type: "icon" },
      { id: "label", label: "Label", labelZh: "文字", required: false, default: "Control", type: "text" },
    ],
    states: {
      hover: [
        "hover:bg-white/15",
        "hover:border-white/30",
      ],
      active: ["active:scale-[0.95]"],
    },
  },
});

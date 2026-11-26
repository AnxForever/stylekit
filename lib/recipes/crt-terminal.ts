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

export const crtTerminalRecipes = createStyleRecipes(
  "crt-terminal",
  "Retro CRT Terminal TUI",
  {
    button: {
      id: "button",
      name: "CLI Command Button",
      nameZh: "命令行快捷按钮",
      description: "0px terminal command trigger prefixed with shell prompt aesthetics.",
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
          "focus-visible:ring-[#34D399]",
        ],
      },
      parameters: [
        sizeParam({
          sm: "px-3 py-2 text-xs",
          md: "px-4 py-2.5 text-sm",
          lg: "px-6 py-3.5 text-base",
        }),
        fullWidthParam,
      ],
      variants: {
        primary: variant("primary", "Phosphor Emerald", "磷光翡翠主按钮", [
          "border-[#34D399] bg-[#34D399] text-[#0A0F12]",
        ]),
        secondary: variant("secondary", "Terminal Pane", "终端窗格线框", [
          "border-[#22313D] bg-[#0E151A] text-[#E6F1F5]",
        ]),
        solarized: variant("solarized", "Solarized Paper", "Solarized 浅色", [
          "border-[#0E7C5B] bg-[#0E7C5B] text-[#F7F5EE]",
        ]),
      },
      slots: buttonSlots("$ open workspace"),
      states: {
        hover: ["hover:bg-[#38BDF8]", "hover:text-[#0A0F12]", "hover:border-[#38BDF8]"],
        active: ["active:bg-[#22C55E]", "active:text-[#0A0F12]"],
        disabled: ["disabled:cursor-not-allowed", "disabled:opacity-60"],
      },
    },
    card: {
      id: "card",
      name: "tmux Project Pane Card",
      nameZh: "tmux 编号子面板",
      description: "Numbered tmux sub-pane container with crisp 1px borders.",
      skeleton: {
        element: "section",
        baseClasses: [
          "rounded-none",
          "border",
          "border-[#22313D]",
          "bg-[#0E151A]",
          "font-mono",
          "text-[#E6F1F5]",
        ],
      },
      parameters: [paddingParam({ sm: "p-3", md: "p-4", lg: "p-5" })],
      variants: {
        default: variant("default", "Phosphor Pane", "深色终端窗格", [
          "border-l-4 border-l-[#38BDF8]",
        ]),
        emerald: variant("emerald", "Active Pane", "活跃翡翠窗格", [
          "border-l-4 border-l-[#34D399]",
        ]),
        solarized: variant("solarized", "Solarized Light", "浅色纸感窗格", [
          "bg-[#FCFBF7] text-[#182026] border-[#C5BFAF] border-l-4 border-l-[#0E7C5B]",
        ]),
      },
      slots: cardSlots("[1] cloudlink.rs", "> Local infra switchboard & command guardrail."),
      states: {
        hover: ["hover:border-[#34D399]"],
      },
    },
    input: {
      id: "input",
      name: "Shell Prompt Input",
      nameZh: "Shell 命令输入框",
      description: "Monospace command input with emerald keyboard focus ring.",
      skeleton: {
        element: "input",
        baseClasses: [
          "w-full",
          "min-h-11",
          "rounded-none",
          "border",
          "border-[#22313D]",
          "bg-[#0E151A]",
          "px-3.5",
          "py-2.5",
          "font-mono",
          "text-[#E6F1F5]",
          "placeholder:text-[#9CB3C2]",
          "focus-visible:outline-none",
          "focus-visible:ring-2",
          "focus-visible:ring-offset-1",
          "focus-visible:ring-[#34D399]",
        ],
      },
      parameters: [
        sizeParam({ sm: "text-xs", md: "text-sm", lg: "text-base" }),
        fullWidthParam,
      ],
      variants: {
        default: variant("default", "Phosphor Dark", "深色终端输入", []),
      },
      slots: inputSlots("$ grep --style tmux-tui..."),
      states: {
        focus: ["focus:border-[#34D399]"],
        disabled: ["disabled:cursor-not-allowed", "disabled:opacity-60"],
      },
    },
  },
);

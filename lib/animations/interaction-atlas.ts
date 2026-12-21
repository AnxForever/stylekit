import { buildDesignPrompt } from "@/lib/prompts/design";

const groups = [
  ["按钮与导航", "Navigation", [
    ["magnifying-dock", "放大式 Dock", "Magnifying dock", "划过图标，观察相邻图标的变化", "Move across the icons and watch the neighbors"],
    ["magnetic-hover", "磁吸按钮", "Magnetic button", "把指针移近按钮边缘", "Approach the button edge"],
    ["segmented-control", "动态分段选择器", "Segmented control", "切换选项，也可以用方向键", "Switch options or use arrow keys"],
    ["floating-nav", "悬浮导航", "Floating navigation", "点选章节，或在画框内滚动", "Choose a section or scroll inside the frame"],
  ]],
  ["卡片与容器", "Surfaces", [
    ["morphing-dialog", "形变弹窗", "Morphing dialog", "打开弹窗，再用 Escape 关闭", "Open the dialog and dismiss it with Escape"],
    ["expandable-card", "展开卡片", "Expandable card", "点标题展开内页", "Select the heading to unfold the details"],
    ["spotlight-card", "聚光灯卡片", "Spotlight card", "在卡面上移动指针", "Move the pointer over the card"],
    ["tilt-3d", "三维倾斜卡片", "3D tilt card", "从卡片中心移向四角", "Move from the center to each corner"],
    ["onboarding-card", "迎新卡片", "Onboarding welcome card", "划过 Welcome，根部固定的草茎会从划线两侧弯开再回稳。点击「立即开始」试用下一步。", "Brush across Welcome to bend rooted grass blades away from the path, then select Start now to continue."],
  ]],
  ["菜单与浮层", "Overlays", [
    ["expanding-toolbar", "展开式工具栏", "Expanding toolbar", "展开工具栏，切换工具", "Reveal the toolbar and try a tool"],
    ["command-palette", "命令面板", "Command palette", "打开面板，输入关键词并回车", "Open the palette, type a keyword and press Enter"],
    ["context-menu", "上下文菜单", "Context menu", "右键单击文件，或点更多按钮", "Right-click the file or use More"],
    ["smart-popover", "智能定位浮层", "Smart popover", "点不同位置的标记，观察浮层对齐", "Try each marker and compare placement"],
  ]],
  ["媒体与内容", "Media", [
    ["image-compare", "图片对比滑块", "Image comparison slider", "拖动分隔线，或使用左右键", "Drag the divider or use arrow keys"],
    ["hover-preview", "悬停图片预览", "Hover image preview", "划过、聚焦或点选作品名", "Hover, focus or tap a title"],
    ["shared-element", "共享元素过渡", "Shared element transition", "点击图片放大，再次点击返回", "Select an image to enlarge it, then return"],
    ["draggable-gallery", "拖拽式画廊", "Draggable gallery", "横向拖动或逐张切换", "Drag sideways or step between prints"],
  ]],
  ["数据与反馈", "Feedback", [
    ["stacked-notices", "堆叠通知", "Stacked notifications", "添加两条消息，再关闭其中一条", "Add two notices, then dismiss one"],
    ["counter-roll", "动态数字", "Animated counter", "重播数字从起点到终点的变化", "Replay the count to its final value"],
    ["progress-bar", "动态进度", "Animated progress", "观察进度轨道如何填充", "Watch the progress track fill"],
    ["skeleton-pulse", "骨架屏", "Skeleton loading", "观察内容加载前的占位区域", "Watch the placeholders reserve space"],
  ]],
  ["工作区", "Workspace", [
    ["drag-physics", "拖拽排序", "Drag to reorder", "拖动手柄或使用上下按钮排序", "Reorder with the handle or arrow buttons"],
    ["pane-resizer", "可调整面板", "Resizable panes", "拖动分隔条或用左右键调整", "Drag the divider or use arrow keys"],
    ["editable-grid", "行内编辑", "Inline editing", "点击名称，回车保存或 Escape 取消", "Edit a title, Enter to save or Escape to cancel"],
    ["box-select", "多选与框选", "Marquee selection", "从空白处拖出选框，也可点选多项", "Drag from blank space or toggle items individually"],
  ]],
] as const;

export type InteractionId = (typeof groups)[number][2][number][0];

// Resolve the same handoff as the agents at build time. Do not ship the full
// design or animation registries to the browser just to render these examples.
export const interactionGroups = groups.map(([zh, en, items]) => ({
  zh, en,
  items: items.map(([id, labelZh, labelEn, hintZh, hintEn]) => {
    const chinese = buildDesignPrompt({ query: id, locale: "zh" });
    const english = buildDesignPrompt({ query: id, locale: "en" });
    if ("error" in chinese || "error" in english) throw new Error(`Missing interaction guide: ${id}`);
    return {
      id,
      hasCode: english.methods[0].assetKind === "animation",
      zh: { name: labelZh, hint: hintZh, prompt: `实现「${labelZh}」。${chinese.prompt.replace(/^[^：]+：/, "")}` },
      en: { name: labelEn, hint: hintEn, prompt: `${labelEn}: ${english.prompt.replace(/^[^:]+: /, "")}` },
    };
  }),
}));

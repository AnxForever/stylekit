import type { MethodGuides } from "./types";

/** Behaviors without a reusable snippet are guidance, not downloadable assets. */
export const interfacePatterns: MethodGuides = {
  "magnifying-dock": {
    terms: ["放大式 Dock", "放大式程序坞", "浮动程序坞", "图标跟随放大", "dock magnification", "magnifying dock", "dock zoom"],
    zh: "指针靠近程序坞时，按距图标中心的距离放大图形，邻项逐级衰减，底边对齐。用 160ms 缓出回位，不缩放命中区域；键盘聚焦显示同等提示，触屏单击直接选中。",
    en: "Magnify dock icons from the bottom edge according to pointer distance, tapering the effect across neighbors. Ease back over 160ms. Keep hit areas fixed, show the same label on focus and let touch select directly.",
  },
  "segmented-control": {
    terms: ["分段选择器", "分段控件", "分段切换", "滑动选项卡", "segmented selector", "sliding tabs"],
    zh: "用单选组展示互斥选项。点选后立即更新内容，选中底板用 transform 在 200ms 内移到新选项。方向键切换不等待动画；禁用动态效果时保留底色和选中标记。",
    en: "Use a radio group for mutually exclusive choices. Update content immediately and translate the backing plate to the new option in 200ms. Arrow keys change selection without waiting. Keep a visible selected state without motion.",
  },
  "floating-nav": {
    standalone: true,
    terms: ["悬浮导航", "浮动导航", "悬浮菜单栏", "floating navigation", "floating navbar"],
    zh: "将短导航悬在内容边缘，避开安全区并给正文留出空间。滚动过章节或点击时标记当前项，底色用 160ms 过渡。键盘聚焦时保持可见；短屏改为普通文档流。",
    en: "Float a short navigation strip clear of safe areas, reserving room for content. Mark the current section on scroll or click with a 160ms fill change. Never hide focused controls; use normal flow on short screens.",
  },
  "morphing-dialog": {
    terms: ["形变弹窗", "变形弹窗", "变形对话框", "按钮变弹窗", "morphing modal", "button to dialog"],
    zh: "激活按钮时只测量一次起止边界，让弹窗从按钮位置用 240ms 缓出展开，正文不拉伸。弹窗获得焦点并限制 Tab 范围。Escape 和关闭按钮反向收起后归还焦点；减少动态效果时直接切换。",
    en: "On activation measure both boxes once and expand the dialog from its trigger over 240ms ease-out without stretching text. Move focus inside and contain Tab. Reverse on Escape or Close, restoring focus. Switch instantly with reduced motion.",
  },
  "expandable-card": {
    standalone: true,
    terms: ["展开卡片", "卡片展开", "展开式卡片", "可展开卡片", "expanding card", "card expansion"],
    zh: "点击卡片标题行展开详情，保持标题原位，按钮同步 aria-expanded。用 200ms 将内容行从 0fr 展开到 1fr；重复点击时反向。收起后隐藏内部焦点目标，减少动态效果时直接展开。",
    en: "Activate the card header to disclose detail in place. Keep the title anchored and reflect aria-expanded. Transition a grid row from 0fr to 1fr in 200ms, reversing on a second click. Hide collapsed focus targets; skip the transition with reduced motion.",
  },
  "onboarding-card": {
    standalone: true,
    terms: ["迎新卡片", "欢迎卡片", "引导卡片", "onboarding card", "welcome card", "onboarding welcome card"],
    zh: "居中展示暖白圆角迎新卡片，最大宽度 22.5rem，窄屏留出边距并允许换行。顶部用 Canvas 2D 代码绘制多根独立、斜向生长的渐细草叶、左下亮色草簇、下沿中央草尖和手写 Welcome；不铺草原位图，不扭曲整片贴图。草叶根部固定、草尖逐根轻摆；细指针划过时，划线两侧的草茎从各自根部弯开，露出暗色底层并无过冲地回稳。触屏保留纵向滚动，离屏和页面后台时暂停；减少动态效果时绘制静止帧。深色胶囊按钮提供可见焦点，可切换到完成态并返回。",
    en: "Center a warm white rounded welcome card up to 22.5rem wide. Keep gutters and wrap text on narrow screens. Draw each tapered, right-leaning grass blade, the bright lower-left clump, centered lower tuft and handwritten Welcome with Canvas 2D code. Use no meadow bitmap and do not warp a whole texture. Anchor every blade at its own root; let tips sway independently. A fine pointer bends nearby stems away from both sides of its path, exposes the dark undergrowth, then settles without overshoot. Preserve touch scrolling; pause offscreen and in the background; render a generated still for reduced motion. Use a dark pill button with visible focus to switch to the ready state and back.",
  },

  "expanding-toolbar": {
    terms: ["展开式工具栏", "展开工具条", "工具栏展开", "可展开工具栏", "expandable toolbar", "toolbar expansion"],
    zh: "从一个具名按钮展开同一任务的常用命令，180ms 内从按钮方向显现，保持触发器原位。点击或键盘可操作，Escape 收起并返回焦点。窄屏换行，不把命令挤到屏幕外。",
    en: "Reveal related tools from one named button over 180ms, keeping its position stable. Allow click and keyboard activation. Escape closes and restores focus. Wrap on narrow screens instead of pushing controls out of view.",
  },
  "smart-popover": {
    standalone: true,
    terms: ["智能定位浮层", "自动避让浮层", "智能浮层", "气泡定位", "anchored popover", "auto positioning popover"],
    zh: "激活触发器时让浮层与锚点间隔 8px；空间不足就翻转并沿视口移动，留出 12px 安全边距。只在定位完成后淡入 120ms。按 Escape 或点外部关闭，键盘关闭后焦点回到按钮。",
    en: "Open a popover 8px from its trigger. Flip or shift when space runs out, keeping 12px clear of the viewport edges. Fade in for 120ms only after positioning. Dismiss on outside press or Escape and return keyboard focus to the trigger.",
  },
  "image-compare": {
    terms: ["图片对比滑块", "图像对比", "前后对比滑块", "图片对比", "图像对照", "before after slider", "image comparison slider", "image compare slider"],
    zh: "两张同构图图片对齐叠放，拖动滑块实时裁切上层，分隔线与指针保持 1:1，不加缓动。保留前后标签和当前百分比；使用具名 range 支持方向键、Home、End 和轻触。",
    en: "Register two identically framed images. Drag a divider to clip the top layer one-to-one without easing. Keep before/after labels and a percentage visible. Use a named range input for arrows, Home, End and tap.",
  },
  "hover-preview": {
    standalone: true,
    terms: ["悬停图片预览", "悬停预览图", "悬浮预览图", "图片悬停预览", "hover image preview", "image preview on hover"],
    zh: "项目名悬停或聚焦时在预留画框显示对应图片，120ms 淡入，不挤动列表。移出时保留最后选中项。点击或触摸同样能换图，图注始终可读。",
    en: "On hover or focus, show that item in a reserved image frame with a 120ms fade and no row movement. Restore the selected item on leave. Click and tap select the image too; keep captions readable.",
  },
  "draggable-gallery": {
    standalone: true,
    terms: ["拖拽式画廊", "拖动画廊", "拖拽画廊", "拖动相册", "drag gallery", "draggable carousel"],
    zh: "允许横向拖动画廊，释放后吸附到最近一幅；原生触摸滚动不劫持页面纵向手势。显示位置和前后按钮，首尾禁用越界操作。程序化翻页用平滑滚动，减少动态效果时直接定位。",
    en: "Drag horizontally and snap to the nearest frame on release. Keep native touch scrolling and vertical page gestures. Show position and previous/next controls, disabling at the ends. Scroll smoothly on button activation unless motion is reduced.",
  },
  "stacked-notices": {
    terms: ["堆叠通知", "堆叠消息", "通知堆栈", "叠放通知", "toast stack", "stacked notifications", "stacked toasts"],
    zh: "操作完成后追加一条可关闭的通知。按稳定 ID 保留旧项，220ms 内移动到新位置，不要整体重播。仅播报新增内容，不抢焦点；键盘可逐项关闭，减少动态效果时直接就位。",
    en: "Add a dismissible notice after an action. Preserve existing notices by stable ID and move them to their new positions over 220ms without replaying the stack. Announce only additions without stealing focus. Support keyboard dismissal and instant reflow with reduced motion.",
  },
};

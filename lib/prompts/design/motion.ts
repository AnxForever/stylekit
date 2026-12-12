import type { MethodGuides } from "./types";

// Each timed catalog pattern gets its duration from the animation metadata.
// Scroll progress, pointer tracking and springs have no fixed duration.
export const animations: MethodGuides = {
  "stagger-children": {
    terms: ["依次淡入", "逐个淡入", "逐个出现", "依次出现", "逐个入场", "依次入场", "错峰", "错落入场", "交错", "错开", "stagger", "staggered", "staggered fade in", "staggered entrance", "cascade", "one by one"],
    zh: "列表首次出现时，子项从下方 15px 淡入，ease-out。按阅读顺序每项延迟 75ms，最多延迟 300ms；筛选时不要重播已有项。",
    en: "On first render fade items up 15px with ease-out. Stagger in reading order by 75ms, capped at 300ms delay. Do not replay retained items when filtering.",
  },
  "fade-in-up": {
    terms: ["淡入", "上滑入场", "上浮入场", "渐入", "fade up", "fade in", "entrance animation"],
    zh: "挂载时从 translateY(20px)、opacity:0 缓出到原位和完全可见，只执行一次；不要用动画推迟主操作可用的时间。",
    en: "On mount ease out once from translateY(20px) and opacity:0 to rest and full opacity. Do not delay the primary action until the animation finishes.",
  },
  "fade-in-down": {
    terms: ["从上淡入", "下滑淡入", "fade down"],
    zh: "顶部提示出现时从 translateY(-20px) 淡入到原位，使用 ease-out，不挤动下方内容。",
    en: "Ease a top notice down from translateY(-20px) and opacity:0 to rest. Reserve its space so the content below does not jump.",
  },
  "scale-in": {
    terms: ["缩放入场", "弹窗入场", "弹窗出现", "modal entrance", "pop in"],
    zh: "浮层打开时从触发点附近以 scale(.9) 淡入至 1，使用 ease-out。打开即接收焦点，关闭时把焦点交还触发控件。",
    en: "When opening an overlay, fade and scale from .9 to 1 with ease-out, anchored near its trigger. Focus on open and return focus to the trigger on close.",
  },
  "slide-in-left": {
    terms: ["左侧滑入", "从左滑入", "slide from left", "slide in from the left"],
    zh: "左侧面板打开时从 translateX(-30px) 淡入并缓出到原位，关闭时向左退出；快速切换时从当前进度反向。",
    en: "Open a left panel from translateX(-30px) and zero opacity with ease-out. Exit left; reverse from the current progress on rapid toggles.",
  },
  "slide-in-right": {
    terms: ["右侧滑入", "从右滑入", "slide from right", "slide in from the right"],
    zh: "右侧详情从 translateX(30px) 向左缓出并淡入。关闭时反向，避免动画期间出现页面横向滚动条。",
    en: "Fade in a right detail panel from translateX(30px) with ease-out. Reverse on close and contain horizontal overflow during the transition.",
  },
  "scroll-reveal": {
    terms: ["滚动显现", "滚动淡入", "滚动出现", "滚动入场", "滚动动画", "滚动动效", "进入视口", "滚入视口", "滚动渐显", "reveal on scroll", "scroll animation", "on scroll", "scroll into view"],
    zh: "用 IntersectionObserver 在区块进入视口 10% 时从下方 30px 淡入，ease-out，完成一次就取消观察。没有 JS 或观察器时默认显示内容。",
    en: "Use IntersectionObserver at 10% visibility. Fade each section up 30px with ease-out once, then unobserve it. Keep content visible without JS or observer support.",
  },
  "text-reveal": {
    terms: ["文字揭示", "逐行揭示", "标题动画", "文字遮罩", "逐行出现", "headline reveal", "line reveal", "masked text"],
    zh: "标题进入视口时从下到上解除遮罩，文字上移 12px，逐行错开 120ms，ease-out。保留完整可读的标题，不逐字播报。",
    en: "As the heading enters view, uncover each line bottom to top and lift it 12px with ease-out, offsetting lines by 120ms. Expose the heading as one accessible string.",
  },
  "counter-roll": {
    terms: ["动态数字", "数字滚动", "数字递增", "数字跳动", "数字增长", "count up", "animated counter", "number counter"],
    zh: "指标首次进入视口时，数字从 0 向目标值滚动并缓出。固定数位宽度，辅助技术只读最终值，后续数据更新直接替换。",
    en: "Roll digits from zero to the metric once on viewport entry with ease-out. Use tabular figures, expose only the final value to assistive technology and replace subsequent updates immediately.",
  },
  "parallax-float": {
    terms: ["滚动视差", "视差浮动", "背景视差", "scroll parallax", "parallax scroll", "parallax background"],
    zh: "把区块通过视口的进度线性映射到背景层 -16px 至 16px 的位移。正文不动，区块离屏停止更新，窄屏使用静态背景。",
    en: "Map section scroll progress linearly to a -16px to 16px background translation. Keep text still, stop updating offscreen and use a static background on phones.",
  },
  "scroll-page-turn": {
    terms: ["滚动翻页", "翻书", "page turn", "book flip"],
    zh: "以章节滚动进度驱动当前页绕左边缘 rotateY(0deg → -90deg)，下页在底层显现。离开章节解除 sticky，窄屏按正文顺序平铺。",
    en: "Bind a left-edge rotateY(0deg → -90deg) to section scroll progress, revealing the next layer underneath. Release sticky positioning at the end and stack pages in reading order on small screens.",
  },
  crossfade: {
    terms: ["交叉淡化", "淡入淡出", "图片切换", "交叉渐变", "cross fade", "image transition"],
    zh: "切换图片时在预留比例的容器内叠放两层，用 ease-in-out 同步反向调整透明度。新图解码成功后再切换，失败时保留旧图。",
    en: "Overlap images in a reserved aspect ratio and crossfade their opacity with ease-in-out. Wait for the incoming image to decode and keep the old image on failure.",
  },
  "slide-swap": {
    terms: ["滑动切换", "轮播切换", "步骤切换", "tab transition", "carousel transition", "slide transition"],
    zh: "前进时旧面板淡出并左移 30px，新面板从右侧 30px 缓出到原位，返回时反向。只允许当前面板接收焦点与点击。",
    en: "On forward navigation fade the old panel 30px left and ease the next in from 30px right. Reverse on back. Only the active panel may receive focus or clicks.",
  },
  "skeleton-pulse": {
    terms: ["骨架屏", "加载动画", "skeleton", "loading placeholder", "loading animation"],
    zh: "仅加载期间用同尺寸骨架占位，透明度缓慢往返。容器标记 aria-busy，成功、空数据或失败时停止脉冲并替换为对应内容。",
    en: "Reserve final dimensions with a skeleton and pulse its opacity only while loading. Set aria-busy on the region. Stop and replace the skeleton for success, empty and error states.",
  },
  "marquee-scroll": {
    terms: ["跑马灯", "无限滚动条", "无缝滚动", "marquee", "logo ticker"],
    zh: "等宽内容复制一份，轨道线性平移 -50% 后循环。副本不可聚焦且 aria-hidden，提供暂停按钮，焦点进入或离屏即暂停。",
    en: "Duplicate the strip once and loop a linear translateX(-50%). Make the copy inert and aria-hidden. Offer pause and stop on focus or when offscreen.",
  },
  "hero-sequence": {
    standalone: true,
    terms: ["首屏编排", "首屏动画", "首屏动效", "首屏入场", "hero animation", "hero entrance", "hero choreography"],
    zh: "首屏标题和主操作立即可用。说明文字从 0ms 开始淡入，示例图在 120ms 后从下方 12px 滑入；每段 300ms、ease-out，只播一次。",
    en: "Keep the headline and action ready immediately. Fade copy in at 0ms, then lift the product visual 12px at 120ms. Use 300ms ease-out per step and play once.",
  },
  "shared-element": {
    standalone: true,
    terms: ["共享元素", "页面转场", "页面过渡", "路由切换", "view transition", "page transition", "route transition"],
    zh: "列表进入详情时，仅为选中缩略图与详情主图分配相同的 view-transition-name。用 250ms ease-in-out 衔接位置与大小，不支持时直接导航，返回时恢复列表焦点。",
    en: "On list-to-detail navigation give only the selected thumbnail and destination hero a shared view-transition-name. Interpolate bounds over 250ms ease-in-out. Fall back to ordinary navigation and restore list focus on return.",
  },
};

export const interactions: MethodGuides = {
  "hover-lift": {
    terms: ["悬停抬升", "悬停上浮", "悬浮上移", "悬浮抬升", "移入上浮", "卡片悬停", "hover", "悬停", "lift on hover", "hover elevation"],
    zh: "只在支持 hover 的精细指针上把可点击卡片上移 4px，ease-out，移出时从当前位置复原。键盘用 :focus-visible 轮廓，触屏用按下态，不依赖悬停展示操作。",
    en: "On hover-capable fine pointers lift clickable cards 4px with ease-out. Reverse from the current position on leave. Use :focus-visible outlines and touch pressed states; never hide actions behind hover.",
  },
  "underline-draw": {
    terms: ["下划线", "链接悬停", "导航悬停", "underline", "nav hover", "link hover"],
    zh: "链接悬停或键盘聚焦时，从左侧用 scaleX 展开 2px 下划线，失焦时收回。保留焦点轮廓，触屏和当前页链接使用静态标记。",
    en: "On link hover or keyboard focus expand a 2px underline from the left with scaleX. Retract on leave or blur, keeping the focus outline. Use a static indicator on touch and for the current page.",
  },
  "hover-glow": {
    terms: ["悬停发光", "悬浮发光", "悬停光晕", "glow on hover", "glowing button"],
    zh: "精细指针悬停按钮时，缓出显示预绘的光晕伪元素，只改变透明度；移出即淡回。键盘保留焦点环，触屏按下时改底色。",
    en: "On fine-pointer hover, ease in a prepainted glow behind the button by changing only opacity. Fade it back on leave. Keep a keyboard focus ring and a pressed fill on touch.",
  },
  "magnetic-hover": {
    terms: ["磁吸", "磁性按钮", "magnetic", "magnet button"],
    zh: "精细指针靠近按钮时，只让内层图标跟随中心偏移量的 30%，最大 8px；外层热区固定。移出或取消后回中，键盘和触屏使用静态按钮与焦点环。",
    en: "For fine pointers move only the inner icon by 30% of the offset from button center, capped at 8px. Keep the hit area fixed. Recenter on leave or cancel and use a static button with visible focus on keyboard and touch.",
  },
  "spotlight-card": {
    terms: ["聚光灯", "光斑跟随", "卡片追光", "spotlight", "pointer light"],
    zh: "精细指针进入卡片后，每帧最多更新一次局部光斑坐标，光层不拦截点击。移出或取消时清除光层；触屏和键盘改用静态边框，正文保持对比度。",
    en: "While a fine pointer is inside, update the card-local light position at most once per frame. Keep the light non-interactive. Clear it on leave or cancel; use a static border on touch and keyboard without losing text contrast.",
  },
  "tilt-3d": {
    terms: ["倾斜", "卡片透视", "3d tilt", "tilting card"],
    zh: "仅精细指针移动时按卡片中心计算 rotateX/Y，限制在 ±6°。移出或取消后用 150ms ease-out 回正；触屏和键盘保持平面并显示焦点。",
    en: "Map fine-pointer position around the card center to rotateX/Y within ±6°. Reset over 150ms ease-out on leave or cancel. Keep the card flat with visible focus for touch and keyboard.",
  },
  "ripple-click": {
    terms: ["点击涟漪", "水波纹", "涟漪", "波纹", "ripple"],
    zh: "按钮激活时从落点扩散一层圆形波纹并淡出，键盘激活从中心开始。结束或取消时清理，保留 :active 与焦点环，不延迟操作。",
    en: "On activation expand and fade a single ripple from the contact point or the center for keyboard activation. Clean up on finish or cancel, retain :active and focus rings, and never defer the action.",
  },
  "drag-physics": {
    terms: ["拖拽排序", "drag to reorder", "拖放", "拖拽", "拖动排序", "看板排序", "drag", "reorder", "sortable"],
    zh: "拖动手柄捕获指针，按边界限制位移，松开吸附到目标位；pointercancel 或 Escape 时还原。触屏保留页面滚动，提供键盘可用的上移、下移按钮并播报新位置。",
    en: "Capture the pointer on a drag handle, clamp movement and snap on drop. Restore on pointercancel or Escape. Preserve touch scrolling, provide keyboard-accessible move up/down buttons and announce the new position.",
  },
  collapse: {
    terms: ["手风琴", "折叠面板", "展开收起", "accordion", "disclosure"],
    zh: "用按钮切换 aria-expanded 和关联面板，按实际高度展开或收回。再次点击即反向；支持触摸、Enter 和空格，收起前将内部焦点移回按钮。",
    en: "Toggle aria-expanded and its linked panel from a button. Animate to measured height and reverse on a second activation. Support touch, Enter and Space; return inner focus to the button before hiding the panel.",
  },
  shake: {
    terms: ["表单报错", "错误抖动", "校验失败", "输入错误", "validation error", "invalid input"],
    zh: "仅在提交校验失败时让第一个错误字段水平短颤一次。用 aria-describedby 关联可见错误，焦点移到该输入；键盘或触屏输入时不重复抖动。",
    en: "Shake the first invalid field horizontally once on failed submit only. Link persistent error text via aria-describedby and focus the field. Do not repeat while typing on keyboard or touch.",
  },
  "press-feedback": {
    standalone: true,
    terms: ["按压", "按下反馈", "点击反馈", "按钮动效", "按钮交互", "微交互", "button press", "pressed state", "tap feedback", "microinteraction"],
    zh: "按钮按下时仅将内层以 120ms ease-out 缩至 .97，热区保持不变。释放、移出或取消后复原；触屏和空格键保留按下态，键盘焦点始终可见。",
    en: "On press scale only the button interior to .97 over 120ms ease-out without shrinking the hit area. Restore on release, leave or cancel. Keep touch and Space feedback and visible keyboard focus.",
  },
  "async-submit": {
    standalone: true,
    terms: ["提交反馈", "提交按钮", "保存按钮", "防重复提交", "提交状态", "保存反馈", "async submit", "submit button", "save button"],
    zh: "点击、触摸或回车提交后保持按钮宽度，标记 aria-busy 并阻止重复提交。仅在确认成功后播报成功；失败时保留输入、恢复焦点并允许重试。",
    en: "After click, tap or Enter keep the button width, set aria-busy and block duplicate submissions. Announce success only after confirmation. On failure retain input, restore focus and offer retry.",
  },
  "swipe-actions": {
    standalone: true,
    terms: ["左滑", "侧滑", "滑动操作", "滑动删除", "swipe", "swipe actions"],
    zh: "列表项横滑超过 48px 后露出操作按钮，不直接删除。纵向手势让给页面滚动，取消时复原，键盘与触屏均可通过常驻更多按钮访问相同操作。",
    en: "Reveal row actions after 48px of horizontal swipe without deleting on swipe. Yield vertical gestures to scrolling and reset on cancel. Expose identical actions via an always-visible keyboard and touch menu button.",
  },
  "focus-tooltip": {
    standalone: true,
    terms: ["工具提示", "悬停提示", "提示气泡", "tooltip", "hover hint"],
    zh: "指针停留或键盘聚焦时显示关联说明，保持指针可移入提示层；Escape 或失焦时关闭。触屏通过有名称的信息按钮展开，关键说明常驻。",
    en: "Expose associated help on hover or keyboard focus and keep it open as the pointer moves onto it. Dismiss on Escape or blur. Provide a named info button on touch and leave essential instructions visible.",
  },
};

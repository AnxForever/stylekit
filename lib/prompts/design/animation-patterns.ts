import type { MethodGuides } from "./types";

export const animationPatterns: MethodGuides = {
  // Catalog durations come from animation metadata. Specify only the beats within each effect.
  typewriter: {
    terms: ["打字机", "逐字打出", "逐字输入", "typing animation", "type on text", "typing effect"],
    zh: "短句挂载时按字素数用 steps(n, end) 从左向右逐字揭开。预留整行宽度，光标每 750ms 闪一次，打完即停。读屏只读完整句子。",
    en: "On mount uncover a short line with steps(n, end), one step per grapheme. Reserve its full width. Blink the caret every 750ms until done and expose only the complete sentence to screen readers.",
  },
  "text-gradient-flow": {
    terms: ["渐变文字流动", "流光字", "渐变字动画", "animated gradient text", "flowing gradient headline"],
    zh: "把 300% 大小的渐变裁进标题字形，横向位置从 0% 线性移到 100% 再返回。仅在可见时循环，提供暂停；强制颜色模式用实色字。",
    en: "Clip a 300% gradient to the heading glyphs. Move its horizontal position linearly from 0% to 100% and back. Loop only in view, offer pause and restore solid text in forced colors.",
  },
  "spinner-dots": {
    terms: ["三点加载", "跳动的三个点", "三点跳动", "bouncing dots", "three dot loader", "loading dots"],
    zh: "等待时让三个 8px 圆点按 -320、-160、0ms 错相循环。每点用 ease-in-out 从 0 放大到 40% 时的原尺寸，80% 时缩回 0。只播报一次加载文字，结束即停。",
    en: "While pending loop three 8px dots with delays of -320, -160 and 0ms. Ease each from scale(0) to 1 at 40% and back to 0 at 80%. Announce loading once in text and stop on resolution.",
  },
  "background-gradient-shift": {
    terms: ["流动渐变背景", "渐变背景动画", "背景色漂移", "animated gradient background", "moving gradient backdrop"],
    zh: "在裁剪区内平移两倍大的渐变底层，每四分之一周期依次到 (-25%,-10%)、(-10%,-25%)、(-25%,0) 再归位。正文固定并保持对比度，离屏暂停，允许手动停止。",
    en: "Translate a clipped, double-size gradient layer through (-25%,-10%), (-10%,-25%), (-25%,0) and home at quarter turns. Keep copy still and legible throughout. Pause offscreen and offer a stop control.",
  },
  "blur-in": {
    terms: ["模糊入场", "虚化淡入", "由虚到实", "blur to sharp", "blur fade in", "focus reveal"],
    zh: "挂载时用 cubic-bezier(.16,1,.3,1) 将小图从 blur(10px)、透明缓出到清晰可见。完成后移除滤镜；大图仅淡入，不模糊整屏。",
    en: "On mount ease a small image from blur(10px) and zero opacity to sharp and opaque with cubic-bezier(.16,1,.3,1). Remove the filter on finish. Fade large images without blurring the viewport.",
  },
  "bounce-in": {
    terms: ["弹跳入场", "弹跳出现", "回弹入场", "bouncy entrance", "bounce reveal", "bounce pop in"],
    zh: "徽章首次出现时从 scale(.3) 淡入，50% 时完全可见并放大到 1.08，70% 时回缩到 .95，再落到 1。固定徽章占位，不重复弹跳。",
    en: "On first appearance fade the badge from scale(.3) to full opacity and 1.08 at 50%. Recoil to .95 at 70%, then settle at 1. Reserve the badge slot and play once.",
  },
  "rotate-in": {
    terms: ["旋转淡入", "旋入动画", "图标转入", "spin in", "rotate and fade in", "rotating entrance"],
    zh: "图标挂载时绕中心从 -180° 旋至 0° 并淡入，用 cubic-bezier(.16,1,.3,1) 缓出一次。固定旁边的文字，不旋转可读内容。",
    en: "On mount rotate the icon once around its center from -180° to 0° while fading in with cubic-bezier(.16,1,.3,1). Leave the adjacent label still and readable.",
  },
  "morph-shape": {
    terms: ["流体变形", "有机形变", "变形色块", "blob animation", "morphing blob", "liquid shape"],
    zh: "固定装饰色块的外框，每 25% 切换一组不对称的椭圆圆角，用 ease-in-out 插值 border-radius，首尾相同。限定重绘面积，离屏暂停并提供静态选项。",
    en: "Keep the decorative box fixed. Interpolate asymmetric elliptical border-radius values with ease-in-out at 25% intervals, matching first and last frames. Limit the paint area, pause offscreen and offer a static shape.",
  },
  "fade-out-down": {
    terms: ["向下淡出", "下沉退场", "下滑消失", "fade down and out", "downward fade out", "fade out below"],
    zh: "撤下提示时用 cubic-bezier(.4,0,1,1) 下移 20px 并淡至透明。先移走内部焦点，再禁用交互，淡出完成后移除；跳过动画时立即移除。",
    en: "On dismissal translate the notice 20px down and fade to zero with cubic-bezier(.4,0,1,1). Move focus out before making it inert. Remove it on finish or immediately if motion is skipped.",
  },
  "zoom-in": {
    terms: ["镜头拉近入场", "放大淡入", "由远及近", "zoom entrance", "zoom from distance", "zoom fade in"],
    zh: "主视觉首次挂载时从中心以 scale(.5)、opacity:0 放大淡入至 1，用 cubic-bezier(.16,1,.3,1) 缓出。预留宽高比，只动图像，不放大整页。",
    en: "On first mount zoom the visual from center, scale(.5) and opacity 0 to 1 with cubic-bezier(.16,1,.3,1). Reserve the aspect ratio and transform the image, not the page.",
  },
  shimmer: {
    terms: ["骨架扫光", "流光占位", "骨架屏闪光", "skeleton sweep", "loading sheen", "skeleton shine"],
    zh: "加载占位使用两倍宽的低对比渐变，背景横向位置从 -200% 线性扫到 200%。仅可见且忙碌时循环；对读屏隐藏光带，数据返回或失败即停。",
    en: "Sweep a low-contrast, double-width gradient across the placeholder by moving background position linearly from -200% to 200%. Loop only while visible and busy. Hide the sheen from assistive technology and stop on success or error.",
  },
  pulse: {
    terms: ["心跳缩放", "脉动缩放", "呼吸缩放", "heartbeat animation", "pulsing badge", "breathing scale"],
    zh: "活跃标记用 ease-in-out 从 1 放大到 1.05 再回落，中点让阴影扩至 10px 并淡尽。只动小标记，保留状态文字；两轮后静止。",
    en: "Pulse the active mark from scale(1) to 1.05 and back with ease-in-out, spreading its shadow to 10px and fading it out at midpoint. Keep a steady text status and stop after two cycles.",
  },
  "border-trace": {
    terms: ["边框绘制", "边框画线", "沿边描线", "draw border", "outline drawing", "tracing outline"],
    zh: "悬停或键盘聚焦时，从左上角按上、右、下、左依次绘制 2px 线条，每边占四分之一时长。用背景层避免挤动布局，保留独立焦点环，离开时复位。",
    en: "On hover or keyboard focus draw a 2px outline clockwise from the top left, one edge per quarter. Use background layers to avoid reflow. Retain a separate focus ring and reset when neither state applies.",
  },
  "glitch-text": {
    terms: ["文字故障", "故障字", "文字错频", "glitch typography", "rgb text split", "glitchy headline"],
    zh: "保留清晰原文，在两份读屏忽略的青色和品红副本上反向播放 steps(2,end)，用 clip-path 切窄条并错位 1–3px。只播一轮，不闪烁底色。",
    en: "Keep the original legible. Clip two aria-hidden cyan and magenta copies into strips, offset them 1–3px and run steps(2,end) in opposite directions. Limit to one cycle without flashing the background.",
  },
  "scale-out": {
    terms: ["缩小退场", "缩小淡出", "弹窗缩退", "shrink and fade", "scale down exit", "shrink away"],
    zh: "浮层关闭时用 cubic-bezier(.4,0,1,1) 从 1 缩至 .85 并淡出。立即归还焦点并禁止旧层接收输入；若重新打开，从当前比例反向，取消待执行的卸载。",
    en: "On close shrink the overlay from 1 to .85 and fade out with cubic-bezier(.4,0,1,1). Return focus and disable input to the old layer immediately. On reopen cancel removal and reverse from the current scale.",
  },
  "slide-out-right": {
    terms: ["向右滑出", "右滑退场", "抽屉右移消失", "exit to the right", "slide off right", "right drawer exit"],
    zh: "关闭右抽屉时把焦点交还触发器，抽屉设为 inert。用 cubic-bezier(.4,0,1,1) 将其平移自身宽度的 100% 到右侧并淡出；裁剪溢出，结束后卸载。",
    en: "On close restore focus to the opener and make the drawer inert. Fade it out while translating 100% of its width right with cubic-bezier(.4,0,1,1). Clip overflow and unmount on completion.",
  },
  "morph-transition": {
    terms: ["圆形变方形", "圆点变胶囊", "圆角形变", "circle to pill", "circle to rounded rectangle", "shape transition"],
    zh: "在预留区域内让 48px 靛蓝圆形变为 120×40px 粉色圆角矩形，圆角缩到 12px。用 cubic-bezier(.4,0,.2,1) 同步插值尺寸、圆角与颜色，再原路返回；不拉伸文字。",
    en: "In a reserved slot morph a 48px indigo circle into a 120×40px pink rectangle with 12px corners. Interpolate size, radius and color together with cubic-bezier(.4,0,.2,1), then reverse. Keep text unscaled.",
  },
  "progress-bar": {
    terms: ["动态进度", "进度条填充", "进度条动画", "进度条扫光", "animated progress bar", "animated progress", "progress fill", "progress sheen"],
    zh: "4px 轨道从左向右缓入缓出填充，内部亮带每 1.5s 线性扫过。演示可从 0 到 100%；真实任务按已知进度更新填充和 aria-valuenow，完成或失败即停。",
    en: "Fill a 4px track left to right with ease-in-out and sweep a linear highlight every 1.5s. Use 0–100% for demos only. Bind real fill and aria-valuenow to measured progress; stop on completion or failure.",
  },
  "elastic-scale": {
    terms: ["弹性缩放入场", "多次回弹", "果冻弹出", "elastic entrance", "springy scale in", "jelly pop"],
    zh: "小图形首次出现从 scale(0) 淡入，40% 时完全可见并放大到 1.16，60%、75%、90% 依次缩放到 .92、1.05、.98，最后归 1。仅播放一次，不影响周围布局。",
    en: "Fade the small graphic in from scale(0) to full opacity and 1.16 at 40%. Hit .92, 1.05 and .98 at 60%, 75% and 90%, then settle at 1. Play once without moving surrounding content.",
  },
  "pulse-ring": {
    terms: ["扩散光圈", "呼吸光环", "在线波纹", "radiating ring", "pulsing halo", "status ping"],
    zh: "保持 12px 在线圆点静止，外圈用 ease-out 扩展 10px，在周期的 70% 处完全透明，再隐形复位。保留在线文字，限制为两轮，离线立即停止。",
    en: "Keep a 12px presence dot still. Ease its ring outward by 10px, fade it to zero by 70% of the cycle and reset invisibly. Keep an online label, limit to two cycles and stop immediately on disconnect.",
  },
  "text-scramble": {
    terms: ["乱码解密", "字符解码", "随机字符还原", "decoding text", "scrambled letters", "text decrypt"],
    zh: "短标题挂载时先显示半透明随机字符，再从左到右匀速锁定正确字形。固定字符槽宽，只更新未解出的字符；读屏读取完整原文，完成或卸载即清除计时器。",
    en: "On mount fill fixed-width slots with dim random glyphs, then resolve the title left to right at a constant rate. Update only unresolved slots. Expose the original text once and clear the timer on finish or unmount.",
  },
  "confetti-burst": {
    terms: ["撒花动画", "彩带喷发", "庆祝彩纸", "confetti explosion", "celebration particles", "confetti pop"],
    zh: "确认成功后从触发点一次散出少量 8px 彩纸，旋转、飘落、缩小并淡出。粒子层不接收点击且对读屏隐藏，结束或取消即清理，另用文字确认成功。",
    en: "On confirmed success emit one small burst of 8px confetti from the trigger. Rotate, drift down, shrink and fade the pieces. Make the layer aria-hidden and pointer-transparent, clean up on finish or cancel and confirm success in text.",
  },
  "scroll-peel-away": {
    terms: ["滚动揭角", "滚动撕纸", "卷角剥离", "scroll peel effect", "peeling page", "corner peel"],
    zh: "按每页滚动进度从右上角沿对角线裁去顶层，以左下为轴逐渐转至 rotateX(-15deg)、rotateZ(8deg)，上移 20% 并缩至 .95，露出下一层。仅更新当前页，窄屏或减少动态效果时平铺。",
    en: "Map local scroll progress to a diagonal clip from the top right. Pivot at bottom left to rotateX(-15deg), rotateZ(8deg), translateY(-20%) and scale(.95), exposing the next page. Update only the peeling layer; stack pages on small screens or reduced motion.",
  },
  "border-beam": {
    terms: ["边框流光", "光束绕边", "跑光边框", "traveling border light", "rotating border glow", "moving border beam"],
    zh: "用遮罩只露出伪元素的边缘，注册角度变量驱动锥形渐变从 0° 匀速转到 360°。限小面积，离屏暂停，允许停止；不支持时保留静态边框与焦点环。",
    en: "Mask a pseudo-element down to its rim and animate a registered angle from 0° to 360° linearly in a conic gradient. Limit paint area, pause offscreen and offer stop. Fall back to a solid border and retain the focus ring.",
  },
  "handwriting-reveal": {
    terms: ["手写动画", "签名描绘", "逐笔书写", "signature animation", "handwritten reveal", "write on effect"],
    zh: "挂载时将两条 SVG 笔画设为 pathLength=1、stroke-dasharray:1，各用 1.4s 把 stroke-dashoffset 从 1 减到 0。第二笔在第 1s 起写，保留可访问的完整文字。",
    en: "On mount set pathLength=1 and stroke-dasharray:1 on two SVG strokes. Animate stroke-dashoffset from 1 to 0 over 1.4s each, starting the second at 1s. Provide the full text as the accessible name.",
  },
  "hand-drawn-annotation": {
    terms: ["手绘标注", "荧光笔划过", "手绘箭头动画", "animated annotation", "marker sweep", "sketch callout"],
    zh: "首次进入视口用 500ms 横扫荧光底色，随后用 450ms 描出箭头；第 900ms 起让倾斜 -4° 的注释上移 6px 并淡入，末尾定格。箭头只作装饰，注释用真实文字。",
    en: "On first entry sweep the highlighter for 500ms, then draw the arrow over 450ms. At 900ms fade the -4° note up 6px and hold the result. Keep the arrow decorative and the note as real text.",
  },

  "text-roll": {
    terms: ["字符翻滚", "文字翻转", "悬停翻滚字", "text roll", "rolling characters", "3d hover text"],
    zh: "悬停或键盘聚焦时让字符绕 X 轴从 0° 到 90° 翻滚，背面同步转正；单字过渡 180ms，总错峰不超过 50ms。视觉字符对读屏隐藏，完整文字只读一次，减少动态效果时仅交叉淡变。",
    en: "On hover or keyboard focus rotate characters around the X axis from 0° to 90° while the back face settles upright. Use 180ms per character with at most 50ms total stagger. Hide visual glyphs from assistive technology, expose the full label once, and use only a crossfade under reduced motion.",
  },
  "text-loop": {
    terms: ["循环文字", "文字轮播", "词语轮换", "text loop", "rotating words", "word rotator"],
    zh: "每 2.8s 切换一个短词，进入时用 200ms 上移并淡入。提供暂停和手动下一条，后台或减少动态效果时停止自动轮播；只有用户主动切换才通过 aria-live 播报。",
    en: "Rotate one short word every 2.8s with a 200ms upward fade. Provide pause and manual-next controls, stop autoplay in hidden tabs or reduced motion, and announce only user-initiated changes through aria-live.",
  },
  "scroll-progress": {
    terms: ["局部滚动进度", "容器阅读进度", "面板滚动进度", "local scroll progress", "container reading progress", "scroll container indicator"],
    zh: "把局部容器 scrollTop/(scrollHeight-clientHeight) 钳制到 0–1，用被动 scroll 监听直接更新顶部轨道 scaleX，不在滚动中触发 React 渲染。无滚动距离时显示 0，键盘可聚焦容器，减少动态效果时取消过渡。",
    en: "Clamp scrollTop/(scrollHeight-clientHeight) to 0–1 for a local container and update a top track's scaleX directly from a passive scroll listener without React renders. Show zero when no distance exists, keep the region keyboard-focusable, and remove transitions under reduced motion.",
  },
  "transition-panel": {
    terms: ["方向面板切换", "标签页方向过渡", "面板进出动画", "directional transition panel", "animated tab panels", "directional tabs"],
    zh: "按新旧索引方向让当前面板移出、目标面板移入，进入 200ms、离开 180ms，使用 transform/opacity WAAPI。快速切换取消旧动画；实现完整 tablist 语义、方向键/Home/End，减少动态效果时仅 150ms 淡变。",
    en: "Move the old panel out and the selected panel in along the index direction, using 200ms entry and 180ms exit transform/opacity WAAPI animations. Cancel stale work on rapid switches, implement full tablist semantics with arrows/Home/End, and use only a 150ms fade under reduced motion.",
  },
  "card-spread": {
    terms: ["卡片展开", "牌堆扇形展开", "卡片扇形", "card spread", "card fan", "expandable card deck"],
    zh: "用原生按钮在四张卡的牌堆与扇形布局间切换，aria-expanded 表示状态。每张卡只做过 200ms transform 与 opacity 过渡，窄屏限制扇形宽度，减少动态效果时立即呈现所选布局。",
    en: "Toggle four cards between a deck and a fan with a native button exposing aria-expanded. Transition only transform and opacity over 200ms, constrain the fan on narrow screens, and show the chosen layout immediately under reduced motion.",
  },
  "animated-timeline": {
    terms: ["级联时间线", "时间线节点展开", "步骤连接线级联", "animated timeline", "cascading timeline", "timeline progress cascade"],
    zh: "悬停、聚焦或点击时间线条目时，节点与连接线按前进或后退方向以 80ms 错峰级联。使用有序列表和原生按钮，离开或失焦反向回收；减少动态效果时去除延迟和位移动画。",
    en: "On hover, focus or activation, cascade timeline dots and connectors with 80ms stagger in the forward or reverse direction. Use an ordered list and native buttons, retract on exit or blur, and remove delays and travel under reduced motion.",
  },
  "animated-beam": {
    terms: ["节点连接光束", "连线流光", "数据流光束", "animated beam", "connector beam", "animated connector"],
    zh: "用 ResizeObserver 测量真实源节点、目标节点和容器，生成二次曲线路径，再以 WAAPI 驱动 dash offset 光束。尺寸变化直接更新 SVG 属性，后台暂停，减少动态效果时保留静态连接线与文本标签。",
    en: "Measure real source, target and container nodes with ResizeObserver to build a quadratic path, then animate dash offset with WAAPI. Update SVG attributes directly on resize, pause in hidden tabs, and keep the static connector and text labels under reduced motion.",
  },
  "animated-list": {
    terms: ["动态通知列表", "列表新增动画", "通知依次进入", "animated list", "notification list animation", "list item entrance"],
    zh: "新通知以 scale(.96) 和透明度从顶部进入，稳定 key，最多保留四条。提供暂停与手动添加，后台停止计时且恢复后不补发；减少动态效果时关闭自动播放和位移动画，仅手动操作播报。",
    en: "Insert notifications at the top from scale(.96) and reduced opacity with stable keys and a four-item window. Provide pause and manual-add controls, stop timers in hidden tabs without backlog, disable autoplay and travel under reduced motion, and announce manual additions only.",
  },

  // Layout continuity, geometry and springs.
  "flip-reflow": {
    standalone: true,
    terms: ["FLIP 动画", "列表重排动画", "网格重排动效", "FLIP animation", "animated reflow", "list rearrangement animation"],
    zh: "排序前后按稳定 ID 分批读取可见项的首末位置。提交新 DOM 顺序后，在绘制前用反向位移还原旧位置，再用 220ms ease-out 归零。保留原节点和焦点。",
    en: "Batch-read first and last positions of visible items by stable ID around the sort. Commit DOM order, invert each displacement before paint, then animate transforms to zero over 220ms ease-out. Preserve nodes and focus.",
  },
  "grid-list-morph": {
    standalone: true,
    terms: ["宫格变列表", "网格列表变形", "grid to list animation", "tile to row transition"],
    zh: "宫格转列表时先排好最终行，按首末矩形将缩略图反向平移缩放，再用 250ms ease-in-out 回到新尺寸。标题不拉伸，新增说明最后 100ms 淡入。",
    en: "Lay out final rows first. Invert thumbnail position and scale using old and new bounds, then ease to the row geometry over 250ms ease-in-out. Never stretch titles; fade in new metadata during the last 100ms.",
  },
  "spring-stack-settle": {
    standalone: true,
    terms: ["通知弹簧归位", "堆栈弹簧动画", "spring layout animation", "spring stack animation", "spring settling"],
    zh: "通知增减时测一次新纵坐标，用质量 1、刚度 400、阻尼 40 的临界阻尼弹簧带动其余通知归位。连续更新继承当前位置和速度，静止即停，播报仅针对新通知。",
    en: "When notices arrive or expire, measure new Y targets once. Move survivors with a critically damped spring (mass 1, stiffness 400, damping 40). Retarget from current position and velocity, stop at rest and announce only new notices.",
  },
  "arc-transfer": {
    standalone: true,
    terms: ["抛物线飞入", "飞入购物车", "弧线归档", "fly to cart", "arc transfer animation", "fly into folder"],
    zh: "确认添加时先更新数量。测一次起终点，让不可交互的缩略图副本沿二次贝塞尔弧线飞向目标，360ms 内缩至 .25 并淡出。目标离屏则跳过，结束即移除副本。",
    en: "Update the count on confirmation. Measure both centers once and fly an inert thumbnail copy along a quadratic arc to the destination, shrinking to .25 and fading over 360ms. Skip offscreen targets and remove the copy afterward.",
  },

  // Scroll-driven timelines, not scroll-triggered entrances.
  "reading-progress-sweep": {
    standalone: true,
    terms: ["阅读进度动画", "滚动进度条", "滚动时间线填充", "scroll progress bar", "reading progress animation", "scroll timeline progress"],
    zh: "把文章滚动容器的 scroll() 时间线线性映射到顶部细线的 scaleX(0 → 1)，从行首展开。无滚动距离时隐藏；不支持或减少动态效果时显示章节编号。",
    en: "Bind the article scroller’s scroll() timeline linearly to scaleX(0 → 1) on a top rule anchored at inline start. Hide it if nothing scrolls. Use chapter numbers when unsupported or motion is reduced.",
  },
  "scroll-frame-sequence": {
    standalone: true,
    terms: ["滚动序列帧", "滚动逐帧", "滚动产品旋转", "scroll image sequence", "scroll scrubbing frames", "scroll driven product spin"],
    zh: "将章节进度 p 限制在 0–1，用 round(p × (帧数−1)) 选取产品转台图。仅解码邻近帧，每帧最多绘制一次，缺帧保持上一张。低流量或减少动态效果时显示带说明的海报。",
    en: "Clamp chapter progress p to 0–1 and show turntable frame round(p × (count−1)). Decode only nearby frames, paint at most once per frame and hold the last decoded image on gaps. Use a captioned poster for data saving or reduced motion.",
  },
  "scroll-comparison-wipe": {
    standalone: true,
    terms: ["滚动前后对比", "滚动擦除对照", "scroll comparison wipe", "before after scroll reveal"],
    zh: "将两张同尺寸对照图配准，绑定 view() 时间线。在 cover 25% 到 75% 间把上层右侧裁剪量从 100% 减到 0，回滚可逆。常显前后标签，不支持时并列两图。",
    en: "Register equal-sized before and after images. From cover 25% to 75% of the view() timeline reduce the top layer’s right inset from 100% to 0, reversible on scroll. Keep labels visible and fall back to side-by-side figures.",
  },
  "scroll-exploded-view": {
    standalone: true,
    terms: ["滚动爆炸图", "滚动拆解产品", "exploded view animation", "scroll product disassembly"],
    zh: "产品图固定在章节内，前 60% 滚动距离按装配轴把零件分离到预设位置，接下来 20% 显示引线，最后停留阅读。只平移零件，窄屏或减少动态效果时用静态分解图和编号说明。",
    en: "Pin the product within its section. Spread parts along assembly axes over the first 60% of travel, reveal leaders over the next 20%, then hold for reading. Translate parts only. Use a numbered static diagram on narrow screens or reduced motion.",
  },

  // Vector drawing, path travel and masks.
  "svg-path-draw": {
    standalone: true,
    terms: ["SVG 描边动画", "路径绘制", "线稿动画", "svg line drawing", "svg stroke animation", "draw svg path"],
    zh: "线稿首次可见时把各段 pathLength 设为 1，stroke-dasharray 设为 1，按实际长度分配总计 900ms，沿连接顺序将 dashoffset 从 1 线性降到 0。默认显示完整线稿。",
    en: "On first view set pathLength and stroke-dasharray to 1. Divide 900ms in proportion to actual segment lengths and draw connected strokes in order by reducing dashoffset linearly from 1 to 0. Default to the finished illustration.",
  },
  "svg-path-morph": {
    standalone: true,
    terms: ["SVG 路径变形", "矢量轮廓变形", "svg morphing", "path interpolation", "logo morph"],
    zh: "标志换形前统一两条路径的起点、绕向、命令和控制点数量。用 400ms ease-in-out 插值 d，仅处理简化轮廓；拓扑不匹配时交叉淡化，保留同一可访问名称。",
    en: "Match the start point, winding, commands and control point counts of two logo paths. Interpolate d over 400ms ease-in-out on simplified outlines only. Crossfade incompatible paths and keep one accessible name.",
  },
  "route-path-travel": {
    standalone: true,
    terms: ["沿路径运动", "沿线移动", "地图轨迹动画", "motion path animation", "follow svg path", "animated map route"],
    zh: "路线图出现时让标记沿预设 offset-path 在 1.8s 内匀速从 0% 走到 100%，朝向跟随切线。起终点名称始终显示，仅播一次；无路径支持时标记停在终点。",
    en: "On first view move a marker along the route’s offset-path from 0% to 100% over 1.8s linear, rotating with the tangent. Label both endpoints throughout. Play once and place the marker at the destination without path support.",
  },
  "svg-ink-reveal": {
    standalone: true,
    terms: ["墨迹显影", "笔刷遮罩动画", "ink reveal", "paint brush reveal", "animated svg mask"],
    zh: "插画解码后，用 SVG 蒙版内三条宽笔触自上而下擦出画面。每笔 360ms，起笔相隔 180ms，最后移除蒙版。限定蒙版范围，图像说明和正文始终可读。",
    en: "After the illustration decodes, reveal it top to bottom with three broad strokes in an SVG mask. Draw each for 360ms starting 180ms apart, then remove the mask. Bound the mask to the image and keep captions and copy readable.",
  },

  // Short narrative scenes.
  "product-demo-sequence": {
    standalone: true,
    terms: ["产品演示动效", "自动演示动画", "animated product demo", "workflow animation", "product walkthrough animation"],
    zh: "在不可交互的示例画面中串联输入、处理、结果三幕：0ms 放入样例，600ms 汇聚到处理区，1400ms 展开结果，2s 定格。允许跳到结果，旁边用文字说明真实步骤。",
    en: "Stage input, processing and result in an inert demo. Place the sample at 0ms, gather it into the processor at 600ms, unfold output at 1400ms and hold at 2s. Offer skip to result and describe the actual steps in text.",
  },
  "scrollytelling-scenes": {
    standalone: true,
    terms: ["滚动叙事动画", "章节分镜切换", "滚动分镜", "scrollytelling animation", "sticky scene change", "scroll driven story"],
    zh: "叙事段落越过视口中线时，让固定插画在 250ms 内从当前构图移到该段关键帧。快滚直接定位最新段落，不排队。保留正文顺序，窄屏或减少动态效果时按段内嵌静帧。",
    en: "As each paragraph crosses mid-viewport, move the pinned illustration from its current pose to that paragraph’s keyframe over 250ms. Skip queued poses on fast scroll. Preserve reading order; inline stills on mobile or reduced motion.",
  },
  "logo-assembly": {
    standalone: true,
    terms: ["标志拼合", "标志组装动画", "碎片聚合成标志", "logo build animation", "logo pieces assemble", "logo formation"],
    zh: "将标志拆为最多六个矢量部件，沿各自轴线从 16px 外滑入，间隔 50ms，每片 300ms ease-out。对齐后切回完整标志，只播一次，不用片头阻塞导航。",
    en: "Bring up to six vector pieces in from 16px along their own axes, 50ms apart with 300ms ease-out per piece. Replace aligned parts with one accessible logo. Play once without gating navigation behind an intro.",
  },
  "match-cut": {
    standalone: true,
    terms: ["匹配剪辑", "形状匹配转场", "对位转场", "graphic match cut", "shape match transition"],
    zh: "为相邻两幕选择同轮廓的不同物体。用 350ms 将前物体移到预先对齐的位置，在轮廓重合帧硬切，后物体沿同方向再运动 250ms。先解码后幕，保留独立图注。",
    en: "Choose different objects with matching silhouettes in adjacent scenes. Move the first to a registered position over 350ms, cut on the matching frame and continue the second in the same direction for 250ms. Predecode the incoming shot and retain separate captions.",
  },

  // Kinetic typography.
  "variable-font-wave": {
    standalone: true,
    terms: ["可变字体动画", "字重波浪", "variable font animation", "font weight wave", "kinetic type wave"],
    zh: "字体就绪后让短标题各字的 wght 轴从 400 升至 700 再归位，每字 400ms、相隔 40ms，只传递一轮。预留最宽字位，连写文字整词处理，不支持时保持静态。",
    en: "Once the variable font loads, wave wght from 400 to 700 and back across a short title. Use 400ms per glyph, 40ms apart, once. Reserve peak widths, keep joined scripts together and default to static type.",
  },
  "tracking-resolve": {
    standalone: true,
    terms: ["字距收拢", "字间距动画", "字距渐缩", "tracking animation", "letter spacing animation", "letters converge"],
    zh: "短标题初现时将各字按距中心的字数向外错开，每格 .12em，再用 450ms ease-out 平移至正常字距。按最终宽度排版，不逐帧改字距；换行或连写文字直接显示。",
    en: "On entry offset letters outward by .12em per position from the title center, then translate to natural spacing over 450ms ease-out. Lay out at final width instead of changing tracking each frame. Leave wrapped or connected text intact.",
  },
  "rotating-words": {
    standalone: true,
    terms: ["关键词轮换", "标题换词", "文字轮播动画", "rotating headline words", "word carousel", "cycling words"],
    zh: "标题只替换一个词，按最长候选词预留空间。每词停留 3s，新旧词在 250ms 内上下交接。允许暂停，读屏提供一条完整句子，不用实时区域反复播报。",
    en: "Rotate one word in a headline, reserving space for the widest choice. Hold each for 3s, then trade old and new words vertically over 250ms. Allow pause and provide one coherent sentence to screen readers, not repeated live announcements.",
  },
  "split-flap-type": {
    standalone: true,
    terms: ["机械翻字", "翻牌时钟动画", "翻页数字", "split flap display", "flip clock animation", "split flap letters"],
    zh: "数值改变时只处理变化的字位。旧字上半绕中缝转至 -90° 用 120ms，新字下半从 90° 展开用 140ms。隐藏所有装饰切片，读屏只取完整当前值，连续更新跳到最新值。",
    en: "Animate changed slots only. Hinge the old upper half to -90° in 120ms, then unfold the new lower half from 90° over 140ms. Hide decorative slices from assistive technology, expose the current value once and coalesce rapid updates.",
  },

  // Data graphics.
  "bar-chart-growth": {
    standalone: true,
    terms: ["柱状图动画", "柱形生长", "条形图增长", "animated bar chart", "growing bars", "bar chart animation"],
    zh: "首次展示时按最终数值画柱，以零线为原点在 450ms 内将 scaleY 从 0 缓出到 1，负值向下生长。坐标和数值标签不缩放，提供数据表，后续更新从当前值衔接。",
    en: "Draw bars at final sizes. On first view ease scaleY from 0 to 1 over 450ms around the zero baseline, growing negatives downward. Keep axes and labels unscaled, include a data table and start later updates at current values.",
  },
  "line-chart-reveal": {
    standalone: true,
    terms: ["折线图动画", "趋势线展开", "曲线图绘制", "animated line chart", "line graph animation", "trend line reveal"],
    zh: "时间序列首次出现时，用同一裁剪窗沿时间轴匀速揭开所有曲线，800ms 到达最新点。保留缺测断点，不按各线弧长推进；图例和趋势摘要从开始就可读。",
    en: "Reveal all series with one clip advancing linearly along the time axis over 800ms, not by individual path length. Preserve gaps for missing samples. Keep the legend and a text trend summary available from the start.",
  },
  "donut-sweep": {
    standalone: true,
    terms: ["环形图动画", "饼图展开", "扇区扫入", "animated donut chart", "pie chart animation", "radial chart sweep"],
    zh: "先按真实占比排好扇区，再从十二点方向用单个角度蒙版顺时针扫过 360°，共 650ms。标签不旋转，图例列出数值；总量为零时直接显示空态。",
    en: "Lay out slices in their true proportions, then sweep one angular mask clockwise 360° from noon over 650ms. Keep labels upright and list values in the legend. Show an empty state for a zero total.",
  },
  "rank-race": {
    standalone: true,
    terms: ["动态排名图", "条形图竞赛", "排名升降动画", "bar chart race", "animated rankings", "rank change animation"],
    zh: "按稳定 ID 关联相邻时期，用 600ms 同步插值条长和排名纵坐标，再停留 1s。固定量尺和并列排序规则，提供暂停、逐期查看及当前排名表。",
    en: "Match categories by stable ID across periods. Interpolate bar lengths and rank positions together over 600ms, then hold for 1s. Keep the scale and tie order stable. Offer pause, period stepping and a current ranking table.",
  },

  // Spatial transitions.
  "depth-drilldown": {
    standalone: true,
    terms: ["层级深入转场", "纵深导航动画", "depth transition", "drill down transition", "zoom through navigation"],
    zh: "进入子层时父视图在 240ms 内后退到 scale(.96) 并变暗，子视图从 1.04 缩至 1 并淡入。返回时原路反向；只有当前层可聚焦，恢复父层原滚动位置。",
    en: "Over 240ms recede the parent to scale(.96) and dim it as the child fades from scale(1.04) to 1. Reverse on return. Make only the active level focusable and restore the parent scroll position.",
  },
  "iris-transition": {
    standalone: true,
    terms: ["圆形扩散转场", "光圈转场", "圆形遮罩转场", "iris wipe", "circular reveal transition", "circle wipe"],
    zh: "新场景就绪后，从视觉焦点以 clip-path: circle() 在 400ms 内扩至最远角。仅裁剪新画面，完成后移除裁剪并释放旧层。无裁剪支持或减少动态效果时直接切换。",
    en: "Once the next scene is ready, expand a clip-path circle from the focal point to the farthest corner over 400ms. Clip only the new visual, then remove the clip and release the old layer. Cut directly without support or on reduced motion.",
  },
  "curtain-transition": {
    standalone: true,
    terms: ["幕布转场", "对开转场", "拉幕动画", "curtain wipe", "split curtain reveal", "opening curtains"],
    zh: "用两块不可交互的遮片在 180ms 内从左右合拢，完全遮住时换景，再用 240ms 向两侧拉开。只用 translateX，不移动正文；新画面未就绪前不合幕。",
    en: "Translate two inert panels inward over 180ms, swap scenes under full cover, then part them over 240ms. Use translateX on the panels, never the copy. Wait for the incoming visual before closing the curtains.",
  },
  "cube-transition": {
    standalone: true,
    terms: ["立方体转场", "立方体翻页", "方块旋转切换", "cube rotation transition", "3d cube carousel", "cube page turn"],
    zh: "把等宽画面放在立方体相邻两面，各沿自身法线前移半个面宽。父层后移同样距离后用 450ms ease-in-out 绕 Y 轴转 90°。隐藏背面，仅当前面可读可聚焦，减少动态效果时直切。",
    en: "Place equal-width scenes on adjacent cube faces, each half a width along its normal. Offset the rig back by that depth and rotate it 90° about Y over 450ms ease-in-out. Hide backfaces; expose only the active face. Cut for reduced motion.",
  },

  // Status and live signals.
  "completion-checkmark": {
    standalone: true,
    terms: ["成功打勾动画", "对勾绘制", "完成勾选动效", "success check animation", "animated checkmark", "draw a tick"],
    zh: "仅在任务确认成功时停止等待图形，先用 180ms 描圆，再用 160ms 沿短边到长边画勾。保留文字结果并只播报一次；失败时不经过成功帧。",
    en: "Only on confirmed success stop the waiting indicator, trace a circle in 180ms and draw the tick short leg first over 160ms. Keep the result in text and announce it once. Errors must bypass the success frames.",
  },
  "indeterminate-sweep": {
    standalone: true,
    terms: ["不定进度条动画", "不确定进度条", "往返加载条", "indeterminate progress", "indeterminate loader", "sliding loading bar"],
    zh: "耗时未知时让占轨道三分之一的短条以 1.2s ease-in-out 往返，只用位移，不模拟完成比例。为 progressbar 命名，省略 aria-valuenow；结束立即停，减少动态效果时显示等待文字。",
    en: "For unknown duration shuttle a segment one third of the track back and forth using 1.2s ease-in-out translations, never a fake fill. Name the progressbar and omit aria-valuenow. Stop on resolution; use waiting text for reduced motion.",
  },
  "sync-orbit": {
    standalone: true,
    terms: ["同步旋转动画", "同步箭头转圈", "rotating sync arrows", "sync icon spin", "sync animation"],
    zh: "同步持续超过 200ms 时让双箭头绕中心匀速旋转，每圈 1s。任务结束立即换成静态结果图标和时间，不等待一圈结束；只播报状态变化，离屏停转。",
    en: "If syncing lasts beyond 200ms, rotate paired arrows around their center at 1s per turn. Stop offscreen. Replace them immediately with a static result and timestamp on resolution, even mid-turn. Announce only status changes.",
  },
  "countdown-ring": {
    standalone: true,
    terms: ["倒计时圆环", "环形倒计时动画", "countdown circle", "radial countdown", "timer ring animation"],
    zh: "每秒按实际截止时间重算剩余比例，用归一化 SVG 圆环的 dashoffset 从 0 增至 1，耗尽即停。常显剩余秒数，读屏只提示关键节点；可延时的任务提供延长入口。",
    en: "Recompute the remaining fraction from the deadline each second. Increase the normalized SVG ring’s dashoffset from 0 to 1 and stop at expiry. Show seconds in text, announce milestones only and offer extension where permitted.",
  },

  // Media playback and visual rhythm.
  "ken-burns-pan": {
    standalone: true,
    terms: ["照片推拉", "静图运镜", "缓慢推镜", "ken burns", "slow photo zoom", "pan and zoom photo"],
    zh: "在固定比例画框内，以主体为原点让照片在 6s 内从 1 缓慢放大到 1.08，同时平移不超过 3%，检查边缘不露白。只播一次，提供暂停；减少动态效果时保留静图。",
    en: "In a fixed crop zoom a still from 1 to 1.08 around its subject over 6s, translating up to 3% without exposing edges. Play once, provide pause and keep a still image for reduced motion.",
  },
  "audio-spectrum": {
    standalone: true,
    terms: ["音频频谱动画", "音乐律动柱", "音频可视化", "audio visualizer", "spectrum animation", "music equalizer animation"],
    zh: "播放时把实际频谱合并为 16 个频段，以柱底为原点更新 scaleY，复用采样缓冲区，最多每秒绘制 30 次。暂停或离屏即停，装饰柱对读屏隐藏，另显播放状态。",
    en: "During playback group actual spectrum samples into 16 bands and update bottom-anchored scaleY. Reuse the sample buffer and cap rendering at 30fps. Stop on pause or offscreen. Hide decorative bars from screen readers and label playback state separately.",
  },
  "waveform-playhead": {
    standalone: true,
    terms: ["波形播放进度", "音轨扫过动画", "waveform progress animation", "audio waveform playback", "waveform cursor"],
    zh: "预绘完整波形，按 currentTime / duration 裁出已播放部分，并同步平移播放头。跳播后立即校正，暂停时停绘；时长未知时不算比例，始终显示经过时间。",
    en: "Prepaint the waveform. Clip a played layer to currentTime / duration and translate the playhead in sync. Correct immediately on seek and stop painting on pause. Skip the ratio for unknown duration and always show elapsed time.",
  },
  "karaoke-highlight": {
    standalone: true,
    terms: ["歌词逐字高亮", "字幕跟读动画", "卡拉OK字幕", "karaoke captions", "word by word highlight", "synced lyric highlight"],
    zh: "按媒体时间与逐词时间戳定位当前词，在词的起止时间内从行首方向扫过下划线。暂停即定格，跳播重新定位。保留完整字幕轨和高对比原文，减少动态效果时只标记整行。",
    en: "Use media time and word cues to sweep an underline from inline start across the active word during its cue. Freeze on pause and resync on seek. Retain full captions and high-contrast text. Mark whole lines for reduced motion.",
  },
};

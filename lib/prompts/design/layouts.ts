import type { MethodGuides } from "./types";

// Catalog-backed layouts use the original style slug. Keep visual rules in the
// selected style's brief; these instructions only own structure and reflow.
export const layouts: MethodGuides = {
  "bento-grid": {
    terms: ["bento", "便当盒", "便当格", "大卡带小卡"],
    zh: "用 4 列网格，主卡占 2×2，次卡各占一格，间距 16px。平板改 2 列，窄屏取消跨行并按阅读顺序排成单列。",
    en: "Use four tracks with a 2×2 lead tile, single supporting tiles and 16px gaps. Drop to two tracks on tablets, then one in reading order with row spans reset.",
  },
  "masonry-flow": {
    terms: ["masonry", "瀑布流", "错落图片墙", "pinterest grid", "masonry product grid"],
    zh: "图片保留原比例，预留宽高，按列从上到下排布。宽屏 3 列，平板 2 列，手机 1 列；卡片用 break-inside: avoid，不拆开图与说明。",
    en: "Reserve each image’s intrinsic aspect ratio. Flow cards down 3 columns, then 2 on tablets and 1 on phones. Keep image and caption together with break-inside: avoid.",
  },
  "split-screen": {
    terms: ["分屏", "左右分栏", "左右两栏", "左文右图", "分栏首屏", "split hero", "two column hero"],
    zh: "左侧 5/12 放标题、说明与主操作，右侧 7/12 放示例图，两侧垂直居中。低于 768px 按文案、操作、图片堆叠，清除固定高度。",
    en: "Place the heading, copy and primary action in the left 5/12 and the visual in the right 7/12. Center vertically. Below 768px stack copy, action and image without fixed heights.",
  },
  "full-page-scroll": {
    terms: ["全屏滚动", "整屏切换", "scroll snap"],
    zh: "每节最小高度 100svh，用纵向 proximity 吸附。内容超高、窄屏或减少动态效果时恢复普通滚动，不接管滚轮和方向键。",
    en: "Give each section min-height: 100svh and vertical proximity snapping. Use normal scrolling for tall content, small screens or reduced motion. Never trap wheel or arrow keys.",
  },
  "timeline-vertical": {
    terms: ["时间线", "时间轴", "里程碑", "timeline", "milestones"],
    zh: "按时间顺序用有序列表，宽屏以 9rem 日期列对齐事件节点，正文自适应。窄屏把日期移到标题上方，连线留在左侧。",
    en: "Use an ordered list with a 9rem date rail aligned to each event and a flexible story column. On phones move dates above headings and keep the connecting rule on the left.",
  },
  "card-stack": {
    terms: ["卡片堆叠", "叠卡", "stacked cards", "deck of cards"],
    zh: "顶层卡片展示完整内容，下两张各露出 12px，只有当前卡可聚焦。提供上一张、下一张；窄屏改为不重叠的纵向列表。",
    en: "Show one full card and a 12px edge of each of the next two. Only the active card is focusable. Offer previous/next controls and switch to an unstacked list on narrow screens.",
  },
  "sidebar-fixed": {
    terms: ["侧边栏", "侧栏", "sidebar", "docs navigation", "文档导航"],
    zh: "用 16rem 的 sticky 导航和 minmax(0,1fr) 正文，长目录独立滚动。窄屏折叠成带名称的菜单，关闭时焦点回到触发按钮。",
    en: "Pair a sticky 16rem navigation rail with minmax(0,1fr) content. Let long navigation scroll independently. On phones collapse it behind a named menu button and return focus on close.",
  },
  "magazine-grid": {
    terms: ["杂志排版", "杂志网格", "新闻首页", "magazine", "news grid"],
    zh: "用 12 栏版心，头条占 8 栏，右侧 4 栏放短讯，下方三栏等分。手机先头条再短讯，图注紧跟图片，保留分栏线。",
    en: "Give the lead story 8 of 12 columns and briefs the other 4, with three equal stories below. On phones order lead before briefs, keeping captions with images and rules between stories.",
  },
  "hero-fullscreen": {
    terms: ["全屏首屏", "全屏英雄区", "full bleed hero", "full screen hero"],
    zh: "主视觉铺满首屏，标题与唯一主操作放在同一安全区，容器用 min-height: 100svh。小屏按内容撑高，保留焦点与底部安全边距。",
    en: "Use a full-bleed visual and keep the headline and one main action in a safe area. Start at min-height: 100svh; on phones allow content to grow and clear the bottom safe area.",
  },
  "f-pattern-layout": {
    terms: ["f 型", "f型", "f pattern", "搜索结果", "search results"],
    zh: "将搜索框、筛选行和结果标题左对齐，每行先标题再摘要，辅助信息靠右。窄屏让筛选换行，辅助信息移到摘要下方。",
    en: "Align search, filters and result headings on the leading edge. Follow each title with a summary and align metadata at the far edge. On narrow screens wrap filters and move metadata below the summary.",
  },
  "z-pattern-layout": {
    terms: ["z 型", "z型", "z pattern", "对角动线"],
    zh: "左上标识、右上导航，中段用主视觉引向左下卖点，右下放主操作。手机改为标识、主视觉、卖点、操作的单列顺序。",
    en: "Anchor identity at top left and navigation at top right. Let the hero lead to a lower-left benefit and lower-right action. On phones stack identity, visual, benefit and action in that order.",
  },
  "holy-grail-layout": {
    terms: ["圣杯", "三栏布局", "three column layout", "holy grail"],
    zh: "页头页脚通栏，中部为 14rem 导航、弹性正文和 18rem 辅助栏。中屏把辅助栏放到正文下，手机再折叠导航，正文优先。",
    en: "Span header and footer across a 14rem navigation rail, flexible main and 18rem aside. Move the aside below the main on tablets, then collapse navigation on phones; keep the main first in reading order.",
  },
  "dashboard-layout": {
    terms: ["仪表盘", "数据看板", "后台布局", "dashboard", "analytics layout"],
    zh: "筛选区下排 4 个等宽指标，趋势图与明细按 8:4 分栏。窄屏指标改 2 列，图表单列，宽表仅在表格容器内横滚。",
    en: "Put four equal metrics below the filters and split trend and detail panels 8:4. On small screens use two metric columns, stack charts and confine horizontal scrolling to wide tables.",
  },
  "asymmetric-grid": {
    terms: ["非对称", "不对称", "错位网格", "asymmetric", "asymmetrical"],
    zh: "在 12 栏中交替使用 7:5 与 5:7 的项目对，标题对齐同一基线。窄屏取消错位，按源码顺序逐一展示项目与说明。",
    en: "Alternate 7:5 and 5:7 project pairs on 12 tracks, sharing a heading baseline. Remove offsets at narrow widths and keep each project with its caption in source order.",
  },
  "parallax-sections": {
    terms: ["分层视差", "视差分区", "parallax sections"],
    zh: "每节独立裁剪背景层，正文保持正常流，预留背景移动的边缘。窄屏和减少动态效果模式固定背景图层位置，不锁定滚动。",
    en: "Clip background layers per section with overscan for travel; keep copy in normal flow. Hold layers still on narrow screens and with reduced motion. Preserve native scrolling.",
  },
  scrollytelling: {
    terms: ["滚动叙事", "滚动故事", "sticky story", "scroll storytelling"],
    zh: "将章节说明放在左侧 40%，右侧 60% 用 sticky 图示，当前章节与图示一一对应。窄屏取消固定，每幅图紧贴对应段落。",
    en: "Pair a 40% column of story steps with a 60% sticky figure. Map one figure state to each step. On narrow screens unstick and place each figure beside its own paragraph in the reading flow.",
  },
  "parallax-editorial": {
    terms: ["视差杂志", "视差长文", "editorial parallax"],
    zh: "正文限宽 65ch，章节间穿插满幅图和独立图注。窄屏图片收回版心，减少动态效果时图文均保持静止。",
    en: "Limit copy to 65ch and interleave full-bleed chapter images with separate captions. Bring images inside the text margins on phones and keep layers still for reduced motion.",
  },
  "horizontal-gallery": {
    terms: ["横滚画廊", "横向画廊", "横向滚动", "horizontal scroll", "gallery rail"],
    zh: "画廊独立横滚，桌面同时显示 3 张，手机每张占 85% 露出下一张。保留纵向页面滚动、前后按钮和键盘焦点可见性。",
    en: "Confine horizontal scrolling to the gallery. Show three items on desktop and 85% width per item on phones to reveal the next edge. Keep vertical page scroll, previous/next buttons and visible keyboard focus.",
  },
  "auto-grid": {
    standalone: true,
    terms: ["自适应网格", "响应式网格", "响应式布局", "responsive grid", "responsive layout", "auto fit"],
    zh: "用 repeat(auto-fit,minmax(min(100%,18rem),1fr)) 自动分栏，间距 16px。窄屏自然变成单列，长标题换行，宽度 320px 时页面不横滚。",
    en: "Set grid-template-columns: repeat(auto-fit,minmax(min(100%,18rem),1fr)) with 16px gaps. Fall back to one column, wrap long headings and check for no page overflow at 320px.",
  },
  "faceted-catalog": {
    standalone: true,
    terms: ["筛选商品", "筛选列表", "商品筛选", "商品网格", "product grid", "faceted search", "product filters"],
    zh: "在 16rem 筛选栏旁排列 3 列等高商品卡，价格与操作对齐。手机改为 2 列和筛选抽屉，保留已选条件与清空入口；无结果时提供重置。",
    en: "Pair a 16rem filter rail with three columns of equal-height products. Align prices and actions. On phones use two columns and a filter drawer. Preserve active filters and offer reset for empty results.",
  },
  "list-detail": {
    standalone: true,
    terms: ["主从布局", "列表详情", "邮件列表", "收件箱", "master detail", "inbox"],
    zh: "列表占 20rem，右侧详情填满剩余空间，选中项与 URL 同步。手机一次只显示一个面板，返回列表时恢复滚动位置和焦点。",
    en: "Use a 20rem list and a flexible detail pane. Mirror selection in the URL. Show one pane at a time on phones; restore list scroll and focus on return.",
  },
  "comparison-table": {
    standalone: true,
    terms: ["价格对比", "定价表", "方案对比", "pricing table", "compare plans"],
    zh: "左列为功能名，每个方案一列，用表头关联单元格。小屏只在表格内横滚，固定行标题；将价格和选择按钮放在各列顶部。",
    en: "Use row headers for features and column headers for plans, with price and action at the top. On phones scroll within the table only and keep row labels visible.",
  },
  "checkout-summary": {
    standalone: true,
    terms: ["结账", "结算页", "订单摘要", "checkout", "order summary"],
    zh: "结算表单占 2/3，右侧 1/3 固定显示金额明细。手机取消固定，将可展开的明细放在提交按钮前，始终显示实付总额。",
    en: "Give two thirds to the checkout form and one third to a sticky cost breakdown. On phones unstick the summary, collapse details above submit and always expose the final total.",
  },
  "reading-rail": {
    standalone: true,
    terms: ["文档布局", "长文阅读", "文章目录", "docs layout", "article layout", "table of contents"],
    zh: "正文控制在 60–70ch，右侧 14rem 目录标记当前小节。窄屏把目录移至标题下方并允许折叠，锚点跳转避开固定页头。",
    en: "Keep copy at 60–70ch with a 14rem contents rail marking the current section. On phones collapse contents below the title and offset anchor destinations from the sticky header.",
  },
};

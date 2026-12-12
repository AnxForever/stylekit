import type { MethodGuides } from "./types";

export const interactionPatterns: MethodGuides = {
  // Catalog interactions
  "flip-card": {
    terms: ["翻转卡片", "卡片翻面", "卡片翻转", "翻牌效果", "翻到背面", "卡片悬停翻转", "悬停翻牌", "点击翻牌", "card flip", "flip on hover", "two sided card", "flipping cards", "flip cards", "flip a card"],
    zh: "精细指针悬停时预览背面：在透视容器内绕 Y 轴转 180°，两面隐藏背向内容，移出复原。独立翻面按钮支持轻触、Enter 和空格锁定或切回；隐藏面设为 inert，焦点在背面时不自动翻回。",
    en: "On fine hover preview the back with a 180° Y rotation inside a perspective wrapper. Hide backfaces and make the inactive side inert. Revert on leave unless pinned or focused inside. Let tap, Enter or Space on a separate flip button pin or restore the face.",
  },
  "cursor-aura": {
    terms: ["鼠标光晕", "光标光圈", "鼠标跟随光圈", "光晕跟随", "鼠标光环", "光标光晕", "鼠标追光", "cursor glow", "glowing cursor", "pointer halo", "glow follows the mouse", "mouse halo", "mouse glow"],
    zh: "精细指针移动时让单个柔光圈缓跟视口坐标，保留系统光标。光圈不拦截事件，静止后停止更新，移出窗口或失焦即隐藏；触屏和键盘不显示光圈。",
    en: "Ease one soft halo toward the fine pointer in viewport coordinates. Keep the system cursor and let clicks pass through. Stop updating at rest, hide on window exit or blur and omit the halo on touch and keyboard.",
  },
  "cursor-trail": {
    terms: ["鼠标拖尾", "光标拖尾", "鼠标轨迹", "指针尾迹", "鼠标尾迹", "光标轨迹", "mouse trail", "cursor trails", "trailing dots", "pointer trail", "mouse trails", "mouse pointer trail"],
    zh: "精细指针移动时让 6 个小点依次追随前一个点，尾端逐渐缩小。轨迹不接收事件，静止时逐点消失；移出、取消或切换到触控时清空并停止更新。",
    en: "On fine pointer movement have six dots chase their predecessor, tapering toward the tail. Ignore hit testing and let dots expire in order at rest. Clear the trail and stop updates on exit, cancellation or a switch to touch.",
  },
  "proximity-reveal": {
    terms: ["靠近显示操作", "靠近显示按钮", "鼠标靠近显示", "悬停显示操作", "行内快捷操作", "靠近出现", "鼠标靠近出现", "hover actions", "show actions on hover", "reveal on approach", "show buttons on hover", "hover to reveal actions"],
    zh: "指针距操作区不足 48px 或焦点进入该行时显示次要按钮；距其超过 64px 且行内无焦点时再隐藏。主操作常驻，键盘可直接聚焦按钮，触屏始终显示操作。",
    en: "Reveal secondary buttons within 48px of the action area or on row focus-within. Hide beyond 64px only once focus leaves the row. Keep primary actions visible, buttons reachable by Tab and all actions visible on touch.",
  },
  "text-repulsion": {
    terms: ["文字避让", "鼠标推开文字", "文字躲开鼠标", "字符排斥", "文字躲避", "letters move away", "repel text", "repelling letters", "text avoids cursor", "letters repel cursor"],
    zh: "精细指针靠近时按字形原中心算距离，越近越沿远离指针的方向移开，最多 6px。移出后回位。只移动装饰副本，原文可选且只朗读一次，触屏显示原文。",
    en: "Measure from each glyph’s resting center. Push nearby glyphs radially away from the fine pointer by up to 6px and settle back on exit. Move only an aria-hidden copy. Keep the original selectable, read once and unchanged on touch.",
  },
  "image-distortion": {
    terms: ["图片扭曲", "液态图片", "图片液化", "图片悬停扭曲", "鼠标扭曲图片", "图像变形", "图片扭曲跟随鼠标", "liquid hover", "image warp", "distort image on hover", "liquid image distortion", "distortion on hover"],
    zh: "精细指针划过图片时，在落点附近沿移动方向偏移采样，离中心越远偏移越小。移出或取消时把强度归零。保留原图和替代文本，触屏或滤镜不可用时直接显示原图。",
    en: "As a fine pointer crosses the image, displace samples along its movement, tapering to zero outside a small radius. Reset strength on leave or cancel. Preserve the source image and alt text; show the original on touch or without filter support.",
  },
  "parallax-layers": {
    terms: ["鼠标视差", "指针视差", "鼠标移动视差", "多层跟随鼠标", "mouse parallax", "pointer parallax", "parallax on mouse move", "cursor parallax"],
    zh: "把精细指针相对区域中心的位置归一到 ±1，远景和近景分别跟随最多 4px 和 12px。文字与热区不动；移出或取消后各层回中，触屏和键盘保持居中。",
    en: "Normalize fine pointer offsets from the region center to ±1. Translate far and near artwork by up to 4px and 12px respectively. Keep text and targets stationary. Recenter on exit or cancel and stay centered for touch and keyboard.",
  },
  "context-cursor": {
    terms: ["光标提示文字", "鼠标旁显示文字", "鼠标状态提示", "自定义光标文字", "光标标签", "指针标签", "cursor label", "contextual cursor", "cursor text", "text follows cursor", "custom cursor label"],
    zh: "指针进入不同目标时，在系统光标旁标明“查看”“拖动”或“不可用”，状态变化时同步更新。标签避开窗口边缘且不拦截点击，移出即清除；键盘和触屏在目标上直接显示操作名和状态。",
    en: "On target entry show View, Drag or Unavailable beside the system cursor and update it as availability changes. Keep the label onscreen and click-through. Clear on exit. Expose the same action and state on the control for keyboard and touch.",
  },
  "elastic-snap": {
    terms: ["橡皮筋回弹", "弹性按钮", "点击回弹", "按钮弹性回弹", "橡皮筋效果", "按钮回弹", "rubber band button", "elastic button", "stretch and snap back", "button spring back", "rubber band effect", "elastic feedback"],
    zh: "点击、轻触或键盘激活时立即执行操作，让按钮内图标横向拉至 1.2、纵向压至 0.8，反向越过原尺寸再回正。热区和焦点框不变，连续激活不叠加变形，取消即复原。",
    en: "On click, tap or keyboard activation act immediately. Stretch the icon to 1.2× wide and .8× tall, overshoot in reverse and settle at 1×. Keep the target and focus ring fixed, never stack stretches and reset on cancellation.",
  },

  // Tables and charts
  "table-sort": {
    standalone: true,
    terms: ["表格排序", "点击表头排序", "列排序", "升降序切换", "排序表格", "表头排序", "数据表排序", "sortable table", "sort by column", "sortable headers", "click to sort", "sort a table", "table sorting"],
    zh: "激活表头内的按钮依次切换升序、降序和原始顺序。仅在当前排序的 th 上设置 aria-sort，清除排序时移除。保持按钮焦点，显示方向并播报列名和顺序。",
    en: "Cycle ascending, descending and original order from a header button. Set aria-sort only on the sorted th and remove it on reset. Keep focus on the button, show direction and announce column and order.",
  },
  "bulk-selection": {
    standalone: true,
    terms: ["批量选择", "表格全选", "批量操作", "全选当前页", "多选行", "select all rows", "bulk actions", "bulk select", "row selection"],
    zh: "用带行名的复选框选择记录，表头复选框只切换本页可选行，部分选中时设 indeterminate。显示已选总数；跨页全选需另行确认范围，并提供清空选择按钮。",
    en: "Use row-labeled checkboxes. The header checkbox toggles eligible rows on this page only and becomes indeterminate for a partial set. Show the total selected, offer all matching pages as a separate explicit choice and provide Clear selection.",
  },
  "editable-grid": {
    standalone: true,
    terms: ["行内编辑", "inline editing", "单元格编辑", "可编辑表格", "表格行内编辑", "双击编辑", "表格编辑", "可编辑单元格", "inline cell editing", "editable table", "spreadsheet navigation", "edit a cell", "editing cells", "editable data grid"],
    zh: "数据网格只保留一个 Tab 入口，方向键移到相邻单元格。Enter、F2 或轻触编辑按钮进入输入框并让出方向键。保存后回到该格，Escape 还原；校验失败保留草稿并说明原因。",
    en: "Give the grid one Tab stop and move between cells with arrows. Enter, F2 or a tap on Edit focuses the field and yields arrows to it. Return to the cell after saving, restore on Escape and keep invalid drafts with an explanation.",
  },
  "column-chooser": {
    standalone: true,
    terms: ["自定义列", "列显隐", "隐藏列", "显示列", "选择表格列", "column visibility", "hide columns", "show hide columns", "choose columns"],
    zh: "打开列设置后用复选框预览列的显示和隐藏，标识列始终保留。应用时保存选择；取消或 Escape 还原打开时的列集并将焦点交回列设置按钮。",
    en: "Open column settings and preview visibility as checkboxes change. Keep the identifying column visible. Apply saves the selection; Cancel or Escape restores the opening set and returns focus to the column settings button.",
  },
  "filter-chips": {
    standalone: true,
    terms: ["筛选标签", "已选条件", "移除筛选条件", "清空筛选", "筛选胶囊", "筛选条件标签", "filter pills", "active filters", "removable filters", "clear all filters", "filter chip"],
    zh: "应用条件后为每项显示带名称的移除按钮，例如“移除城市：杭州”。移除时更新并播报结果数，焦点移到相邻条件；移除最后一项或清空全部后回到筛选按钮。",
    en: "Render each applied condition with a named button such as Remove city: Hangzhou. On removal update and announce the result count and focus a neighboring chip. After the last removal or Clear all, return focus to Filters.",
  },
  "page-navigation": {
    standalone: true,
    terms: ["分页控件", "分页器", "跳转页码", "表格分页", "pagination", "jump to page", "page numbers", "next page button"],
    zh: "在具名导航中用页码链接翻页，保留查询条件。加载成功后更新 aria-current=page，播报记录范围；首尾不提供越界链接。失败时保留原页、焦点和重试入口。",
    en: "Use page links in a named navigation region and preserve the query. On success move aria-current=page and announce the visible record range. Omit out-of-range links. On failure retain the page and focus and offer retry.",
  },
  "chart-brush": {
    standalone: true,
    terms: ["图表刷选", "框选时间区间", "图表区间选择", "拖选时间段", "brush selection", "chart brushing", "brush to zoom", "select a time range"],
    zh: "在图表上拖出时间区间时预览起止值和样本数，松开后用该范围过滤关联数据。取消手势或 Escape 恢复原范围；另提供起止输入框、应用和重置按钮。",
    en: "Preview endpoints and sample count while brushing a time interval on the chart. Filter linked data on release. Restore the prior range on gesture cancellation or Escape. Offer start and end fields with Apply and Reset buttons.",
  },
  "legend-toggle": {
    standalone: true,
    terms: ["点击图例", "图例开关", "隐藏数据系列", "切换曲线", "interactive legend", "toggle series", "clickable legend", "hide chart series"],
    zh: "把图例项做成名称固定的切换按钮。点击或按空格切换对应数据系列、aria-pressed 和数据表中的可见列，用勾选标明可见性。保留图例并提供全部显示按钮。",
    en: "Make legend items toggle buttons with stable names. Click or Space toggles the series, aria-pressed and the matching data table column. Mark visible items with checks, keep the legend available and provide Show all.",
  },
  "chart-drilldown": {
    standalone: true,
    terms: ["数据下钻", "图表下钻", "点击柱状图看明细", "查看指标明细", "chart drill down", "drill into data", "drilldown chart", "drill through"],
    zh: "点击图形或激活对应数据行的明细按钮，按选中类别加载明细并聚焦含类别名的标题。返回时恢复上一级筛选和触发项焦点，加载失败不替换原图。",
    en: "Select a mark or activate Details in its data row to load that category and focus its detail heading. Back restores the parent filters and initiating control. Keep the original chart if loading fails.",
  },
  "paste-cells": {
    standalone: true,
    terms: ["批量粘贴", "粘贴表格", "从 Excel 粘贴", "粘贴多行", "paste from excel", "paste multiple cells", "paste spreadsheet", "bulk paste"],
    zh: "从当前单元格粘贴或打开粘贴文本框，按制表符和换行预览目标范围。标出只读、越界或格式错误的格子，修正前不覆盖。确认后作为一次可撤销的编辑写入。",
    en: "Paste from the active cell or via a paste field. Preview the target range using tabs and line breaks. Flag locked, out-of-bounds or invalid cells and block overwrites until resolved. Apply the confirmed batch as one undoable edit.",
  },

  // Canvas and object editing
  "canvas-pan": {
    standalone: true,
    terms: ["画布平移", "平移画布", "抓手工具", "拖动画布", "画布拖拽", "pan the canvas", "pan tool", "hand tool", "space drag", "pan canvas"],
    zh: "在画布空白处用抓手工具拖动，或按住空格拖动以临时平移，只移动视口，选区不变。释放时恢复原工具，取消时回到原视点。提供方向按钮和回到原点按钮。",
    en: "Drag empty canvas with the hand tool or hold Space while dragging to temporarily pan. Move the viewport without changing selection. Restore the tool on release and the prior view on cancel. Offer directional buttons and Return to origin.",
  },
  "canvas-zoom": {
    standalone: true,
    terms: ["画布缩放", "双指缩放", "捏合缩放", "滚轮缩放", "缩放画布", "pinch to zoom", "pinch zoom", "zoom to cursor", "zoom the canvas", "zoom controls", "zoom canvas"],
    zh: "在画布内捏合时固定双指中点下的内容，按指距比缩放并显示百分比。提供放大、缩小和适应全部按钮，限制倍率而不禁用浏览器缩放。手势取消时恢复原视图。",
    en: "On a canvas pinch, anchor the content beneath the midpoint, scale by the distance ratio and show the percentage. Offer Zoom in, Zoom out and Fit all. Clamp magnification without disabling browser zoom. Restore the view on gesture cancellation.",
  },
  "box-select": {
    standalone: true,
    terms: ["多选与框选", "矩形框选", "画布框选", "框选多个", "拉框多选", "框选对象", "框选", "多选框选", "box selection", "selection rectangle", "drag to select", "marquee selection", "box select objects"],
    zh: "选择工具在空白处拖出矩形时预览相交的对象和数量，松开确认，按住 Shift 追加。Escape 或 pointercancel 恢复原选区；也可用对象列表中的复选框逐项选择。",
    en: "With Select active, drag from blank space to preview intersecting objects and their count. Release to select, holding Shift to add. Escape or pointercancel restores the prior set. Offer equivalent checkboxes in an object list.",
  },
  "object-alignment": {
    standalone: true,
    terms: ["对齐辅助线", "自动吸附对齐", "智能参考线", "吸附到网格", "snap to grid", "smart guides", "alignment guides", "snap to objects"],
    zh: "移动对象接近网格线或其他对象的中心线时显示参考线，预览吸附坐标。松开确认，Escape 还原。提供吸附开关及可键入的坐标，便于触屏和键盘精确定位。",
    en: "Near a grid line or another object’s center, show a guide and preview the snapped coordinates. Commit on release or restore on Escape. Offer a snapping switch and editable coordinates for precise touch and keyboard positioning.",
  },
  "resize-handles": {
    standalone: true,
    terms: ["缩放手柄", "拖拽调整大小", "尺寸手柄", "锁定宽高比", "拖动调整大小", "resize an object", "corner handles", "lock aspect ratio", "drag to resize", "resize objects"],
    zh: "拖动角点时固定对角并实时显示宽高，启用比例锁时同步更新另一边。松开确认，取消或 Escape 恢复原尺寸。另提供带单位的宽高输入框和比例锁按钮。",
    en: "Anchor the opposite corner while resizing and show live dimensions. With aspect lock on, update the other dimension proportionally. Commit on release and restore on cancel or Escape. Provide labeled width and height inputs with units and a lock button.",
  },
  "node-connection": {
    standalone: true,
    terms: ["节点连线", "连接节点", "流程图连线", "端口连接", "节点连接", "connect nodes", "connect ports", "draw connectors", "node linking", "node connections"],
    zh: "激活输出端口后标明可连接的输入端口和不兼容原因。拖到目标松开，或依次用轻触、Enter 选择两端以创建连线。播报起点和终点，取消或 Escape 放弃未完成的连接。",
    en: "Activate an output to mark compatible inputs and explain blocked ones. Drop on a target or pick both endpoints in sequence by tap or Enter. Announce the linked endpoints. Cancel or Escape discards an unfinished connection.",
  },
  "crop-selection": {
    standalone: true,
    terms: ["图片裁剪", "裁切图片", "头像裁剪", "裁剪框", "image cropper", "crop image", "crop a photo", "crop avatar"],
    zh: "开启裁剪后用边框手柄或位置、宽高输入框调整取景，框外变暗并预览成品。将选区限制在图内，仅在应用时写入裁剪参数。取消或 Escape 还原上次取景，保留原图。",
    en: "Enter Crop and adjust bounds with edge handles or position and size fields. Dim excluded pixels and preview the result. Constrain the box to the source. Save crop settings only on Apply. Cancel or Escape restores the last crop without altering the original.",
  },
  "rotation-handle": {
    standalone: true,
    terms: ["旋转手柄", "旋转对象", "调整旋转角度", "旋转图片", "rotate object", "rotate image", "rotation control", "rotation angle"],
    zh: "绕选中对象的中心拖动旋转柄时显示角度，按住 Shift 以 15° 为步长。松开确认，手势取消复原。提供角度输入、左右旋转 90° 和重置按钮。",
    en: "Drag the handle around the selected object’s center to preview degrees. Hold Shift for 15° increments. Release to apply or cancel the gesture to restore. Include an angle field, quarter-turn buttons in each direction and Reset.",
  },
  "color-sampler": {
    standalone: true,
    terms: ["吸管取色", "吸色器", "屏幕取色", "图片取色", "eyedropper", "eye dropper", "sample a color", "pick color from image"],
    zh: "激活吸管后预览指针下的色样和十六进制值，点击或轻触才应用。Escape 或取消保持原色。始终提供带标签的颜色值输入框，取色失败时保留可编辑的原值。",
    en: "Activate the eyedropper to preview a swatch and hex value beneath the pointer. Apply only on click or tap. Escape or Cancel keeps the original color. Always offer a labeled color field that retains the editable value if sampling fails.",
  },
  "undo-redo": {
    standalone: true,
    terms: ["撤销重做", "撤销和重做", "撤销操作", "编辑历史", "undo and redo", "undo history", "redo changes", "ctrl z", "cmd z"],
    zh: "将一次完整手势记为一次编辑。画布聚焦时用 Ctrl/Cmd+Z 撤销、加 Shift 重做，输入框保留原生撤销。提供同名按钮，显示将恢复的操作，历史到头时禁用对应按钮。",
    en: "Record each completed gesture as one edit. On the focused canvas use Ctrl/Cmd+Z to undo and add Shift to redo. Preserve native text undo in fields. Label equivalent buttons with the affected edit and disable at the ends of history.",
  },

  // Chat and assistant controls
  "streaming-chat": {
    standalone: true,
    terms: ["流式对话", "流式聊天", "流式回答", "流式输出", "停止生成", "AI 流式输出", "AI 流式对话", "流式回复", "流式生成", "streaming response", "streamed replies", "streaming chat response", "stop generating", "chat streaming", "AI streaming", "streaming AI chat", "stream chat", "streaming replies"],
    zh: "发送后在同一条回答内分批追加内容，用独立状态区播报生成开始和结束，不逐字播报。停止按钮中断请求并保留已生成文字；断线时标明未完成，允许重试且不重复用户消息。",
    en: "After Send, append chunks to one reply. Announce start and finish in a separate status region, never token by token. Stop aborts the request and keeps partial text. Mark disconnected replies incomplete and offer retry without duplicating the user message.",
  },
  "chat-follow": {
    standalone: true,
    terms: ["自动跟随消息", "聊天自动滚动", "回到最新消息", "滚动到最新", "新消息提示", "chat auto scroll", "auto scroll chat", "jump to latest", "follow new messages", "scroll to latest"],
    zh: "仅当用户已在对话底部时跟随新内容。向上阅读立即暂停并保持阅读位置，显示带未读数的“回到最新”按钮。激活按钮或手动回到底部时恢复跟随，不抢输入焦点。",
    en: "Follow incoming text only at the end of the conversation. As soon as the reader scrolls up, preserve their place and show Jump to latest with an unread count. Resume on activation or return to the end without stealing composer focus.",
  },
  "regenerate-response": {
    standalone: true,
    terms: ["重新生成回答", "重新回答", "换个回答", "重新生成回复", "回答版本", "重新生成答案", "regenerate answer", "regenerate reply", "try another answer", "response variants", "regenerate a response"],
    zh: "激活重新生成时保留原答，为同一问题创建新版本。生成结束后用上一版和下一版按钮切换，显示“第 2 版，共 3 版”。失败或取消时仍可查看原答，避免重复发问。",
    en: "Regenerate creates a new answer version for the same question, preserving the original. Offer Previous and Next with a count such as 2 of 3. Keep the prior answer available on failure or cancellation without resending the question as a new turn.",
  },
  "conversation-branch": {
    standalone: true,
    terms: ["编辑后重发", "编辑提问", "修改提问", "对话分支", "消息分叉", "branch conversation", "edit and resend", "edit prompt", "fork chat"],
    zh: "激活历史消息的编辑按钮时填入原文并说明会新建分支。确认后从该轮继续，保留原对话并提供分支切换。取消或 Escape 不改历史，将焦点交还编辑按钮。",
    en: "Editing a prior message loads its text and explains that saving starts a branch. On confirmation continue from that turn, keeping the original thread available via a branch switcher. Cancel or Escape leaves history intact and refocuses Edit.",
  },
  "citation-jump": {
    standalone: true,
    terms: ["引用溯源", "引用跳转", "查看引用来源", "查看出处", "答案引用", "citation links", "jump to source", "inline citations", "view sources"],
    zh: "用带来源名称的编号链接标注回答。激活后定位并聚焦对应的来源摘录，注明标题和原文链接；提供返回引用链接，恢复触发处焦点。来源缺失时标明不可用，不跳到无关内容。",
    en: "Mark answers with numbered links named for their sources. Activation moves focus to the cited excerpt with its title and original link. Provide a backlink to the exact citation. Label missing sources unavailable rather than jumping elsewhere.",
  },
  "tool-approval": {
    standalone: true,
    terms: ["工具调用确认", "执行前确认", "工具授权", "智能体审批", "批准执行", "approve tool call", "tool confirmation", "human in the loop", "agent approval"],
    zh: "助手请求外部操作时暂停执行，列出目标、参数和影响，提供“允许一次”和“拒绝”按钮。仅明确批准后执行一次，等待时防止重复批准。拒绝或过期均不执行，并在对话中标明结果。",
    en: "Pause before an external action. Show its target, arguments and consequences with Allow once and Deny buttons. Run once only after explicit approval and block duplicate approvals while pending. Denial or expiry must not execute anything. Record the outcome in chat.",
  },
  "chat-composer": {
    standalone: true,
    terms: ["回车发送", "换行发送", "聊天输入框", "消息输入框", "enter to send", "shift enter", "chat input", "message composer"],
    zh: "桌面端 Enter 发送非空消息，Shift+Enter 换行。输入法组词或候选列表打开时不拦截确认键。移动端保留换行并显示发送按钮，发送失败时保留草稿和重试入口。",
    en: "On desktop send nonempty messages with Enter and insert a newline with Shift+Enter. Never intercept confirmation during IME composition or suggestion selection. Keep Return for newlines on mobile with a visible Send button. Retain failed drafts for retry.",
  },
  "slash-commands": {
    standalone: true,
    terms: ["斜杠命令", "斜线命令", "斜杠菜单", "快捷指令菜单", "slash menu", "slash command", "slash shortcuts", "type slash"],
    zh: "在空词位输入 / 或点击命令按钮时列出可用指令，继续输入缩小范围。焦点留在编辑器，上下键指示当前候选，Enter 或轻触插入指令待填写；Escape 关闭并保留已输入文字。",
    en: "Type / at a word boundary or use Commands to list available commands. Narrow results as typing continues. Keep editor focus and highlight with Up/Down. Enter or tap inserts a command to complete, not execute. Escape closes and preserves typed text.",
  },
  "mention-picker": {
    standalone: true,
    terms: ["提及用户", "@ 提醒", "@成员", "@用户", "输入@", "人员提及", "mention someone", "mention suggestions", "user mentions", "mention autocomplete"],
    zh: "输入 @ 或激活提及按钮后按姓名搜索，重名时附账号。焦点留在输入框，用 aria-activedescendant 跟踪上下键候选，Enter 或轻触以用户 ID 插入提及。Escape 保留原文，提供移除按钮。",
    en: "Type @ or activate Mention to search names, showing handles for duplicates. Keep input focus and track Up/Down through aria-activedescendant. Enter or tap inserts a mention by user ID. Escape keeps the typed text. Provide a remove button.",
  },
  "voice-dictation": {
    standalone: true,
    terms: ["语音输入", "语音转文字", "语音听写", "语音转写", "voice input", "speech to text", "voice typing", "dictate message"],
    zh: "仅在激活麦克风按钮后请求权限，录音时显示时长、停止和放弃按钮。两者均释放麦克风；仅停止后将转写结果放入草稿供修改，不自动发送。拒绝授权或转写失败时保留原文和键盘输入。",
    en: "Request permission only on microphone activation. While recording show elapsed time, Stop and Discard. Release the microphone on either action. Insert a stopped recording’s transcript as an editable draft, never auto-send. Keep existing text and typing available on denial or failure.",
  },

  // Forms and drafts
  "inline-validation": {
    standalone: true,
    terms: ["实时校验", "表单实时验证", "失焦校验", "用户名查重", "异步校验", "validate on blur", "live validation", "username availability", "inline form validation"],
    zh: "字段失焦或输入暂停后检查当前值。仅处理最新请求，错误时用 aria-invalid 和 aria-describedby 关联具体改法，改正后清除。网络故障显示可重试状态，不把输入判为无效。",
    en: "Check the current value on blur or a pause in typing. Honor only the latest request. Set aria-invalid and link a specific correction via aria-describedby until fixed. Treat network failure as retryable, not an invalid value.",
  },
  "password-toggle": {
    standalone: true,
    terms: ["显示密码", "密码可见", "密码眼睛", "明文密码", "show password", "password reveal", "password visibility", "hide password"],
    zh: "激活“显示密码”按钮时切换同一输入框的遮蔽状态，保留光标位置、值和自动填充。按钮名称不变，aria-pressed 表示是否可见。再次激活恢复遮蔽，不朗读密码内容。",
    en: "Activate Show password to toggle masking on the same input. Preserve the caret, value and autofill. Keep the button label stable and reflect visibility with aria-pressed. Activate again to mask. Never announce the password as feedback.",
  },
  "otp-entry": {
    standalone: true,
    terms: ["验证码输入", "验证码粘贴", "短信验证码", "一键填入验证码", "otp input", "paste verification code", "one time code", "verification code input"],
    zh: "用一个带标签的文本框接收整段数字验证码，设置 inputmode=numeric 和 autocomplete=one-time-code，保留前导零。支持粘贴和自动填充，显示还差几位。过期时说明原因并提供重新发送按钮。",
    en: "Accept the whole numeric code in one labeled text field with inputmode=numeric and autocomplete=one-time-code. Preserve leading zeros. Support paste and autofill and show digits remaining. On expiry explain and offer Resend.",
  },
  "tag-entry": {
    standalone: true,
    terms: ["输入标签", "标签输入框", "回车添加标签", "添加多个标签", "tag input", "add tags", "token input", "chip input"],
    zh: "输入法结束组词后，按 Enter、逗号或添加按钮将非空文本转成标签。重复时指出已有项。空输入框按退格先聚焦末项的移除按钮，不直接删除；移除后焦点回到输入框。",
    en: "Outside IME composition, Enter, comma or Add converts nonempty text into a tag. Identify duplicates. Backspace in an empty input focuses the last tag’s named remove button without deleting. Return focus to the input after removal.",
  },
  "character-limit": {
    standalone: true,
    terms: ["字数统计", "剩余字数", "字符计数", "字数限制", "character count", "characters remaining", "character counter", "text length limit"],
    zh: "输入或粘贴时按与服务端相同的规则更新剩余字数。计数与输入框关联，只在接近限制和超限时播报。超限显示需删减的数量并阻止提交，不截断粘贴内容或干扰输入法。",
    en: "Update remaining characters on typing or paste using the server’s counting rule. Associate the count with the field and announce only near or over the limit. Show how many to remove and block submission when over, without truncating paste or disrupting composition.",
  },
  "form-wizard": {
    standalone: true,
    terms: ["分步表单", "多步表单", "向导表单", "上一步下一步", "步骤表单", "multi step form", "form steps", "step by step form", "wizard navigation", "step form"],
    zh: "下一步只校验当前步骤，失败时定位首个待修正项；通过后聚焦新步骤标题并更新 aria-current=step。上一步和返回修改都保留填写值。最后预览汇总，明确确认才提交。",
    en: "Next validates only the current step. Focus the first field needing correction or, on success, the next heading and update aria-current=step. Preserve values on Back and Edit. Show a review and require explicit final confirmation.",
  },
  "file-upload": {
    standalone: true,
    terms: ["拖拽上传", "文件上传", "上传进度", "拖放文件", "上传重试", "文件拖放", "drag and drop upload", "upload files", "upload progress", "drop files", "drag and drop files", "upload a file"],
    zh: "拖入文件或激活选择文件按钮后，逐个检查格式与大小。为合格文件显示具名进度和取消按钮，逐项说明失败原因。重试只发送失败项，已成功的文件保持不变。",
    en: "After a drop or file picker selection, validate type and size per file. Show named progress and Cancel for each accepted file. Explain failures individually and retry only failed uploads without resending successes.",
  },
  "draft-autosave": {
    standalone: true,
    terms: ["自动保存", "自动存草稿", "草稿恢复", "保存草稿", "autosave", "auto save draft", "draft recovery", "autosaving"],
    zh: "编辑暂停后按版本顺序保存草稿，显示未保存、保存中和已保存时间。仅最新版本获确认后标为已保存。失败时保留本地编辑并提供重试；版本冲突时先让用户比较，不覆盖远端。",
    en: "On a pause in editing, save draft revisions in order. Show Unsaved, Saving and the last saved time. Mark saved only when the latest revision is confirmed. Keep local edits and offer retry on failure. Compare conflicting versions before overwriting.",
  },
  "unsaved-changes": {
    standalone: true,
    terms: ["未保存提醒", "离开确认", "放弃修改", "防止误关", "未保存更改", "discard changes", "leave without saving", "unsaved edits", "dirty form"],
    zh: "有未保存修改时拦截应用内离开操作，弹出具名模态框，默认聚焦继续编辑。Tab 焦点限制在框内，Escape 留在原处。仅确认放弃或保存成功后跳转；保存失败保留草稿。",
    en: "Intercept in-app navigation with dirty edits. In a named modal focus Keep editing and contain Tab. Escape stays and restores focus. Navigate only after explicit discard or successful save. Preserve the draft on failure.",
  },
  "date-picker": {
    standalone: true,
    terms: ["日期选择器", "日历选日期", "选择日期", "日历控件", "calendar picker", "pick a date", "date input", "calendar navigation"],
    zh: "允许按提示格式直接输入日期。打开日历对话框时聚焦已选日或今天，网格只有一个 Tab 入口，左右移一天、上下移一周。Enter、空格或轻触选定并读出日期，Escape 取消。关闭后焦点回到触发按钮。",
    en: "Allow typed dates with a format hint. Open the calendar dialog on the selected date or today. Give the grid one Tab stop; Left/Right move a day, Up/Down a week. Enter, Space or tap commits and announces the date. Escape cancels. Return focus to the trigger on close.",
  },

  // Commands and composite widgets
  "command-palette": {
    standalone: true,
    terms: ["命令面板", "命令搜索", "快捷命令", "全局命令", "快捷键面板", "cmd k", "ctrl k", "cmd+k", "ctrl+k", "command menu", "quick commands", "command search"],
    zh: "用 Ctrl/Cmd+K 或命令按钮打开具名模态框，聚焦搜索组合框并限制 Tab 在框内。输入筛选命令，上下键通过 aria-activedescendant 指示选项，Enter 或轻触执行。Escape 或关闭按钮取消并恢复原焦点。",
    en: "Open a named modal with Ctrl/Cmd+K or Commands. Focus the search combobox and contain Tab inside. Filter on typing, track Up/Down via aria-activedescendant and run on Enter or tap. Escape or Close cancels and restores prior focus.",
  },
  "shortcut-recorder": {
    standalone: true,
    terms: ["快捷键设置", "快捷键录制", "自定义快捷键", "修改快捷键", "快捷键冲突", "keyboard shortcuts", "custom hotkeys", "remap shortcuts", "record shortcut"],
    zh: "在快捷键设置中激活录制后只捕获下一组组合键，预览按键名称。保留 Tab 导航和 Escape 取消，冲突时指出占用命令并允许重录。确认后生效，可恢复默认，原命令仍有按钮入口。",
    en: "Start recording in shortcut settings to preview the next chord. Reserve Tab for navigation and Escape for cancel. Identify conflicting commands and allow another attempt. Apply only on confirmation. Offer Reset and keep commands accessible via buttons.",
  },
  "action-toolbar": {
    standalone: true,
    terms: ["工具栏", "工具条", "编辑器工具栏", "键盘切换工具", "toolbar", "formatting tools", "toolbar navigation", "roving tabindex"],
    zh: "为水平 toolbar 命名，Tab 首次进入首个可用按钮，再次进入回到上次焦点。左右键移动唯一的 tabindex=0，不执行操作。Enter、空格或轻触激活，切换工具同步 aria-pressed，Tab 离开。",
    en: "Name the horizontal toolbar. Tab enters at the first enabled button or last focused control on return. Left/Right move the sole tabindex=0 without executing commands. Enter, Space or tap activates. Reflect toggles with aria-pressed. Tab exits.",
  },
  "context-menu": {
    standalone: true,
    terms: ["右键菜单", "上下文菜单", "右击菜单", "右键操作", "右键弹出菜单", "right click menu", "contextual menu", "right click actions", "shift+f10", "right clicking"],
    zh: "在目标上右键、按 Shift+F10 或激活更多按钮，针对该对象打开菜单并聚焦首项。上下键移动，Enter 或轻触执行。Escape 关闭并回到触发处，文本输入区保留系统右键菜单。",
    en: "Right-click, Shift+F10 or More opens a menu for the target and focuses the first item. Navigate with Up/Down and act with Enter or tap. Escape closes and restores the invoking focus. Keep native context menus in text fields.",
  },
  "split-button": {
    standalone: true,
    terms: ["分裂按钮", "拆分按钮", "分体按钮", "带下拉的按钮", "下拉操作菜单", "split action button", "dropdown button", "menu button", "button with dropdown"],
    zh: "主按钮直接执行默认操作。旁边独立具名的菜单按钮用 aria-haspopup=menu 和 aria-expanded 标明状态。轻触、Enter 或空格打开并聚焦首项，上下键移动，Enter 选择；Escape 关闭并聚焦菜单按钮。",
    en: "Run the default action from the primary button. Give the separate named menu button aria-haspopup=menu and aria-expanded. Tap, Enter or Space opens and focuses the first item. Up/Down navigate; Enter chooses. Escape closes and refocuses the menu button.",
  },
  "modal-dialog": {
    standalone: true,
    terms: ["模态对话框", "弹窗焦点", "对话框焦点", "焦点陷阱", "弹窗关闭", "dialog focus", "accessible modal", "focus trap", "modal popup"],
    zh: "打开具名模态对话框时使背景 inert，聚焦首个合适的控件；不可逆操作优先聚焦取消。Tab 和 Shift+Tab 在框内循环。Escape 或可见关闭按钮退出，恢复触发按钮焦点；触发项已移除则聚焦相邻项。",
    en: "On opening a named modal make the background inert. Focus the first appropriate control, preferring Cancel for irreversible actions. Cycle Tab and Shift+Tab inside. Escape or a visible Close button exits. Restore focus to the trigger or a logical neighbor if removed.",
  },
  "tab-navigation": {
    standalone: true,
    terms: ["选项卡切换", "标签页切换", "页签切换", "键盘切换标签", "tab 切换", "标签切换", "选项卡", "keyboard tabs", "tab switching", "accessible tabs", "tab list", "tabs navigation", "switch tabs"],
    zh: "水平 tablist 用 Tab 进入已选 tab，左右键循环移动焦点。按 Enter、空格或轻触后才更新 aria-selected 和关联 tabpanel，隐藏旧面板。Tab 离开标签组进入当前面板或其中首个可聚焦控件。",
    en: "Tab enters a horizontal tablist on the selected tab. Left/Right wrap focus without switching. Enter, Space or tap updates aria-selected and reveals the linked tabpanel while hiding the old one. Tab exits to the panel or its first focusable control.",
  },
  "search-combobox": {
    standalone: true,
    terms: ["搜索联想", "自动补全", "可搜索下拉", "下拉搜索", "输入建议", "组合框", "combobox", "autocomplete", "typeahead", "search suggestions", "searchable dropdown"],
    zh: "在带标签的可编辑 combobox 输入时筛选关联 listbox，同步 aria-expanded。上下键通过 aria-activedescendant 指示候选，输入框保留焦点和编辑键。Enter 或轻触选定，Escape 仅关闭，不覆盖输入。",
    en: "Filter a linked listbox while typing in a labeled editable combobox. Sync aria-expanded. Use Up/Down with aria-activedescendant, keeping focus and editing keys in the field. Enter or tap commits. Escape closes without replacing typed text.",
  },
  "tree-navigation": {
    standalone: true,
    terms: ["树形控件", "文件树", "树形菜单", "目录树", "树节点", "tree view", "treeview", "file tree", "folder tree"],
    zh: "树控件保留一个 Tab 入口。上下键遍历可见节点；右方向键展开或进入首个子项，左方向键收起或回到父项。仅分支同步 aria-expanded。Enter 或轻触名称打开节点，触屏点展开标记只切换分支。",
    en: "Give the tree one Tab stop. Up/Down traverse visible nodes. Right expands or visits the first child; Left collapses or visits the parent. Sync aria-expanded on branches only. Enter or tap the name to open. Tapping the expander only toggles the branch.",
  },
  "multi-select-listbox": {
    standalone: true,
    terms: ["多选列表", "列表框多选", "多选框", "多选下拉", "多选下拉框", "多选列表框", "multi select list", "multiselect", "multi select dropdown", "listbox", "multi select"],
    zh: "为纵向 listbox 命名并设置 aria-multiselectable=true。进入时聚焦首个已选项或首项。上下键只移动焦点，空格或轻触独立切换各项的 aria-selected，保留其他选择。显示已选数并提供清空按钮。",
    en: "Label the vertical listbox and set aria-multiselectable=true. Focus the first selected option or first item on entry. Up/Down move focus only. Space or tap toggles aria-selected on one option without clearing others. Show a selection count and offer Clear.",
  },

  // Gestures and value controls
  "pull-to-refresh": {
    standalone: true,
    terms: ["下拉刷新", "松开刷新", "下拉更新", "pull down to refresh", "pull refresh", "release to refresh"],
    zh: "列表在顶部时下拉，超过阈值才提示“松开刷新”。松开只请求一次，提前松开或取消则复原。提供刷新按钮，播报新增数；失败时保留旧内容并允许重试。",
    en: "At the top of the list, pull down past a threshold to show Release to refresh. Trigger once on release; reset on a short pull or cancellation. Offer a Refresh button. Announce new items and preserve existing content with Retry on failure.",
  },
  "long-press-select": {
    standalone: true,
    terms: ["长按选择", "长按多选", "长按选中", "长按进入编辑", "long press", "press and hold to select", "hold to select"],
    zh: "在项目上按住 500ms 进入选择模式，勾选该项并显示已选数，抑制随后误触的打开操作。移动开始滚动、提前松开或取消都清除计时。提供选择按钮，完成或 Escape 退出模式。",
    en: "Hold an item for 500ms to enter selection mode, check it and show the count. Suppress the following open action. Cancel the timer on scrolling, early release or pointer cancellation. Provide a Select button. Done or Escape exits the mode.",
  },
  "double-tap-seek": {
    standalone: true,
    terms: ["双击快进", "双击快退", "双击跳过", "双击视频", "double tap to skip", "double tap to seek", "double tap rewind"],
    zh: "在视频左半边或右半边双击分别后退或前进 10 秒，限制在可播放区间并显示新的时间点。排除控制按钮区域，提供带秒数的快退和快进按钮，不禁用页面缩放。",
    en: "Double-tap the left or right half of a video to seek back or forward 10 seconds. Clamp to the seekable range and show the new time. Exclude player controls. Offer labeled skip buttons with seconds and preserve page zoom.",
  },
  "sheet-detents": {
    standalone: true,
    terms: ["底部抽屉拖动", "下拉关闭弹层", "半屏弹窗", "底部面板上拉", "底部弹窗", "底部抽屉手势", "bottom sheet", "drag to dismiss", "sheet snap points", "swipe down to close", "draggable sheet"],
    zh: "只允许拖动弹层手柄，内容区照常滚动。松开时停在半高或全高，下拉越过关闭线才退出；取消回到原位。提供展开、收起和关闭按钮。模态时限制焦点，Escape 关闭并恢复触发项焦点。",
    en: "Drag only the sheet handle so content can scroll. Release at half or full height, dismissing only below a marked threshold. Restore on cancel. Offer Expand, Collapse and Close. In modal mode contain focus, close on Escape and refocus the opener.",
  },
  "pane-resizer": {
    standalone: true,
    terms: ["可调整面板", "可调整分割面板", "拖动分隔条", "可调整分隔线", "分隔条拖拽", "调整面板宽度", "resizable panes", "draggable divider", "window splitter", "resize handle for panes"],
    zh: "将垂直分隔条设为具名可聚焦的 separator，指定垂直方向。拖动或按左右键调整主面板宽度，同步 aria-valuenow 和范围。Enter 折叠或恢复原宽，另提供缩窄、加宽和还原按钮。",
    en: "Use a named focusable separator with vertical orientation. Drag or press Left/Right to change the primary pane width. Sync aria-valuenow and bounds. Enter collapses or restores the previous size. Offer Narrow, Widen and Restore buttons.",
  },
  "range-slider": {
    standalone: true,
    terms: ["双滑块", "双端滑杆", "价格滑块", "区间滑块", "价格区间选择", "范围滑块", "区间选择器", "dual slider", "price slider", "two thumb slider", "double ended slider", "multi thumb slider"],
    zh: "为上下限滑块分别命名，Tab 顺序固定。拖动或方向键调整当前值，Home/End 到该端点允许的极值。同步两端约束、读数和数值输入框，防止交叉并提供无需拖动的输入方式。",
    en: "Label the minimum and maximum thumbs separately and keep Tab order fixed. Drag or use arrows to adjust; Home/End reach that thumb’s bounds. Sync dependent limits, readouts and numeric fields to prevent crossing and support input without dragging.",
  },
  "quantity-stepper": {
    standalone: true,
    terms: ["数量步进器", "数字步进器", "加减数量", "数量加减", "加减按钮", "number stepper", "quantity selector", "increment and decrement", "spinbutton"],
    zh: "用带标签的数字输入框配合具名加减按钮。上下键或按钮按步长更新数量和小计，到达上下限时禁用对应按钮。允许直接输入，越界时说明可用范围并保留输入以便修改。",
    en: "Pair a labeled number input with named minus and plus buttons. Up/Down or button activation changes quantity by one step and updates the subtotal. Disable buttons at limits. Allow typing and explain the valid range without discarding invalid entries.",
  },
  "setting-switch": {
    standalone: true,
    terms: ["开关切换", "切换开关", "开关按钮", "设置开关", "通知开关", "切换按钮开关", "toggle switch", "on off switch", "settings toggle", "notification switch", "on off toggle"],
    zh: "用名称固定的 switch 表示即时生效的二元设置。轻触标签或按空格时切换 aria-checked，同步开关位置和开关文字。保存失败则恢复原值并播报原因，焦点留在开关上。",
    en: "Use a switch with a stable label for an immediate binary setting. Tap the label or press Space to toggle aria-checked, position and visible on/off text. On save failure restore the previous value and announce why without moving focus.",
  },
  "star-rating": {
    standalone: true,
    terms: ["星级评分", "星星打分", "五星评分", "星级打分", "five star rating", "rate with stars", "rating stars"],
    zh: "用带组名的单选按钮表示一到五星，每项读出具体分值。方向键循环移动并选择，空格或轻触选定。悬停只预览，移出恢复已选值。同步显示分数并提供清除评分按钮。",
    en: "Group labeled radio buttons for one through five stars. Arrow keys wrap and select; Space or tap chooses. Hover only previews and leaving restores the checked value. Display the numeric score and offer Clear rating.",
  },

  // Feedback and recovery
  "optimistic-update": {
    standalone: true,
    terms: ["乐观更新", "乐观反馈", "乐观 UI", "点赞反馈", "点赞回滚", "收藏反馈", "乐观点赞", "optimistic UI", "optimistic feedback", "like button", "favorite toggle", "optimistic like", "optimistic updates"],
    zh: "激活点赞后立即切换 aria-pressed 和计数，标明待同步。连续切换按目标状态合并，旧响应不得覆盖新意图。最新请求失败时回到最后确认值，播报失败并提供重试。",
    en: "On Like immediately toggle aria-pressed and the count, marking sync pending. Coalesce rapid toggles by desired state and ignore stale replies. On failure of the latest change restore the last confirmed value, announce failure and offer retry.",
  },
  "undo-notice": {
    standalone: true,
    terms: ["删除撤销", "撤销删除", "撤销提示", "可撤销通知", "撤回删除", "undo toast", "undo delete", "undo notification", "undo snackbar", "undo deletion"],
    zh: "移入回收站后用 status 播报项目名称，旁边放可聚焦的撤销按钮，不抢焦点。撤销时将项目放回原位并确认结果。悬停或聚焦时暂停倒计时，提示消失后仍能从回收站恢复。",
    en: "After moving an item to Trash, announce its name via status with a focusable Undo button alongside. Do not steal focus. Undo restores the item in place and confirms the result. Pause expiry on hover or focus and retain recovery through Trash.",
  },
  "copy-feedback": {
    standalone: true,
    terms: ["一键复制", "复制到剪贴板", "复制反馈", "复制按钮", "复制代码", "点击复制", "复制成功", "copy to clipboard", "copy button", "click to copy", "copy code", "copy text"],
    zh: "激活复制按钮后等待剪贴板写入成功，再用 status 提示“已复制”，焦点留在原按钮。被拒绝时显示可选中的原文和手动复制说明，不显示成功状态。",
    en: "Activate Copy and wait for clipboard success before announcing Copied via status. Keep focus on the button. If access is denied, show selectable source text with manual copy instructions instead of claiming success.",
  },
  "offline-queue": {
    standalone: true,
    terms: ["离线队列", "离线同步", "断网重试", "联网后同步", "offline sync", "queue offline changes", "sync when online", "pending changes"],
    zh: "离线编辑时将允许离线保存的改动标为待同步，显示队列数量和取消入口。恢复连接后按顺序去重提交，收到确认再移除。冲突项暂停并提供版本比较，不静默覆盖。",
    en: "Queue eligible offline edits as pending and show the count with a cancel action. On reconnect submit in order with deduplication, removing only acknowledged edits. Pause conflicted items for version comparison instead of silently overwriting.",
  },
  "destructive-confirmation": {
    standalone: true,
    terms: ["删除确认", "二次确认", "确认删除", "危险操作确认", "永久删除", "confirm deletion", "delete confirmation", "destructive action", "confirm before deleting"],
    zh: "请求永久删除时打开具名警示对话框，明确对象、数量和不可恢复的后果。初始聚焦取消，Tab 在框内循环，Escape 取消。仅明确点击或键盘激活删除按钮后执行，失败可重试，成功后聚焦相邻项。",
    en: "On permanent deletion open a named alert dialog describing targets, count and irreversible impact. Focus Cancel, contain Tab and allow Escape to cancel. Require explicit Delete button activation. Offer retry on error and focus a neighboring item on success.",
  },
};

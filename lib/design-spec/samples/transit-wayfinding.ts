import type { DesignSpec } from "../types";

export const transitWayfindingSpec: DesignSpec = {
  slug: "transit-wayfinding",
  name: "交通导视",
  nameEn: "Transit Wayfinding",
  sourceUrl: "https://designmuseum.org/designers/jock-kinneir-and-margaret-calvert",
  cover: "/styles/transit-wayfinding.svg",
  theme: "mixed",
  northStar: { zh: "从站名到站台，地图和时刻表说同一种语言。", en: "From station to platform, the map and timetable speak the same language." },
  summary: {
    zh: "交通导视把换乘大厅中的三个问题放在一个视野内：我在哪，下一班车去哪，我怎么到站台。深蓝站名牌先给出方位，搪瓷白线路图再展示各个方向，深色到站板用对齐的数字显示等候时间。三条线路有固定的颜色和字母，查图与核对班次时无需重新学习图例。指引黄只用在需要行动或确认的地方。参考金尼尔与卡尔弗特的系统化标志方法，以字形、间距和路口图形构建层次，不借用运营商的视觉身份。",
    en: "Transit Wayfinding puts three questions in one field of view: where am I, where does the next train go, and how do I reach its platform? A navy station fascia gives the location, an enamel diagram lays out the branches, and aligned figures on a dark board show the wait. Three permanent color and letter pairs carry across the diagram and the timetable. Yellow is reserved for decisions and confirmation. The approach draws on Kinneir and Calvert’s coordinated lettering, spacing and junction drawings without borrowing an operator identity.",
  },
  colors: [
    {
      name: "大厅蓝", nameEn: "Hall navy", value: "#101d32", group: "brand", token: "--hall",
      role: { zh: "站牌底色与图上文字。", en: "Sign fascia and lettering on the map." },
    },
    {
      name: "搪瓷白", nameEn: "Enamel", value: "#f8f7ee", group: "surface", token: "--enamel",
      role: { zh: "线路图表面和反白站名。", en: "Diagram surface and reversed station names." },
    },
    {
      name: "指引黄", nameEn: "Signal", value: "#ffda39", group: "accent", token: "--signal",
      role: { zh: "突出转向、当前选择与等候时间，浅底上不用黄字。", en: "Highlight turns, selection and waits. Never set yellow type on enamel." },
    },
    {
      name: "山麓红", nameEn: "Hill red", value: "#cf302b", group: "accent", token: "--line-a",
      role: { zh: "A 线，西岭至东码头。", en: "Line A between West Hill and East Pier." },
    },
    {
      name: "海港蓝", nameEn: "Harbour blue", value: "#155cca", group: "accent", token: "--line-b",
      role: { zh: "B 线，老磨坊至海港。", en: "Line B between Old Mill and Harbour." },
    },
    {
      name: "沙丘绿", nameEn: "Dune green", value: "#007555", group: "accent", token: "--line-c",
      role: { zh: "C 线，沙丘至山顶公园。", en: "Line C between Dunes and Hill Park." },
    },
    {
      name: "石板灰", nameEn: "Slate", value: "#40516a", group: "neutral", token: "--slate",
      role: { zh: "浅底次要信息与深底分隔线。", en: "Secondary copy on enamel and rules on navy." },
    },
  ],
  fonts: [
    {
      family: "Arial", substitute: "Helvetica, system-ui, sans-serif",
      weights: [400, 700], sizes: [14, 16, 20, 24, 32, 60],
      lineHeight: { display: 1.05, heading: 1.2, body: 1.5 },
      tracking: { display: "-0.03em", label: "0" },
      features: ["tnum"],
      role: { zh: "使用本机无衬线体，站名加粗，地名保留单词轮廓，数字启用等宽。", en: "Use local sans lettering, bold station names, recognizable word shapes and tabular figures." },
      token: "--font-sans",
    },
  ],
  typeScale: [
    { role: "display", font: "sans", weight: 700, size: 60, lineHeight: 1.05, token: "--text-display" },
    { role: "heading", font: "sans", weight: 700, size: 32, lineHeight: 1.2, token: "--text-heading" },
    { role: "subheading", font: "sans", weight: 700, size: 24, lineHeight: 1.2, token: "--text-subheading" },
    { role: "data", font: "sans", weight: 700, size: 20, lineHeight: 1.2, token: "--text-data" },
    { role: "body", font: "sans", weight: 400, size: 16, lineHeight: 1.5, token: "--text-body" },
    { role: "label", font: "sans", weight: 700, size: 14, lineHeight: 1.4, token: "--text-label" },
  ],
  spacing: {
    base: 4, density: "comfortable", scale: [4, 8, 12, 16, 20, 24, 32, 48, 64],
    maxWidth: 1280, sectionGap: 32, cardPadding: 24, elementGap: 8,
  },
  radii: [
    { element: "cards", value: "0" }, { element: "buttons", value: "0" },
    { element: "inputs", value: "0" }, { element: "badges", value: "0" },
  ],
  surfaces: [
    { level: 0, name: "Enamel", value: "#f8f7ee", purpose: "Network diagram and lookup." },
    { level: 1, name: "Hall", value: "#101d32", purpose: "Station identity and timetable." },
    { level: 2, name: "Signal", value: "#ffda39", purpose: "Active direction and selection." },
  ],
  elevation: [
    { name: "Static", value: "none; separate by a 2px rule" },
    { name: "Focus", value: "none; 2px contrasting outline with a 2px offset" },
  ],
  components: [
    {
      name: "Direction key", role: { zh: "切换线路", en: "Line selection" },
      construction: { zh: "方角按钮以深蓝描边，用字母和线路全名标识。按下时显示指引黄底与选中标记，焦点处保留对比边。", en: "Square navy rule, permanent letter and line name. On press show a yellow ground plus a selection mark; keep a contrasting focus edge." },
      sizes: "min-height: 44px; padding: 8px 16px", states: "rest, hover underline, pressed check, visible focus",
    },
    {
      name: "Platform sign", role: { zh: "从大厅走到站台", en: "From hall to platform" },
      construction: { zh: "黄色长条中先画粗箭头，再写站台号和转向。把分钟数标为步行时间，与列车等候分钟分开。", en: "Set a broad arrow before a platform number and written turn on a yellow rail. Explicitly label the walk in minutes separately from train wait." },
      sizes: "arrow: 48–72px; text: 20–32px", states: "selected train, insufficient time, next train",
    },
    {
      name: "Arrival row", role: { zh: "选择到站班次", en: "Pick an arriving train" },
      construction: { zh: "深蓝底上放置线路字母、混排终点、站台和右对齐的分钟数。选择时整行加黄边，按钮名称包含时刻。", en: "On navy pair the line letter with a mixed-case destination, platform number and right-aligned minutes. Outline the selected row in yellow and include the time in its accessible name." },
      sizes: "min-height: 56px; 1px rules", states: "default, selected, focus-visible",
    },
    {
      name: "Stop lookup", role: { zh: "找出直达列车", en: "Find a direct service" },
      construction: { zh: "搜索框采用 2px 深蓝边与固定标签，输入字号至少 16px。无匹配时说明如何恢复，并保留原来的班次。", en: "Give the search field a 2px navy rule, persistent label and at least 16px type. On no match, explain how to recover and preserve the previous train." },
      sizes: "height: 48px", states: "empty, filtered, no results",
    },
    {
      name: "Junction diagram", role: { zh: "把站台和线路对上", en: "Match tracks to platforms" },
      construction: { zh: "线路笔画 12 个图面单位，拐弯切成 45 度，白心圆表示经停。黑边长环串起换乘站，选定方向增加箭头和终点环。", en: "Use 12 drawing units for tracks, 45-degree bends and open circles at calls. A dark capsule joins the interchange. Add a chevron and terminal ring in the chosen direction." },
      sizes: "viewBox: 0 0 560 370", states: "all lines, selected line, outbound leg",
    },
  ],
  imagery: { zh: "手绘几何线路、站点和指向箭头。用相同笔画比例画列车正面，避免摄影叠字、真实标志和装饰性地图。", en: "Draw geometric tracks, calls and directional arrows. Use related stroke proportions for the train front. Avoid type over photos, operator marks and decorative maps." },
  layout: { zh: "宽屏共用一块站牌，左图右表，下接黄色转向带。窄屏先图后表，允许终点换行。把地图信息同步放入可读的停靠列表。", en: "Build one wide sign with diagram left, board right and a yellow direction rail below. Stack diagram then board on narrow screens, wrap terminals and repeat map information as a readable stop list." },
  dos: [
    { zh: "把站名放在首位，英文地名用大小写混排。", en: "Lead with the station name and keep place names in mixed case." },
    { zh: "线路色与固定字母配对，在站牌、图和时刻表中重复使用。", en: "Repeat a permanent letter with each line color across signs, map and board." },
    { zh: "用粗线表示线路，用白心圆标站，用黑边长环连接同站站台。", en: "Draw thick tracks, open stop circles and one outlined capsule linking the interchange." },
    { zh: "用等宽数字右对齐等候时间并注明单位。", en: "Right-align tabular wait times with explicit units." },
    { zh: "箭头紧贴站台号，配合文字说明转向与步行时间。", en: "Keep arrows next to platform numbers, written turns and walking times." },
    { zh: "选择班次后同步更新线路、站台和后续站点。", en: "Update the track, platform and onward stops together when a rider picks a train." },
    { zh: "为触控保留至少 44px 高度，键盘焦点需在深浅底上都可见。", en: "Allow at least 44px of control height and show keyboard focus on both grounds." },
  ],
  donts: [
    { zh: "不要单靠颜色区别线路或选中状态。", en: "Never rely on color alone for a route or selection." },
    { zh: "不要用滚动字幕或闪烁数字显示到站信息。", en: "Avoid scrolling captions or flashing arrival times." },
    { zh: "不要为装饰添加箭头、虚构换乘点或无关指标。", en: "Omit decorative arrows, spurious transfers and unrelated metrics." },
    { zh: "不要缩小或截断地名以塞进窄屏。", en: "Do not shrink or truncate place names to fit a narrow screen." },
    { zh: "不要复刻真实运营商标志、线路拓扑或专用字体。", en: "Do not reproduce an operator mark, actual network topology or proprietary lettering." },
    { zh: "不要将演示时刻表标成实时数据。", en: "Never present the example timetable as a live feed." },
  ],
  promptGuide: {
    quickColors: { hall: "#101d32", enamel: "#f8f7ee", signal: "#ffda39", a: "#cf302b", b: "#155cca", c: "#007555" },
    prompts: [
      { zh: "设计虚构的三线换乘大厅。用深蓝底、黄色方向牌和带字母的三条彩色线路。按到站分钟排序；选择一班车时标出后续站点、站台和步行方向。明确这是示例时刻，支持键盘和窄屏。", en: "Design a fictional three-line interchange. Pair a navy board with a yellow direction sign and three letter-coded paths. Sort by minutes to arrival. Selecting a train reveals onward stops, platform and walking directions. Label sample times and support keyboards and narrow screens." },
      { zh: "用交通导视风格设计两座码头间的换乘页，列出渡轮终点、停靠顺序和步行时间。用文字提示来不及赶船的情况并给出下一班时间。保留清楚的焦点和路线代号，拒绝品牌图形。", en: "Create a wayfinding page between two piers. List ferry destinations, ordered calls and walking times. Warn in words if the walk exceeds the wait and give the next sailing. Preserve visible focus and route codes without brand graphics." },
    ],
  },
  similar: [
    { name: "Swiss International", slug: "swiss-style", why: { zh: "同样重视网格，导视额外用色标关联路径。", en: "Shared grid discipline; wayfinding adds path-specific color keys." } },
    { name: "Blueprint", slug: "blueprint", why: { zh: "图纸标注尺寸，导视标注转向和终点。", en: "Blueprint labels dimensions; wayfinding labels turns and termini." } },
    { name: "E-Ink", slug: "e-ink", why: { zh: "都强调明暗对比，导视用颜色辅助快速识别。", en: "Both emphasize tonal contrast; wayfinding adds fast color recognition." } },
  ],
  customSections: [
    {
      title: { zh: "方向与时间", en: "Direction and timing" },
      body: { zh: "行走箭头从大厅入口的视角给出。图上箭头表示列车方向，两者用途不同。若步行时间不短于等候时间，明确显示下一班同向车的到站时间。", en: "Give walking turns from the hall entrance. Map chevrons instead show train direction. If the walk is at least as long as the wait, show the next arrival in the same direction." },
    },
  ],
  completeness: "full",
};

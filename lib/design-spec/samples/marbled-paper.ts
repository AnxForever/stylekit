import { marbledPaper } from "@/lib/styles/marbled-paper";
import type { DesignSpec } from "../types";

export const marbledPaperSpec: DesignSpec = {
  slug: "marbled-paper",
  name: "大理石纹纸",
  nameEn: "Marbled Paper",
  sourceUrl: "https://yophon.github.io/1001-pages/pages/marbling/",
  cover: "/styles/marbled-paper.svg",
  theme: "light",
  northStar: { zh: "翻开素净的旧书，里面藏着一页满满的颜色。", en: "Open a plain old book and find a page full of colour." },
  summary: {
    zh: "大理石纹纸来自书籍装帧。首屏是一张镀锌工作台，水盘里漂着四种颜料，滴色、来回耙、细梳，花样一步步出来，再铺一张纸揭起。印出的纸成为整页的 --sheet：半皮装的书、信封衬里、礼盒、书签、书口和页脚窄边都裁自它。文字一律写在素纸上。版块底色取自装帧材料：素纸、藏青书布、赭黄、松绿皮。标题用十七世纪的 Fell 活字体，正文和价格用 Cabin。按钮是书脊上的烫金皮签。",
    en: "Marbled Paper comes from bookbinding. The opening screen is a zinc bench with four paints floating in a tray. Drops, a rake and a fine comb build the pattern one step at a time, then a sheet is laid on it and lifted away. That sheet becomes --sheet for the whole page: the half-leather book, envelope linings, gift box, bookmarks, page edges and footer band are all cut from it. Words stay on plain paper. Section grounds are binding materials: paper stock, navy bookcloth, ochre and green morocco. Titles use the seventeenth-century Fell types, with Cabin for body copy and prices. Buttons are gilt-ruled leather labels from a book spine.",
  },
  colors: [
    { name: "墨", nameEn: "Ink", value: "#2a2522", group: "brand", token: "--ink", role: { zh: "素纸上的正文、线框和选中项。", en: "Text, rules and chosen tabs on plain paper." } },
    { name: "素纸", nameEn: "Plain paper", value: "#f2ecde", group: "surface", token: "--paper", role: { zh: "贴签、订单和浅色版块的底。", en: "Labels, the order sheet and light sections." } },
    { name: "茜红皮", nameEn: "Madder leather", value: "#8e2a2e", group: "accent", token: "--madder", role: { zh: "主按钮和页眉中间的品牌皮签。", en: "Primary buttons and the brand label in the header." } },
    { name: "松绿皮", nameEn: "Green morocco", value: "#2d4a3a", group: "surface", token: "--green", role: { zh: "页眉、订单版块和默认的书脊。", en: "Header, order section and the default book spine." } },
    { name: "藏青书布", nameEn: "Navy bookcloth", value: "#2c3f66", group: "surface", token: "--navy", role: { zh: "装书版块的底，配米白字。", en: "The bindery section, with ivory text." } },
    { name: "赭黄", nameEn: "Ochre", value: "#d6ae68", group: "surface", token: "--ochre", role: { zh: "纸品货架的墙面，配墨字。", en: "The wall behind the shelf, with ink text." } },
    { name: "天光灰", nameEn: "Daylight grey", value: "#d8ddd6", group: "surface", token: "--daylight", role: { zh: "晾纸版块的底，衬出纸的颜色。", en: "The drying line, quiet enough for the sheets to stand out." } },
    { name: "烫金", nameEn: "Gilt", value: "#dcb765", group: "accent", token: "--gilt", role: { zh: "皮面上的细线，不用在素纸上。", en: "Fine rules on leather, never on plain paper." } },
  ],
  fonts: [
    {
      family: "IM Fell Double Pica", substitute: "Noto Serif SC, Georgia, serif", weights: [400], sizes: [20, 22, 24, 34, 50],
      lineHeight: { display: 1, heading: 1.08, body: 1.2 }, tracking: { display: "0", label: "0" },
      role: { zh: "标题、书名、贴签和按钮，不排价格。", en: "Titles, book labels and buttons. Not used for prices." }, token: "--font-name",
    },
    {
      family: "Noto Serif SC", substitute: "Songti SC, SimSun, serif", weights: [700], sizes: [20, 22, 24, 34, 50],
      lineHeight: { display: 1.05, heading: 1.1, body: 1.3 }, tracking: { display: "0", label: "0" },
      role: { zh: "中文标题、书名和按钮。", en: "Chinese titles, book labels and buttons." }, token: "--font-cjk",
    },
    {
      family: "Cabin", substitute: "Gill Sans, PingFang SC, Microsoft YaHei, sans-serif", weights: [400, 700], sizes: [14, 15, 16, 18, 32],
      lineHeight: { display: 1, heading: 1.25, body: 1.5 }, tracking: { display: "0", label: "0" },
      role: { zh: "正文、标签、数量和价格。", en: "Body copy, labels, quantities and prices." }, token: "--font-text",
    },
  ],
  typeScale: [
    { role: "display", font: "IM Fell Double Pica", weight: 400, size: 50, lineHeight: 1.08, token: "--text-display" },
    { role: "heading", font: "IM Fell Double Pica", weight: 400, size: 34, lineHeight: 1.05, token: "--text-heading" },
    { role: "subheading", font: "IM Fell Double Pica", weight: 400, size: 24, lineHeight: 1.2, token: "--text-subheading" },
    { role: "price", font: "Cabin", weight: 700, size: 32, lineHeight: 1, token: "--text-price" },
    { role: "body", font: "Cabin", weight: 400, size: 16, lineHeight: 1.5, token: "--text-body" },
    { role: "label", font: "Cabin", weight: 700, size: 16, lineHeight: 1.4, token: "--text-label" },
  ],
  spacing: { base: 4, density: "comfortable", scale: [4, 8, 12, 16, 24, 32, 40, 52, 64], maxWidth: 1440, sectionGap: 0, cardPadding: 24, elementGap: 16 },
  radii: [
    { element: "buttons", value: "2px" }, { element: "cards", value: "2px" }, { element: "inputs", value: "0" },
  ],
  surfaces: [
    { level: 0, name: "Binding ground", value: "#f2ecde", purpose: "Full-width section ground: paper, navy bookcloth, ochre or green morocco." },
    { level: 1, name: "Marbled sheet", value: "#8e2a2e", purpose: "Covers, linings and parcels. Always the shared --sheet image, never text ground." },
    { level: 2, name: "Label", value: "#f2ecde", purpose: "Plain paper pasted over the marbling to carry words." },
    { level: 3, name: "Leather", value: "#2d4a3a", purpose: "Header, spines, corners and buttons." },
  ],
  elevation: [
    { name: "Pasted", value: "0 1px 3px rgb(20 10 4 / .7)" },
    { name: "Leather label", value: "0 2px 3px rgb(30 12 6 / .5)" },
    { name: "Sheet on a table", value: "0 12px 20px -10px rgb(42 30 16 / .7)" },
  ],
  components: [
    {
      name: "Bath", role: { zh: "首屏的制作台", en: "Making the sheet" },
      construction: { zh: "木盘里漂着颜料，下方五罐颜料各带一把刷子，旁边是梳子，锥子搭在盘沿上。选花样时按步骤演示：滴色、往下耙、错开往上耙、细梳。也可以自己动手。铺纸后从右下角揭起，纸落到右边的纸堆上。", en: "Paint floats in a wooden tray. Below it stand five jars with brushes and a comb, and a stylus leans on the rim. Choosing a pattern plays its steps: drops, a rake down, a rake back up, a fine comb. The visitor can also work the paint by hand. A sheet is laid, peeled from its lower right corner and put on the pile." },
      sizes: "height: clamp(640px, 100vh - 68px, 896px)", states: "making, ready, printing, bare",
    },
    {
      name: "Spine label button", role: { zh: "主操作", en: "Main actions" },
      construction: { zh: "茜红皮面，上下各一道 1px 烫金线，字用浅金色。悬停时皮色变亮，按下时下沉 1px。", en: "Madder leather with a 1px gilt rule at top and bottom and pale gold lettering. The leather lightens on hover and the label sinks 1px on press." },
      sizes: "min-height: 52px; padding: 8px 32px", states: "rest, hover, pressed, disabled, focus-visible",
    },
    {
      name: "Bound book", role: { zh: "展示和配置一本书", en: "Showing and configuring a book" },
      construction: { zh: "立体的书：封面、书口和封底。皮脊占宽度的 27%，两角斜切，皮边压一道金线，中间贴素纸书名签。封面绕书脊翻开，露出两页同样的环衬和藏书票。", en: "A solid book with cover, page edges and back board. The leather spine takes 27% of the width, corners are cut across, a gilt line follows the leather and a paper label carries the title. The cover turns on its spine to show matching endpapers and a bookplate." },
      sizes: "width: clamp(152px, 25vw, 336px); aspect-ratio: 1 / 1.36", states: "closed, open; paper, quarter or half leather; plain, marbled or gilt edges",
    },
    {
      name: "Step comb", role: { zh: "拖动查看过程", en: "Winding through a process" },
      construction: { zh: "滑块是一小截带钢针的梳子，轨道是梳过的颜料条，下面按步骤写名称，点名称跳到那一步做完的样子。", en: "The handle is a short comb with steel pins and the track is a strip of combed paint. Step names sit below and jump to the end of that step." },
      sizes: "height: 44px", states: "dragging, step reached, focus-visible",
    },
    {
      name: "Drying line", role: { zh: "历史和切换", en: "History and switching" },
      construction: { zh: "一根微微下垂的绳子，每张纸用两只木夹夹住，略微歪斜，悬停时摆正。正在用的一张标签反色，其余可以换用或存成图片。最多六张，旧的先取下。", en: "Sheets hang from a slightly sagging string by two pegs each, a little crooked, and straighten on hover. The one in use has a reversed tag. The others can be used instead or saved. Six fit, and the oldest comes down first." },
      sizes: "width: 200px per sheet", states: "rest, hover, in use, focus-visible",
    },
  ],
  imagery: { zh: "纹样由颜料的真实变形算出来：滴色保持面积，梳齿只推弯不切断。周围的木盘、陶罐、皮革和纸都有材质，不用摄影图片。", en: "Patterns are computed from how floating paint moves: drops keep their area, and teeth bend colours without cutting them. Tray, jars, leather and paper have material detail. No photography is used." },
  layout: { zh: "宽屏首屏水盘在左，素纸单压在右边的白纸堆上。下面的版块多为左图右文，货架和晾纸绳横向铺开。窄屏改成单栏，水盘在前，货架和晾纸绳可以横向滑动。", en: "On wide screens the bath sits left and a paper slip lies on the stack of blank sheets at the right. Most sections below pair an object at the left with its controls at the right, while the shelf and drying line run across. On narrow screens everything becomes one column with the bath first, and the shelf and line scroll sideways." },
  dos: (marbledPaper.doList).map((zh, i) => ({ zh, en: marbledPaper.doListEn![i] })),
  donts: (marbledPaper.dontList).map((zh, i) => ({ zh, en: marbledPaper.dontListEn![i] })),
  promptGuide: {
    quickColors: { ink: "#2a2522", paper: "#f2ecde", madder: "#8e2a2e", green: "#2d4a3a", navy: "#2c3f66", ochre: "#d6ae68", daylight: "#d8ddd6", gilt: "#dcb765" },
    prompts: marbledPaper.examplePrompts!.map(({ prompt, promptEn }) => ({ zh: prompt, en: promptEn! })),
  },
  similar: [
    { name: "Marble Luxury", slug: "marble-luxury", why: { zh: "名字相近，做法无关。大理石奢华用石材和金线铺背景，这里是水面上的颜料印到纸上，只包住物件。", en: "The names are close but the subject is not. Marble Luxury lays stone and gold lines behind content; this is floating paint printed on paper, and it only covers objects." } },
    { name: "Dark Academia", slug: "dark-academia", why: { zh: "都有旧书和皮革。暗黑学院风整体偏暗、重氛围，这里底色明亮，颜色来自颜料。", en: "Both love old books and leather. Dark Academia is dim and atmospheric; here the grounds are bright and the colour comes from paint." } },
    { name: "Ink Wash", slug: "ink-wash", why: { zh: "都靠水和颜料。水墨留白多、边缘渗开，纹纸花样密、边缘清楚。", en: "Both depend on water and pigment. Ink Wash leaves space and lets edges bleed; marbling is dense with clean edges." } },
  ],
  customSections: [
    {
      title: { zh: "怎样算出一张纹纸", en: "Computing a marbled sheet" },
      body: { zh: "每块颜料存成一条闭合边线。新滴一滴半径 r 的颜料时，距圆心 d 的点沿径向移到 √(d² + r²)，面积不变。一排梳齿走过时，点沿梳子方向移动，距离齿越远移动越少，每隔固定距离减半。这两种变换一一对应，边线不会断也不会交叉。被拉长的线段要回到变换前的曲线上取中点补上，否则齿尖会变成锯齿。动画的每一帧都从这一步开始前的状态重新算，误差才不会累积。", en: "Store each blob of paint as one closed outline. A new drop of radius r moves a point at distance d from its centre out to √(d² + r²), which preserves area. A row of teeth moves points along its path, halving the shift with every fixed step away from a tooth. Both maps are one-to-one, so outlines never break or cross. When a segment stretches, take its midpoint from the curve before the map, or the points turn jagged. Compute every animation frame from the state at the start of that step so that errors do not add up." },
    },
    {
      title: { zh: "动效和减少动态效果", en: "Motion and reduced motion" },
      body: { zh: "滴色、梳、铺纸、揭纸各对应一次操作，做完就停。水面只有很轻的起伏。水盘滚出画面时，没做完的步骤直接出结果。用户选择减少动态效果时，花样、印纸和提交都立即显示结果。没有 WebGL 时水盘变成平面的，操作照常。", en: "Dropping, combing, laying and lifting each answer one action and then stop, and the water itself barely moves. If the bath scrolls out of view, unfinished work completes at once. With reduced motion, patterns, prints and the order show their result immediately. Without WebGL the tray is drawn flat and everything still works." },
    },
  ],
  completeness: "full",
};

import { wovenLabel } from "@/lib/styles/woven-label";
import type { DesignSpec } from "../types";

export const wovenLabelSpec: DesignSpec = {
  slug: "woven-label",
  name: "织唛",
  nameEn: "Woven Label",
  sourceUrl: "https://yophon.github.io/1001-pages/pages/woven/",
  cover: "/styles/woven-label.svg",
  theme: "light",
  northStar: { zh: "翻开领口，看到一枚织得很认真的标。", en: "Turn back a collar and find a label someone took care over." },
  summary: {
    zh: "织唛把衣服里的几种标当作界面。首屏是牛仔布，上面缝一枚大织标，名字由纱线织出来，边缘带着一格一格的台阶。往下每个版块换一块染色布：本白、酒红、墨绿、芥黄。表单写在牛皮纸吊牌上，成分和洗涤写在白缎洗标上，选项做成布样和尺码标。字用厚重衬线体，数据用等宽体，正文用普通无衬线体。缝线只表示固定或选中，按钮就是一枚缝住两头的黑标。",
    en: "Woven Label turns the labels inside a garment into an interface. The opening screen is denim with one large label sewn on, its name drawn by yarns with edges that step from thread to thread. Each section below is another dyed cloth: ivory, claret, bottle green, mustard. Forms sit on a kraft hang tag, fibre and care details on white satin, and choices become swatches and size tabs. Lettering is a heavy serif, data is monospaced and body copy is a plain sans. Stitching means held down or selected, so a button is a black label sewn at both ends.",
  },
  colors: [
    { name: "墨黑", nameEn: "Ink", value: "#1d1b18", group: "brand", token: "--ink", role: { zh: "正文、标带、按钮、页眉和页脚。", en: "Text, label tape, buttons, header and footer." } },
    { name: "本白棉布", nameEn: "Ivory cotton", value: "#ece5d6", group: "surface", token: "--ivory", role: { zh: "页面底色和浅色版块。", en: "Page ground and light sections." } },
    { name: "牛仔蓝", nameEn: "Denim", value: "#26365a", group: "surface", token: "--denim", role: { zh: "只用于首屏，托住主标。", en: "The opening screen only, under the main label." } },
    { name: "酒红", nameEn: "Claret", value: "#671f2c", group: "surface", token: "--claret", role: { zh: "深色版块和删除操作。", en: "Dark sections and destructive actions." } },
    { name: "墨绿", nameEn: "Bottle green", value: "#1f3e36", group: "surface", token: "--bottle", role: { zh: "深色版块，与酒红隔开使用。", en: "Dark sections, kept apart from claret." } },
    { name: "芥黄", nameEn: "Mustard", value: "#b98d43", group: "surface", token: "--mustard", role: { zh: "收尾的版块，配黑字。", en: "The closing section, with black text." } },
    { name: "牛皮纸", nameEn: "Kraft", value: "#c9a772", group: "surface", token: "--kraft", role: { zh: "打样单和吊牌，配黑字。", en: "Sample tickets and hang tags, with black text." } },
    { name: "金线", nameEn: "Gold thread", value: "#e0b56c", group: "accent", token: "--thread", role: { zh: "缝线、小字和深底上的链接。", en: "Stitches, small woven lines and links on dark tape." } },
  ],
  fonts: [
    {
      family: "Fraunces", substitute: "Noto Serif SC, Georgia, serif", weights: [900], sizes: [20, 26, 32, 54, 96],
      lineHeight: { display: 1, heading: 1.05, body: 1.15 }, tracking: { display: "0", label: "0" },
      role: { zh: "品牌名、标题和按钮，用低光学尺寸保住粗细。", en: "Names, titles and buttons, at a low optical size so thin strokes survive." }, token: "--font-name",
    },
    {
      family: "Noto Serif SC", substitute: "Songti SC, SimSun, serif", weights: [900], sizes: [20, 26, 54, 96],
      lineHeight: { display: 1.05, heading: 1.1, body: 1.3 }, tracking: { display: "0", label: "0" },
      role: { zh: "中文品牌名和标题。", en: "Chinese names and titles." }, token: "--font-cjk",
    },
    {
      family: "IBM Plex Mono", substitute: "ui-monospace, Consolas, monospace", weights: [500, 600], sizes: [13, 14, 16, 18, 22],
      lineHeight: { display: 1.1, heading: 1.2, body: 1.45 }, tracking: { display: "0.14em", label: "0" },
      role: { zh: "成分、尺码、款号、数量和填写的内容。", en: "Fibre content, sizes, style numbers, quantities and typed entries." }, token: "--font-data",
    },
    {
      family: "Arial", substitute: "Helvetica, PingFang SC, Microsoft YaHei, sans-serif", weights: [400, 700], sizes: [14, 15, 16],
      lineHeight: { display: 1.2, heading: 1.3, body: 1.55 }, tracking: { display: "0", label: "0" },
      role: { zh: "正文、表单标签和说明。", en: "Body copy, form labels and notes." }, token: "--font-text",
    },
  ],
  typeScale: [
    { role: "display", font: "Fraunces", weight: 900, size: 96, lineHeight: 1, token: "--text-display" },
    { role: "heading", font: "Fraunces", weight: 900, size: 54, lineHeight: 1.05, token: "--text-heading" },
    { role: "subheading", font: "Fraunces", weight: 900, size: 26, lineHeight: 1.15, token: "--text-subheading" },
    { role: "data", font: "IBM Plex Mono", weight: 600, size: 18, lineHeight: 1.3, token: "--text-data" },
    { role: "body", font: "Arial", weight: 400, size: 16, lineHeight: 1.55, token: "--text-body" },
    { role: "label", font: "Arial", weight: 700, size: 14, lineHeight: 1.3, token: "--text-label" },
  ],
  spacing: { base: 4, density: "comfortable", scale: [4, 8, 12, 16, 24, 32, 40, 56, 64], maxWidth: 1440, sectionGap: 0, cardPadding: 24, elementGap: 12 },
  radii: [
    { element: "buttons", value: "1px" }, { element: "cards", value: "1px" }, { element: "inputs", value: "0" },
  ],
  surfaces: [
    { level: 0, name: "Cloth", value: "#ece5d6", purpose: "Full-width section ground. One dyed cloth per section." },
    { level: 1, name: "Kraft", value: "#c9a772", purpose: "Tickets and hang tags that carry a form or an item code." },
    { level: 2, name: "Satin", value: "#f3f0ea", purpose: "Care labels with small printed detail." },
    { level: 3, name: "Black tape", value: "#1d1b18", purpose: "Buttons, header, footer and selected choices." },
  ],
  elevation: [
    { name: "Sewn down", value: "0 3px 5px rgb(40 24 6 / .5)" },
    { name: "Pressed", value: "0 1px 2px rgb(40 24 6 / .7)" },
    { name: "Hanging", value: "0 14px 18px -10px rgb(40 24 6 / .7)" },
  ],
  components: [
    {
      name: "Main label", role: { zh: "首屏的品牌名", en: "The name on the opening screen" },
      construction: { zh: "2.5:1 左右的长方形织标，名字用缎纹织，底用斜纹，边上一圈暗框。改动后从上往下一行行重织，新的盖掉旧的。没缝时斜放 3 度，缝好后摆正，再一针针走线。", en: "A woven rectangle of about 2.5:1 with a satin name on a twill ground and a quiet frame. A change reweaves it row by row from the top, covering the old one. It lies 3 degrees off square while loose, then squares up and is sewn stitch by stitch." },
      sizes: "width: min(100%, 860px)", states: "weaving, loose, sewing, sewn",
    },
    {
      name: "Sewn button", role: { zh: "主操作和次操作", en: "Main and secondary actions" },
      construction: { zh: "一条标带，左右各一道 2px 金色虚线，投影短而紧。悬停时布色变浅，按下时下沉 1px。", en: "A strip of tape with a 2px row of gold dashes at each end and a short, tight shadow. The cloth lightens on hover and the strip sinks 1px on press." },
      sizes: "min-height: 44px; padding: 8px 32px", states: "rest, hover, pressed, disabled, focus-visible",
    },
    {
      name: "Sample ticket", role: { zh: "填写和选择", en: "Form for the label" },
      construction: { zh: "牛皮纸吊牌，上面两角斜切，铜鸡眼穿白绳。栏位只有底边一道虚线。线色用小布块，选中的用虚线圈出。", en: "A kraft tag with two cut corners and a brass eyelet on white string. Fields have only a dashed rule beneath. Yarn colours are small cloth chips and the chosen one is outlined in dashes." },
      sizes: "width: 344px", states: "editing, locked while sewn, error",
    },
    {
      name: "Care label", role: { zh: "成分和洗涤说明", en: "Fibre content and care" },
      construction: { zh: "白缎带从版块上缘垂下来。实线隔开名字、成分、符号和文字。成分从多到少，合计不是 100% 时在表单里说明差多少。", en: "White satin hanging from the top edge of the section. Solid rules divide name, fibres, symbols and words. Fibres run from most to least, and the form says how far off the total is when it is not 100%." },
      sizes: "width: 248px; min-height: 432px", states: "complete, incomplete, care warning",
    },
    {
      name: "Swatch and size tab", role: { zh: "单选项", en: "Single choices" },
      construction: { zh: "布样剪出锯齿边，名称在下方，选中后名称反成黑底白字。尺码标是小块黑布，选中后换成白布。", en: "Swatches have pinked edges with the name below, and the chosen name reverses to black. Size tabs are small black tapes that turn white when chosen." },
      sizes: "min-size: 44px", states: "rest, hover, selected, focus-visible",
    },
  ],
  imagery: { zh: "用真实织法渲染的布料、缝线和刺绣臂章，不用模特或服装照片。小图上也要看得出经纬。", en: "Use rendered cloth, stitches and an embroidered patch with real weave structures rather than model or garment photography. Yarns should be visible even in small images." },
  layout: { zh: "宽屏首屏左边是主标，右边挂打样单。下方每个版块铺满一种布，内容两到三栏，洗标和吊牌从版块上缘垂下。窄屏改成单栏，主标在前，打样单在后。", en: "On wide screens the main label sits left and the ticket hangs right. Each section below fills the width with one cloth, holds two or three columns, and lets care labels and tags hang from its top edge. On narrow screens everything becomes one column with the label first." },
  dos: (wovenLabel.doList).map((zh, i) => ({ zh, en: wovenLabel.doListEn![i] })),
  donts: (wovenLabel.dontList).map((zh, i) => ({ zh, en: wovenLabel.dontListEn![i] })),
  promptGuide: {
    quickColors: { ink: "#1d1b18", ivory: "#ece5d6", denim: "#26365a", claret: "#671f2c", bottle: "#1f3e36", mustard: "#b98d43", kraft: "#c9a772", thread: "#e0b56c" },
    prompts: wovenLabel.examplePrompts!.map(({ prompt, promptEn }) => ({ zh: prompt, en: promptEn! })),
  },
  similar: [
    { name: "African Textile", slug: "african-textile", why: { zh: "都从织物出发。非洲织物靠满铺的几何图案，织唛靠一枚标和看得见的纱线。", en: "Both start from cloth. African Textile covers the page in geometric pattern; Woven Label relies on one label and visible yarns." } },
    { name: "Paper Craft", slug: "paper-craft", why: { zh: "都有实物的厚度。纸艺是一层层叠起来的，织唛几乎贴着布面，只有短投影。", en: "Both have physical depth. Paper Craft stacks layers; a label lies almost flat and casts only a short shadow." } },
    { name: "Record Sleeve", slug: "record-sleeve", why: { zh: "都用大面积实色。唱片封套只有两色油墨，织唛每个版块换一种染色布。", en: "Both use large solid colour. A record sleeve has two inks; Woven Label changes dyed cloth with every section." } },
  ],
  customSections: [
    {
      title: { zh: "怎样看起来像织出来的", en: "Making type look woven" },
      body: { zh: "先把字画在一张低分辨率的网格上，一格等于一根经纱和一根纬纱的交点，边缘就会出现台阶。字的部分用纬纱浮在上面的缎纹，底用斜纹，两处的浮线方向不同，光扫过时亮度也不同。笔画至少占三格，低于这个宽度就会断。没有 WebGL 时退回纯色标加缝线，字照常可读。", en: "Draw the lettering on a coarse grid where one cell is the crossing of one warp and one weft, and the edges step by themselves. Use a weft-faced satin for the letters and a twill for the ground. Their floats run in different directions, so each catches light differently. Keep strokes at least three cells wide or they break up. Without WebGL, fall back to a flat label with stitches and leave the name readable." },
    },
    {
      title: { zh: "动效和减少动态效果", en: "Motion and reduced motion" },
      body: { zh: "织、缝、晃动各对应一次操作，结束就停。光只跟随指针移动，指针不动时画面静止。用户选择减少动态效果时，改动立即显示织好或缝好的样子。", en: "Weaving, sewing and swinging each answer one action and then stop. Light follows the pointer and rests when the pointer does. With reduced motion, a change shows the finished label at once." },
    },
  ],
  completeness: "full",
};

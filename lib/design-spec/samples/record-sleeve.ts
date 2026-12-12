import type { DesignSpec } from "../types";

export const recordSleeveSpec: DesignSpec = {
  slug: "record-sleeve",
  name: "黑胶唱片封套",
  nameEn: "Record Sleeve",
  cover: "/styles/record-sleeve.svg",
  theme: "light",
  northStar: {
    zh: "隔着唱片店认出五个粗字母，拿到手里才读到第一曲背后的故事。",
    en: "Recognize five heavy letters across the shop. Pick up the record to read the story behind the first cut.",
  },
  summary: {
    zh: "把一张唱片分成两种阅读距离。远处先看到出血的歌名字形、朱红剪纸和半露的圆盘。走近后，暖纸留白里出现鸟的眼睛和印版十字。封套旁放一张内页，正文不沾网点。沿横线读面号、曲名、时长，再选一曲看录音轶事。翻面同时换圆标和手记。",
    en: "Design a release for two distances. Across the room, cropped letters, a vermilion fan and a half-exposed disc identify it. Up close, a bird’s eye and offset registration marks appear in the gaps. Set an unscreened insert beside the jacket. Read across a rule for side, title and time, then select a cut to reveal its session story. Turning the disc updates both label and notes.",
  },
  colors: [
    {
      name: "炭黑", nameEn: "Charcoal", value: "#161510", group: "brand", token: "--sleeve-ink",
      role: { zh: "主墨。排所有小字、刻沟、绘剪影。", en: "Key plate for all small type, grooves and silhouettes." },
    },
    {
      name: "暖纸", nameEn: "Warm stock", value: "#f6edcf", group: "surface", token: "--sleeve-stock",
      role: { zh: "未印的纸，兼作反白字和剪纸缺口。", en: "Unprinted paper, also visible as cutouts and lettering reversed out of charcoal." },
    },
    {
      name: "朱红", nameEn: "Vermilion", value: "#ff5026", group: "accent", token: "--sleeve-spot",
      role: { zh: "第二版只印扇面、圆标和选签；其上用炭黑字。", en: "Second plate for fan, disc label and active tab. Print charcoal over it." },
    },
  ],
  fonts: [
    {
      family: "Arial", substitute: "Helvetica, system-ui, sans-serif", weights: [400, 700, 900],
      sizes: [16, 20, 28, 60, 96], lineHeight: { display: 1, heading: 1.15, body: 1.5 },
      tracking: { display: "-0.05em", label: "0" }, token: "--font-sans",
      role: { zh: "封套字形单独绘制；内页用粗无衬线重排原名，手记改常规字重。", en: "Draw the jacket title by hand. Repeat it in heavy sans on the insert and use regular weight for notes." },
    },
    {
      family: "Courier New", substitute: "ui-monospace, monospace", weights: [400, 700], sizes: [12, 14, 16],
      lineHeight: { display: 1, heading: 1.25, body: 1.5 }, tracking: { display: "0", label: "0.04em" },
      token: "--font-mono",
      role: { zh: "面号、片号和时长保持等宽，右对齐秒数。", en: "Set sides, catalogue numbers and timings in mono, aligning seconds at the right edge." },
    },
  ],
  typeScale: [
    { role: "display", font: "sans", weight: 900, size: 96, lineHeight: 1, tracking: "-0.05em", token: "--text-display" },
    { role: "heading", font: "sans", weight: 900, size: 28, lineHeight: 1.15, token: "--text-heading" },
    { role: "subheading", font: "sans", weight: 700, size: 20, lineHeight: 1.25, token: "--text-subheading" },
    { role: "body", font: "sans", weight: 400, size: 16, lineHeight: 1.5, token: "--text-body" },
    { role: "data", font: "mono", weight: 700, size: 14, lineHeight: 1.5, token: "--text-data" },
    { role: "label", font: "mono", weight: 700, size: 12, lineHeight: 1.5, tracking: "0.04em", token: "--text-label" },
  ],
  spacing: {
    base: 4, density: "compact", scale: [4, 8, 12, 16, 24, 32, 48],
    maxWidth: 1280, sectionGap: 48, cardPadding: 16, elementGap: 8,
  },
  radii: [
    { element: "cards", value: "0" }, { element: "buttons", value: "0" },
    { element: "inputs", value: "0" }, { element: "disc", value: "50%" },
  ],
  surfaces: [
    { level: 0, name: "Stock", value: "#f6edcf", purpose: "Jacket, page and insert." },
    { level: 1, name: "Spot plate", value: "#ff5026", purpose: "Active side and paper fan." },
    { level: 2, name: "Key plate", value: "#161510", purpose: "Vinyl and reversed slips." },
  ],
  elevation: [
    { name: "Insert", value: "none; 2px charcoal rule" },
    { name: "Jacket", value: "6px 8px 0 rgb(22 21 16 / 22%) at 540px square" },
  ],
  components: [
    {
      name: "Jacket", role: { zh: "识别版本", en: "Identify the pressing" },
      construction: {
        zh: "在 840 × 570 的图版里放 540 方封套和直径 516 的黑胶。上三分之一排五个切边字母，下面用剪影和纸缝拼出飞鸟。",
        en: "Place a 540 square and a 516 diameter disc in an 840 × 570 field. Bleed five letters across the upper third. Cut a bird out of the fan below.",
      },
    },
    {
      name: "Side selector", role: { zh: "切换唱片面", en: "Turn the disc" },
      construction: { zh: "等宽双签，2px 边框。选中签印朱红，文字加下划线。", en: "Pair equal-width tabs in a 2px frame. Fill the pressed tab with vermilion and underline its legend." },
      sizes: "min-height 44px; 14px bold mono", states: "aria-pressed; hover underline; offset focus ring",
    },
    {
      name: "Running order", role: { zh: "选曲查看手记", en: "Choose a cut" },
      construction: { zh: "整行可选，编号和时长夹住曲名。1px 横线分行，当前编号加粗下划线。", en: "Make each row a button with title between index and time. Divide with 1px rules and underline the selected number." },
      states: "Side change selects the first cut. Reselecting the current side retains the cut.",
    },
    {
      name: "Liner insert", role: { zh: "讲录音故事", en: "Tell a session story" },
      construction: { zh: "把曲号和录音条次放在正文上方。正文 16px，行距 1.5，靠左自然换行。", en: "Place cut and take above the text. Set a left-aligned 16px paragraph at 1.5 line height and wrap freely." },
      states: "Announce changed content politely; never move focus into the note.",
    },
    {
      name: "Byline rule", role: { zh: "试排内页署名", en: "Proof a credit" },
      construction: { zh: "可见标签下放纸底输入框，底线 2px，最小高度 44px。焦点圈与墨线间距 2px。", en: "Give a paper field a visible label, 2px baseline and 44px minimum height. Offset its 2px focus ring by 2px." },
      states: "Empty proof explains what to enter; clearing removes local text.",
    },
  ],
  imagery: {
    zh: "用钝剪形状、纸色负空间、局部网点和两道短刮痕表示纸面。只让十字标略微错版。给圆盘画同心刻沟，保留轴孔。",
    en: "Use blunt cuts, paper gaps, local halftone and a few dry scratches. Offset only the register marks. Draw concentric grooves and leave the spindle hole open.",
  },
  layout: {
    zh: "桌面图版约占六成，其余留给内页。窄于 1024px 时图版和内页纵排，曲名可折行，时间保持一行。正文、片号和交互提示均在图外。",
    en: "Give the plate roughly three fifths of the spread. Below 1024px stack it above the insert. Wrap titles but not times. Keep all reading copy, catalogue references and actions outside the drawing.",
  },
  dos: [
    { zh: "让方封套占据主位，露出半张带槽纹的黑胶。", en: "Lead with a square jacket and leave half the grooved disc exposed." },
    { zh: "用炭黑排正文，朱红印扇面和选中签，暖纸留白。", en: "Print copy in charcoal, reserve vermilion for the fan and active tab, and let stock show through." },
    { zh: "把标题当成剪纸，越过裁线后再用正文写全唱片名。", en: "Cut display letters past the trim and repeat the full release name in live type." },
    { zh: "把网点和偏版十字留在图版内。", en: "Confine screen dots and offset register crosses to the illustration." },
    { zh: "以面号、曲序、曲名和等宽时长排出曲表。", en: "Align side, cut, title and tabular time in the running order." },
    { zh: "切面时同步圆标和手记，键盘焦点留在原控件上。", en: "Update the label and notes with the side; leave focus on the control." },
  ],
  donts: [
    { zh: "不用第三种油墨或渐变模拟反光。", en: "Avoid a third ink or gradient glare." },
    { zh: "不要用网点覆盖小字或焦点框。", en: "Never screen small type or focus cues." },
    { zh: "不裁切曲名，不把操作文字烘进图像。", en: "Never clip track names or bake controls into an image." },
    { zh: "没有音源就不摆播放键、进度条或旋转唱片。", en: "Without audio, omit transport, scrubbers and spinning discs." },
    { zh: "不用历史封套、厂牌商标或乐手照片作底稿。", en: "Do not trace historic jackets, label marks or session portraits." },
  ],
  promptGuide: {
    quickColors: { ink: "#161510", stock: "#f6edcf", spot: "#ff5026" },
    prompts: [
      { zh: "为虚构三重奏画一张双色封套。方形图版里用超粗裁边字、朱红剪纸和一枚偏版十字。右栏按 A/B 面列曲目、时长，选曲即显示一条录音手记。手机先看封套再看曲表。不要播放键。", en: "Draw a two-ink jacket for an imaginary trio. Cut heavy letters into the square, add a vermilion paper shape and one offset cross. Beside it, let readers switch sides and reveal a session anecdote for each timed cut. Stack art above the index on phones. No play button." },
      { zh: "按黑胶唱片封套风格排一张内页。上方标曲序，横线上填署名和短评，可切换纸底或朱红底。预览须保留换行，能清空，说明只在当前页面显示。", en: "Set a loose liner insert in Record Sleeve style. Place the cut number over ruled fields for a byline and comment. Offer paper and vermilion proofs with charcoal copy. Keep line breaks, support clearing and say the draft lives on this page only." },
    ],
  },
  similar: [
    { slug: "swiss-poster", name: "Swiss Poster", why: { zh: "字形同样抢眼，封套还要留出可读的内页。", en: "Both magnify type. The sleeve pairs it with a readable insert." } },
    { slug: "risograph", name: "Risograph", why: { zh: "共用网点，封套仅用两版。", en: "Shared halftone, but the sleeve allows just two plates." } },
    { slug: "collage-art", name: "Collage Art", why: { zh: "同样剪纸，封套以留白代替照片拼贴。", en: "Both cut paper. Here negative space replaces photo collage." } },
  ],
  customSections: [
    {
      title: { zh: "印前检查", en: "Proof the separation" },
      body: { zh: "遮住朱红，仍要认出标题、飞鸟和当前曲号。缩至缩略图，扇形要能与唱片轮廓分开。", en: "Mask the spot plate. The letters, bird and current cut should remain distinct. At thumbnail scale the fan must still separate from the vinyl silhouette." },
    },
  ],
  completeness: "full",
};

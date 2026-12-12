import type { DesignSpec } from "../types";

export const cyanotypeAtlasSpec: DesignSpec = {
  slug: "cyanotype-atlas",
  name: "蓝晒图鉴",
  nameEn: "Cyanotype Atlas",
  cover: "/styles/cyanotype-atlas.svg",
  sourceUrl: "https://www.metmuseum.org/art/collection/search/291634",
  theme: "mixed",
  northStar: {
    zh: "让标本挡住光，留下枝端的纸白与枝间的普鲁士蓝。",
    en: "Let the specimen block the light, leaving paper at the tips and Prussian blue between the branches.",
  },
  summary: {
    zh: "蓝晒图鉴把接触印相的明暗关系用于界面。读者先在一整张深蓝纸上看到一株浅色标本，沿主轴追到末梢，再读页边的学名和观察记录。纸色露出得越多，遮光越强；透光薄膜和重叠处的浓淡不同。纸纹停在图像层，细小的命名人、科名和图版号始终清晰。翻到索引时反转纸墨关系，长表、筛选与笔记在纸白上阅读。",
    en: "A contact print reverses the usual relationship between ink and paper. One pale specimen spreads over a blue sheet. Follow its axis to the tips, then read the name and observation in the margin. Opaque tissue leaves the most paper showing; thin membranes and overlapping blades print at different densities. Keep the grain in the image layer so even the authority, family and plate number stay sharp. Reverse the colors for the register, where a light ground makes comparison and note taking easier.",
  },
  colors: [
    {
      name: "普鲁士蓝", nameEn: "Prussian blue", value: "#083e78", group: "brand", token: "--atlas-blue",
      role: { zh: "图版的连续底色，也是纸面的细线与链接。", en: "The continuous exposed field, also used for rules and links on paper." },
    },
    {
      name: "棉纸", nameEn: "Cotton paper", value: "#f3f1de", group: "surface", token: "--atlas-paper",
      role: { zh: "最不透光的主轴、题签文字和索引底色。", en: "Opaque axes, lettering on blue and the uncoated register." },
    },
    {
      name: "深墨", nameEn: "Ink", value: "#082b55", group: "neutral", token: "--atlas-ink",
      role: { zh: "纸面正文、表格和输入值，不在蓝底上使用。", en: "Prose, tables and input values on paper, never on blue." },
    },
    {
      name: "水洗青", nameEn: "Wash", value: "#a5d2e1", group: "accent", token: "--atlas-wash",
      role: { zh: "细脉、蓝底上的次要文字和分隔线。", en: "Fine veins, secondary captions and hairlines on blue." },
    },
    {
      name: "薄膜", nameEn: "Veil", value: "#d6e9e8", group: "surface", token: "--atlas-veil",
      role: { zh: "透光叶缘与索引当前行；当前行另有文字标记。", en: "Translucent margins and the current row, paired with a written marker." },
    },
  ],
  fonts: [
    {
      family: "Georgia", substitute: "Times New Roman, Songti SC, SimSun, serif",
      weights: [400], sizes: [16, 18, 28, 36, 64],
      lineHeight: { display: 1, heading: 1.2, body: 1.6 }, tracking: { display: "-0.02em", label: "0" },
      role: { zh: "拉丁双名用斜体，命名人、科名、中文名与观察记录用正体。", en: "Italicize the binomial; keep the authority, family, Chinese name and observations upright." },
      token: "--font-serif",
    },
    {
      family: "Courier New", substitute: "ui-monospace, Consolas, monospace",
      weights: [400], sizes: [12, 14, 16],
      lineHeight: { display: 1.2, heading: 1.4, body: 1.5 }, tracking: { display: "0", label: "0.1em" },
      role: { zh: "排图版号、翻页键与色值，不排长段落。", en: "Plate numbers, page controls and color values rather than paragraphs." },
      token: "--font-mono",
    },
  ],
  typeScale: [
    { role: "display", font: "serif", size: 64, weight: 400, lineHeight: 1, tracking: "-0.02em", token: "--text-display" },
    { role: "heading", font: "serif", size: 36, weight: 400, lineHeight: 1.2, token: "--text-heading" },
    { role: "subheading", font: "serif", size: 28, weight: 400, lineHeight: 1.2, token: "--text-subheading" },
    { role: "observation", font: "serif", size: 18, weight: 400, lineHeight: 1.6, token: "--text-observation" },
    { role: "body", font: "serif", size: 16, weight: 400, lineHeight: 1.6, token: "--text-body" },
    { role: "control", font: "mono", size: 14, weight: 400, lineHeight: 1.5, token: "--text-control" },
    { role: "label", font: "mono", size: 12, weight: 400, lineHeight: 1.5, tracking: "0.1em", token: "--text-label" },
  ],
  spacing: { base: 4, density: "airy", scale: [4, 8, 12, 16, 20, 24, 32, 48, 64], maxWidth: 1200, sectionGap: 64, cardPadding: 20, elementGap: 12 },
  radii: [
    { element: "cards", value: "0" },
    { element: "buttons", value: "0" },
    { element: "inputs", value: "0" },
    { element: "badges", value: "0" },
  ],
  surfaces: [
    { level: 0, name: "Paper", value: "#f3f1de", purpose: "Register and margins / 索引与页边" },
    { level: 1, name: "Plate", value: "#083e78", purpose: "Negative impression / 标本负像" },
    { level: 2, name: "Veil", value: "#d6e9e8", purpose: "Current entry / 当前条目" },
  ],
  elevation: [{ name: "Sheet", value: "none" }, { name: "Inset label", value: "none" }],
  components: [
    {
      name: "Plate turn",
      role: { zh: "逐张阅读图版。", en: "Leaf through the volume." },
      construction: { zh: "前后键共用 1px 细框、14px 等宽字与 20px 水平内边距。下一张用纸白底，上一张留蓝底。", en: "Pair two square keys with a 1px rule, 14px mono labels and 20px horizontal padding. Reserve paper for next; leave previous blue." },
      sizes: "min-height 44px",
      states: "hover: veil; active: wash; focus-visible: 2px outline, 4px offset; wrap at both ends",
    },
    {
      name: "Contact print",
      role: { zh: "呈现整株轮廓或观察局部。", en: "Inspect the entire specimen or a diagnostic detail." },
      construction: { zh: "600 × 560 坐标内画连贯枝条。粗轴接近不透明，薄叶在 60–90% 之间变化。放大时只裁切标本层，不动题签。", en: "Join the branches in a 600 × 560 field. Keep the axis nearly opaque and vary thin blades from 60–90%. Crop only the print for inspection, never the caption." },
      states: "whole / detail; reset on change of plate",
    },
    {
      name: "Specimen label",
      role: { zh: "将图像与分类资料配对。", en: "Pair an impression with its classification." },
      construction: { zh: "两条细线之间放 64px 斜体双名和 18px 正体命名人。编号靠左，分类靠右，观察记录另起一段。", en: "Between two hairlines, set a 64px italic binomial and an 18px upright authority. Align the number left and group right; start the observation on a fresh line." },
    },
    {
      name: "Register row",
      role: { zh: "对照名称并直接打开图版。", en: "Compare names and open a plate directly." },
      construction: { zh: "按图版号排序，以 1px 横线分隔。学名作为下划线链接，右侧留出科名，窄屏把科名移至下一行。", en: "Order by plate number with 1px separators. Underline the linked species. Place the family to its right or on a second line when narrow." },
      states: "current: veil and marker; no match: reset filters",
    },
    {
      name: "Index lookup",
      role: { zh: "按学名、俗名或科名检索。", en: "Find a binomial, common name or family." },
      construction: { zh: "纸白输入框外有 1px 深蓝线，字号 16px，左右各留 12px。提供可见标签、结果数和清除操作。", en: "Use paper fill, a 1px blue edge, 16px text and 12px side padding. Include a visible label, result count and clear action." },
      states: "empty / editing / no match; focus-visible: 2px ink outline",
    },
  ],
  imagery: {
    zh: "以接触印相为原理独立绘制，不描摹馆藏。先画附着点和主轴，再加不等长的侧枝。让透光的末梢与厚实的交叠处形成明暗差异。纸张纤维带来轻微边缘散射，局部涂布浓度有变化，不能用发光替代。",
    en: "Draw a new contact study rather than tracing a collection image. Start at the attachment and axis, then vary the lateral lengths. Translucent tips contrast with denser crossings. Slight edge diffusion suggests fibers; vary the coating locally without luminous effects.",
  },
  layout: {
    zh: "版心最宽 1200px，宽屏左侧约 58% 放图，右侧题签与翻页键对齐。窄屏先图后文，长学名可换行，整株模式不裁边。索引和笔记落在纸白下半页。",
    en: "Cap the sheet at 1200px. Give the print about 58% on the left and align the caption with paging on the right. On narrow screens stack print before label, wrap long names and keep the entire specimen visible in whole view. Set the register and notes on paper below.",
  },
  dos: [
    { zh: "在枝间保留可见的蓝色通道。", en: "Leave legible blue channels between branches." },
    { zh: "用遮光程度而非彩色描边区分组织。", en: "Distinguish tissue by opacity rather than colored outlines." },
    { zh: "把图版、题签与记录绑定到同一编号。", en: "Bind plate, caption and record to one number." },
    { zh: "标题旁给出一条图中可见的观察线索。", en: "Describe one visible feature beside the name." },
    { zh: "切换图版时保留焦点并播报名称。", en: "Retain paging focus and announce the new species." },
    { zh: "注明原创数字习作与参考来源。", en: "Identify original digital studies and cite the reference." },
  ],
  donts: [
    { zh: "不要把负像处理成工程蓝图。", en: "Do not turn a photogram into a drafting grid." },
    { zh: "不以装饰色团填补空白。", en: "Do not fill the negative space with shapeless decoration." },
    { zh: "不让纹理干扰小字号。", en: "Never run grain over small captions." },
    { zh: "不使用投影和胶囊标签。", en: "Avoid drop shadows and capsule labels." },
    { zh: "不自动翻页或强迫观看过渡动画。", en: "No automatic paging or mandatory motion." },
    { zh: "不把模拟印相当作历史原件。", en: "Never present a digital study as a historic original." },
  ],
  promptGuide: {
    quickColors: { blue: "#083e78", paper: "#f3f1de", ink: "#082b55", wash: "#a5d2e1", veil: "#d6e9e8" },
    prompts: [
      { zh: "在深蓝纸上绘制角叉菜与泡叶藻的原创负像，标明学名和科名。提供整株与细节切换，翻页后回到整株。窄屏保留标签和翻页焦点。", en: "Draw original negatives of Irish moss and bladderwrack on blue paper. Label species and family. Switch between detail and whole views, restoring the whole on each turn. Preserve captions and paging focus at narrow widths." },
      { zh: "制作按名称检索的蕨类图册，白纸索引与蓝底图版共用编号。空结果时显示清除操作，按标本保存本页观察记录。", en: "Make a searchable fern atlas. Share plate numbers between the paper register and blue impressions. Offer a reset for empty results and keep separate session notes for each specimen." },
    ],
  },
  similar: [
    { name: "Blueprint", slug: "blueprint", why: { zh: "同为蓝底浅色，图鉴靠遮光轮廓而非尺寸线。", en: "Both reverse pale on blue; the atlas uses blocked light rather than dimension lines." } },
    { name: "Victorian Botanical", slug: "victorian-botanical", why: { zh: "共享植物学命名，蓝晒只保留单色接触印相。", en: "Both use botanical nomenclature; this folio limits the image to one contact exposure." } },
    { name: "Editorial", slug: "editorial", why: { zh: "都讲究版心与题签，图鉴以单株标本为阅读起点。", en: "Both organize margins and captions, but here the reader begins with one specimen." } },
  ],
  customSections: [
    {
      title: { zh: "参考与边界", en: "Process reference" },
      body: { zh: "安娜·阿特金斯的《Porphyra laciniata》（约 1853 年，大都会艺术博物馆）提供蓝晒摄影技法参照。示例为原创数字图版，不是馆藏扫描件，也不按实物比例绘制。", en: "Anna Atkins’s Porphyra laciniata (ca. 1853, The Metropolitan Museum of Art) is a reference for the photographic process. The illustrations are original digital plates, not scans or life-size records." },
    },
  ],
  completeness: "full",
};

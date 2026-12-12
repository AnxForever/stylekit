import type { DesignSpec } from "../types";

export const witchcoreSpec: DesignSpec = {
  slug: "witchcore",
  name: "巫术核心",
  nameEn: "Witchcore",
  cover: "/styles/witchcore.svg",
  theme: "dark",
  northStar: {
    zh: "一本虚构的夜间历书，月盘下停着一只金线绣出的蚕蛾。",
    en: "An imaginary night almanac, with a silk moth stitched in gold beneath the moon.",
  },
  summary: {
    zh: "二十八个夜晚共用一只铜刻月盘。月面的明暗、盘缘指针、夜次与手记跟随同一次选择。用午夜紫托住浅金线稿，奶白衬线大字与斜体搭配，细星图只在盘外露出。月相与牌面用于叙事和写作，不作观测与预测。",
    en: "Twenty-eight nights share one engraved dial. The illuminated face, pointer, night number and field notes follow one selection. Midnight violet supports fine brass lines, ivory serif type and an italic second line. Keep the constellations in the margins. The moon and engravings are prompts for writing, not observations or predictions.",
  },
  colors: [
    {
      name: "深紫",
      nameEn: "Deep Violet",
      value: "#4a1942",
      group: "surface",
      role: {
        zh: "月盘背后的暗紫晕染。",
        en: "A wash of dusk behind the dial.",
      },
      token: "--color-deep-violet",
    },
    {
      name: "午夜",
      nameEn: "Midnight",
      value: "#0d0b14",
      group: "surface",
      role: {
        zh: "手记与正文下的紫调近黑色。",
        en: "Violet near-black beneath notes and prose.",
      },
      token: "--color-midnight",
    },
    {
      name: "金",
      nameEn: "Gold",
      value: "#c9a74e",
      group: "accent",
      role: {
        zh: "盘缘、铜版刻线与分隔线。",
        en: "Dial rim, engraved strokes and section rules.",
      },
      token: "--color-gold",
    },
    {
      name: "紫水晶",
      nameEn: "Amethyst",
      value: "#7b68ae",
      group: "accent",
      role: {
        zh: "月面阴影和悬停底色，不用于小字。",
        en: "Lunar shadow and hover tint, not small print.",
      },
      token: "--color-amethyst",
    },
    {
      name: "苔绿",
      nameEn: "Herb Green",
      value: "#3d8b6e",
      group: "accent",
      role: {
        zh: "草药与「生长」的语义，出现频率较低。",
        en: "Herbs and growth semantics, used less often.",
      },
      token: "--color-herb-green",
    },
    {
      name: "亮绿",
      nameEn: "Sprout",
      value: "#6bc15e",
      group: "accent",
      role: {
        zh: "最亮的一支，只在草药细节与「新增」标记上出现。",
        en: "The brightest tone, only on herb detail and new marks.",
      },
      token: "--color-sprout",
    },
  ],
  fonts: [
    {
      family: "Cormorant Garamond",
      substitute: "'EB Garamond', Georgia, 'Songti SC', serif",
      weights: [400, 600],
      sizes: [12, 18, 20, 24, 36, 96],
      lineHeight: { display: 0.97, heading: 1.3, body: 1.625 },
      tracking: { display: "-0.04em", label: "0.18em" },
      role: {
        zh: "英文月相首行正体、次行浅金斜体。中文用宋体整词排一行。只对短章标加宽字距。",
        en: "Set the English phase upright over a pale gold italic noun. Keep the Chinese phase together in Song type. Space out only short chapter labels.",
      },
      token: "--font-serif",
    },
  ],
  typeScale: [
    { role: "display", weight: 400, size: 96, lineHeight: 0.97, tracking: "-0.04em", token: "--text-display" },
    { role: "heading", weight: 400, size: 36, lineHeight: 1.25, token: "--text-heading" },
    { role: "subheading", weight: 400, size: 24, lineHeight: 1.35, token: "--text-subheading" },
    { role: "body-lg", weight: 400, size: 20, lineHeight: 1.625, token: "--text-body-lg" },
    { role: "body", weight: 400, size: 18, lineHeight: 1.625, token: "--text-body" },
    { role: "label", weight: 600, size: 12, lineHeight: 1.5, tracking: "0.18em", token: "--text-label" },
  ],
  spacing: {
    base: 8,
    density: "comfortable",
    scale: [8, 16, 24, 32, 40, 56, 80],
    maxWidth: 1072,
    sectionGap: 56,
    cardPadding: 16,
    elementGap: 24,
  },
  radii: [
    { element: "engravings", value: "0px" },
    { element: "buttons", value: "0px" },
    { element: "moons", value: "50%" },
  ],
  surfaces: [
    { level: 0, name: "Midnight", value: "#0d0b14", purpose: "纸面" },
    { level: 1, name: "Violet wash", value: "#4a1942", purpose: "盘后晕染" },
    { level: 2, name: "Selected night", value: "rgba(201,167,78,0.15)", purpose: "夜次选择" },
  ],
  elevation: [
    { name: "Engraving", value: "1px solid rgba(201,167,78,0.4)" },
    { name: "Keyboard focus", value: "2px solid #ffe0a6" },
  ],
  components: [
    {
      name: "Moth dial",
      role: { zh: "月盘", en: "Lunar plate" },
      construction: {
        zh: "500 单位方形画布，月面半径 100，双外圈半径 207 与 214。两条椭圆轨道交叉，盘缘等分 28 份，从顶端顺时针计夜。金色长菱形标明所选夜，蚕蛾展开双翼停在盘底。",
        en: "On a 500-unit square set a moon of radius 100 inside rings of radii 207 and 214. Cross two elliptical orbits. Divide the rim into 28 steps clockwise from noon. Point a long gold lozenge at the selected night and spread a silk moth across the foot.",
      },
    },
    {
      name: "Phase cut",
      role: { zh: "明暗分界", en: "Illuminated edge" },
      construction: {
        zh: "第 1、8、15、22 夜依次为新月、上弦、满月、下弦。用半圆和半椭圆拼合亮面，盈时右亮，亏时左亮。用暗红细点与大块淡斑叠印月海。",
        en: "Place dark, first quarter, full and last quarter on nights 1, 8, 15 and 22. Combine a semicircle with a half ellipse, lit on the right while waxing and left while waning. Overprint muted rose stipple and broad pale patches.",
      },
    },
    {
      name: "Night register",
      role: { zh: "夜次选择", en: "Night selection" },
      construction: {
        zh: "月相小图直径 24 至 28px，下方标两位夜次。每行 14 夜，窄屏 7 夜。选择态同时改变上下边线、底色与数字字重；前后按钮在首尾循环。",
        en: "Set a two-digit night below each 24–28px moon. Fit fourteen per row, seven on narrow screens. Mark selection with paired rules, tint and heavier digits. Previous and Next wrap across the ends.",
      },
    },
    {
      name: "Arcana plate",
      role: { zh: "写作引子", en: "Writing prompt" },
      construction: {
        zh: "180:250 竖版双拱框，底部署罗马数字。一次显示一幅月亮、星星或高塔线刻，旁边用 20 至 24px 斜体排一个开放问题。",
        en: "Draw twin arches in a 180:250 plate above a Roman numeral. Show one engraving at a time: Moon, Star or Tower. Pair it with one open question in 20–24px italic type.",
      },
    },
    {
      name: "Field notes",
      role: { zh: "分夜手记", en: "Per-night writing space" },
      construction: {
        zh: "每 32px 排一条浅紫横线，文字不小于 18px。记录与夜次绑定，有内容的夜次加浅绿菱形及读屏提示。明确刷新后清空。",
        en: "Rule the page in lavender every 32px and set entries at 18px or larger. Key notes by night. Pair a pale green diamond with an accessible label for written nights. State that reloading clears entries.",
      },
    },
  ],
  imagery: {
    zh: "月海用点刻，蛾翼用金线描出眼斑和细脉。星座只在盘边形成不规则折线，留出完整的阅读区。",
    en: "Stipple the lunar seas. Trace eyespots and veins in brass across the moth. Keep irregular constellation lines at the edge of the disc and leave the reading area clear.",
  },
  layout: {
    zh: "上限 1072px。左盘右文，下接通栏夜次表，再放版画和手记。窄屏顺序为月盘、相名与翻夜键、夜次表、版画、手记。缩略图仅保留盘、相名和五枚小月。",
    en: "Within 1072px pair a left dial with a right reading, then a full-width register above engraving and notes. On mobile stack dial, phase and navigation, register, plate and notes. Reduce the miniature to the dial, phase heading and five moons.",
  },
  dos: [
    { zh: "标明虚构周期", en: "Name the cycle as fictional" },
    { zh: "同步盘针、相名与所选夜", en: "Synchronize pointer, phase and selected night" },
    { zh: "让浅色字落在暗底", en: "Set light type on calm dark ground" },
    { zh: "用细刻线而非重阴影", en: "Separate with engraved hairlines rather than shadows" },
    { zh: "让每夜都有独立手记", en: "Give each night its own entry" },
    { zh: "焦点和选择态分开表达", en: "Distinguish keyboard focus from selection" },
  ],
  donts: [
    { zh: "不宣称真实月相或天文精度", en: "No claims of actual lunar dates or astronomical precision" },
    { zh: "不以占卜结果代替提问", en: "No fortunes in place of questions" },
    { zh: "不要闪烁星点", en: "No flashing stars" },
    { zh: "不要让盘线穿过正文", en: "Keep orbital lines out of prose" },
    { zh: "不要铺满等大牌面", en: "Avoid arrays of identical cards" },
    { zh: "不以颜色作为唯一提示", en: "Never encode status in hue alone" },
  ],
  promptGuide: {
    quickColors: { text: "#f5e7cf", background: "#0d0b14", violet: "#4a1942", amethyst: "#7b68ae", brass: "#d4af69", gold: "#c9a74e" },
    prompts: [
      {
        zh: "排一页虚构夜历。左侧铜刻月盘下方画蚕蛾，右侧排第 11 夜与盈凸月。用二十八个可选的小月相控制盘针和手记，窄屏每行七个。月亮、星星、高塔三幅版画每次选一幅作提问。不要显示真实日期或星象预测。",
        en: "Typeset an imaginary night almanac. Engrave a silk moth under the left dial; put Night 11 and Waxing Gibbous at right. Bind 28 selectable moons to pointer and notes, seven across on mobile. Choose one engraved prompt from Moon, Star and Tower. Omit real dates and predictions.",
      },
    ],
  },
  similar: [
    { name: "Magic Circle", why: { zh: "同为神秘学，但魔法阵是几何阵法，巫术核心是塔罗与草药", en: "Both occult, though magic circle is geometric sigil while witchcore is tarot and herb" } },
    { name: "Dark Academia", why: { zh: "同为暗色古典，但暗黑学院无超自然元素", en: "Both dark and classical, though dark academia carries nothing supernatural" } },
  ],
  completeness: "full",
};

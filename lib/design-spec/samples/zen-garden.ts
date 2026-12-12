import type { DesignSpec } from "../types";

export const zenGardenSpec: DesignSpec = {
  slug: "zen-garden",
  name: "枯山水",
  nameEn: "Zen Garden",
  cover: "/styles/zen-garden.svg",
  theme: "light",
  northStar: {
    zh: "白砂、苔石、耙纹：留白不是空的，是被梳理过的。",
    en: "Raked sand, moss and stone — the emptiness is not empty, it has been combed.",
  },
  summary: {
    zh: "把六块石分为远处一块、中景三块、近处两块。白砂（#f5f3ee）贯通三组，最高的立石稍偏中线；石脚才见苔绿。切换耙纹时保持石位、视角、题字不变，观者才能看出一道弧线怎样改变远近感。",
    en: "Place six stones in unequal groups: one far away, three in the middle, two close by. Carry sand (#f5f3ee) through the gaps. Stand the tallest stone just off axis and keep moss at its foot. Change the rake marks without moving the stones, title or viewpoint so the eye can compare distances.",
  },
  colors: [
    {
      name: "石",
      nameEn: "Stone",
      value: "#4a5548",
      group: "brand",
      role: {
        zh: "文字与石头。带绿的深灰，是庭园里唯一的重量。",
        en: "Text and stone — a green-cast dark grey, the only weight in the garden.",
      },
      token: "--color-stone",
    },
    {
      name: "沙",
      nameEn: "Sand",
      value: "#f5f3ee",
      group: "surface",
      role: {
        zh: "页面底。白砂的颜色，所有内容铺在它上面。",
        en: "The page ground — the color of white sand that everything rests on.",
      },
      token: "--color-sand",
    },
    {
      name: "苔",
      nameEn: "Moss",
      value: "#8a9a7b",
      group: "accent",
      role: {
        zh: "唯一强调色：hover 态、选中与「生长」语义。",
        en: "The single accent on hover, selection and growth semantics.",
      },
      token: "--color-moss",
    },
    {
      name: "砂砾",
      nameEn: "Gravel",
      value: "#c4bba8",
      group: "accent",
      role: {
        zh: "边框与分隔，永远只有 1px 的 30%。",
        en: "Borders and dividers, always 1px at 30%.",
      },
      token: "--color-gravel",
    },
    {
      name: "岩",
      nameEn: "Rock",
      value: "#7a7062",
      group: "neutral",
      role: {
        zh: "次级文字与元数据。",
        en: "Secondary text and metadata.",
      },
      token: "--color-rock",
    },
    {
      name: "沼青",
      nameEn: "Pond Teal",
      value: "#799d91",
      group: "accent",
      role: {
        zh: "冷侧的一笔，用于「水」的暗示，出现频率极低。",
        en: "The cool stroke, hinting at water, used very rarely.",
      },
      token: "--color-pond-teal",
    },
  ],
  fonts: [
    {
      family: "Noto Serif SC",
      substitute: "'Songti SC', Georgia, serif",
      weights: [300, 400],
      sizes: [15, 18, 22, 28, 38, 50],
      lineHeight: { display: 1.2, heading: 1.4, body: 1.9 },
      tracking: { display: "0.04em", label: "0.28em" },
      role: {
        zh: "全站衬线，行高 1.9，字距放到 0.28em。字与字、行与行之间的空隙和内容一样重要。",
        en: "Serif throughout at 1.9 leading with tracking opened to 0.28em — the gaps between letters and lines matter as much as the content.",
      },
      token: "--font-serif",
    },
  ],
  typeScale: [
    { role: "display", weight: 300, size: 50, lineHeight: 1.2, tracking: "0.04em", token: "--text-display" },
    { role: "heading", weight: 300, size: 38, lineHeight: 1.35, token: "--text-heading" },
    { role: "subheading", weight: 400, size: 28, lineHeight: 1.45, token: "--text-subheading" },
    { role: "body-lg", weight: 400, size: 22, lineHeight: 1.8, token: "--text-body-lg" },
    { role: "body", weight: 300, size: 18, lineHeight: 1.9, token: "--text-body" },
    { role: "label", weight: 400, size: 15, lineHeight: 1.7, tracking: "0.28em", token: "--text-label" },
  ],
  spacing: {
    base: 8,
    density: "airy",
    scale: [8, 16, 24, 32, 48, 64, 96, 160, 240],
    maxWidth: 960,
    sectionGap: 240,
    cardPadding: 40,
    elementGap: 40,
  },
  radii: [
    { element: "cards", value: "0" },
    { element: "buttons", value: "0" },
    { element: "inputs", value: "0" },
  ],
  surfaces: [
    { level: 0, name: "Sand", value: "#f5f3ee", purpose: "页面底" },
    { level: 1, name: "Moss Bed", value: "rgba(138,154,123,0.08)", purpose: "苔区块" },
  ],
  elevation: [{ name: "None", value: "none — the garden is flat" }],
  components: [
    {
      name: "Quiet Button",
      role: { zh: "行动按钮", en: "Action button" },
      construction: {
        zh: "用深石色衬线字，触控高度至少 44px。选中的纹样加实下划线和按下状态，键盘焦点另加外框。静观时仅保留画面与返回键，Esc 退出并还原焦点。",
        en: "Use dark stone serif text and a target at least 44px high. Underline the selected pattern, expose its pressed state and give keyboard focus a separate outline. Quiet view retains the drawing and a return action. Escape closes it and restores focus.",
      },
      sizes: "padding 12px 32px; label 15px",
      states: "Pressed: stone underline; focus: visible outline; hover: light moss wash",
    },
    {
      name: "Stone Card",
      role: { zh: "内容卡与石组", en: "Content cards and stone groupings" },
      construction: {
        zh: "沙色填充（与底同色，靠边框区分）、零圆角、1px 砂砾 30% 描边、内边距 40px，无阴影。hover 时描边升到 55%，其余完全不变。卡片之间可错位 16 到 48px，像石头不按网格摆放。",
        en: "Sand fill (the same as the ground, separated by its border), zero radius, a 1px gravel border at 30%, 40px padding, no shadow. Hover raises the border to 55% and changes nothing else. Cards may offset by 16 to 48px, the way stones ignore a grid.",
      },
    },
    {
      name: "Raked Line",
      role: { zh: "耙纹装饰", en: "The raked line" },
      construction: {
        zh: "俯视砂面，把同组的石脚圈入一套扁椭圆，近石两块之间不要穿线。外圈渐淡。切换平行纹、曲纹时只让线层在 1000ms 内淡入淡出；减弱动态时直接切换。",
        en: "Draw nested flattened contours around each footprint. One loop encloses both near stones; no line divides them. Lighten outer rings. Crossfade only the line layers over 1000ms for straight or flowing furrows. Swap immediately with reduced motion.",
      },
    },
    {
      name: "Moss Cluster",
      role: { zh: "苔与石的点缀", en: "Moss and stone accents" },
      construction: {
        zh: "沿石脚画短而参差的苔带。苔绿迎光、灰绿压底，留几粒碎石标出边缘。不要在标题旁随意散放圆点。",
        en: "Break the base of the stone with a low, uneven band of moss. Catch the light in moss green over a grey-green underside. Mark the edge with a few grains, never dots scattered around a heading.",
      },
    },
    {
      name: "Silence Gap",
      role: { zh: "留白区块", en: "The silence gap" },
      construction: {
        zh: "在远石与主石之间保留连续的白砂，不放题签。宽屏的章节间距可到 240px；窄屏收至 64–96px，先保住画面内的留白。",
        en: "Keep the gravel between the far stone and the main group free of labels. Allow up to 240px between chapters on wide screens and 64–96px on phones. Protect the space inside the drawing first.",
      },
    },
  ],
  imagery: {
    zh: "用斜切的亮面、暗面和细裂隙区分立石与卧石。只能在石脚落苔，避免正圆石头、镜像构图和投影。",
    en: "Distinguish upright and reclining stones with cut planes of light and shade and fine fissures. Keep moss at ground level. Avoid perfect discs, mirrored groups and drop shadows.",
  },
  layout: {
    zh: "宽屏题字直排靠左，右侧庭园占约七成，纹样选择放在画外。说明文字限宽 960px。窄屏题字横排在画上方，整幅画等比缩小，按钮可换行。",
    en: "On wide screens set the title vertically at the left and give the garden about 70% of the width. Keep controls outside the drawing. Limit commentary to 960px. On phones turn the title horizontal above the uncut drawing and let the controls wrap.",
  },
  dos: [
    { zh: "沙白底，苔绿点缀", en: "Sand ground with moss accents" },
    { zh: "边框 1px 且只有 30%", en: "Borders are 1px at 30%" },
    { zh: "远石与主石之间留出白砂", en: "Leave clear gravel between near and distant groups" },
    { zh: "过渡 1000ms，元素不动", en: "Transitions run 1000ms with nothing moving" },
    { zh: "行高 1.9、字距 0.28em", en: "Leading at 1.9 with 0.28em tracking" },
    { zh: "用耙纹做装饰", en: "Ornament comes from raked lines" },
  ],
  donts: [
    { zh: "不要用明亮鲜艳色彩", en: "No bright vivid color" },
    { zh: "不要用厚重边框与粗线条", en: "No heavy borders or thick lines" },
    { zh: "不要用快速动画与弹跳", en: "No fast animation or bounce" },
    { zh: "不要密集排列元素", en: "Never arrange elements densely" },
    { zh: "界面不加投影", en: "No drop shadows on controls or notes" },
    { zh: "同组两石之间不穿线", en: "Never run a furrow through a shared stone bed" },
  ],
  promptGuide: {
    quickColors: {
      text: "#4a5548",
      background: "#f5f3ee",
      moss: "#8a9a7b",
      gravel: "#c4bba8",
      rock: "#7a7062",
      teal: "#799d91",
    },
    prompts: [
      {
        zh: "用沙白 #f5f3ee 作底。三组石错落排开，右上独石，近处双石，主石组略偏右。用灰绿折面和贴地的苔描石，三套扁平砂纹围住石脚。给环纹、平行纹、曲纹各配一个带线样的文字按钮；只切换砂纹，支持静观和键盘返回。",
        en: "Draw three unequal groups on #f5f3ee: one far right, two close together and a main group just off axis. Cut grey-green facets into the stones. Wrap the moss beds in flattened rings. Pair each rake choice with a line sample and text. Change only the grooves and offer a keyboard-dismissible quiet view.",
      },
    ],
  },
  similar: [
    { name: "Wabi-Sabi", why: { zh: "同属日本美学，但侘寂讲不完美与时间，枯山水讲秩序与观想", en: "Both Japanese aesthetics, though wabi-sabi is about imperfection and time while zen garden is about order and contemplation" } },
    { name: "Japanese Fresh", why: { zh: "同样留白，但日系清新的留白更轻，枯山水的留白更重", en: "Both work in emptiness, though Japanese Fresh keeps it light while zen garden carries weight" } },
  ],
  completeness: "full",
};

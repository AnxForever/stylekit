import type { DesignSpec } from "../types";

export const editorialZineSpec: DesignSpec = {
  slug: "editorial-zine",
  name: "瑞士报刊杂志排版",
  nameEn: "Editorial Broadsheet Zine",
  sourceUrl: "https://gitskins.blessc.com/#editorial-zine",
  cover: "/styles/editorial-zine.svg",
  theme: "light",
  northStar: {
    zh: "双细线报刊刊头统领高对比衬线大字与出版索引栏，四色印刷墨条只落在图版顶边。",
    en: "Double-rule broadsheet mastheads anchor serif headlines and colophon ledgers, while four print-ink rules mark plate headers.",
  },
  summary: {
    zh: "Editorial Broadsheet Zine 源自瑞士报刊印刷与开源专论排版，与偏留白极简的时尚编辑风明显不同。浅色模式采用典藏暖宣纸（#F7F3EA）与深墨（#141311），深色模式切换到黑曜石印刷（#131210）与骨白（#F0EBE1）。界面以 2.5px+1px 双细线刊头、卷期号抬头、罗马数字书目按钮（I–IV）、朱红/群青/森绿/赭石四色 3px 专题图版墨条以及 6 行 Colophon 出版索引表为骨架，适配中英文双语阅读节奏。",
    en: "Editorial Broadsheet Zine adapts Swiss broadsheet newspaper and technical monograph conventions, distinct from minimalist fashion editorial styles. Light mode renders on archival paper (#F7F3EA) with ink (#141311); Dark mode transitions to obsidian press (#131210) with bone ivory (#F0EBE1). Key grammar includes double-rule mastheads, Roman-numeral folio tabs (I-IV), 3px print-ink top rules on feature plates, and structured 6-row colophon ledgers.",
  },
  colors: [
    {
      name: "刊印墨黑",
      nameEn: "Editorial Ink",
      value: "#141311",
      group: "brand",
      role: {
        zh: "双细线刊头、衬线大标题、罗马书目按钮填充与主要文本。",
        en: "Double-rule mastheads, serif display headlines, primary folio buttons, and body ink.",
      },
      token: "--ez-ink",
    },
    {
      name: "典藏暖宣纸",
      nameEn: "Archival Paper",
      value: "#f7f3ea",
      group: "surface",
      role: {
        zh: "浅色报刊底色，搭配 #fbf8f1 图版卡片表面。",
        en: "Light broadsheet canvas paired with #fbf8f1 plate card surfaces.",
      },
      token: "--ez-paper",
    },
    {
      name: "朱红印墨",
      nameEn: "Vermilion Stamp",
      value: "#c93b2b",
      group: "accent",
      role: {
        zh: "刊名句点、PLATE I 顶边墨条、罗马序号高亮与焦点轮廓。",
        en: "Nameplate square stop, PLATE I top bar, Roman folio markers, and focus rings.",
      },
      token: "--ez-vermilion",
    },
    {
      name: "群青 / 森绿 / 赭石",
      nameEn: "Cobalt / Forest / Ochre",
      value: "#1f4e79",
      group: "accent",
      role: {
        zh: "PLATE II - IV 顶边 3px 分类墨条（配 #2d6a4f 与 #b07d2b）。",
        en: "3px print-ink top rules for Plates II-IV (alongside #2d6a4f and #b07d2b).",
      },
      token: "--ez-cobalt",
    },
  ],
  fonts: [
    {
      family: "Georgia",
      substitute: "\"Times New Roman\", \"Noto Serif CJK SC\", serif",
      weights: [400, 700],
      sizes: [15, 22, 32, 48, 56],
      lineHeight: { display: 1.05, heading: 1.2, body: 1.5 },
      tracking: { display: "-0.025em", label: "0.02em" },
      role: {
        zh: "刊名署名、斜体导语与专题图版大标题。",
        en: "Broadsheet nameplate, italic deck, and monograph plate headings.",
      },
      token: "--font-serif",
    },
    {
      family: "JetBrains Mono",
      substitute: "ui-monospace, SFMono-Regular, Consolas, monospace",
      weights: [400, 600, 700],
      sizes: [10, 11, 12],
      lineHeight: { display: 1.2, heading: 1.3, body: 1.45 },
      tracking: { display: "0.08em", label: "0.12em" },
      role: {
        zh: "卷期号、PLATE 编号、Colophon 出版索引与技术注脚。",
        en: "Volume datelines, PLATE tags, colophon tables, and technical footnotes.",
      },
      token: "--font-mono",
    },
  ],
  typeScale: [
    { role: "nameplate", font: "serif", weight: 700, size: 52, lineHeight: 1.05, tracking: "-0.025em", token: "--text-nameplate" },
    { role: "plate-title", font: "serif", weight: 700, size: 22, lineHeight: 1.2, token: "--text-plate-title" },
    { role: "deck", font: "serif", weight: 400, size: 16, lineHeight: 1.5, token: "--text-deck" },
    { role: "body", font: "sans", weight: 400, size: 14, lineHeight: 1.6, token: "--text-body" },
    { role: "folio", font: "mono", weight: 700, size: 11, lineHeight: 1.4, tracking: "0.1em", token: "--text-folio" },
  ],
  spacing: {
    base: 4,
    density: "comfortable",
    scale: [4, 8, 12, 16, 20, 24, 32, 48],
    maxWidth: 1120,
    sectionGap: 40,
    cardPadding: 20,
    elementGap: 16,
  },
  radii: [
    { element: "cards", value: "0" },
    { element: "buttons", value: "0" },
    { element: "inputs", value: "0" },
    { element: "badges", value: "0" },
  ],
  surfaces: [
    { level: 0, name: "Archival Paper / Obsidian", value: "#f7f3ea", purpose: "Primary broadsheet paper (Dark: #131210)." },
    { level: 1, name: "Plate Sheet", value: "#fbf8f1", purpose: "Feature plate surface (Dark: #191714)." },
  ],
  elevation: [
    { name: "Hairline Print", value: "none; separated by 1px #d9d1c1 rules and 3px ink top bars" },
  ],
  components: [
    {
      name: "Roman Folio Button",
      role: { zh: "罗马数字书目导航按钮", en: "Roman-numeral folio action" },
      construction: {
        zh: "0px 直角黑底暖纸字，前导斜体衬线罗马序号 I.-IV.，最小高度 44px。",
        en: "0px square ink button with italic serif Roman prefix I.-IV. and 44px min height.",
      },
      states: "default: #141311 fill; hover: #c93b2b vermilion fill; focus-visible: 2px #c93b2b ring",
    },
    {
      name: "Monograph Plate Card",
      role: { zh: "专题图版卡片", en: "Editorial monograph feature plate" },
      construction: {
        zh: "1px 暖棕细框加顶边 3px 印刷墨条，上部 PLATE I 等宽栏，中部衬线标题与正文，底部细线注记。",
        en: "1px warm rule frame with 3px print-ink top rule, PLATE header, serif title, and hairline footnote strip.",
      },
    },
  ],
  imagery: {
    zh: "以极简几何线稿徽记与双细线分割为主，不用高饱和渐变或写真大图淹没排版呼吸感。",
    en: "Rely on minimalist geometric line-art colophon marks and double rules rather than saturated gradients.",
  },
  layout: {
    zh: "桌面采用双细线报头 + 1.5fr/1fr 专论与出版索引分栏 + 2x2 图版网格；窄屏自动单列顺排。",
    en: "Desktop combines a double-rule masthead, 1.5fr/1fr editorial-and-colophon split, and 2x2 plate grid; mobile stacks cleanly.",
  },
  dos: [
    { zh: "使用双细线报头与大写等宽卷期号。", en: "Anchor major sections with double-rule mastheads and uppercase mono datelines." },
    { zh: "仅把四色印刷墨用于 3px 顶边墨条、句点与小序号。", en: "Restrict the four editorial inks to 3px top plate rules, stops, and folio tags." },
    { zh: "保证深色黑曜石模式骨白文字高对比度。", en: "Keep bone ivory text high-contrast on obsidian press dark mode." },
  ],
  donts: [
    { zh: "不要加入圆角、投影或磨砂玻璃效果。", en: "Never add rounded corners, drop shadows, or frosted blur." },
    { zh: "不要用全屏高饱和底色覆盖印刷纸质感。", en: "Do not flood panels with saturated background fills." },
  ],
  promptGuide: {
    quickColors: {
      ink: "#141311",
      paper: "#f7f3ea",
      vermilion: "#c93b2b",
      cobalt: "#1f4e79",
      forest: "#2d6a4f",
      ochre: "#b07d2b",
    },
    prompts: [
      {
        zh: "使用瑞士报刊杂志排版（Editorial Broadsheet Zine）风格设计开源专论页：双细线报刊刊头（VOL. IV · NO. 12）、浅色宣纸(#f7f3ea)与深色黑曜石(#131210)切换、左侧衬线署名配朱红句点、右侧 6 行 Colophon 索引表以及 2x2 3px 墨条图版卡。",
        en: "Create an open-source monograph page in Editorial Broadsheet Zine style with a double-rule masthead, Light Archival (#f7f3ea) / Dark Obsidian (#131210) toggle, serif nameplate with vermilion stop, 6-row colophon ledger, and 2x2 3px ink-ruled plate cards.",
      },
    ],
  },
  similar: [
    { name: "Editorial", slug: "editorial", why: { zh: "同属衬线编辑排版，本风格强调双细线报刊刊头、出版索引表与四色印刷墨条。", en: "Shares serif print roots while adding broadsheet double rules, colophon ledgers, and four print-ink rules." } },
    { name: "E-Ink", slug: "e-ink", why: { zh: "同样使用暖纸与高对比墨色，Zine 版更偏报刊大字与印刷色墨条。", en: "Shares warm paper contrast while introducing serif display type and editorial ink accents." } },
  ],
  completeness: "full",
};

import type { DesignStyle } from "./types";

export const editorialZine: DesignStyle = {
  slug: "editorial-zine",
  name: "瑞士报刊杂志排版",
  nameEn: "Editorial Broadsheet Zine",
  description:
    "区别于留白极简的高定时尚杂志风，专注于独立技术刊物与学术专论的报刊版式：双细线报刊刊头、典藏暖宣纸（#F7F3EA）与黑曜石印刷（#131210）双主题、朱红/群青/森绿/赭石四色图版墨条与罗马数字出版索引。",
  descriptionEn:
    "Distinct from airy fashion minimalism, this open-source monograph & Swiss broadsheet system features double-rule mastheads, Archival Paper (#F7F3EA) and Obsidian Press (#131210) modes, four editorial ink plate rules, and Roman-numeral colophon ledgers.",
  cover: "/styles/editorial-zine.svg",
  styleType: "visual",
  tags: ["high-contrast", "responsive"],
  category: "minimal",
  colors: {
    primary: "#141311",
    secondary: "#F7F3EA",
    accent: ["#C93B2B", "#1F4E79", "#2D6A4F", "#B07D2B"],
  },
  keywords: [
    "报刊排版",
    "杂志专论",
    "双细线刊头",
    "朱红墨印",
    "罗马序号",
    "出版索引",
    "宣纸质感",
    "独立出版",
  ],
  keywordsEn: [
    "broadsheet newspaper",
    "editorial zine",
    "double-rule masthead",
    "vermilion ink",
    "roman folio",
    "colophon ledger",
    "archival paper",
    "technical monograph",
  ],

  philosophy: `Editorial Broadsheet Zine 源自瑞士报刊印刷传统与 GitSkins 技术专论版式，与 StyleKit 现有偏时尚留白的 Editorial 形成清晰区分：

核心原则：
- 双发丝线报刊刊头：采用 2.5px 粗线 + 3px 间隙 + 1px 细线的经典报头结构，统领 VOL. / NO. / EDITION 等等宽出版元数据。
- 四色印刷墨条分类：图版（PLATE I – IV）顶边以 3px 实色墨条区分栏目——朱红（#C93B2B）、群青（#1F4E79）、森绿（#2D6A4F）、赭石（#B07D2B），不作大面积色块填充。
- 衬线大字与出版索引栏：高对比衬线标题（Georgia / Noto Serif）配朱红方形句点与斜体导语，右侧接 6 行细线分隔的 Colophon 出版索引表。
- 双主题与 Web 排版优化：支持浅色典藏新闻纸（#F7F3EA）与深色黑曜石印刷（#131210），优化中英文混排字距、流体字阶（clamp）与窄屏单栏阅读流。`,

  philosophyEn: `Editorial Broadsheet Zine draws from Swiss broadsheet printing and technical monograph typography, standing apart from StyleKit's softer fashion-oriented Editorial style:

Core principles:
- Double-rule masthead: Anchor sections with a 2.5px heavy rule + 3px gap + 1px hairline framing VOL., NO., and EDITION monospace datelines.
- Four print-ink plate accents: Crown feature plates (PLATE I - IV) with 3px editorial ink rules in Vermilion (#C93B2B), Cobalt (#1F4E79), Forest (#2D6A4F), and Ochre (#B07D2B) instead of broad background fills.
- Serif nameplate & colophon ledger: Pair monumental serif headlines with a vermilion square stop, italic deck copy, and a hairline-separated 6-row colophon table.
- Dual-press & web refinements: Support Archival Paper (#F7F3EA) and Obsidian Press (#131210), balanced bilingual CJK/Latin line heights, and responsive single-column reading collapse.`,

  doList: [
    "浅色使用典藏暖纸 bg-[#F7F3EA]、主墨 text-[#141311]、次级灰褐 text-[#59544B] 与边框 border-[#D9D1C1]",
    "深色使用黑曜石印刷 bg-[#131210]、骨白文字 text-[#F0EBE1] 与暖炭线框 border-[#33302B]",
    "页眉与分节使用双细线刊头（上粗下细）并配合 uppercase font-mono 卷期号",
    "大标题使用衬线字体 font-serif，正文可读文本使用 font-sans，索引与脚注使用 font-mono",
    "图版卡片顶部使用 3px 印刷墨条（#C93B2B / #1F4E79 / #2D6A4F / #B07D2B），保持 0px 直角",
    "使用罗马数字（I – IV）作为书目按钮与专题图版序号",
    "保持高对比度可读性与 min-h-11 键盘可访问焦点状态",
  ],

  doListEn: [
    "Use archival warm paper bg-[#F7F3EA], editorial ink text-[#141311], muted sepia text-[#59544B], and border-[#D9D1C1] in light mode",
    "Use obsidian press bg-[#131210], bone ivory text-[#F0EBE1], and warm charcoal border-[#33302B] in dark mode",
    "Construct section headers with double-rule broadsheet bars and uppercase font-mono datelines",
    "Set headlines in font-serif, body prose in font-sans, and colophon/index metadata in font-mono",
    "Accent feature plates with 3px top ink rules (#C93B2B, #1F4E79, #2D6A4F, #B07D2B) and 0px corners",
    "Use Roman numerals (I - IV) for folio tabs and monograph plate indices",
    "Maintain AA+ text contrast, min-h-11 touch targets, and visible keyboard focus outlines",
  ],

  dontList: [
    "禁止使用圆角胶囊（rounded-lg、rounded-xl、rounded-full）",
    "禁止使用霓虹发光、毛玻璃（backdrop-blur）或彩色渐变",
    "禁止使用柔和投影（shadow-md、shadow-lg、shadow-xl）",
    "禁止全篇使用全等宽或全无衬线而丢失报刊衬线主视觉",
    "禁止用低对比浅灰书写出版索引表中的关键数据",
  ],

  dontListEn: [
    "Never use rounded-lg, rounded-xl, or rounded-full pills",
    "Never use neon glows, backdrop-blur, or colorful gradients",
    "Never use soft blurred drop shadows (shadow-md, shadow-lg, shadow-xl)",
    "Never replace the serif broadsheet nameplate and headings with plain sans-serif",
    "Never render colophon ledger values in low-contrast gray",
  ],

  components: {
    button: {
      name: "罗马书目索引按钮",
      nameEn: "Roman Folio Button",
      description: "朱红罗马序号搭配等宽链接文本的印刷索引按钮",
      descriptionEn: "Press-ink button pairing an italic vermilion Roman numeral with crisp monospace label",
      code: `<button className="inline-flex min-h-11 items-center gap-2.5 rounded-none border border-[#141311] bg-[#141311] px-4 py-2.5 font-mono text-xs font-semibold text-[#F7F3EA] transition-colors duration-150 hover:bg-[#C93B2B] hover:border-[#C93B2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B2B] focus-visible:ring-offset-2">
  <span className="font-serif italic text-[#F7F3EA]">I.</span>
  <span>READ MONOGRAPH</span>
</button>`,
    },
    card: {
      name: "杂志专题图版卡",
      nameEn: "Monograph Plate Card",
      description: "顶部 3px 印刷墨条、罗马图版号与底栏出版注记",
      descriptionEn: "Broadsheet feature plate with 3px ink top bar, Roman plate index, and hairline colophon",
      code: `<article className="rounded-none border border-[#D9D1C1] border-t-[3px] border-t-[#C93B2B] bg-[#FBF8F1] p-5 text-[#141311]">
  <div className="flex items-center justify-between border-b border-[#D9D1C1] pb-2.5 font-mono text-[10px] tracking-widest">
    <span className="font-bold text-[#C93B2B]">PLATE I</span>
    <span className="text-[#59544B]">AGENT GUARDRAIL</span>
  </div>
  <h3 className="mt-4 font-serif text-2xl font-bold tracking-tight">CloudLink</h3>
  <p className="mt-2 text-sm leading-relaxed text-[#3B3832]">Local infrastructure switchboard and command guardrail for coding agents.</p>
  <div className="mt-5 flex items-center justify-between border-t border-[#D9D1C1] pt-3 font-mono text-[11px] text-[#59544B]">
    <span>RUST · TAURI · MIT</span>
    <span className="font-serif font-bold text-[#141311]">FOLIO 01</span>
  </div>
</article>`,
    },
    input: {
      name: "报刊检索栏",
      nameEn: "Broadsheet Archive Input",
      description: "暖纸底色单线边框输入框，聚焦高亮朱红焦点环",
      descriptionEn: "Archival paper input with vermilion keyboard focus outline",
      code: `<input type="text" placeholder="Search monograph plates or issues..." className="min-h-11 w-full rounded-none border border-[#141311] bg-[#FBF8F1] px-3.5 py-2.5 font-mono text-sm text-[#141311] placeholder:text-[#59544B] focus:border-[#C93B2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C93B2B] focus-visible:ring-offset-1" />`,
    },
    nav: {
      name: "双细线刊头导航",
      nameEn: "Double-Rule Masthead Nav",
      description: "含卷期号、刊名与版面索引的报刊顶栏",
      descriptionEn: "Newspaper masthead navigation with volume dateline and section indices",
      code: `<header className="border-b border-[#141311] bg-[#F7F3EA] px-6 py-3 text-[#141311]">
  <div className="mx-auto max-w-6xl">
    <div className="border-t-2 border-[#141311] pt-1">
      <div className="flex items-center justify-between border-t border-[#141311] pt-2 font-mono text-[11px]">
        <span className="text-[#59544B]">VOL. IV · NO. 12</span>
        <span className="font-bold tracking-[0.2em]">OPEN-SOURCE MONOGRAPH</span>
        <span className="text-[#59544B]">EDITION 2026</span>
      </div>
    </div>
  </div>
</header>`,
    },
    hero: {
      name: "报刊专论主视觉",
      nameEn: "Broadsheet Monograph Hero",
      description: "左侧衬线大字署名与斜体导语，右侧 6 行出版索引表",
      descriptionEn: "Two-column broadsheet hero with serif nameplate, italic deck, and structured colophon ledger",
      code: `<section className="border border-[#D9D1C1] bg-[#F7F3EA] p-6 text-[#141311]">
  <div className="border-t-2 border-[#141311] pt-1">
    <div className="flex justify-between border-b border-[#141311] border-t border-t-[#141311] py-2 font-mono text-[10px] tracking-widest">
      <span className="text-[#59544B]">VOL. IV · NO. 12</span>
      <span className="font-bold">MONOGRAPH EDITION</span>
      <span className="text-[#59544B]">2026</span>
    </div>
  </div>
  <div className="mt-6 grid gap-8 md:grid-cols-[1.5fr_1fr]">
    <div>
      <p className="font-mono text-[11px] font-bold tracking-widest text-[#C93B2B]">INDEPENDENT DEVELOPER · LOCAL-FIRST</p>
      <h1 className="mt-3 font-serif text-5xl font-bold tracking-tight">Editorial Zine<span className="text-[#C93B2B]">.</span></h1>
      <p className="mt-3 font-serif text-base italic text-[#3B3832]">Crafting quiet local-first tools, technical monographs, and durable software.</p>
    </div>
    <div className="border-t border-[#D9D1C1] pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
      <p className="font-mono text-[10px] font-bold tracking-widest text-[#C93B2B]">COLOPHON & FOLIO</p>
      <dl className="mt-3 divide-y divide-[#D9D1C1] border-y border-[#141311] font-mono text-xs">
        <div className="flex justify-between py-2"><dt className="text-[#59544B]">PRESS</dt><dd className="font-semibold">ARCHIVAL / OBSIDIAN</dd></div>
        <div className="flex justify-between py-2"><dt className="text-[#59544B]">PLATES</dt><dd className="font-semibold">I — IV</dd></div>
        <div className="flex justify-between py-2"><dt className="text-[#59544B]">INK</dt><dd className="font-semibold">VERMILION #C93B2B</dd></div>
      </dl>
    </div>
  </div>
</section>`,
    },
    footer: {
      name: "出版版权尾注",
      nameEn: "Colophon Footer",
      description: "刊物版次与印刷配色索引尾注",
      descriptionEn: "Fine-ruled editorial colophon footer",
      code: `<footer className="border-t border-[#141311] bg-[#F7F3EA] px-6 py-6 font-mono text-xs text-[#59544B]">
  <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
    <span>EDITORIAL BROADSHEET ZINE · VOL. IV</span>
    <span>ARCHIVAL #F7F3EA / OBSIDIAN #131210</span>
  </div>
</footer>`,
    },
  },

  globalCss: `/* Editorial Broadsheet Zine: double-rule masthead & archival paper variables */
:root {
  --ez-paper: #F7F3EA;
  --ez-surface: #FBF8F1;
  --ez-ink: #141311;
  --ez-muted: #59544B;
  --ez-rule: #D9D1C1;
  --ez-vermilion: #C93B2B;
  --ez-cobalt: #1F4E79;
  --ez-forest: #2D6A4F;
  --ez-ochre: #B07D2B;
}
.ez-double-rule {
  border-top: 2.5px solid currentColor;
  padding-top: 3px;
  box-shadow: inset 0 1px 0 0 currentColor;
}`,

  aiRules: `你是瑞士报刊杂志排版（Editorial Broadsheet Zine）风格的界面实现助手。
- 提供浅色典藏新闻纸（bg-[#F7F3EA]、卡片 bg-[#FBF8F1]、墨色 text-[#141311]、次级 text-[#59544B]、细线 border-[#D9D1C1]）与深色黑曜石印刷（bg-[#131210]、卡片 bg-[#191714]、骨白 text-[#F0EBE1]）双主题。
- 顶部或分节采用双细线刊头（2.5px 粗线 + 细线），配等宽卷期号（VOL. IV · NO. 12）。
- 标题用高对比衬线体 font-serif，正文用 font-sans，索引/元数据用 font-mono。
- 图版卡片顶边仅使用 3px 印刷墨条（#C93B2B、#1F4E79、#2D6A4F、#B07D2B），禁止圆角、模糊阴影与渐变。
- 保证 44px 触控高度与清晰的 focus-visible:ring-2 焦点环。`,

  aiRulesEn: `You implement the Editorial Broadsheet Zine design system.
- Support Archival Paper Light (bg-[#F7F3EA], card bg-[#FBF8F1], text-[#141311], muted text-[#59544B], border-[#D9D1C1]) and Obsidian Press Dark (bg-[#131210], card bg-[#191714], text-[#F0EBE1]).
- Frame headers and sections with double-rule broadsheet bars and uppercase font-mono datelines.
- Pair serif display headlines (font-serif) with sans-serif body prose and monospace colophon ledgers.
- Apply 3px editorial ink top rules (#C93B2B, #1F4E79, #2D6A4F, #B07D2B) to plate cards; prohibit rounded corners, blurred shadows, and gradients.
- Keep min-h-11 touch targets and focus-visible:ring-2 outlines.`,

  examplePrompts: [
    {
      title: "开源专论与技术博客首页",
      titleEn: "Technical Monograph & Blog Homepage",
      description: "带有双细线刊头、出版索引表和罗马数字专题图版的编辑主页",
      descriptionEn: "Editorial homepage with double-rule masthead, colophon ledger, and Roman-numeral feature plates",
      prompt: "使用瑞士报刊杂志排版（Editorial Broadsheet Zine）风格设计技术专论主页：顶部设双细线报刊刊头（VOL. IV · NO. 12）及暖宣纸(#F7F3EA)/黑曜石(#131210)切换；Hero 左侧为衬线大字署名与斜体导语，右侧为 6 行出版索引表；专题区放置 PLATE I-IV 四张 3px 彩色墨条图版卡。",
      promptEn: "Design a technical monograph site in Editorial Broadsheet Zine style with a double-rule masthead, Light Archival / Dark Obsidian switcher, left serif nameplate with italic deck, right 6-row colophon ledger, and PLATE I-IV feature cards.",
    },
    {
      title: "开源项目年刊索引页",
      titleEn: "Annual Open-Source Almanac",
      description: "以印刷索引表和双主题阅读流呈现年度工程总结",
      descriptionEn: "Present annual engineering dispatches with print colophon tables and dual-press readability",
      prompt: "使用瑞士报刊杂志排版风格生成开源年刊索引页，包含罗马数字书目按钮、分类筛选、条纹阅读列表和印刷版式说明。",
      promptEn: "Create an open-source almanac page in Editorial Broadsheet Zine style with Roman folio tabs, category filtering, hairline reading rows, and a colophon footer.",
    },
  ],
};

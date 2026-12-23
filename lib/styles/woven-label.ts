import type { DesignStyle } from "./types";

export const wovenLabel: DesignStyle = {
  slug: "woven-label",
  name: "织唛",
  nameEn: "Woven Label",
  description: "缝在衣服里的提花织标：名字由纱线织出来，底是牛仔布、棉布和缎带。整块版面换一种染色布，字用厚重衬线体，按钮和选中项用缝线标出来。",
  descriptionEn: "The jacquard label sewn inside a garment. Names are drawn by yarns on denim, cotton and satin. Each section is a different dyed cloth, lettering is a heavy serif, and stitching marks buttons and selections.",
  cover: "/styles/woven-label.svg",
  category: "expressive",
  styleType: "visual",
  tags: ["texture-heavy", "high-contrast", "responsive"],
  compatibleWith: ["split-screen"],
  keywords: ["织唛", "织标", "提花", "牛仔布", "缝线", "洗标", "吊牌", "服装", "面料"],
  colors: {
    primary: "#1d1b18",
    secondary: "#ece5d6",
    accent: ["#26365a", "#671f2c", "#e0b56c"],
  },
  keywordsEn: ["woven label", "jacquard", "denim", "stitching", "care label", "hang tag", "garment", "textile", "workwear"],
  philosophy: `织唛上的字不是印上去的。经线和纬线交错，哪一根浮在上面，哪里就显出颜色。所以边缘带着一格一格的台阶，缎纹的字比底布亮。

画面的丰富来自布料本身：牛仔、棉布、缎带、牛皮纸吊牌，每一种都有自己的织法和染色。换一个版块就换一块布，不靠图案和花边填空。

缝线有实际的意思。按钮两头缝住，选中的项目用虚线圈出来。没有东西需要固定，就不画线迹。`,
  philosophyEn: `The name on a woven label is not printed. Warp and weft cross, and whichever yarn lies on top gives its colour. That is why edges step from yarn to yarn and satin lettering catches more light than the ground.

Richness comes from the cloth itself: denim, cotton, satin tape and a kraft hang tag, each with its own weave and dye. A new section is a new piece of cloth. Ornament is not needed to fill it.

Stitches mean something. A button is sewn down at both ends and a selected item is outlined with a running stitch. Where nothing is held in place, there is no stitching.`,
  doList: [
    "品牌名和标题用 Fraunces 900，中文用思源宋体 900；字要粗，细线织不出来。",
    "数据用 IBM Plex Mono：成分、尺码、款号、条码和数量。",
    "整块版面用一种染色布：本白 #ece5d6、酒红 #671f2c、墨绿 #1f3e36、芥黄 #b98d43，相邻两块不同色。",
    "牛仔布 #26365a 只出现一次，留给首屏。",
    "按钮做成一枚黑色织标，左右各一道金色虚线，按下时下沉 1px。",
    "选中项用 2px 虚线圈出，或者反成黑底白字，同一组里只用一种。",
    "标签可以斜放 2 到 4 度，表示还没缝；缝好后必须摆正。",
    "正文和表单标签用普通无衬线体，不加布纹滤镜。",
  ],
  doListEn: [
    "Set names and titles in Fraunces 900, with Noto Serif SC 900 for Chinese. Keep strokes thick, because hairlines cannot be woven.",
    "Set data in IBM Plex Mono: fibre content, sizes, style numbers, barcodes and quantities.",
    "Give each section one dyed cloth: ivory #ece5d6, claret #671f2c, bottle green #1f3e36 or mustard #b98d43. Neighbours differ.",
    "Use denim #26365a once, for the opening screen.",
    "Build a button as a black label with a row of gold dashes at each end. It sinks 1px on press.",
    "Mark a selection with a 2px dashed outline or by reversing to black. Use one method within a group.",
    "Tilt a label by 2 to 4 degrees while it is loose. Once sewn, it sits square.",
    "Set body copy and form labels in a plain sans with no texture over them.",
  ],
  dontList: [
    "不要给每张卡片都描一圈缝线，线迹只用在固定住的东西上。",
    "不要把布纹叠在小字上面。",
    "不要用圆角胶囊、渐变按钮和毛玻璃。",
    "不要把品牌名排成细体、斜体或长句子。",
    "不要在一块版面里混用几种布，换布就换版块。",
    "不要自造洗涤符号；每个符号旁边都写明意思。",
  ],
  dontListEn: [
    "Do not run stitching around every card. Stitches belong on things that are fixed down.",
    "Do not lay fabric texture over small type.",
    "Avoid pills, gradient buttons and frosted glass.",
    "Do not set the name in light or italic type, or as a long sentence.",
    "Do not mix cloths within a section. A new cloth starts a new section.",
    "Do not invent care symbols, and write out what each one means.",
  ],
  components: {
    button: {
      name: "缝住两头的织标", nameEn: "Label sewn at both ends",
      description: "黑色标带，左右各一道金线，按下时贴近布面。",
      descriptionEn: "A strip of black tape with gold stitches at each end. It presses down towards the cloth.",
      code: `<button type="button" className="relative min-h-12 rounded-[1px] bg-[#1d1b18] px-8 py-2 font-['Fraunces','Noto_Serif_SC',serif] text-lg font-black text-[#f3ecdd] shadow-[0_3px_5px_rgba(40,24,6,0.5)] before:absolute before:inset-y-1.5 before:left-2 before:border-l-2 before:border-dashed before:border-[#e0b56c] after:absolute after:inset-y-1.5 after:right-2 after:border-r-2 after:border-dashed after:border-[#e0b56c] hover:bg-[#3a332c] active:translate-y-px active:shadow-[0_1px_2px_rgba(40,24,6,0.7)] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1d1b18]">Sew it on</button>`,
    },
    card: {
      name: "洗标", nameEn: "Care label",
      description: "白缎带上印黑字，用实线分栏，成分从多到少。",
      descriptionEn: "Black print on white satin, divided by solid rules, with fibres listed from most to least.",
      code: `<article className="w-64 rounded-[1px] bg-[#f3f0ea] p-6 text-[#1d1b18] shadow-[0_14px_18px_-10px_rgba(40,24,6,0.7)]">
  <h3 className="text-center font-['Fraunces','Noto_Serif_SC',serif] text-3xl font-black">Osier</h3>
  <dl className="mt-4 border-y-2 border-[#1d1b18] py-3 font-['IBM_Plex_Mono',ui-monospace,monospace] text-sm font-semibold">
    <div className="flex justify-between"><dt>Cotton</dt><dd>98%</dd></div>
    <div className="flex justify-between"><dt>Elastane</dt><dd>2%</dd></div>
  </dl>
  <p className="mt-3 text-sm">Wash at 30°C or below. Do not bleach.</p>
</article>`,
    },
    input: {
      name: "打样单栏位", nameEn: "Ticket field",
      description: "写在一道缝线上，标签一直可见。",
      descriptionEn: "The entry sits on a running stitch and its label stays visible.",
      code: `<label className="grid gap-1 bg-[#c9a772] p-4 text-sm font-bold text-[#1d1b18]">Name to weave
  <input type="text" className="min-h-11 w-full border-b-2 border-dashed border-[#1d1b18] bg-transparent font-['IBM_Plex_Mono',ui-monospace,monospace] text-lg font-semibold text-[#1d1b18] placeholder:text-[#332a1e] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1d1b18]" />
</label>`,
    },
    nav: {
      name: "黑色标带", nameEn: "Black tape",
      description: "品牌名织在标带上，链接用金线的颜色。",
      descriptionEn: "The brand name on black tape, with links in the colour of the gold thread.",
      code: `<nav className="flex flex-wrap items-center gap-x-6 bg-[#1d1b18] px-6 py-2 text-[#e9c07c]">
  <span className="mr-auto font-['Fraunces','Noto_Serif_SC',serif] text-3xl font-black text-[#f3ecdd]">Osier</span>
  <a className="inline-flex min-h-11 items-center hover:text-[#f3ecdd]" href="#weaves">Weaves</a>
  <a className="inline-flex min-h-11 items-center hover:text-[#f3ecdd]" href="#care">Care</a>
</nav>`,
    },
    hero: {
      name: "牛仔布上的主标", nameEn: "Main label on denim",
      description: "一枚大织标缝在牛仔布上，右侧挂打样单。",
      descriptionEn: "One large label sewn to denim, with room for a ticket beside it.",
      code: `<header className="denim px-6 py-16 md:py-24">
  <div className="relative mx-auto max-w-2xl rounded-[1px] bg-[#1d1b18] px-12 py-12 text-center shadow-[0_14px_18px_-10px_rgba(0,0,0,0.8)] before:absolute before:inset-y-3 before:left-4 before:border-l-4 before:border-dashed before:border-[#e0b56c] after:absolute after:inset-y-3 after:right-4 after:border-r-4 after:border-dashed after:border-[#e0b56c]">
    <h1 className="font-['Fraunces','Noto_Serif_SC',serif] text-6xl font-black leading-none text-[#f3ecdd] md:text-8xl">Osier</h1>
    <p className="mt-4 font-['IBM_Plex_Mono',ui-monospace,monospace] font-semibold uppercase tracking-[0.2em] text-[#e0b56c]">Mill No. 7</p>
  </div>
</header>`,
    },
    footer: {
      name: "标带页脚", nameEn: "Tape footer",
      description: "和页眉同一种黑色标带，只放必要信息。",
      descriptionEn: "The same black tape as the header, carrying only what is needed.",
      code: `<footer className="flex flex-wrap items-center gap-x-6 bg-[#1d1b18] px-6 py-4 text-[#f3ecdd]">
  <p className="mr-auto">Osier label sampling room</p>
  <a className="inline-flex min-h-11 items-center underline underline-offset-4" href="#sample">Weave another</a>
</footer>`,
    },
  },
  globalCss: `@import url("https://fonts.loli.net/css2?family=Fraunces:opsz,wght@9..144,900&family=IBM+Plex+Mono:wght@500;600&family=Noto+Serif+SC:wght@900&display=swap");

:root {
  --ink: #1d1b18;
  --ivory: #ece5d6;
  --denim: #26365a;
  --claret: #671f2c;
  --bottle: #1f3e36;
  --mustard: #b98d43;
  --kraft: #c9a772;
  --thread: #e0b56c;
}

/* Denim: a pale weft showing in diagonal steps across blue warps. */
.denim {
  background:
    repeating-linear-gradient(90deg, rgb(0 0 0 / .3) 0 1px, transparent 1px 3px),
    repeating-linear-gradient(-56deg, rgb(214 208 192 / .34) 0 1.5px, transparent 1.5px 5px),
    var(--denim);
}

/* Plain-weave cotton. Change the background colour to dye it. */
.cotton {
  background-image:
    repeating-linear-gradient(90deg, rgb(0 0 0 / .07) 0 1px, transparent 1px 3px),
    repeating-linear-gradient(rgb(255 255 255 / .08) 0 1px, transparent 1px 3px);
}

/* Pinking-shear edge for fabric swatches. */
.pinked {
  --z: 6px;
  mask:
    conic-gradient(from 135deg at top, #0000, #000 1deg 89deg, #0000 90deg) top / var(--z) 51% repeat-x,
    conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) bottom / var(--z) 51% repeat-x;
}

/* A label lies loose at an angle and sits square once sewn. */
.loose { rotate: -3deg; }
@media (prefers-reduced-motion: no-preference) {
  .loose, .sewn { transition: rotate .4s cubic-bezier(.3, .8, .3, 1); }
}`,
  aiRules: `先定这一页要缝上去的那枚标：品牌名不超过两行，下面一行小字写产地、年份或系列。它是首屏最大的东西，放在牛仔布 #26365a 上。
品牌名和标题用 Fraunces 900，中文用 Noto Serif SC 900。成分、尺码、款号、数量用 IBM Plex Mono 600。正文、标签和说明用普通无衬线体。
每个版块铺满一种染色布：本白 #ece5d6、酒红 #671f2c、墨绿 #1f3e36、芥黄 #b98d43，相邻版块换色。本白和芥黄上用黑字 #1d1b18，酒红和墨绿上用米白字 #f3ecdd。
页眉页脚用黑色标带 #1d1b18。表单放在牛皮纸吊牌 #c9a772 上，上面两角斜切，顶部打孔穿绳。
按钮是黑色织标：rounded-[1px]，左右各一道 2px 金色虚线 #e0b56c，短而紧的投影，按下时下沉 1px。输入框只有底边一道 2px 虚线，标签始终可见。
缝线只表示固定或选中，不当边框花纹。选中的样品反成黑底白字，或用虚线圈出。
页面需要更多内容时换实物：布样剪锯齿边，放大镜看织法，洗标写成分和洗涤符号，尺码标，织带卷。成分合计必须是 100%，从多到少排列。洗涤符号按水洗、漂白、烘干、熨烫、干洗的顺序，并写出文字。
动效来自工艺：标从上往下一行行织出来，线一针针走过去，吊牌轻轻晃动后停住。用户选择减少动态效果时直接显示结果。
触控目标至少 44px，焦点环在浅色布上用黑色，在深色布上用米白。`,
  aiRulesEn: `Start with the one label this page is sewing on: a name of two lines at most and one small line for place, year or collection. It is the largest thing on the opening screen and sits on denim #26365a.
Set names and titles in Fraunces 900, with Noto Serif SC 900 for Chinese. Use IBM Plex Mono 600 for fibre content, sizes, style numbers and quantities. Use a plain sans for body copy, labels and notes.
Cover each section in one dyed cloth: ivory #ece5d6, claret #671f2c, bottle green #1f3e36 or mustard #b98d43, changing between neighbours. Text is black #1d1b18 on ivory and mustard, and ivory #f3ecdd on claret and green.
Make the header and footer black tape #1d1b18. Put forms on a kraft hang tag #c9a772 with two cut corners and a punched hole for the string.
Buttons are black labels: rounded-[1px], a 2px row of gold dashes #e0b56c at each end, and a short tight shadow. They sink 1px on press. Fields have only a 2px dashed rule underneath and a label that never disappears.
Stitching means held down or selected. It is not a border pattern. A chosen sample reverses to black or gets a dashed outline.
When the page needs more, bring in another object: swatches with pinked edges, a linen tester for looking at weaves, a care label with fibres and symbols, size tabs or a roll of tape. Fibres must total 100% and run from most to least. Show care symbols in the order wash, bleach, dry, iron, professional care, each with words.
Motion comes from the making: a label weaves down row by row, thread runs stitch by stitch, and a hang tag swings and settles. With reduced motion, show the result at once.
Keep targets at 44px or more, with a black focus ring on light cloth and an ivory one on dark cloth.`,
  examplePrompts: [
    {
      title: "织唛打样间", titleEn: "Label sampling room",
      description: "写名字、选线色，看着标织出来再缝上去。",
      descriptionEn: "Type a name, pick the yarns, watch the label weave and sew it on.",
      prompt: "用织唛风格做一个织标打样页面。左侧牛仔布上放一枚大织标，右侧牛皮纸打样单可填名字和小字，选线色和缝法。改动后织标从上往下重新织一遍，点按钮再把它缝到布上。下面依次是织法样布、洗标和下单，成分合计不是 100% 时不能下单，并说明还差多少。",
      promptEn: "Build a label sampling page in the Woven Label style. Put one large label on denim at the left and a kraft ticket at the right for the name, a small line, yarn colours and stitching. Any change weaves the label again from the top down, and a button sews it to the cloth. Follow with weave swatches, a care label and an order form. Block the order while the fibres do not total 100% and say how much is missing.",
    },
    {
      title: "牛仔裤商品页", titleEn: "Jeans product page",
      description: "把面料、洗涤和尺码写成衣服里的标。",
      descriptionEn: "Fabric, care and sizing written as the labels inside the garment.",
      prompt: "用织唛风格设计一条原色牛仔裤的商品页。首屏牛仔布上缝品牌主标，旁边写款名、价格和加入购物袋按钮。下面用白缎洗标列成分和洗涤方法，用一排小尺码标选腰围，用布样展示磅重和织法。正文用普通无衬线体，按钮做成两头缝住的黑色织标。",
      promptEn: "Design a product page for raw denim jeans in the Woven Label style. Sew the main label to denim on the opening screen, with the model name, price and add-to-bag button beside it. Below, list fibres and care on a white satin label, choose the waist from a row of size tabs, and show weight and weave with fabric swatches. Use a plain sans for body copy and black labels sewn at both ends for buttons.",
    },
  ],
};

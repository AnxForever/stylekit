import type { DesignStyle } from "./types";

export const marbledPaper: DesignStyle = {
  slug: "marbled-paper",
  name: "大理石纹纸",
  nameEn: "Marbled Paper",
  description: "漂在水面上的颜料印成的纹纸：滴色、耙、细梳，一张纸揭起来就是书的环衬。花纹集中在纸面上，四周是素纸、皮革和木架，按钮做成书脊上的烫金皮签。",
  descriptionEn: "Paint floated on a bath, combed, and lifted onto paper, as in the endpapers of old books. Pattern stays on the sheets while plain paper, leather and shelf board surround it, and buttons are gilt-ruled leather title labels.",
  cover: "/styles/marbled-paper.svg",
  category: "expressive",
  styleType: "visual",
  tags: ["texture-heavy", "colorful", "responsive"],
  compatibleWith: ["split-screen"],
  keywords: ["大理石纹纸", "湿拓画", "水拓", "墨流", "环衬", "书籍装帧", "纹样", "皮革", "烫金"],
  colors: {
    primary: "#2a2522",
    secondary: "#f2ecde",
    accent: ["#8e2a2e", "#2d4a3a", "#dcb765"],
  },
  keywordsEn: ["marbled paper", "ebru", "suminagashi", "endpaper", "bookbinding", "pattern", "leather", "gilt", "stationery"],
  philosophy: `纹纸不是画出来的。颜料浮在调稠的水上，一滴把另一滴挤开，梳齿走过，颜色跟着弯。所以线条粗细不匀，却从不交叉，每一张都只有一次。

花纹很满，就要有地方让它停下来。旧书把它放在翻开封面的那一页，外面包着素皮。界面也一样：纹纸只出现在封面、衬里、包装这些本来就用纸包着的地方，文字写在素纸上。

整页共用一张纸。换了纸，书、信封和礼盒一起换，读者看得出它们是同一批做的。`,
  philosophyEn: `Marbling is not drawn. Paint floats on thickened water, each drop pushes the last aside, and colours bend after the teeth of a comb. Lines swell and thin but never cross, and no sheet comes twice.

A pattern this full needs somewhere to stop. Old books kept it inside the cover and bound the outside in plain leather. An interface can do the same: marbling goes where paper would wrap something, on covers, linings and parcels, and words go on plain stock.

One page shares one sheet. Change the sheet and the book, the envelopes and the gift box change with it, so they read as one batch of work.`,
  doList: [
    "整页只选一张纹纸，封面、衬里、包装都裁自这一张，用同一个变量控制。",
    "纹纸只贴在纸会包住的东西上：封面、环衬、信封衬里、盒子、书口、页脚窄边。",
    "文字放在素纸 #f2ecde 的贴签上，贴签加细双线框，再压到纹纸上。",
    "标题用 IM Fell Double Pica，中文用思源宋体 700；正文、标签和价格用 Cabin。",
    "按钮做成书脊皮签：茜红 #8e2a2e，上下各一道 1px 烫金线，字用浅金 #f6dea0。",
    "版块底色取自装帧材料：素纸、藏青书布 #2c3f66、赭黄 #d6ae68、松绿皮 #2d4a3a，相邻不同。",
    "一池最多四种颜料，其中一种必须是牙白，用来把深色隔开。",
    "选中的标签反成墨色底，或在深色底上反成素纸底。",
  ],
  doListEn: [
    "Choose one marbled sheet for the page. Cut covers, linings and wrapping from it through a single variable.",
    "Put marbling only where paper would cover something: boards, endpapers, envelope linings, boxes, page edges, a narrow band at the footer.",
    "Set words on plain paper #f2ecde labels with a fine double rule, then paste the label over the pattern.",
    "Use IM Fell Double Pica for titles, with Noto Serif SC 700 for Chinese. Use Cabin for body copy, labels and prices.",
    "Make buttons from spine labels: madder #8e2a2e with a 1px gilt rule at top and bottom and pale gold #f6dea0 lettering.",
    "Take section grounds from binding materials: paper, navy bookcloth #2c3f66, ochre #d6ae68 and green morocco #2d4a3a. Neighbours differ.",
    "Use at most four paints in a bath. One of them is ivory, which keeps the dark colours apart.",
    "Reverse a chosen tab to ink on light grounds, or to plain paper on dark ones.",
  ],
  dontList: [
    "不要把文字直接压在纹纸上。",
    "不要拿纹纸铺满整个版块当背景。",
    "不要在同一页混用几张不相干的纹纸，陈列花样的样本册除外。",
    "不要用渐变色块、噪点或模糊光斑冒充纹纸，颜色之间要有清楚的边。",
    "不要用胶囊按钮、毛玻璃和霓虹色。",
    "不要用复古字体排价格和数量，旧式数字里的 1 容易认成 I。",
  ],
  dontListEn: [
    "Do not set text directly on the marbling.",
    "Do not tile marbling behind a whole section.",
    "Do not mix unrelated sheets on one page. A sample book of patterns is the exception.",
    "Do not pass off gradients, noise or blurred blobs as marbling. Colours meet at a clean edge.",
    "Avoid pill buttons, frosted glass and neon colour.",
    "Do not set prices or quantities in the old face. Its figure 1 looks like a capital I.",
  ],
  components: {
    button: {
      name: "书脊皮签", nameEn: "Spine label",
      description: "茜红皮签，上下各一道烫金线，按下时下沉 1px。",
      descriptionEn: "A madder leather label with a gilt rule at top and bottom. It sinks 1px on press.",
      code: `<button type="button" className="bg-[#8e2a2e] relative before:absolute before:inset-x-0 before:top-1 before:border-t before:border-[#dcb765] after:absolute after:inset-x-0 after:bottom-1 after:border-b after:border-[#dcb765] min-h-12 rounded-[2px] px-8 py-2 font-['IM_Fell_Double_Pica','Noto_Serif_SC',serif] text-xl text-[#f6dea0] shadow-[0_2px_3px_rgba(30,12,6,0.5)] hover:bg-[#a5353a] active:translate-y-px focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2a2522]">Lay a sheet</button>`,
    },
    card: {
      name: "贴签封面", nameEn: "Labelled board",
      description: "纹纸做底，中间贴一张双线框的素纸签，字都写在签上。",
      descriptionEn: "Marbled boards with a plain paper label pasted on. All the words are on the label.",
      code: `<article className="w-72 rounded-[2px] bg-[#8e2a2e] bg-[image:var(--sheet,url('/styles/marbled-paper/sheet-bouquet-library.webp'))] bg-cover p-6 shadow-[0_12px_20px_-10px_rgba(42,30,16,0.7)]">
  <div className="border-4 border-double border-[#2a2522] bg-[#f2ecde] p-5 text-center text-[#2a2522]">
    <h3 className="font-['IM_Fell_Double_Pica','Noto_Serif_SC',serif] text-3xl">Commonplace</h3>
    <p className="mt-2 text-sm">Half leather, 192 pages</p>
  </div>
</article>`,
    },
    input: {
      name: "订单栏位", nameEn: "Order field",
      description: "素纸上一道墨线，标签一直可见。",
      descriptionEn: "One ink rule on plain paper. The label stays visible.",
      code: `<label className="grid gap-1 bg-[#f2ecde] p-4 text-sm font-bold text-[#2a2522]">Title
  <input type="text" className="min-h-11 w-full border-b-2 border-[#2a2522] bg-transparent font-['IM_Fell_Double_Pica','Noto_Serif_SC',serif] text-xl text-[#2a2522] placeholder:text-[#5d534a] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2a2522]" />
</label>`,
    },
    nav: {
      name: "横放的书脊", nameEn: "Spine on its side",
      description: "松绿皮面，品牌名写在茜红皮签上，链接用浅金色。",
      descriptionEn: "Green morocco with the name on a madder label and links in pale gold.",
      code: `<nav className="flex flex-wrap items-stretch gap-x-6 bg-[#2d4a3a] px-6 text-[#f0d79a]">
  <span className="mr-auto grid place-items-center border-x-2 border-[#dcb765] bg-[#8e2a2e] px-8 py-3 font-['IM_Fell_Double_Pica','Noto_Serif_SC',serif] text-3xl text-[#f6dea0]">Oxgall</span>
  <a className="inline-flex min-h-11 items-center hover:text-[#fffaf0]" href="#patterns">Patterns</a>
  <a className="inline-flex min-h-11 items-center hover:text-[#fffaf0]" href="#bindery">Bindery</a>
</nav>`,
    },
    hero: {
      name: "纹纸与贴签", nameEn: "Sheet and slip",
      description: "左边一大张纹纸，右边素纸单上放标题和主操作。",
      descriptionEn: "One large sheet at the left, with the title and main action on a plain slip beside it.",
      code: `<header className="grid gap-8 bg-[#767d82] p-6 md:grid-cols-[3fr_2fr] md:items-center md:p-12">
  <div className="min-h-80 border-[14px] border-[#4a3021] bg-[image:var(--sheet,url('/styles/marbled-paper/sheet-bouquet-library.webp'))] bg-cover md:min-h-[30rem]" />
  <div className="bg-[#f2ecde] p-8 text-[#2a2522] shadow-[0_14px_22px_-8px_rgba(20,16,10,0.6)]">
    <h1 className="font-['IM_Fell_Double_Pica','Noto_Serif_SC',serif] text-5xl leading-none">Marble a sheet</h1>
    <p className="mt-4">Float the paint, comb it, and lift the pattern onto paper.</p>
    <button type="button" className="mt-6 bg-[#8e2a2e] relative before:absolute before:inset-x-0 before:top-1 before:border-t before:border-[#dcb765] after:absolute after:inset-x-0 after:bottom-1 after:border-b after:border-[#dcb765] min-h-12 rounded-[2px] px-8 py-2 font-['IM_Fell_Double_Pica','Noto_Serif_SC',serif] text-xl text-[#f6dea0] shadow-[0_2px_3px_rgba(30,12,6,0.5)] hover:bg-[#a5353a] active:translate-y-px focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2a2522]">Lay a sheet</button>
  </div>
</header>`,
    },
    footer: {
      name: "染纹书口页脚", nameEn: "Marbled-edge footer",
      description: "上沿一条窄纹纸，下面是松绿皮面。",
      descriptionEn: "A narrow band of the sheet along the top, with green morocco below.",
      code: `<footer className="bg-[#22372c] text-[#f6efdf]">
  <div className="h-8 bg-[image:var(--sheet,url('/styles/marbled-paper/sheet-bouquet-library.webp'))] bg-[length:60rem]" />
  <div className="flex flex-wrap items-center gap-x-6 px-6 py-4">
    <p className="mr-auto">Oxgall, marblers and binders</p>
    <a className="inline-flex min-h-11 items-center underline underline-offset-4" href="#bath">Marble another</a>
  </div>
</footer>`,
    },
  },
  globalCss: `@import url("https://fonts.loli.net/css2?family=IM+Fell+Double+Pica:ital@0;1&family=Cabin:wght@400;600;700&family=Noto+Serif+SC:wght@700;900&display=swap");

:root {
  --ink: #2a2522;
  --paper: #f2ecde;
  --green: #2d4a3a;
  --madder: #8e2a2e;
  --navy: #2c3f66;
  --ochre: #d6ae68;
  --gilt: #dcb765;
  /* The sheet the whole page is covered in. Swap it once and everything follows. */
  --sheet: url("/styles/marbled-paper/sheet-bouquet-library.webp");
}

.marbled { background: var(--sheet) 50% 50% / cover; }

/* A paper label with a fine double rule, pasted over the marbling. */
.label {
  padding: 1rem 1.25rem;
  background: var(--paper);
  color: var(--ink);
  box-shadow:
    0 1px 3px rgb(20 10 4 / .7),
    inset 0 0 0 .3rem var(--paper), inset 0 0 0 calc(.3rem + 1px) var(--ink),
    inset 0 0 0 calc(.3rem + 3px) var(--paper), inset 0 0 0 calc(.3rem + 4px) var(--ink);
}

/* Half leather: spine and two corners over marbled boards. */
.half-bound { position: relative; background: var(--sheet) 50% 50% / cover; }
.half-bound::before { content: ""; position: absolute; inset: 0 auto 0 0; width: 27%; border-right: 2px solid var(--gilt); background: var(--green); }
.half-bound::after { content: ""; position: absolute; inset: 0; background: var(--green); clip-path: polygon(74% 0, 100% 0, 100% 19%, 74% 0, 74% 100%, 100% 81%, 100% 100%, 74% 100%); }

/* Page edges: the sheet seen through fine lines of paper. */
.edge { background: repeating-linear-gradient(90deg, rgb(40 24 8 / .25) 0 1px, transparent 1px 3px), var(--sheet) 60% 40% / auto 38rem; }`,
  aiRules: `先定一张纹纸，存成 --sheet，页面里所有纹样都从它裁。纹样必须是清楚的色块边界：滴色挤压、梳齿弯曲，不能是渐变、噪点或模糊光斑。没有现成图片时用 /styles/marbled-paper/ 下的纸样。
纹纸只贴在封面、环衬、衬里、盒子、书口和页脚窄边上。版块底色用素纸 #f2ecde、藏青 #2c3f66、赭黄 #d6ae68、松绿 #2d4a3a，相邻换色。
文字不能压在纹纸上。需要写字就贴一张素纸签，细双线框，墨字 #2a2522。
标题用 IM Fell Double Pica 400，中文用 Noto Serif SC 700。正文、标签、价格和数量用 Cabin。
按钮是书脊皮签：#8e2a2e 底，上下各一道 1px 金线 #dcb765，字色 #f6dea0，圆角 2px，按下时下沉 1px。次要操作用下划线文字。
选项做成索引标签，下面一道线贯通；选中的反色。输入框只有一道底线，标签始终可见。
页眉像横放的书脊：松绿皮面，中间一块茜红皮签写品牌名。
需要更多内容时换实物：样本册、书、信封、礼盒、书签、晾在绳上的纸。它们都用同一张 --sheet。
动效来自做纸的过程：颜料摊开，梳子走过，纸从一角揭起。每次只回应一个操作，结束就停。用户选择减少动态效果时直接给结果。
触控目标至少 44px。焦点环在浅底上用墨色，在深底上用 #fff6df。`,
  aiRulesEn: `Choose one marbled sheet first, store it as --sheet, and cut every pattern on the page from it. The pattern needs clean edges between colours, made by drops pushing each other and teeth bending them. Gradients, noise and blurred blobs do not count. If there is no image to hand, use the sheets in /styles/marbled-paper/.
Marbling goes on covers, endpapers, linings, boxes, page edges and a narrow footer band. Section grounds are plain paper #f2ecde, navy #2c3f66, ochre #d6ae68 or green #2d4a3a, changing between neighbours.
Never set text on the marbling. Paste on a plain paper label with a fine double rule and ink #2a2522 lettering.
Set titles in IM Fell Double Pica 400, with Noto Serif SC 700 for Chinese. Set body copy, labels, prices and quantities in Cabin.
A button is a spine label: #8e2a2e, a 1px gilt rule #dcb765 at top and bottom, #f6dea0 lettering and a 2px radius. It sinks 1px on press. Secondary actions are underlined text.
Options are index tabs standing on one continuous rule, and the chosen one reverses. Fields have a single rule underneath and a label that never disappears.
The header is a book spine lying on its side: green morocco with the brand on a madder label.
When the page needs more, bring in another object: a sample book, a bound book, envelopes, a gift box, bookmarks, sheets drying on a line. All of them use the same --sheet.
Motion comes from making paper: paint spreads, a comb passes, a sheet lifts from one corner. Each movement answers one action and then stops. With reduced motion, show the result at once.
Keep targets at 44px or more. Focus rings are ink on light grounds and #fff6df on dark ones.`,
  examplePrompts: [
    {
      title: "纹纸坊", titleEn: "Marbling workshop",
      description: "在水盘里做花样，印成纸，再拿它装书。",
      descriptionEn: "Make a pattern in the bath, print it, and bind a book in it.",
      prompt: "用大理石纹纸风格做一个纹纸作坊的页面。首屏左侧是装着颜料的水盘，右侧素纸单上可选颜料和花样，点按钮把纸铺上去再揭起来。印出的纸立刻用在下面所有东西上：半皮装的书、衬里信封、礼盒和书签。书可以改书名、皮色和书口，也能翻开看环衬。最后是订单，没有商品或没写名字时说明原因。文字都放在素纸上，不要压在花纹上。",
      promptEn: "Build a marbling workshop page in the Marbled Paper style. The opening screen has a bath of floating paint at the left and a plain slip at the right for choosing paints and pattern, with a button that lays a sheet and lifts it. The printed sheet is used at once on everything below: a half-leather book, lined envelopes, a gift box and bookmarks. The book takes a title, leather and edge, and opens to show its endpapers. End with an order that says what is missing when it is empty or has no name. Keep all text on plain paper, never on the pattern.",
    },
    {
      title: "独立出版社新书页", titleEn: "Small press book page",
      description: "一本书、一张纹纸，其余留给文字。",
      descriptionEn: "One book, one sheet, and room for the words.",
      prompt: "用大理石纹纸风格为一家独立出版社做新书页。首屏左边放一本半皮装的书，封面用一张花束纹纸，书名写在素纸签上；右边是书名、作者、价格和预订按钮。下面在素纸底上放一段试读，旁边列开本、页数、纸张和印数。作者介绍放在藏青版块。页脚上沿留一条同一张纸的窄边。",
      promptEn: "Design a new title page for a small press in the Marbled Paper style. On the opening screen, place a half-leather book at the left, covered in one bouquet sheet with its title on a paper label, and the title, author, price and pre-order button at the right. Below, set an extract on plain paper beside the format, page count, stock and print run. Put the author note on a navy section. Finish with a narrow band of the same sheet along the top of the footer.",
    },
  ],
};

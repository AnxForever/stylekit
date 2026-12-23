import type { DesignStyle } from "./types";

export const crateStencil: DesignStyle = {
  slug: "crate-stencil",
  name: "箱唛",
  nameEn: "Crate Stencil",
  description: "出口木箱上的喷漆唛头：镂空模板字、胶合板与松木边框、单色漆、搬运标志。信息按收货人、目的港、箱号、重量排开，飞漆和漆泪只出现在大字边缘。",
  descriptionEn: "Shipping marks sprayed on an export crate: bridged stencil letters, plywood in a pine frame, one colour of paint and handling marks. Consignee, port, case number and weights keep a fixed order, with overspray and drips only on the large lettering.",
  cover: "/styles/crate-stencil.svg",
  category: "expressive",
  styleType: "visual",
  tags: ["high-contrast", "texture-heavy", "responsive"],
  compatibleWith: ["split-screen"],
  keywords: ["箱唛", "唛头", "镂空模板", "喷漆", "木箱", "物流", "仓储", "搬运标志", "胶合板"],
  colors: {
    primary: "#171512",
    secondary: "#dcc49c",
    accent: ["#e0b11c", "#a5211a", "#c99d62"],
  },
  keywordsEn: ["shipping mark", "crate stencil", "stencil lettering", "spray paint", "plywood", "export packing", "handling marks", "warehouse", "workwear"],
  philosophy: `箱唛是给码头工人看的。箱子隔着十几米堆在一起，字必须大、必须断开成能刻进模板的形状，内容也只有收货人、目的港、箱号、重量和搬运标志。

先把信息按这个顺序排好，再谈质感。模板字的断口来自工艺：封闭的字腔不留连筋，中间那块板就会掉下来。漆只有一种颜色，字边的飞漆和漆泪是喷涂留下的痕迹，不是装饰图案。

它和涂鸦相反。涂鸦要即兴，箱唛要让第一百箱和第一箱一样。`,
  philosophyEn: `A shipping mark is written for the person on the quay. Cases are stacked and read from a distance, so letters are large, broken into shapes a plate can hold, and limited to consignee, port, case number, weights and handling marks.

Put that information in order before adding any texture. The gaps in the letters come from the process: without a bridge, the inside of an O drops out of the plate. There is one colour of paint, and overspray or a run at the edge is evidence of spraying, not a pattern to scatter around.

This is the opposite of graffiti. A tag is improvised; case one hundred has to match case one.`,
  doList: [
    "主唛用 Stardos Stencil 大写，数据行用 Allerta Stencil；中文用最粗的黑体，大字切出断口。",
    "信息顺序固定：收货人、目的港、箱号、毛重、净重，搬运标志集中在一侧。",
    "一块箱面只用一种主漆色，默认黑漆 #171512；易碎标志可以单独用红漆。",
    "胶合板 #dcc49c 放主唛，松木 #c99d62 做边框，单据用马尼拉纸 #efe4c8。",
    "按钮做成刷了漆的木块：四边露出松木，按下时下沉 3px。",
    "警示黄 #e0b11c 只给主操作、当前箱和危险品区，红漆 #a5211a 只给易碎、禁止和错误。",
    "用实物换场景：黄铜字模、蓝色钢桶 #2b5675、绿色集装箱 #2d6553。大块颜色来自货物本身，不另加色块。",
    "正文、说明和表单标签用普通无衬线体，保证小字可读。",
  ],
  doListEn: [
    "Set main marks in Stardos Stencil capitals and data lines in Allerta Stencil. Use the heaviest Chinese sans and cut bridges into large characters.",
    "Keep the order fixed: consignee, port, case number, gross, net, with handling marks grouped on one side.",
    "Use one main paint colour per face, black #171512 by default. The fragile mark alone may be red.",
    "Put main marks on plywood #dcc49c, frame it in pine #c99d62 and set documents on manila #efe4c8.",
    "Build buttons as painted blocks: pine shows on all four edges and the block sinks 3px on press.",
    "Reserve yellow #e0b11c for the main action, the current case and the dangerous goods area, and red #a5211a for fragile marks, prohibitions and errors.",
    "Change the scene with real objects: brass type, blue drums #2b5675, a green container #2d6553. Large areas of colour come from the freight itself.",
    "Set body copy, notes and form labels in a plain sans so small text stays readable.",
  ],
  dontList: [
    "不要倾斜、错位或撞色，那是涂鸦。",
    "不要给正文和小于 20px 的字加飞漆滤镜。",
    "不要把漆泪画在每个元素上，只留给大字的下沿。",
    "不要用圆角胶囊、渐变按钮和毛玻璃。",
    "不要自造搬运标志，按 ISO 780 的图形画，并配上文字。",
    "不要把警示斜纹当装饰边框，只标出真正需要注意的地方。",
  ],
  dontListEn: [
    "Do not tilt, offset or clash colours. That is graffiti.",
    "Do not apply the overspray filter to body copy or anything under 20px.",
    "Do not hang drips on every element. Keep them under the largest letters.",
    "Avoid pills, gradient buttons and frosted glass.",
    "Do not invent handling marks. Follow the ISO 780 shapes and label them in words.",
    "Do not use hazard stripes as a border. Mark only what needs caution.",
  ],
  components: {
    button: {
      name: "漆面木块", nameEn: "Painted block",
      description: "松木块露出四边，正面刷警示黄，按下时下沉。",
      descriptionEn: "A pine block with a yellow painted face that sinks on press.",
      code: `<button type="button" className="min-h-12 rounded-[3px] border-4 border-[#c99d62] bg-[#e0b11c] px-6 py-2 font-['Allerta_Stencil','Noto_Sans_SC',sans-serif] text-lg tracking-wide text-[#171512] shadow-[0_3px_0_#80592a] hover:bg-[#efc331] active:translate-y-[3px] active:shadow-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171512]">Lift the plate</button>`,
    },
    card: {
      name: "箱面", nameEn: "Case side",
      description: "松木边框围着胶合板，主唛在上，箱号和重量在下。",
      descriptionEn: "Plywood in a pine frame, with the main mark above case number and weights.",
      code: `<article className="rounded-[3px] border-4 border-[#c99d62] bg-[#dcc49c] p-6 text-[#171512]">
  <h3 className="font-['Stardos_Stencil','Noto_Sans_SC',serif] text-4xl font-bold uppercase">North Quay</h3>
  <p className="mt-3 font-['Allerta_Stencil','Noto_Sans_SC',sans-serif] text-xl uppercase tracking-wide">Rotterdam</p>
  <p className="font-['Allerta_Stencil','Noto_Sans_SC',sans-serif] tracking-wide">C/NO. 4/6 · G.W. 48 KG</p>
</article>`,
    },
    input: {
      name: "单据栏", nameEn: "Docket field",
      description: "标签一直可见，填写的内容用模板字显示。",
      descriptionEn: "The label stays visible and the entry is set in stencil capitals.",
      code: `<label className="grid gap-1 text-sm font-bold text-[#171512]">Port of discharge
  <input type="text" className="min-h-11 w-full rounded-[2px] border-2 border-[#171512] bg-[#fbf6e6] px-3 font-['Allerta_Stencil','Noto_Sans_SC',sans-serif] text-xl uppercase tracking-wide text-[#171512] placeholder:text-[#4b3a22] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171512]" />
</label>`,
    },
    nav: {
      name: "黑漆横条", nameEn: "Painted band",
      description: "左侧货主名用模板字，链接用普通字体。",
      descriptionEn: "The shipper's name in stencil letters, links in plain type.",
      code: `<nav className="flex flex-wrap items-center gap-x-6 bg-[#171512] px-6 py-2 text-[#efe4c8]">
  <span className="mr-auto font-['Stardos_Stencil','Noto_Sans_SC',serif] text-2xl font-bold uppercase">North Quay</span>
  <a className="inline-flex min-h-11 items-center hover:underline" href="#bench">Mark a case</a>
  <a className="inline-flex min-h-11 items-center hover:underline" href="#list">Packing list</a>
</nav>`,
    },
    hero: {
      name: "整面箱板", nameEn: "Full case side",
      description: "主唛占满箱面，目的港和数据行压在底边。",
      descriptionEn: "The main mark fills the panel; port and data sit on the lower edge.",
      code: `<header className="rounded-[3px] border-[2rem] border-[#c99d62] bg-[#dcc49c] p-6 text-[#171512] md:border-[3.5rem] md:p-10">
  <h1 className="stencil-paint font-['Stardos_Stencil','Noto_Sans_SC',serif] text-6xl font-bold uppercase leading-none md:text-8xl">North<br />Quay</h1>
  <p className="mt-10 font-['Allerta_Stencil','Noto_Sans_SC',sans-serif] text-3xl uppercase tracking-wide">Rotterdam</p>
  <p className="font-['Allerta_Stencil','Noto_Sans_SC',sans-serif] text-lg tracking-wide">C/NO. 4/6 · G.W. 48 KG · N.W. 42 KG</p>
</header>`,
    },
    footer: {
      name: "单据页脚", nameEn: "Docket footer",
      description: "说明货单性质，留一条返回工位的链接。",
      descriptionEn: "State what the document is and link back to the bench.",
      code: `<footer className="flex flex-wrap gap-x-6 bg-[#171512] px-6 py-4 text-[#efe4c8]">
  <p className="mr-auto">Consignment 26-017 · 6 cases</p>
  <a className="underline underline-offset-4" href="#bench">Back to the bench</a>
</footer>`,
    },
  },
  globalCss: `/* Stardos Stencil and Allerta Stencil carry their own bridges. */
@import url("https://fonts.loli.net/css2?family=Allerta+Stencil&family=Noto+Sans+SC:wght@900&family=Stardos+Stencil:wght@700&display=swap");

:root {
  --paint: #171512;
  --ply: #dcc49c;
  --pine: #c99d62;
  --manila: #efe4c8;
  --concrete: #c4c1b8;
  --caution: #e0b11c;
  --fragile: #a5211a;
  --umber: #4b3a22;
}

/* Overspray for large lettering only. Put this filter once in the page:
   <svg width="0" height="0" aria-hidden="true"><filter id="stencil-paint" x="-10%" y="-15%" width="120%" height="130%">
     <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" result="rough" />
     <feDisplacementMap in="SourceGraphic" in2="rough" scale="1.6" xChannelSelector="R" yChannelSelector="G" result="paint" />
     <feGaussianBlur in="paint" stdDeviation="3" result="mist" />
     <feTurbulence type="fractalNoise" baseFrequency="1.7" numOctaves="1" seed="9" result="fine" />
     <feColorMatrix in="fine" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 16 -9.4" result="specks" />
     <feComposite in="mist" in2="specks" operator="in" result="overspray" />
     <feMerge><feMergeNode in="overspray" /><feMergeNode in="paint" /></feMerge>
   </filter></svg> */
.stencil-paint { filter: url(#stencil-paint); }

/* Caution stripes frame a real warning such as a two-person lift. */
.caution-tag {
  padding: .55rem .7rem;
  background:
    linear-gradient(var(--manila), var(--manila)) center / calc(100% - 10px) calc(100% - 10px) no-repeat,
    repeating-linear-gradient(-45deg, var(--paint) 0 6px, var(--caution) 6px 12px);
}`,
  aiRules: `先列出这块箱面必须写的信息：收货人、目的港、箱号、毛重、净重、搬运标志。按这个顺序排，左对齐，搬运标志集中在右侧或底部。
主唛用 Stardos Stencil 700 大写，数据行用 Allerta Stencil 400。中文用 Noto Sans SC 900，字号大到能看清断口时才切断口。正文、标签和说明用普通无衬线体。
材料固定：胶合板 #dcc49c 配松木边框 #c99d62，单据用 #efe4c8，页面底色用水泥灰 #c4c1b8，页眉页脚用黑漆 #171512。
一块箱面一种主漆色，只有易碎标志可以另用红漆。#e0b11c 只给主操作、当前项和危险品区，#a5211a 只给易碎标志、禁止和错误信息，都不当装饰色。
页面需要更多内容时换实物，不加装饰：字模用黄铜块，危险品用蓝色钢桶 #2b5675 配 运输危险品菱形标签，装车装柜用绿色瓦楞箱体 #2d6553 的剖面，木箱在里面一只只码放。警示斜纹只出现在危险品区上下沿和重物标签上。
按钮是木块：border-4 松木边、rounded-[3px]、硬底影 0 3px 0 #80592a，按下时下沉并去掉影子。输入框 2px 黑边，标签始终可见。
飞漆滤镜只用于大标题和图标，漆泪只挂在最大一行字的下沿。喷涂动画尊重减少动态效果的设置，并提供按钮完成同样的操作。
触控目标至少 44px，焦点环用黑色，深底上用黄色。搬运标志用 ISO 780 图形并配文字。`,
  aiRulesEn: `List what this face has to say first: consignee, port, case number, gross, net and handling marks. Keep that order, align left, and group handling marks on the right or along the bottom.
Set main marks in Stardos Stencil 700 capitals and data lines in Allerta Stencil 400. Use Noto Sans SC 900 for Chinese and cut bridges only where the type is large enough to show them. Use a plain sans for body copy, labels and notes.
Keep the materials fixed: plywood #dcc49c in a pine frame #c99d62, documents on #efe4c8, a concrete page ground #c4c1b8, and black paint #171512 for header and footer.
Use one main paint colour per face; only the fragile mark may be red as well. #e0b11c is for the main action, the current item and the dangerous goods area; #a5211a is for the fragile mark, prohibitions and errors. Neither is decoration.
When the page needs more, bring in another object instead of ornament: brass blocks for type, blue drums #2b5675 with transport hazard diamonds for dangerous goods, and a cutaway corrugated container #2d6553 where cases are stowed one by one. Hazard stripes belong on the edges of the dangerous goods area and on heavy-lift tags.
Buttons are blocks of wood: border-4 in pine, rounded-[3px], a hard 0 3px 0 #80592a underside that disappears as the block sinks. Fields have a 2px black rule and a label that never disappears.
Apply the overspray filter to large headings and icons only, and hang drips only from the largest line. Respect reduced motion and give any spray gesture a button that does the same job.
Keep targets at 44px or more, with a black focus ring on light surfaces and a yellow one on black. Use ISO 780 handling marks with a written label.`,
  examplePrompts: [
    {
      title: "装箱工位", titleEn: "Packing bench",
      description: "填唛头单，喷到箱面，记入装箱单。",
      descriptionEn: "Fill in a mark, spray it, enter it on the packing list.",
      prompt: "用箱唛风格做一个出口包装工位页面。左侧是木箱侧板，右侧单据可填收货人、目的港、毛重、净重，勾选易碎、怕雨、向上。填写时箱面上的模板字同步变化，喷完后记入下方装箱单。净重大于毛重时提示核对磅单，50 公斤及以上标出双人搬运。",
      promptEn: "Build an export packing bench in the Crate Stencil style. Put a crate side on the left and a docket on the right for consignee, port, gross and net weight, with fragile, keep dry and this way up. The stencil lettering follows the form, and a sprayed case is entered on the packing list below. Ask for a recheck when net exceeds gross and flag a two-person lift at 50 kg or more.",
    },
    {
      title: "咖啡豆批次页", titleEn: "Coffee lot page",
      description: "把产地、批号和净重写成麻袋唛头。",
      descriptionEn: "Set origin, lot number and net weight as a sack mark.",
      prompt: "用箱唛风格设计一页咖啡生豆批次介绍。首屏是一整面箱板，喷上产地、处理站、批号和净重。下面用单据样式列出海拔、处理法、杯测记录和到港日期，正文用普通无衬线体。主按钮是申请寄样，做成刷黄漆的木块。",
      promptEn: "Design a green coffee lot page in the Crate Stencil style. Open with a full case side sprayed with origin, station, lot number and net weight. List altitude, process, cupping notes and arrival date on a docket below, with body copy in a plain sans. The main button requests a sample and is a block painted yellow.",
    },
  ],
};

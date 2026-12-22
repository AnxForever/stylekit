import type { DesignSpec } from "../types";

export const crateStencilSpec: DesignSpec = {
  slug: "crate-stencil",
  name: "箱唛",
  nameEn: "Crate Stencil",
  sourceUrl: "https://yophon.github.io/1001-pages/pages/stencil/",
  cover: "/styles/crate-stencil.svg",
  theme: "light",
  northStar: { zh: "隔着一个泊位也能读出这箱货去哪。", en: "Readable from across the berth: whose case it is and where it goes." },
  summary: {
    zh: "箱唛把出口木箱的侧板当作版面。胶合板围一圈松木边框，收货人用镂空大字占满箱面，目的港、箱号和重量压在底边，搬运标志集中在右侧。字的断口来自模板工艺，每块箱面只喷一种主漆色，易碎标志可以另用红漆。飞漆和漆泪只出现在大字边缘，说明这是喷上去的。填写和查阅用的内容放在马尼拉纸单据上，换成普通无衬线体，小字不受质感影响。往下换成别的实物：黄铜字模、蓝色钢桶、绿色集装箱。黄色只给主操作、当前箱和危险品区，红色只给易碎、禁止和错误。",
    en: "Crate Stencil treats the side of an export case as the page. Plywood sits in a pine frame, the consignee fills the panel in bridged capitals, port, case number and weights rest on the lower edge, and handling marks gather on the right. The gaps in the letters come from the plate, and each face takes one main colour of paint, with red allowed for the fragile mark. Overspray and runs stay at the edge of the largest lettering as evidence of spraying. Anything to fill in or read closely moves to a manila docket set in a plain sans, so texture never touches small type. Further down the objects change: brass type, blue drums, a green container. Yellow is for the main action, the current case and dangerous goods; red is for fragile marks, prohibitions and errors.",
  },
  colors: [
    { name: "黑漆", nameEn: "Black paint", value: "#171512", group: "brand", token: "--paint", role: { zh: "唛头、正文、黑线、页眉和页脚。", en: "Marks, text, rules, header and footer." } },
    { name: "胶合板", nameEn: "Plywood", value: "#dcc49c", group: "surface", token: "--ply", role: { zh: "喷主唛的箱面，也是素板按钮的底色。", en: "The face that takes the main mark, and the bare button." } },
    { name: "松木", nameEn: "Pine", value: "#c99d62", group: "surface", token: "--pine", role: { zh: "箱面边框和按钮四边。", en: "Frame of a case side and the edges of a button." } },
    { name: "马尼拉纸", nameEn: "Manila", value: "#efe4c8", group: "surface", token: "--manila", role: { zh: "单据、表格和黑底上的反白字。", en: "Dockets, lists and reversed text on black." } },
    { name: "水泥灰", nameEn: "Concrete", value: "#c4c1b8", group: "surface", token: "--concrete", role: { zh: "页面底色，让木料和纸从地面上分开。", en: "Page ground that separates timber and paper from the floor." } },
    { name: "警示黄", nameEn: "Caution yellow", value: "#e0b11c", group: "accent", token: "--caution", role: { zh: "主操作、当前箱和双人搬运斜纹。", en: "Main action, current case and two-person-lift stripes." } },
    { name: "红漆", nameEn: "Red paint", value: "#a5211a", group: "accent", token: "--fragile", role: { zh: "易碎标志和错误信息。", en: "Fragile mark and error messages." } },
    { name: "钢桶蓝", nameEn: "Drum blue", value: "#2b5675", group: "accent", token: "--drum", role: { zh: "只用于危险品钢桶。", en: "Steel drums for dangerous goods only." } },
    { name: "集装箱绿", nameEn: "Container green", value: "#2d6553", group: "accent", token: "--container", role: { zh: "只用于装柜剖面的箱体。", en: "Walls of the container cutaway only." } },
    { name: "赭褐", nameEn: "Umber", value: "#4b3a22", group: "neutral", token: "--umber", role: { zh: "木板和纸面上的次要文字。", en: "Secondary text on timber and paper." } },
  ],
  fonts: [
    {
      family: "Stardos Stencil", substitute: "Noto Sans SC, serif", weights: [700], sizes: [28, 48, 76, 128],
      lineHeight: { display: 0.98, heading: 1, body: 1.2 }, tracking: { display: "0.01em", label: "0.04em" },
      role: { zh: "收货人、页面大标题和大号箱号，拉丁字母用大写。", en: "Consignee, page titles and large case numbers, in capitals." }, token: "--font-name",
    },
    {
      family: "Allerta Stencil", substitute: "Noto Sans SC, sans-serif", weights: [400], sizes: [16, 18, 20, 24, 40],
      lineHeight: { display: 1.1, heading: 1.2, body: 1.2 }, tracking: { display: "0.04em", label: "0.05em" },
      role: { zh: "目的港、箱号、重量、按钮和输入内容。", en: "Port, case number, weights, buttons and typed entries." }, token: "--font-data",
    },
    {
      family: "Noto Sans SC", substitute: "PingFang SC, Microsoft YaHei, sans-serif", weights: [900], sizes: [20, 48, 64, 128],
      lineHeight: { display: 1.1, heading: 1.1, body: 1.4 }, tracking: { display: "0", label: "0.1em" },
      role: { zh: "中文唛头和标题。44px 以上切出断口，更小的字保持完整。", en: "Chinese marks and titles. Bridges are cut from 44px up; smaller characters stay whole." }, token: "--font-cjk",
    },
    {
      family: "Arial", substitute: "Helvetica, PingFang SC, Microsoft YaHei, sans-serif", weights: [400, 700], sizes: [14, 16, 17],
      lineHeight: { display: 1.2, heading: 1.3, body: 1.55 }, tracking: { display: "0", label: "0" }, features: ["tnum"],
      role: { zh: "正文、表单标签、说明和表格文字。", en: "Body copy, form labels, notes and list text." }, token: "--font-text",
    },
  ],
  typeScale: [
    { role: "display", font: "Stardos Stencil", weight: 700, size: 128, lineHeight: 0.98, token: "--text-display" },
    { role: "heading", font: "Stardos Stencil", weight: 700, size: 76, lineHeight: 0.98, token: "--text-heading" },
    { role: "subheading", font: "Stardos Stencil", weight: 700, size: 48, lineHeight: 1, token: "--text-subheading" },
    { role: "data", font: "Allerta Stencil", weight: 400, size: 20, lineHeight: 1.2, token: "--text-data" },
    { role: "body", font: "Arial", weight: 400, size: 16, lineHeight: 1.55, token: "--text-body" },
    { role: "label", font: "Arial", weight: 700, size: 14, lineHeight: 1.3, token: "--text-label" },
  ],
  spacing: { base: 4, density: "comfortable", scale: [4, 8, 12, 16, 24, 36, 56, 72, 104], maxWidth: 1536, sectionGap: 104, cardPadding: 24, elementGap: 12 },
  radii: [
    { element: "cards", value: "3px" }, { element: "buttons", value: "3px" },
    { element: "inputs", value: "2px" }, { element: "dockets", value: "0" },
  ],
  surfaces: [
    { level: 0, name: "Concrete", value: "#c4c1b8", purpose: "Page ground. Section titles are painted straight onto it." },
    { level: 1, name: "Timber", value: "#dcc49c", purpose: "Case sides, large and small." },
    { level: 2, name: "Manila", value: "#efe4c8", purpose: "Dockets, lists and stencil plates that lie on top." },
    { level: 3, name: "Black paint", value: "#171512", purpose: "Header, footer, the type bench and selected handling marks." },
  ],
  elevation: [
    { name: "Block", value: "0 3px 0 #80592a" },
    { name: "Resting on the floor", value: "0 18px 26px -20px rgb(23 21 18 / .7)" },
    { name: "Stencil plate", value: "drop-shadow(0 2px 2px rgb(40 24 6 / .5))" },
  ],
  components: [
    {
      name: "Painted block", role: { zh: "主操作和次操作", en: "Main and secondary actions" },
      construction: { zh: "松木边 4–5px，正面刷一层平漆，底部一道 3px 硬影。按下时整块下沉 3px，影子消失。每屏只有一块刷黄漆。", en: "A 4 to 5px pine edge around a flat painted face, with a hard 3px underside. The block sinks 3px on press and the underside goes. Only one block per screen is yellow." },
      sizes: "min-height: 44px; padding: 8px 24px", states: "rest, hover, pressed, disabled, focus-visible",
    },
    {
      name: "Case side", role: { zh: "展示主唛的整面箱板", en: "Full panel carrying the main mark" },
      construction: { zh: "松木边框围胶合板。收货人左对齐，一行或两行取字更大的排法；目的港和数据行贴底，搬运标志在右侧。手机上改成竖箱，搬运标志移到最下。", en: "Pine frame around plywood. The consignee aligns left on one or two lines, whichever sets larger. Port and data sit at the bottom with handling marks on the right. On phones the case stands upright and the marks move below." },
      sizes: "3:2 wide, 640:860 on phones", states: "plate on, spraying, painted",
    },
    {
      name: "Stencil plate", role: { zh: "先预览，再喷到箱面", en: "Preview before paint" },
      construction: { zh: "浸油牛皮纸板四角贴遮蔽胶带，字孔透出木纹，孔边有旧漆。漆只从字孔和板外落到木头上，盖满九成后才能揭板。喷得厚的地方揭开后会淌漆。", en: "Oiled card held by masking tape at the corners. Wood shows through the openings and old paint rims them. Paint reaches the wood only through the openings and past the edge. The plate lifts once nine tenths of the lettering is covered, and heavy spots run." },
      sizes: "inset 2% inside the frame", states: "clean, partly covered, ready, lifted",
    },
    {
      name: "Docket", role: { zh: "填写唛头内容", en: "Form for the mark" },
      construction: { zh: "马尼拉纸切去右上角，标签在栏位上方，填写内容用模板字显示。错误写在操作按钮上方，说明该核对什么。", en: "Manila sheet with the top right corner cut. Labels sit above the fields and entries appear in stencil capitals. Errors sit above the action and say what to check." },
      sizes: "width: 320–400px; field height: 44px", states: "editing, locked after painting, error",
    },
    {
      name: "Packing-list row", role: { zh: "逐箱核对", en: "Case by case check" },
      construction: { zh: "大号箱号打头，接货名与重量、搬运标志、状态。黑线分行，当前箱整行变黄。毛重 50 公斤起加双人搬运标签，四周用斜纹。", en: "A large case number leads, followed by contents and weights, handling marks and status. Black rules divide rows and the current case turns yellow. From 50 kg gross the row carries a two-person-lift tag edged in stripes." },
      sizes: "min-height: 76px; 2px rules", states: "waiting, on the bench, marked",
    },
    {
      name: "Brass type", role: { zh: "临时拼一个收货人", en: "Set a name without cutting a plate" },
      construction: { zh: "黄铜块一字一块，字孔周围留着旧漆。排在黑底的木架上，点一块加一个字，拼好送到箱板。", en: "One brass block per character, with old paint around the opening. Blocks stand on a wooden rail against black. Each press adds a character, and the finished name goes to the crate." },
      sizes: "13 per row on wide screens, 7 on narrow; min 44px", states: "rest, hover, pressed, rail full",
    },
    {
      name: "Hazard drum", role: { zh: "展示危险品类别", en: "Show a dangerous goods class" },
      construction: { zh: "蓝色钢桶带两道桶箍，正中一张运输菱形标签，下方喷白色 UN 编号。选中后桶下出现托盘，旁边的牌子说明能否同箱，冲突时变红。", en: "A blue drum with two hoops, a transport hazard diamond in the middle and a white UN number below. A chosen drum stands on a pallet, and the sign beside it says whether the goods may share a container, turning red when they may not." },
      sizes: "aspect-ratio: 8 / 11", states: "on the floor, on the pallet",
    },
    {
      name: "Container bay", role: { zh: "把喷好的箱子码进柜里", en: "Stow marked cases" },
      construction: { zh: "拆掉侧壁的绿色瓦楞箱体，四列两层，底下是木地板，两端标出前后重量。空位用虚线框，拿着箱子时能放的位置变黄。放不下时说明原因。", en: "A green corrugated container with its side removed, four columns by two levels, a timber floor and the weight of each half below. Empty places are dashed, and those that fit the case in hand turn yellow. A refused place says why." },
      sizes: "place: 3 / 2; case fills the place", states: "empty, open to the held case, stowed",
    },
  ],
  imagery: { zh: "用胶合板、松木、黄铜、钢桶和水泥这几种实材的纹理，不用仓库照片。搬运标志按 ISO 780 画成单色实心图形，并配文字。", en: "Use the textures of plywood, pine, brass, steel drums and concrete rather than warehouse photography. Draw handling marks as solid single-colour ISO 780 shapes with a written label." },
  layout: { zh: "宽屏左侧放箱面，右侧放单据，滚动时箱面停在视野内。下方依次是通栏黑底的字模台、装箱单、标全标志的大木箱、上下压着斜纹的通栏黄色危险品区，最后是集装箱剖面。水泥底和通栏色块交替出现。窄屏先箱面后单据，表格行折成两层，字模每行七块，集装箱仍是四列，箱上只留箱号和标志。", en: "On wide screens the case side sits left and stays in view while the docket scrolls on the right. Below come a full-width black type bench, the packing list, one case carrying every mark, a full-width yellow dangerous goods area edged in stripes, and a container cutaway. Concrete and full-width colour alternate. On narrow screens the case comes first, list rows fold to two levels, type sits seven to a row, and the container keeps four columns with only numbers and marks on the cases." },
  dos: [
    { zh: "主唛用 Stardos Stencil 大写，数据行用 Allerta Stencil；中文用最粗的黑体，大字切出断口。", en: "Set main marks in Stardos Stencil capitals and data lines in Allerta Stencil. Use the heaviest Chinese sans and cut bridges into large characters." },
    { zh: "信息顺序固定：收货人、目的港、箱号、毛重、净重，搬运标志集中在一侧。", en: "Keep the order fixed: consignee, port, case number, gross, net, with handling marks grouped on one side." },
    { zh: "一块箱面只用一种主漆色，默认黑漆 #171512；易碎标志可以单独用红漆。", en: "Use one main paint colour per face, black #171512 by default. The fragile mark alone may be red." },
    { zh: "胶合板 #dcc49c 放主唛，松木 #c99d62 做边框，单据用马尼拉纸 #efe4c8。", en: "Put main marks on plywood #dcc49c, frame it in pine #c99d62 and set documents on manila #efe4c8." },
    { zh: "按钮做成刷了漆的木块：四边露出松木，按下时下沉 3px。", en: "Build buttons as painted blocks: pine shows on all four edges and the block sinks 3px on press." },
    { zh: "警示黄 #e0b11c 只给主操作、当前箱和危险品区，红漆 #a5211a 只给易碎、禁止和错误。", en: "Reserve yellow #e0b11c for the main action, the current case and the dangerous goods area, and red #a5211a for fragile marks, prohibitions and errors." },
    { zh: "用实物换场景：黄铜字模、蓝色钢桶 #2b5675、绿色集装箱 #2d6553。大块颜色来自货物本身，不另加色块。", en: "Change the scene with real objects: brass type, blue drums #2b5675, a green container #2d6553. Large areas of colour come from the freight itself." },
    { zh: "正文、说明和表单标签用普通无衬线体，保证小字可读。", en: "Set body copy, notes and form labels in a plain sans so small text stays readable." },
  ],
  donts: [
    { zh: "不要倾斜、错位或撞色，那是涂鸦。", en: "Do not tilt, offset or clash colours. That is graffiti." },
    { zh: "不要给正文和小于 20px 的字加飞漆滤镜。", en: "Do not apply the overspray filter to body copy or anything under 20px." },
    { zh: "不要把漆泪画在每个元素上，只留给大字的下沿。", en: "Do not hang drips on every element. Keep them under the largest letters." },
    { zh: "不要用圆角胶囊、渐变按钮和毛玻璃。", en: "Avoid pills, gradient buttons and frosted glass." },
    { zh: "不要自造搬运标志，按 ISO 780 的图形画，并配上文字。", en: "Do not invent handling marks. Follow the ISO 780 shapes and label them in words." },
    { zh: "不要把警示斜纹当装饰边框，只标出真正需要注意的地方。", en: "Do not use hazard stripes as a border. Mark only what needs caution." },
  ],
  promptGuide: {
    quickColors: { paint: "#171512", ply: "#dcc49c", pine: "#c99d62", manila: "#efe4c8", concrete: "#c4c1b8", caution: "#e0b11c", fragile: "#a5211a" },
    prompts: [
      { zh: "用箱唛风格做一个出口包装工位页面。左侧是木箱侧板，右侧单据可填收货人、目的港、毛重、净重，勾选易碎、怕雨、向上。填写时箱面上的模板字同步变化，喷完后记入下方装箱单。净重大于毛重时提示核对磅单，50 公斤及以上标出双人搬运。", en: "Build an export packing bench in the Crate Stencil style. Put a crate side on the left and a docket on the right for consignee, port, gross and net weight, with fragile, keep dry and this way up. The stencil lettering follows the form, and a sprayed case is entered on the packing list below. Ask for a recheck when net exceeds gross and flag a two-person lift at 50 kg or more." },
      { zh: "用箱唛风格设计一页咖啡生豆批次介绍。首屏是一整面箱板，喷上产地、处理站、批号和净重。下面用单据样式列出海拔、处理法、杯测记录和到港日期，正文用普通无衬线体。主按钮是申请寄样，做成刷黄漆的木块。", en: "Design a green coffee lot page in the Crate Stencil style. Open with a full case side sprayed with origin, station, lot number and net weight. List altitude, process, cupping notes and arrival date on a docket below, with body copy in a plain sans. The main button requests a sample and is a block painted yellow." },
    ],
  },
  similar: [
    { name: "Graffiti Street", slug: "graffiti-street", why: { zh: "都用喷漆。涂鸦倾斜、撞色、即兴，箱唛左对齐、单色、每箱一致。", en: "Both use spray paint. Graffiti tilts, clashes and improvises; a shipping mark aligns left, uses one colour and repeats exactly." } },
    { name: "Transit Wayfinding", slug: "transit-wayfinding", why: { zh: "都服务于远距离阅读。导视靠色标和箭头，箱唛靠固定顺序和模板字。", en: "Both are read at a distance. Wayfinding relies on colour keys and arrows, shipping marks on fixed order and stencil capitals." } },
    { name: "Risograph", slug: "risograph", why: { zh: "都保留印制痕迹。孔版印刷有网点和套印误差，箱唛只有字边飞漆。", en: "Both keep traces of the process. Riso shows screens and misregistration; a stencil shows overspray at the edge of a letter." } },
  ],
  customSections: [
    {
      title: { zh: "断口怎么切", en: "Cutting the bridges" },
      body: { zh: "拉丁字母直接用模板字体，断口已在字形里。中文没有通用的模板字体：先找出每个封闭的字腔，再从最短的笔画处切一道连到外面，字腔较大时在对面再切一道。断口宽约为字号的 4.5%。实际像素低于 44px 的字不切，切了会糊成一团。", en: "Latin type uses stencil fonts whose bridges are already drawn. Chinese has no common stencil face, so find each enclosed counter and cut through the shortest stroke to the outside, with a second cut opposite when the counter is large. A bridge is about 4.5% of the type size. Characters under 44 device pixels stay whole because the cuts would close up." },
    },
    {
      title: { zh: "喷涂与减少动态效果", en: "Spraying and reduced motion" },
      body: { zh: "按住拖动可以手喷，按钮会整板喷一遍，两种方式结果相同。用户选择减少动态效果时，喷涂、揭板和漆泪直接显示最终状态。", en: "Hold and drag to spray by hand, or press the button to cover the whole plate. Both reach the same result. With reduced motion, spraying, lifting and runs go straight to their final state." },
    },
  ],
  completeness: "full",
};

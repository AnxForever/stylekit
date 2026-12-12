import type { DesignStyle } from "./types";

export const cyanotypeAtlas: DesignStyle = {
  slug: "cyanotype-atlas",
  name: "蓝晒图鉴",
  nameEn: "Cyanotype Atlas",
  description: "普鲁士蓝感光纸上，海藻与蕨叶留下浅色负像。用斜体学名、图版号与细线题签编排可翻阅的自然史图鉴。",
  descriptionEn: "Pale impressions of seaweed and ferns on Prussian blue paper, indexed by italic botanical names, plate numbers and finely ruled captions.",
  cover: "/styles/cyanotype-atlas.svg",
  category: "retro",
  styleType: "visual",
  tags: ["retro", "texture-heavy", "high-contrast", "responsive"],
  compatibleWith: ["split-screen", "horizontal-gallery", "magazine-grid"],
  keywords: ["蓝晒", "蓝印法", "普鲁士蓝", "感光纸", "植物图鉴", "标本", "海藻", "蕨类", "负像"],
  colors: { primary: "#083e78", secondary: "#f3f1de", accent: ["#082b55", "#a5d2e1", "#d6e9e8"] },
  keywordsEn: ["cyanotype", "photogram", "Prussian blue", "botanical atlas", "herbarium", "seaweed", "fern"],
  philosophy: `把界面当作一册接触印相。阳光照到的感光纸显蓝，标本挡光的部分留白；薄叶透光，重叠的枝条反而更亮。
每张图版只讲一个物种。让读者先沿着枝杈看，再读边上的学名与辨认要点，最后回到索引比较。`,
  philosophyEn: `Lay out a book of contact prints. Exposed paper turns blue, blocked light leaves paper showing, thin blades admit some light and crossing stems print paler still.
Give each species a sheet. Let the eye follow the forks, find the name and diagnostic feature in the margin, then turn back to the index for comparison.`,
  doList: [
    "以 #083e78 铺满图版，用 #f3f1de 留出不透光的部分。",
    "从同一附着点画出渐窄的分枝，保留枝间的蓝色空隙。",
    "用浅青过渡表现薄膜透光，纸纹只落在图像层。",
    "属名和种加词用斜体衬线，命名人和科名用正体。",
    "以等宽图版号连接目录、图像和观察记录。",
    "翻页时同步更新题签和图像，键盘焦点留在翻页键上。",
    "窄屏先排整株再排题签，保留可达的局部观察入口。",
  ],
  doListEn: [
    "Flood the sheet with #083e78 and reserve #f3f1de for opaque tissue.",
    "Taper branches from a common attachment and leave blue channels between them.",
    "Use pale cyan for transmitted light and keep grain off the type.",
    "Italicize the binomial in serif type; set authority and family upright.",
    "Link the index, print and notes with the same monospaced plate number.",
    "Turn image and caption together without moving focus off the paging control.",
    "Stack the whole specimen above the caption on narrow screens; keep detail access in reach.",
  ],
  dontList: [
    "不用蓝图网格、霓虹描边或光晕。",
    "不拿色块、叶片图标或镜像花纹代替真实分枝。",
    "不把文字压在标本轮廓上，不对整页文字加噪点。",
    "不用悬浮卡片、胶囊标签和厚阴影。",
    "不挪用馆藏图像或编造采集地、日期、比例尺。",
  ],
  dontListEn: [
    "No drafting grids, neon contours or luminous halos.",
    "Never substitute abstract shapes, leaf icons or mirrored motifs for branching anatomy.",
    "Do not run type across the silhouette or apply noise to text.",
    "Avoid floating panels, capsule tags and deep shadows.",
    "Do not borrow museum images or invent collection sites, dates or scale bars.",
  ],
  aiRules: `画一张蓝晒接触印相，给标本约六成版宽，其余留给题签。沿生长方向画连续的分枝与不等长末梢，以纸白叠浅青表现遮光差异，纸面有轻微不均匀的显色。学名斜体，图版号等宽，观察句指出可见特征。
用单像素线和直角组织导航。上一张、下一张及目录共用选中项，焦点清楚，切换可读屏。手机上题签下移，输入字号至少 16px。不要自动轮播、装饰色团、复刻馆藏或虚构出处。`,
  aiRulesEn: `Compose one contact print, about three fifths specimen and two fifths caption. Trace continuous branching to unequal tips; overlap paper and pale cyan where light is blocked and let the coating vary slightly. Pair an italic binomial with a mono plate number and a sentence identifying a visible feature.
Use square controls and 1px rules. Previous, next and index share selection; show focus and announce changes. Move the caption below the print on phones and keep inputs at least 16px. No autoplay, decorative blobs, museum reproductions or invented provenance.`,
  components: {
    button: {
      name: "翻页键", nameEn: "Plate turn",
      description: "纸白底与深蓝字标出下一张。", descriptionEn: "A paper reserve with dark lettering for advancing the volume.",
      code: `<button type="button" className="min-h-11 rounded-none border border-[#f3f1de] bg-[#f3f1de] px-5 font-mono text-sm text-[#082b55] hover:bg-[#d6e9e8] focus-visible:outline-2 focus-visible:outline-offset-4">Next plate →</button>`,
    },
    card: {
      name: "标本题签", nameEn: "Specimen label",
      description: "直角蓝版上标注编号、学名和科名。", descriptionEn: "A numbered blue slip for the species and family.",
      code: `<article className="rounded-none border border-[#a5d2e1] bg-[#083e78] p-5 font-serif text-[#f3f1de]">
  <p className="font-mono text-xs tracking-widest">PL. I</p>
  <h2 className="my-2 text-3xl"><i lang="la">Chondrus crispus</i></h2>
  <p>Gigartinaceae</p>
</article>`,
    },
    input: {
      name: "检索栏", nameEn: "Index lookup",
      description: "在反白纸面按名称查找图版。", descriptionEn: "Look up a plate by name on the uncoated margin.",
      code: `<label className="grid gap-2 font-serif text-[#082b55]">Species
  <input type="search" className="min-h-11 rounded-none border border-[#083e78] bg-[#f3f1de] px-3 font-serif text-base text-[#082b55] focus-visible:outline-2 focus-visible:outline-offset-4" />
</label>`,
    },
    nav: {
      name: "卷首目录", nameEn: "Volume contents",
      description: "用细线分开目录与正文。", descriptionEn: "A ruled line separates the contents from the plate.",
      code: `<nav aria-label="Volume" className="flex gap-6 border-b border-[#a5d2e1] bg-[#083e78] p-4 font-serif text-[#f3f1de]"><a href="#plate">Plate</a><a href="#index">Index</a></nav>`,
    },
    hero: {
      name: "图版卷首", nameEn: "Frontispiece",
      description: "整张蓝晒图版与纸质题签。", descriptionEn: "A full impression with a paper caption.",
      code: `<figure id="plate" className="bg-[#083e78] text-[#f3f1de]">
  <img src="/styles/cyanotype-atlas.svg" alt="Pale, forked blades of Irish moss on blue paper" width="1200" height="630" />
  <figcaption className="border-t border-[#a5d2e1] p-4 font-serif">I. <i lang="la">Chondrus crispus</i> Stackhouse</figcaption>
</figure>`,
    },
    footer: {
      name: "卷尾题记", nameEn: "Colophon",
      description: "用小号正体说明图版来源。", descriptionEn: "A short upright provenance note.",
      code: `<footer className="border-t border-[#083e78] bg-[#f3f1de] py-4 font-serif text-sm text-[#082b55]">Volume I · Original digital studies</footer>`,
    },
  },
  globalCss: `:root {
  --atlas-blue: #083e78;
  --atlas-paper: #f3f1de;
  --atlas-ink: #082b55;
  --atlas-wash: #a5d2e1;
  --atlas-veil: #d6e9e8;
}
.atlas-plate { background: var(--atlas-blue); color: var(--atlas-paper); font-family: Georgia, serif; }
.atlas-plate :focus-visible { outline: 2px solid var(--atlas-paper); outline-offset: 4px; }`,
  examplePrompts: [
    {
      title: "潮间带", titleEn: "Between tides",
      description: "对比两种藻体。", descriptionEn: "Compare two seaweed silhouettes.",
      prompt: "制作中英双语蓝晒海藻图册。用原创负像对比扁平分叉与成对气囊，在题签写学名和辨认线索。提供可循环翻页和放大细节的键盘控件。",
      promptEn: "Build a bilingual seaweed folio with original contact prints. Contrast flat forks with paired air bladders. Pair scientific names with identification cues and add keyboard-accessible wraparound paging and detail views.",
    },
    {
      title: "蕨叶索引", titleEn: "Fern register",
      description: "从目录找到单株记录。", descriptionEn: "Find a single frond from the register.",
      prompt: "用蓝晒图鉴风格设计蕨类索引，按科名或学名查找，给无结果状态提供清除按钮。手机上在叶片下方显示题签和独立笔记。",
      promptEn: "Design a cyanotype fern index searchable by family or binomial, with a reset for empty results. On mobile, place labels and per-frond observations below each print.",
    },
  ],
};

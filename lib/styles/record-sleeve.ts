import type { DesignStyle } from "./types";

export const recordSleeve: DesignStyle = {
  slug: "record-sleeve",
  name: "黑胶唱片封套",
  nameEn: "Record Sleeve",
  description: "暖纸上只印炭黑与朱红。巨幅字母切入封套边缘，剪纸扇面与唱片沟纹相接，曲序和内页手记沿另一侧排开。",
  descriptionEn: "Charcoal and vermilion on warm stock. Oversized letters run off the jacket, a cut-paper fan meets the record grooves, and a ruled insert carries the running order and liner notes.",
  cover: "/styles/record-sleeve.svg",
  styleType: "visual",
  category: "retro",
  tags: ["retro", "high-contrast", "texture-heavy", "responsive"],
  compatibleWith: ["split-screen", "asymmetric-grid"],
  keywords: ["黑胶唱片", "唱片封套", "爵士乐", "双色套印", "剪纸", "超大字体", "曲目手记"],
  colors: { primary: "#161510", secondary: "#f6edcf", accent: ["#ff5026"] },
  keywordsEn: ["vinyl", "record jacket", "jazz", "two-ink print", "paper cut", "oversized type", "liner notes"],
  philosophy: "远看先认出扇形与五个粗字母，近看才发现纸缝里伸出一只鸟。让封套和内页分工：图形可以被裁，曲序和故事必须完整。",
  philosophyEn: "From across the shop, see a fan and five heavy letters. Up close, find a bird between the cuts. Divide the work between jacket and insert: crop the picture, keep the running order and the stories whole.",
  doList: [
    "让方封套占据主位，露出半张带槽纹的黑胶。",
    "用炭黑排正文，朱红印扇面和选中签，暖纸留白。",
    "把标题当成剪纸，越过裁线后再用正文写全唱片名。",
    "把网点和偏版十字留在图版内。",
    "以面号、曲序、曲名和等宽时长排出曲表。",
    "切面时同步圆标和手记，键盘焦点留在原控件上。",
  ],
  doListEn: [
    "Lead with a square jacket and leave half the grooved disc exposed.",
    "Print copy in charcoal, reserve vermilion for the fan and active tab, and let stock show through.",
    "Cut display letters past the trim and repeat the full release name in live type.",
    "Confine screen dots and offset register crosses to the illustration.",
    "Align side, cut, title and tabular time in the running order.",
    "Update the label and notes with the side; leave focus on the control.",
  ],
  dontList: [
    "不用第三种油墨或渐变模拟反光。",
    "不要用网点覆盖小字或焦点框。",
    "不裁切曲名，不把操作文字烘进图像。",
    "没有音源就不摆播放键、进度条或旋转唱片。",
    "不用历史封套、厂牌商标或乐手照片作底稿。",
  ],
  dontListEn: [
    "Avoid a third ink or gradient glare.",
    "Never screen small type or focus cues.",
    "Never clip track names or bake controls into an image.",
    "Without audio, omit transport, scrubbers and spinning discs.",
    "Do not trace historic jackets, label marks or session portraits.",
  ],
  aiRules: `先确定唱片、演奏者、片号和两面曲序，再画一张原创方封套。
- 暖纸 #f6edcf 不算油墨；只用炭黑 #161510 和朱红 #ff5026。小字用炭黑，纸色反字仅放在炭黑上。
- 大字出血、剪纸露白、扇形只占半版。偏版十字、磨痕和网点不要穿过正文。
- 唱片露出圆标，封套之外用可选文本重排唱片名。窄屏将曲表移到封套下方。
- 选面和选曲用至少 44px 高的按钮、可见焦点和按下语义；同步圆标、时长与手记。无音频不模拟播放。标明虚构内容。`,
  aiRulesEn: `Start with a release, act, catalogue number and two sides of tracks. Draw a new square jacket.
- Stock #f6edcf is unprinted. Use only charcoal #161510 and vermilion #ff5026. Set fine type in charcoal, reversing to stock only over charcoal.
- Bleed the title, cut out negative space and fan shapes across half the square. Keep offset marks, scuffs and halftone off reading copy.
- Expose the label and repeat the title as selectable text. Move the index below the jacket on small screens.
- Side and cut buttons need 44px targets, visible focus and pressed semantics. Keep disc, timings and notes in sync. Identify fiction and never simulate playback.`,
  components: {
    button: {
      name: "曲目签", nameEn: "Cut tab",
      description: "朱红底炭黑字，跳至手记。", descriptionEn: "A spot-ink link to the track note.",
      code: `<a className="inline-flex items-center min-h-11 rounded-none border-2 border-[#161510] font-mono font-bold focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#161510] bg-[#ff5026] px-5 py-3 text-sm text-[#161510] hover:underline" href="#a2">A2 / North Stair</a>`,
    },
    card: {
      name: "曲目手记", nameEn: "Liner note",
      description: "粗线围住标题与短评。", descriptionEn: "A keyline holds a title and a short observation.",
      code: `<article id="a2" className="rounded-none border-2 border-[#161510] bg-[#f6edcf] p-4 text-[#161510]">
  <p className="font-mono text-xs font-bold">OF–037 / A2 / 5:03</p>
  <h3 className="my-2 text-3xl font-black tracking-tighter">North Stair</h3>
  <p>The stairwell echo takes the second saxophone part.</p>
</article>`,
    },
    input: {
      name: "署名线", nameEn: "Byline",
      description: "等宽签名落在墨线上。", descriptionEn: "Set a typewritten credit on a ruled line.",
      code: `<label className="grid gap-2 bg-[#f6edcf] p-3 text-[#161510]">Insert byline
  <input maxLength={36} className="min-h-11 rounded-none border-b-2 border-[#161510] bg-[#f6edcf] px-2 font-mono text-[#161510] placeholder:text-[#161510]/75 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#161510] w-full py-2 text-base" />
</label>`,
    },
    nav: {
      name: "曲序索引", nameEn: "Cut index",
      description: "面号引向内页。", descriptionEn: "A direct index into the insert.",
      code: `<nav aria-label="Track notes" className="flex border-y-2 border-[#161510] bg-[#f6edcf] font-mono text-[#161510]">
  <a href="#a2" className="p-3 underline focus-visible:outline-2">A2 / North Stair</a>
</nav>`,
    },
    hero: {
      name: "封面字样", nameEn: "Cover lettering",
      description: "大字出血，演奏者留在裁线内。", descriptionEn: "Let the title bleed while keeping the act inside trim.",
      code: `<header className="overflow-hidden bg-[#ff5026] text-[#161510]">
  <p className="p-3 font-bold">NERA VALE TRIO</p>
  <h1 className="-ml-[.045em] text-[27vw] font-black leading-none tracking-tighter">SPLAY</h1>
</header>`,
    },
    footer: {
      name: "版记", nameEn: "Colophon",
      description: "以双线和片号收尾。", descriptionEn: "Close with a double rule and catalogue number.",
      code: `<footer className="border-t-4 border-double border-[#161510] bg-[#f6edcf] py-3 font-mono text-sm text-[#161510]">Odd Fold / OF–037 / 33⅓ RPM</footer>`,
    },
  },
  globalCss: `:root {
  --sleeve-ink: #161510;
  --sleeve-stock: #f6edcf;
  --sleeve-spot: #ff5026;
}
.sleeve-cut { font-variant-numeric: tabular-nums; border-bottom: 1px solid var(--sleeve-ink); }
.sleeve-cut[aria-pressed="true"] { background: var(--sleeve-spot); color: var(--sleeve-ink); text-decoration: underline; }`,
  examplePrompts: [
    {
      title: "曲目手记", titleEn: "Track notes",
      description: "让读者翻面、逐曲读录音轶事。", descriptionEn: "Let readers turn the disc and inspect session notes.",
      prompt: "为虚构三重奏画一张双色封套。方形图版里用超粗裁边字、朱红剪纸和一枚偏版十字。右栏按 A/B 面列曲目、时长，选曲即显示一条录音手记。手机先看封套再看曲表。不要播放键。",
      promptEn: "Draw a two-ink jacket for an imaginary trio. Cut heavy letters into the square, add a vermilion paper shape and one offset cross. Beside it, let readers switch sides and reveal a session anecdote for each timed cut. Stack art above the index on phones. No play button.",
    },
    {
      title: "内页校样", titleEn: "Insert proof",
      description: "把署名和短评排成一张插页。", descriptionEn: "Set a byline and short comment on a loose insert.",
      prompt: "按黑胶唱片封套风格排一张内页。上方标曲序，横线上填署名和短评，可切换纸底或朱红底。预览须保留换行，能清空，说明只在当前页面显示。",
      promptEn: "Set a loose liner insert in Record Sleeve style. Place the cut number over ruled fields for a byline and comment. Offer paper and vermilion proofs with charcoal copy. Keep line breaks, support clearing and say the draft lives on this page only.",
    },
  ],
};

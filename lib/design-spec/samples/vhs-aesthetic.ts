import type { DesignSpec } from "../types";

export const vhsAestheticSpec: DesignSpec = {
  slug: "vhs-aesthetic",
  name: "VHS 美学",
  nameEn: "VHS Aesthetic",
  cover: "/styles/vhs-aesthetic.svg",
  theme: "dark",
  northStar: {
    zh: "停在海岸公路上的一帧。磁带旧了，计数器仍然清楚。",
    en: "A still from the coast road. The tape has aged; the counter is still legible.",
  },
  summary: {
    zh: "把画面、屏显与机器外壳分成三层。夕阳、架空线和水面倒影承受色偏与扫描线；屏显在四角标注状态、带速、日期与带内位置；机身用深色塑料、泛黄纸签与有行程感的实体键。播放进度来自同一条秒轴，暂停时连卷盘一起停住。",
    en: "Separate the picture, the on-screen display and the chassis. Let the sunset, power lines and reflected light carry the scanlines and chroma drift. Reserve four corners for state, tape speed, recording date and tape position. Outside the picture use dark moulded plastic, aged paper labels and mechanical keys. One clock drives both the counter and the spools; pause holds them together.",
  },
  colors: [
    {
      name: "洋红",
      nameEn: "Magenta",
      value: "#ff00ff",
      group: "brand",
      role: {
        zh: "片名字缘的暖色偏移，不用于小字。",
        en: "Warm fringe of the title lettering, never small type.",
      },
      token: "--color-magenta",
    },
    {
      name: "黑",
      nameEn: "Black",
      value: "#000000",
      group: "surface",
      role: {
        zh: "页面底。录像带的黑场。",
        en: "The page ground — tape black.",
      },
      token: "--color-black",
    },
    {
      name: "青",
      nameEn: "Cyan",
      value: "#00ffff",
      group: "accent",
      role: {
        zh: "片名字缘的冷侧，也单独用于焦点和校准读数。",
        en: "Cool edge of the title, also used alone for focus and tracking readouts.",
      },
      token: "--color-cyan",
    },
    {
      name: "黄",
      nameEn: "Yellow",
      value: "#ffff00",
      group: "accent",
      role: {
        zh: "计数器、播放键与定位点。",
        en: "Tape counter, play key and cue mark.",
      },
      token: "--color-yellow",
    },
    {
      name: "绿",
      nameEn: "Green",
      value: "#00ff00",
      group: "accent",
      role: {
        zh: "「PLAY」指示与状态，出现频率较低。",
        en: "The PLAY indicator and status, used less often.",
      },
      token: "--color-green",
    },
    {
      name: "深紫",
      nameEn: "Deep Violet",
      value: "#1a0a2e",
      group: "surface",
      role: {
        zh: "次级底与渐变的一端，让黑不那么死。",
        en: "Secondary grounds and one end of the gradient, keeping the black from going dead.",
      },
      token: "--color-deep-violet",
    },
  ],
  fonts: [
    {
      family: "JetBrains Mono",
      substitute: "ui-monospace, 'Courier New', monospace",
      weights: [400, 700],
      sizes: [12, 14, 16, 22, 32, 68],
      lineHeight: { display: 0.95, heading: 1.25, body: 1.55 },
      tracking: { display: "-0.055em", label: "0.12em" },
      role: {
        zh: "等宽数字稳住计数器。片名粗斜体紧排，机器铭文全大写疏排。",
        en: "Keep counter digits fixed in width. Set a tight, bold italic title against generously tracked uppercase machine labels.",
      },
      token: "--font-mono",
    },
  ],
  typeScale: [
    { role: "display", weight: 700, size: 68, lineHeight: 0.95, tracking: "-0.055em", token: "--text-display" },
    { role: "heading", weight: 700, size: 32, lineHeight: 1.2, tracking: "0.06em", token: "--text-heading" },
    { role: "subheading", weight: 700, size: 22, lineHeight: 1.3, tracking: "0.06em", token: "--text-subheading" },
    { role: "body-lg", weight: 400, size: 16, lineHeight: 1.5, token: "--text-body-lg" },
    { role: "body", weight: 400, size: 14, lineHeight: 1.55, token: "--text-body" },
    { role: "label", weight: 400, size: 12, lineHeight: 1.45, tracking: "0.12em", token: "--text-label" },
  ],
  spacing: {
    base: 8,
    density: "comfortable",
    scale: [8, 16, 24, 32, 48, 64, 96],
    maxWidth: 1160,
    sectionGap: 24,
    cardPadding: 16,
    elementGap: 16,
  },
  radii: [
    { element: "cards", value: "4px" },
    { element: "buttons", value: "2px" },
    { element: "inputs", value: "2px" },
  ],
  surfaces: [
    { level: 0, name: "Black", value: "#000000", purpose: "页面底" },
    { level: 1, name: "Chassis", value: "#222127", purpose: "机身" },
    { level: 2, name: "Tape label", value: "#ede5cc", purpose: "装入的带号" },
  ],
  elevation: [
    { name: "Title registration", value: "2px 1px #ff00ff, -2px 0 #00ffff" },
    { name: "Counter edge", value: "1px 2px 2px #000000" },
    { name: "Tube edge", value: "inset 0 0 45px #050210aa" },
  ],
  components: [
    {
      name: "Transfer monitor",
      role: { zh: "静帧与片名", en: "Still and title burn-in" },
      construction: {
        zh: "8:5 监视器留出四周 6% 的安全区。左侧片名取画宽的 10%，白字配青、洋红双侧偏移，最多 5px。让太阳落在右侧，别把地平线穿过时间码。",
        en: "Inset the picture titles 6% inside an 8:5 monitor. Set the left title at 10% of picture width in white with opposing cyan and magenta edges capped at 5px. Keep the sun to the right and the horizon clear of the counter.",
      },
    },
    {
      name: "Tape counter",
      role: { zh: "带内位置", en: "Position within the recording" },
      construction: {
        zh: "左上角显示 STILL、PLAY 或 END，右上角显示 SP 或 EP 与带号。左下角固定录制日期，右下角显示黄色 HH:MM:SS。计数器与滑杆共用一个以秒为单位的位置，不能用系统时钟。",
        en: "Put STILL, PLAY or END at top left and SP or EP with the shelf number at top right. Lock the recorded date to the lower left and yellow HH:MM:SS to the right. Bind the counter and slider to the same elapsed seconds, not the wall clock.",
      },
    },
    {
      name: "Tracking control",
      role: { zh: "校准信号", en: "Signal alignment" },
      construction: {
        zh: "画内每 5 个绘图单位一条暗扫描线。磁迹偏差 −8 至 +8，只在画面边缘加入对应高度的静态杂纹。归零清除杂纹，保留扫描线；控制区不受干扰。",
        en: "Repeat a dim scanline every five drawing units inside the image. Map tracking from −8 to +8 to a static dropout band at the upper or lower edge. Zero clears the dropout but leaves the raster. Keep the controls clean.",
      },
    },
    {
      name: "Transport",
      role: { zh: "走带键", en: "Mechanical keys" },
      construction: {
        zh: "四枚键至少高 48px，上沿亮、下沿暗。黄色播放键在两枚跳转键之间，停止键归零。到达片尾后停止并提供重播；定位只在带长范围内进行。",
        en: "Give four keys a light lip, dark base and 48px minimum height. Flank yellow Play with two seek keys. Stop returns to zero. Clamp seeks to tape length and offer Replay at the end.",
      },
    },
    {
      name: "Tape bin",
      role: { zh: "目录与纸签", en: "Index and spine label" },
      construction: {
        zh: "每行列出固定带号、片名与时长。装入行反白并标明已装入；纸签同步显示带号、规格、速度与日期。两卷带的半径随进度反向变化，每带独立保存一个临时定位点。",
        en: "Align shelf number, title and duration in rows. Reverse the loaded row and label it explicitly. Match the paper label to its number, stock, speed and date. Wind the two reels in opposite proportions and keep one temporary cue per tape.",
      },
    },
  ],
  imagery: {
    zh: "用电线杆和护栏的尺度变化拉出海岸纵深，浅色水平短线切出水面反光。缩略图保留片名、太阳、日期与位置条。",
    en: "Use diminishing utility poles and guard rails for coastal depth. Cut reflections into short horizontal strokes. Retain the title, sun, date and position strip in miniature.",
  },
  layout: {
    zh: "上限 1160px，监视器与带库宽度比 1.72:1，间隔 24px。窄屏先放监视器和完整走带键，再放带库。",
    en: "Cap the deck at 1160px. Give the monitor and bin a 1.72:1 ratio and 24px gutter. On narrow screens stack the bin after the monitor and complete transport.",
  },
  dos: [
    { zh: "只在片名上保留双色偏移", en: "Split only the title lettering" },
    { zh: "用等宽数字区分已播和总长", en: "Distinguish elapsed and total time in fixed-width digits" },
    { zh: "通过文字与反白标明当前带", en: "Name and invert the loaded row" },
    { zh: "初始静止，用户主动播放", en: "Start on a still and wait for Play" },
    { zh: "让定位点跟着带号走", en: "Associate cues with shelf numbers" },
    { zh: "注明静帧模拟与无音频", en: "Identify a silent still-frame simulation" },
  ],
  donts: [
    { zh: "不要频闪、抖屏或滚动噪点", en: "No strobes, screen shake or rolling noise" },
    { zh: "不要在回放时显示录制中", en: "Never signal REC during playback" },
    { zh: "不要给录像带分 A、B 面", en: "No reversible A/B sides on a VHS cassette" },
    { zh: "不要把文件名当纸签", en: "No digital file extensions on paper labels" },
    { zh: "不要让扫描线覆盖控件", en: "Keep scanlines off the controls" },
    { zh: "不要靠悬停提供唯一操作入口", en: "Never require hover to load a tape" },
  ],
  promptGuide: {
    quickColors: { text: "#efeee6", background: "#100f14", cyan: "#00ffff", magenta: "#ff00ff", yellow: "#ffe465", label: "#ede5cc" },
    prompts: [
      {
        zh: "绘制海岸录像档案台。电线剪影压住落日，片名紧排粗斜体，画内静态扫描线。A-01 带录于 AUG 24 1989，SP，停在 00:53:47 / 02:14:33。滑杆与卷盘同步，右栏可搜索、定位、校准。不要闪烁。",
        en: "Build a coastal videotape desk. Draw power lines against a sunset, a tight italic title and stationary scanlines inside the image. Hold A-01, AUG 24 1989, SP at 00:53:47 of 02:14:33. Couple the slider to the reels; put search, cue and tracking in the right column. No flashing.",
      },
    ],
  },
  similar: [
    { name: "Broadcast Glitch", why: { zh: "同为电视信号，但故障广播是信号在断，VHS 是磁带在老化", en: "Both broadcast-derived, though broadcast glitch is a failing signal while VHS is an aging tape" } },
    { name: "Glitch Art", why: { zh: "同为故障感，但故障艺术是突发撕裂，VHS 是一贯的介质失真", en: "Both glitchy, though glitch art is sudden rupture while VHS is constant medium distortion" } },
  ],
  completeness: "full",
};

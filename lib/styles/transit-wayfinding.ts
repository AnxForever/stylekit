import type { DesignStyle } from "./types";

export const transitWayfinding: DesignStyle = {
  slug: "transit-wayfinding",
  name: "交通导视",
  nameEn: "Transit Wayfinding",
  description: "用醒目的线路色、字母标记和站台箭头串联换乘图与到站时刻表，让乘客一眼找到目的地和下一步方向。",
  descriptionEn: "Bold route colors, letter codes and platform arrows connect the interchange diagram to the arrivals board so riders can find their destination and next turn at a glance.",
  cover: "/styles/transit-wayfinding.svg",
  category: "modern",
  styleType: "visual",
  tags: ["high-contrast", "colorful", "geometric", "responsive"],
  compatibleWith: ["split-screen"],
  keywords: ["交通导视", "换乘站", "站台指引", "线路图", "到站时刻表", "公共标识", "高对比度"],
  colors: {
    primary: "#101d32",
    secondary: "#f8f7ee",
    accent: ["#ffda39", "#cf302b", "#155cca", "#007555"],
  },
  keywordsEn: ["wayfinding", "transit map", "platform signs", "rail interchange", "arrival board", "timetable"],
  philosophy: `乘客在大厅首先想知道自己在哪，接着才是该往哪走。让站名、线路代号、终点和站台按这个顺序出现。

借鉴金尼尔与卡尔弗特把路口画进标志的思路，把路线、转向和时间排在同一个视野。颜色帮助远看，字母和地名负责近看确认。`,
  philosophyEn: `A rider entering the hall needs to locate themselves before choosing a turn. Present station, line code, terminus and platform in that order.

Adapt Kinneir and Calvert’s idea of putting the junction on the sign. Keep path, turn and time in one field of view. Color works at a distance; letters and place names confirm the choice up close.`,
  doList: [
    "把站名放在首位，英文地名用大小写混排。",
    "线路色与固定字母配对，在站牌、图和时刻表中重复使用。",
    "用粗线表示线路，用白心圆标站，用黑边长环连接同站站台。",
    "用等宽数字右对齐等候时间并注明单位。",
    "箭头紧贴站台号，配合文字说明转向与步行时间。",
    "选择班次后同步更新线路、站台和后续站点。",
    "为触控保留至少 44px 高度，键盘焦点需在深浅底上都可见。",
  ],
  doListEn: [
    "Lead with the station name and keep place names in mixed case.",
    "Repeat a permanent letter with each line color across signs, map and board.",
    "Draw thick tracks, open stop circles and one outlined capsule linking the interchange.",
    "Right-align tabular wait times with explicit units.",
    "Keep arrows next to platform numbers, written turns and walking times.",
    "Update the track, platform and onward stops together when a rider picks a train.",
    "Allow at least 44px of control height and show keyboard focus on both grounds.",
  ],
  dontList: [
    "不要单靠颜色区别线路或选中状态。",
    "不要用滚动字幕或闪烁数字显示到站信息。",
    "不要为装饰添加箭头、虚构换乘点或无关指标。",
    "不要缩小或截断地名以塞进窄屏。",
    "不要复刻真实运营商标志、线路拓扑或专用字体。",
    "不要将演示时刻表标成实时数据。",
  ],
  dontListEn: [
    "Never rely on color alone for a route or selection.",
    "Avoid scrolling captions or flashing arrival times.",
    "Omit decorative arrows, spurious transfers and unrelated metrics.",
    "Do not shrink or truncate place names to fit a narrow screen.",
    "Do not reproduce an operator mark, actual network topology or proprietary lettering.",
    "Never present the example timetable as a live feed.",
  ],
  components: {
    button: {
      name: "指路按钮", nameEn: "Direction key",
      description: "黄色操作面配深色文字与焦点环。",
      descriptionEn: "Yellow action face with dark lettering and a focus ring.",
      code: `<button type="button" className="min-h-11 rounded-none bg-[#ffda39] px-5 py-3 font-bold text-[#101d32] hover:underline active:underline focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#101d32]">All lines</button>`,
    },
    card: {
      name: "站台牌", nameEn: "Platform sign",
      description: "终点、转向和步行时间组成一条指令。",
      descriptionEn: "Combine terminus, turn and walk time into one instruction.",
      code: `<article className="rounded-none border-2 border-[#101d32] bg-[#101d32] p-5 text-[#f8f7ee]">
  <h3 className="text-3xl font-bold">A · East Pier</h3>
  <p>Turn right for platform 2 · 3 min walk</p>
</article>`,
    },
    input: {
      name: "车站检索", nameEn: "Stop lookup",
      description: "用固定标签代替只在输入前可见的提示。",
      descriptionEn: "Keep the stop label visible as the rider types.",
      code: `<label className="grid gap-2 font-bold text-[#101d32]">Find a stop
  <input type="search" className="min-h-11 w-full rounded-none border-2 border-[#101d32] bg-[#f8f7ee] px-3 text-base text-[#101d32] placeholder:text-[#40516a] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#101d32]" />
</label>`,
    },
    nav: {
      name: "大厅索引", nameEn: "Hall index",
      description: "链接到达与出口指引。",
      descriptionEn: "Link arrival and exit signs.",
      code: `<nav className="flex gap-6 bg-[#101d32] px-4 font-bold text-[#ffda39]">
  <a className="py-3 underline" href="#arrivals">Arrivals</a>
  <a className="py-3 underline" href="#exits">Way out</a>
</nav>`,
    },
    hero: {
      name: "站名牌", nameEn: "Station fascia",
      description: "大号站名下面标明当前位置。",
      descriptionEn: "Pair the station name with the current level.",
      code: `<header className="bg-[#101d32] p-6 text-[#f8f7ee]">
  <h1 className="text-4xl font-bold md:text-6xl">Tidecross</h1>
  <p className="text-lg">Interchange · Main hall</p>
</header>`,
    },
    footer: {
      name: "时刻说明", nameEn: "Schedule note",
      description: "说明数据的性质和时段。",
      descriptionEn: "State the source and time window.",
      code: `<footer className="border-t-2 border-[#101d32] py-4 font-bold tabular-nums text-[#101d32]">Sample timetable · 08:40–09:26</footer>`,
    },
  },
  globalCss: `:root {
  --hall: #101d32;
  --enamel: #f8f7ee;
  --signal: #ffda39;
  --line-a: #cf302b;
  --line-b: #155cca;
  --line-c: #007555;
  --slate: #40516a;
}
.arrivals { background: var(--hall); color: var(--enamel); font-variant-numeric: tabular-nums; }
.arrivals :focus-visible { outline: 3px solid var(--signal); outline-offset: -3px; }`,
  aiRules: `先确定当前位置、目的地、站台与步行方向，再排版。
用 #101d32 深蓝与 #f8f7ee 象牙白分开时刻表和线路图；#ffda39 只强调方向、选择和时间。
线路 A/B/C 使用 #cf302b、#155cca、#007555，始终附字母；折线用水平、垂直和 45 度线段。
以同一份站点数据生成地图和时刻表，区分到站时间与步行时间，明确演示数据。筛选时保留终点和站台，重置选中班次。
优先 44px 按钮、可见焦点与静态文字。窄屏分行排列，提供线路图等价文字，不用真实标志或后台指标卡。`,
  aiRulesEn: `Establish origin, destination, platform and walking directions before laying out the page.
Separate the #101d32 board from the #f8f7ee map. Reserve #ffda39 for direction, selection and time.
Use #cf302b, #155cca and #007555 for A, B and C with permanent letters and horizontal, vertical or 45-degree segments.
Drive diagram and board from the same stops. Distinguish walking time from arrival time and label sample data. Retain terminus and platform when filtering; clear the old train selection.
Keep 44px controls, visible focus, steady text, stacked mobile rows and a text equivalent for the map. Avoid real marks and dashboard tiles.`,
  examplePrompts: [
    {
      title: "换乘大厅",
      titleEn: "Interchange hall",
      description: "联动线路图和到站时刻。",
      descriptionEn: "Connect a route diagram to arrival times.",
      prompt: "设计虚构的三线换乘大厅。用深蓝底、黄色方向牌和带字母的三条彩色线路。按到站分钟排序；选择一班车时标出后续站点、站台和步行方向。明确这是示例时刻，支持键盘和窄屏。",
      promptEn: "Design a fictional three-line interchange. Pair a navy board with a yellow direction sign and three letter-coded paths. Sort by minutes to arrival. Selecting a train reveals onward stops, platform and walking directions. Label sample times and support keyboards and narrow screens.",
    },
    {
      title: "码头换乘",
      titleEn: "Pier transfer",
      description: "从栈桥找到下一班渡轮。",
      descriptionEn: "Find the next ferry from a footbridge.",
      prompt: "用交通导视风格设计两座码头间的换乘页，列出渡轮终点、停靠顺序和步行时间。用文字提示来不及赶船的情况并给出下一班时间。保留清楚的焦点和路线代号，拒绝品牌图形。",
      promptEn: "Create a wayfinding page between two piers. List ferry destinations, ordered calls and walking times. Warn in words if the walk exceeds the wait and give the next sailing. Preserve visible focus and route codes without brand graphics.",
    },
  ],
};

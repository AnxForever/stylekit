import type { DesignSpec } from "../types";

export const victorianBotanicalSpec: DesignSpec = {
  slug: "victorian-botanical",
  name: "维多利亚植物",
  nameEn: "Victorian Botanical",
  cover: "/styles/victorian-botanical.svg",
  theme: "light",
  northStar: {
    zh: "钢笔线描的枝叶、旧纸、暗绿与金：一页自然史图鉴。",
    en: "Pen-drawn foliage on aged paper in dark green and gold — a page from a natural history folio.",
  },
  summary: {
    zh: "取一枝可辨认的植物作主图，让枝条斜穿旧纸（#faf5ef）。暗绿刻线交代叶脉，绛红线沿花瓣弯转，金色点到花药为止。把图版号、斜体学名、正体命名人和一则近距离观察写在图旁，勿把整页装进卡片。",
    en: "Let one identifiable branch cross the aged paper (#faf5ef) diagonally. Cut leaf veins in dark green, curve crimson strokes along the petals and reserve gold for the anthers. Set a plate number, italic binomial, upright author and a close observation beside the print. Keep the sheet unboxed.",
  },
  colors: [
    {
      name: "暗绿",
      nameEn: "Dark Green",
      value: "#2d4a2d",
      group: "brand",
      role: {
        zh: "主色：文字、线描与主按钮。植物标本的墨绿。",
        en: "The primary on type, line work and buttons — the green of a pressed specimen.",
      },
      token: "--color-dark-green",
    },
    {
      name: "旧纸",
      nameEn: "Aged Paper",
      value: "#faf5ef",
      group: "surface",
      role: {
        zh: "页面底。带暖调的仿旧纸，像图鉴的页面。",
        en: "The page ground — a warm aged paper, like a folio leaf.",
      },
      token: "--color-aged-paper",
    },
    {
      name: "金",
      nameEn: "Gold",
      value: "#8b6914",
      group: "accent",
      role: {
        zh: "强调与 hover 态：描边、小标记与标题细节。",
        en: "Emphasis and hover on borders, small marks and heading detail.",
      },
      token: "--color-gold",
    },
    {
      name: "绛红",
      nameEn: "Crimson",
      value: "#6b3a3a",
      group: "accent",
      role: {
        zh: "花与果实，出现频率低但很醒目。",
        en: "Blossoms and fruit — infrequent but unmistakable.",
      },
      token: "--color-crimson",
    },
    {
      name: "中绿",
      nameEn: "Mid Green",
      value: "#3d5c3d",
      group: "accent",
      role: {
        zh: "线描的次级线条与叶脉。",
        en: "Secondary line work and leaf veins.",
      },
      token: "--color-mid-green",
    },
    {
      name: "嫩绿",
      nameEn: "Sprout",
      value: "#308323",
      group: "accent",
      role: {
        zh: "新叶与「新增」标记，最亮的一支。",
        en: "New growth and new marks — the brightest tone.",
      },
      token: "--color-sprout",
    },
  ],
  fonts: [
    {
      family: "Cormorant Garamond",
      substitute: "'EB Garamond', Georgia, 'Songti SC', serif",
      weights: [400, 600],
      sizes: [13, 16, 20, 26, 34, 46],
      lineHeight: { display: 1.2, heading: 1.3, body: 1.8 },
      tracking: { display: "0.04em", label: "0.18em" },
      role: {
        zh: "衬线体，标题加 0.04em 字距、标签 0.18em。行高 1.8 让长文像图鉴的说明栏。",
        en: "Serif type: headings at 0.04em, labels at 0.18em, body at 1.8 leading so long copy reads like a plate description.",
      },
      token: "--font-serif",
    },
  ],
  typeScale: [
    { role: "display", weight: 600, size: 46, lineHeight: 1.2, tracking: "0.04em", token: "--text-display" },
    { role: "heading", weight: 600, size: 34, lineHeight: 1.3, token: "--text-heading" },
    { role: "subheading", weight: 400, size: 26, lineHeight: 1.4, token: "--text-subheading" },
    { role: "body-lg", weight: 400, size: 20, lineHeight: 1.75, token: "--text-body-lg" },
    { role: "body", weight: 400, size: 16, lineHeight: 1.8, token: "--text-body" },
    { role: "label", weight: 600, size: 13, lineHeight: 1.6, tracking: "0.18em", token: "--text-label" },
  ],
  spacing: {
    base: 8,
    density: "comfortable",
    scale: [8, 16, 24, 32, 48, 64, 96, 128],
    maxWidth: 1040,
    sectionGap: 112,
    cardPadding: 32,
    elementGap: 24,
  },
  radii: [
    { element: "cards", value: "8px" },
    { element: "buttons", value: "6px" },
    { element: "inputs", value: "6px" },
  ],
  surfaces: [
    { level: 0, name: "Aged Paper", value: "#faf5ef", purpose: "页面底" },
    { level: 1, name: "Green Wash", value: "rgba(45,74,45,0.06)", purpose: "次级区块" },
  ],
  elevation: [
    { name: "Warm green", value: "0 2px 8px rgba(45,74,45,0.10)" },
    { name: "Warm green hover", value: "0 6px 18px rgba(45,74,45,0.14)" },
  ],
  components: [
    {
      name: "Plant Plate",
      role: { zh: "植物线描图版（核心组件）", en: "The botanical plate — the core component" },
      construction: {
        zh: "用正方形画幅容纳一枝山茶，叶缘细齿朝向叶尖，侧脉自中脉分出，花瓣遮住枝叶。依次标出 i 花、ii 花苞、iii 叶；选择部位时放大原画对应区域，同步更新旁注，保留返回整幅图的入口。",
        en: "Fit the camellia spray into a square. Point each tooth towards the leaf tip, branch the veins from the midrib and let petals mask the stem. Key i to the flower, ii to the bud and iii to a leaf. Enlarge the matching region of the same drawing, change the marginal note and keep the whole plate one action away.",
      },
    },
    {
      name: "Fine Card",
      role: { zh: "细线卡片", en: "The fine-line card" },
      construction: {
        zh: "旧纸填充、8px 圆角、1px 暗绿 30% 描边、内边距 32px，阴影 0 2px 8px 暗绿 10%。标题 34px/600 暗绿，正文 16px 行高 1.8。hover 时描边转金 60%、阴影扩到 18px——交互状态的主要变化是那根线换色。",
        en: "Aged paper fill, 8px radius, a 1px dark green border at 30%, 32px padding, shadow 0 2px 8px at 10% green. The title runs 34px/600 in dark green with body at 16px on 1.8 leading. Hover turns the border gold at 60% and widens the shadow to 18px — the line changing color is the interaction.",
      },
      states: "hover: gold border, wider shadow",
    },
    {
      name: "Gold Button",
      role: { zh: "行动按钮", en: "Action button" },
      construction: {
        zh: "操作按钮用暗绿底、旧纸字、6px 圆角，最小高度 44px。悬停时只提亮绿底，焦点加金色外框。图版部位用文字加下划线，不用整排实心按钮。",
        en: "Set paper type on dark green with a 6px radius and a minimum height of 44px. Lighten the ground on hover and outline focus in gold. Use underlined type for figure choices instead of a row of solid buttons.",
      },
      sizes: "padding 12px 28px; label 13px",
      states: "hover: mid green; focus: gold outline; pressed figure: underline",
    },
    {
      name: "Sprig Rule",
      role: { zh: "枝叶分隔线", en: "The sprig divider" },
      construction: {
        zh: "一条 1px 暗绿 30% 的横线，中央嵌入一段 32px 的枝叶线描（两片叶加一截茎），两端延伸出细的卷须。它替代普通分隔线，也是版面上最典型的装饰。",
        en: "A 1px dark green rule at 30% with a 32px sprig drawn at its centre — two leaves on a stem — trailing fine tendrils to either side. It replaces the ordinary divider and is the page's most characteristic ornament.",
      },
    },
    {
      name: "Index Label",
      role: { zh: "图鉴编号", en: "The plate index" },
      construction: {
        zh: "图版用大写罗马数字，局部用小写，如 Pl. III / ii. Bud。标本索引逐行展开观察记录，未经核实不写馆藏、采集者或年代。",
        en: "Use uppercase Roman numerals for plates and lowercase for details: Pl. III / ii. Bud. Open individual observations from the index. Never invent a repository, collector or accession date.",
      },
    },
  ],
  imagery: {
    zh: "外轮廓约 1.5 个绘图单位，排线约 0.7。叶片一面密刻，另一面留白。花瓣上的短线从基部向外散开。只用纸色遮挡后层，勿用实色块、渐变或旋转椭圆替代刻线。",
    en: "Use contours about 1.5 drawing units thick and hatching about 0.7. Ink one half of each leaf more densely. Fan short strokes from the base of each petal. Mask overlaps with paper, not blocks of pigment. Avoid gradients and rosettes of rotated ellipses.",
  },
  layout: {
    zh: "图版占左侧约 54%，学名与旁注在右。图录和题签限宽 1040px。窄屏先排学名，再放全图与可换行的局部索引，切换放大部位时维持画幅尺寸。",
    en: "Give the drawing about 54% of the spread, with the name and notes to its right. Cap the index and label at 1040px. On phones lead with the name, then the full plate and a wrapping figure key. Keep the frame size fixed when changing details.",
  },
  dos: [
    { zh: "旧纸底配暗绿与金", en: "Aged paper with dark green and gold" },
    { zh: "用排线疏密表现叶面的明暗", en: "Vary the spacing of incisions to model the leaf" },
    { zh: "边框 1px 的 30% 暗绿", en: "Borders are 1px dark green at 30%" },
    { zh: "hover 把描边换成金", en: "Hover turns the border gold" },
    { zh: "圆角克制在 8px", en: "Radii stay restrained at 8px" },
    { zh: "标注用图版编号", en: "Annotations use plate numbers" },
  ],
  donts: [
    { zh: "不以实色块代替刻线", en: "Never replace hatching with solid pigment" },
    { zh: "不要用粗边框", en: "No thick borders" },
    { zh: "不要用高饱和图像", en: "No saturated imagery" },
    { zh: "不要用全圆角", en: "No fully rounded corners" },
    { zh: "不要用现代无衬线", en: "No modern sans" },
    { zh: "不要用冷灰阴影", en: "No cool grey shadow" },
  ],
  promptGuide: {
    quickColors: {
      text: "#2d4a2d",
      background: "#faf5ef",
      gold: "#8b6914",
      crimson: "#6b3a3a",
      mid: "#3d5c3d",
      sprout: "#308323",
    },
    prompts: [
      {
        zh: "在 #faf5ef 纸上刻一枝山茶，主花偏左，花苞在右上方，锯齿叶向下伸展。暗绿 #2d4a2d 刻叶脉，绛红 #6b3a3a 刻瓣纹，花药点金。旁排 Pl. III、斜体 Camellia japonica 与正体 L.。点选 i、ii、iii 分别查看花、花苞、叶的细节与观察手记。",
        en: "Engrave a camellia on #faf5ef with a flower left of centre, a bud above right and serrated leaves below. Cut veins in #2d4a2d, petal folds in #6b3a3a and anthers in gold. Set Pl. III beside italic Camellia japonica and an upright L. Let the reader inspect the flower, bud and leaf with keyed observations i–iii.",
      },
    ],
  },
  similar: [
    { name: "Dark Academia", why: { zh: "同为旧书气质，但暗黑学院是暗底皮革，植物图鉴是亮纸线描", en: "Both old-book, though dark academia is dark leather while this is bright paper and line art" } },
    { name: "Natural Organic", why: { zh: "同为自然，但自然有机偏现代极简，植物图鉴偏历史图录", en: "Both natural, though natural organic is modern minimal while this is historical catalogue" } },
  ],
  completeness: "full",
};

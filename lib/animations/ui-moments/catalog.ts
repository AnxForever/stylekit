// Adapted from UI Moments gallery/loaders/{originals,motifs}.mjs.
// https://github.com/guanmo-ai/ui-moments/tree/a82d4693aa965034e676f0abf3bd4fcbdac8243c/gallery/loaders
// Only the original MIT motifs are included. See LICENSE and exported code.
import type { AnimationMeta } from "../types";

export const momentsSource = "https://github.com/guanmo-ai/ui-moments/tree/a82d4693aa965034e676f0abf3bd4fcbdac8243c/gallery/loaders";

export const loaders = [
  {
    slug: "paper-fold-loader",
    name: "纸张折叠",
    nameEn: "Paper Fold",
    group: "Geometry",
    description: "纸片沿对角折痕依次掀起，再落回原位。",
    descriptionEn: "Sheets lift one by one along a diagonal fold, then settle back into place.",
    seconds: 2.4,
    size: 86,
    color: "#a44333"
  },
  {
    slug: "signal-return-loader",
    name: "信号回转",
    nameEn: "Signal Return",
    group: "Lines",
    description: "信号沿折线传到远端，再从下方轨道折返。",
    descriptionEn: "A signal follows the zigzag to the far end and returns along the lower track.",
    seconds: 2.65,
    size: 108,
    color: "#64488c"
  },
  {
    slug: "tide-ring-loader",
    name: "潮环",
    nameEn: "Tide Ring",
    group: "Rings",
    description: "旋转的圆弧像潮水一样涨落。",
    descriptionEn: "A rotating arc swells and recedes like the tide.",
    seconds: 1.6,
    size: 72,
    color: "#434eaa"
  },
  {
    slug: "stack-blocks-loader",
    name: "叠块",
    nameEn: "Stack Blocks",
    group: "Geometry",
    description: "三块薄片依次落下叠起，再一起滑出。",
    descriptionEn: "Three tiles drop into a stack, then slide out together.",
    seconds: 2.2,
    size: 72,
    color: "#a4492f"
  },
  {
    slug: "metronome-dot-loader",
    name: "节拍弹跳",
    nameEn: "Beat Bounce",
    group: "Dots",
    description: "圆点在两条竖线之间来回弹跳，撞到时会压扁。",
    descriptionEn: "A dot bounces between two bars and squashes on contact.",
    seconds: 1.1,
    size: 72,
    color: "#2f6f86"
  },
  {
    slug: "rising-words-loader",
    name: "浮字",
    nameEn: "Floating Text",
    group: "Text",
    description: "「Loading」的字母从左向右依次升起、落下。",
    descriptionEn: "The letters in “Loading” rise and fall from left to right.",
    seconds: 1.8,
    size: 72,
    color: "#18181b"
  },
  {
    slug: "dot-field-loader",
    name: "点阵波",
    nameEn: "Dot Field",
    group: "Dots",
    description: "九个点沿对角线依次变大，像风掠过田地。",
    descriptionEn: "Nine dots swell along a diagonal, like wind crossing a field.",
    seconds: 1.4,
    size: 72,
    color: "#2f6f86"
  },
  {
    slug: "sand-turn-loader",
    name: "翻转沙漏",
    nameEn: "Sand Turn",
    group: "Icons",
    description: "沙子流到下半部，沙漏随后翻转。",
    descriptionEn: "Sand runs into the lower half, then the hourglass flips.",
    seconds: 2.6,
    size: 72,
    color: "#a4492f"
  },
  {
    slug: "draft-card-loader",
    name: "文稿骨架",
    nameEn: "Article Skeleton",
    group: "States",
    description: "一束高光扫过头像和三行占位线。",
    descriptionEn: "A highlight sweeps across an avatar and three placeholder lines.",
    seconds: 1.6,
    size: 72,
    color: "#434eaa"
  },
  {
    slug: "clock-hands-loader",
    name: "时针",
    nameEn: "Clock Hands",
    group: "Lines",
    description: "长针转一圈，短针向前移动，刻度随之亮起。",
    descriptionEn: "The long hand turns once as the short hand advances and the ticks light up.",
    seconds: 2,
    size: 72,
    color: "#2f6f86"
  },
  {
    slug: "orbit-pair-loader",
    name: "双星绕行",
    nameEn: "Orbit Pair",
    group: "Rings",
    description: "两个点沿相反方向绕行，相遇时会缩小。",
    descriptionEn: "Two dots orbit in opposite directions and shrink as they meet.",
    seconds: 1.4,
    size: 72,
    color: "#18181b"
  },
  {
    slug: "level-bars-loader",
    name: "电平",
    nameEn: "Level Bars",
    group: "Lines",
    description: "五根竖条像音量电平表一样起伏。",
    descriptionEn: "Five bars rise and fall like an audio level meter.",
    seconds: 1.2,
    size: 72,
    color: "#18181b"
  },
  {
    slug: "square-lap-loader",
    name: "绕方",
    nameEn: "Square Track",
    group: "Geometry",
    description: "一个方块沿方框绕行，在每个角停顿片刻。",
    descriptionEn: "A square travels around a frame, pausing at each corner.",
    seconds: 1.8,
    size: 72,
    color: "#18181b"
  },
  {
    slug: "pendulum-loader",
    name: "摆锤",
    nameEn: "Pendulum",
    group: "Lines",
    description: "摆锤左右摆动，接近两端时放慢。",
    descriptionEn: "A pendulum swings side to side and slows at the top of each swing.",
    seconds: 1.6,
    size: 72,
    color: "#18181b"
  },
  {
    slug: "nested-squares-loader",
    name: "回字",
    nameEn: "Nested Squares",
    group: "Geometry",
    description: "三道方框从中心向外扩张，最外层逐渐淡去。",
    descriptionEn: "Three square outlines expand from the center, with the outer one fading away.",
    seconds: 2,
    size: 72,
    color: "#18181b"
  },
  {
    slug: "gap-ring-loader",
    name: "缺环",
    nameEn: "Broken Ring",
    group: "Rings",
    description: "断续的圆环持续转动，缺口时开时合。",
    descriptionEn: "A dashed ring spins as its gap opens and closes.",
    seconds: 1.3,
    size: 72,
    color: "#18181b"
  },
  {
    slug: "pixel-snake-loader",
    name: "方阵蛇",
    nameEn: "Pixel Snake",
    group: "Geometry",
    description: "一串亮点在 4×4 方阵中蜿蜒穿行。",
    descriptionEn: "A lit snake winds through a four-by-four grid.",
    seconds: 1.8,
    size: 72,
    color: "#18181b"
  },
  {
    slug: "flip-tile-loader",
    name: "翻块",
    nameEn: "Flip Tile",
    group: "Geometry",
    description: "方块先横向翻转，再纵向翻转，像沿纸面滚动。",
    descriptionEn: "A square flips horizontally, then vertically, as if rolling across a page.",
    seconds: 1.6,
    size: 72,
    color: "#18181b"
  }
];

export const loaderMetadata: AnimationMeta[] = loaders.map((item) => ({
  slug: item.slug, name: item.name, nameEn: item.nameEn, description: item.description,
  category: "loading", trigger: "continuous", difficulty: "intermediate",
  tags: ["ui-moments", "loader", item.group.toLowerCase()],
  keywords: ["UI Moments", "加载", "loader", "loading", item.name, item.nameEn, item.slug],
  duration: item.seconds + "s",
  attribution: { source: "UI Moments", author: "Guanmo", license: "MIT", url: momentsSource },
}));

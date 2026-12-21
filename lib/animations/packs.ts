export type MotionPackId = "none" | "restrained" | "editorial" | "expressive";

export interface MotionPack {
  id: MotionPackId;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  intensity: "none" | "low" | "medium" | "high";
  animations: string[];
}

export const MOTION_PACKS: MotionPack[] = [
  {
    id: "none",
    name: "无动效",
    nameEn: "No motion",
    description: "保留即时的状态变化与焦点反馈，不添加入场或装饰性动画。",
    descriptionEn: "Keep immediate state and focus feedback without entrance or decorative motion.",
    intensity: "none",
    animations: [],
  },
  {
    id: "restrained",
    name: "克制",
    nameEn: "Restrained",
    description: "轻微淡入、悬停反馈与内容切换，适合大多数产品和后台界面。",
    descriptionEn: "Subtle entrances, hover feedback, and content swaps for most product and admin interfaces.",
    intensity: "low",
    animations: ["fade-in-up", "hover-lift", "slide-swap"],
  },
  {
    id: "editorial",
    name: "编辑感",
    nameEn: "Editorial",
    description: "滚动显现、文字节奏和轻视差，适合内容、品牌与作品集页面。",
    descriptionEn: "Scroll reveals, typographic rhythm, and light parallax for content, brand, and portfolio pages.",
    intensity: "medium",
    animations: ["scroll-reveal", "text-reveal", "parallax-float", "crossfade"],
  },
  {
    id: "expressive",
    name: "表现力",
    nameEn: "Expressive",
    description: "指针反馈、聚光和庆祝效果，适合营销、创意和游戏化界面。",
    descriptionEn: "Pointer feedback, spotlights, and celebration for marketing, creative, and playful interfaces.",
    intensity: "high",
    animations: ["spotlight-card", "magnetic-hover", "confetti-burst", "pulse-ring"],
  },
];

export function getMotionPackById(id: string): MotionPack | undefined {
  return MOTION_PACKS.find((pack) => pack.id === id);
}

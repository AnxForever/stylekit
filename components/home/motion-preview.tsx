"use client";

import dynamic from "next/dynamic";
import styles from "./motion-preview.module.css";

const AnimationPreview = dynamic(
  () => import("@/components/animations/animation-preview").then((m) => m.AnimationPreview),
  { ssr: false }
);

const hints: Record<string, [string, string]> = {
  "morphing-dialog": ["点海报打开日程", "Open the schedule"],
  "image-compare": ["拖动分界线", "Drag to compare"],
  "segmented-control": ["切换出行方式", "Switch travel modes"],
  "text-roll": ["轻触或悬停文字", "Tap or hover the text"],
  "card-spread": ["展开或收起卡片", "Spread or stack the cards"],
  "animated-timeline": ["选择一个阶段", "Pick a stage"],
};

export function getMotionHint(slug: string, locale: "zh" | "en") {
  return hints[slug]?.[locale === "zh" ? 0 : 1];
}

export function MotionPreview({ slug }: { slug: string }) {
  return (
    <div className={styles.stage} data-motion={slug}>
      <AnimationPreview key={slug} slug={slug} />
    </div>
  );
}

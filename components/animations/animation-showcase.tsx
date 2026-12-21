"use client";

import { ArrowUpRight } from "lucide-react";
import { MiniPreview } from "@/components/animations/mini-preview";
import { useI18n } from "@/lib/i18n/context";
import type { AnimationCategory, AnimationMeta } from "@/lib/animations/types";

interface ShowcaseItem {
  category: AnimationCategory;
  slug: string;
  titleZh: string;
  titleEn: string;
  descriptionZh: string;
  descriptionEn: string;
}

const showcaseItems: ShowcaseItem[] = [
  {
    category: "entrance",
    slug: "fade-in-up",
    titleZh: "页面进场",
    titleEn: "Page entrance",
    descriptionZh: "首屏、弹层和列表项出现时，先建立阅读顺序。",
    descriptionEn: "Establish reading order when a hero, sheet, or list appears.",
  },
  {
    category: "scroll",
    slug: "scroll-reveal",
    titleZh: "滚动叙事",
    titleEn: "Scroll narrative",
    descriptionZh: "内容随滚动逐段出现，适合品牌页和长文。",
    descriptionEn: "Reveal sections as the page scrolls, for brand and long-form pages.",
  },
  {
    category: "hover",
    slug: "hover-lift",
    titleZh: "悬停反馈",
    titleEn: "Hover feedback",
    descriptionZh: "卡片、菜单和链接在指针靠近时给出可点击感。",
    descriptionEn: "Signals clickability when a pointer reaches a card, menu, or link.",
  },
  {
    category: "loading",
    slug: "spinner-dots",
    titleZh: "加载状态",
    titleEn: "Loading states",
    descriptionZh: "提交、拉取和后台任务需要明确但不打断的等待反馈。",
    descriptionEn: "Clear, non-blocking feedback for submits, fetches, and background work.",
  },
  {
    category: "text",
    slug: "typewriter",
    titleZh: "文字强调",
    titleEn: "Text emphasis",
    descriptionZh: "标题、数字和关键词按节奏出现，避免整屏同时闪现。",
    descriptionEn: "Reveal headings, numbers, and key phrases in rhythm instead of one flash.",
  },
  {
    category: "pointer",
    slug: "magnetic-hover",
    titleZh: "指针交互",
    titleEn: "Pointer interaction",
    descriptionZh: "光标、磁吸和聚光让创意页面更有空间感。",
    descriptionEn: "Cursors, magnetic targets, and spotlights add depth to creative pages.",
  },
];

const categoryLabels: Record<AnimationCategory, { zh: string; en: string }> = {
  entrance: { zh: "入场", en: "Entrance" },
  exit: { zh: "退场", en: "Exit" },
  hover: { zh: "悬停", en: "Hover" },
  pointer: { zh: "指针", en: "Pointer" },
  scroll: { zh: "滚动", en: "Scroll" },
  text: { zh: "文字", en: "Text" },
  loading: { zh: "加载", en: "Loading" },
  background: { zh: "背景", en: "Background" },
  transition: { zh: "过渡", en: "Transition" },
  "micro-interaction": { zh: "微交互", en: "Micro-interaction" },
};

interface AnimationShowcaseProps {
  allAnimations: AnimationMeta[];
  onSelectCategory: (category: AnimationCategory) => void;
  onBrowseAll: () => void;
}

export function AnimationShowcase({ allAnimations, onSelectCategory, onBrowseAll }: AnimationShowcaseProps) {
  const { locale } = useI18n();
  const zh = locale === "zh";

  return (
    <section aria-labelledby="animation-showcase-title" className="border-b border-border">
      <div className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 md:px-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="animation-showcase-title" className="text-xl md:text-2xl">
              {zh ? "按场景找动效" : "Find motion by use case"}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              {zh ? "选择使用场景，查看对应的动效和代码。" : "Choose a use case to see matching animations and code."}
            </p>
          </div>
          <button
            type="button"
            onClick={onBrowseAll}
            className="inline-flex min-h-10 items-center gap-1.5 border border-border px-3 text-xs text-muted transition-colors hover:border-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {zh ? `全部 ${allAnimations.length} 个动效` : `All ${allAnimations.length} animations`}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {showcaseItems.map((item) => {
            const count = allAnimations.filter((animation) => animation.category === item.category).length;
            const label = categoryLabels[item.category];
            return (
              <button
                key={item.category}
                type="button"
                onClick={() => onSelectCategory(item.category)}
                className="sk-showcase group flex min-w-0 flex-col border border-border bg-background text-left transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span className="sk-preview-canvas relative block aspect-[16/9] overflow-hidden border-b border-border">
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="scale-[1.45]">
                      <MiniPreview slug={item.slug} />
                    </span>
                  </span>
                  <span className="absolute left-2.5 top-2.5 border border-border bg-background/95 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                    {zh ? label.zh : label.en} · {count}
                  </span>
                </span>
                <span className="flex flex-1 flex-col p-4">
                  <span className="flex items-start justify-between gap-3">
                    <span className="text-base font-medium">
                      {zh ? item.titleZh : item.titleEn}
                    </span>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-foreground" />
                  </span>
                  <span className="mt-1.5 text-sm leading-relaxed text-muted">
                    {zh ? item.descriptionZh : item.descriptionEn}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

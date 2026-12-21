"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { LayoutWireframe } from "@/components/layouts/layout-wireframe";
import { LayoutMode } from "@/components/layouts/layout-mode";
import { StyleCoverPreview } from "@/components/style-preview/style-cover-preview";
import type { PreviewItem } from "@/lib/home/discovery";
import { useI18n } from "@/lib/i18n/context";
import type { LibraryPath } from "@/lib/nav-config";
import { cn } from "@/lib/utils";

const AnimationPreview = dynamic(
  () => import("@/components/animations/animation-preview").then((m) => m.AnimationPreview),
  { ssr: false }
);

const motionHints: Record<string, [string, string]> = {
  "morphing-dialog": ["点海报打开日程", "Select the poster to open the schedule"],
  "image-compare": ["拖动滑块对比画面", "Drag the slider to compare"],
  "segmented-control": ["切换出行方式", "Switch the travel mode"],
  "expanding-toolbar": ["点按工具按钮", "Try the toolbar buttons"],
};

interface LibraryPreviewProps {
  library: Exclude<LibraryPath, "/styles">;
  items: PreviewItem[];
  index: number;
  onChange: (index: number) => void;
}

const stepClass =
  "grid size-10 place-items-center border border-border transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2";

export function LibraryPreview({ library, items, index, onChange }: LibraryPreviewProps) {
  const { locale } = useI18n();
  const [styled, setStyled] = useState(false);
  const zh = locale === "zh";
  const layout = library === "/layouts";
  const item = items[index];
  if (!item) return null;

  const name = zh ? item.name : item.nameEn;
  const href = `${layout ? "/styles" : "/animations"}/${item.slug}`;
  const title = layout
    ? zh ? "布局预览" : "Layout preview"
    : zh ? "动效体验" : "Interactive motion";
  const hint = motionHints[item.slug]?.[zh ? 0 : 1];

  return (
    <div role="region" aria-label={title}>
      <div className="mb-3 flex min-h-7 items-start justify-between gap-3 border-b border-border pb-2 text-xs text-muted">
        <span>{title}</span>
        <span>{layout ? (zh ? "线框与实例" : "Structure and example") : hint}</span>
      </div>
      <div className="relative flex aspect-[16/11] min-h-52 w-full flex-col overflow-hidden border border-foreground/20 bg-background p-2 shadow-[10px_10px_0_color-mix(in_srgb,var(--foreground)_7%,transparent)] sm:aspect-[4/3] sm:p-3">
        {layout ? (
          <>
            <LocalizedLink
              href={href}
              aria-label={name}
              className="block min-h-0 flex-1 overflow-hidden border border-border bg-foreground/[0.02] focus-visible:outline-2"
            >
              {styled ? (
                <StyleCoverPreview key={item.slug} styleSlug={item.slug} interactive={false} />
              ) : (
                <LayoutWireframe slug={item.slug} className="px-5 pb-14 pt-3 sm:px-8 sm:pb-16 sm:pt-8" />
              )}
            </LocalizedLink>
            <div className="absolute inset-x-0 bottom-4 mx-auto flex w-fit shadow-surface sm:bottom-6">
              <LayoutMode styled={styled} onChange={setStyled} />
            </div>
          </>
        ) : (
          <div className="grid min-h-0 flex-1 place-items-center overflow-auto border border-border bg-zinc-50 dark:bg-zinc-900">
            <AnimationPreview key={item.slug} slug={item.slug} />
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <div className="min-w-0" aria-live="polite" aria-atomic="true">
          <LocalizedLink href={href} className="flex items-center gap-2 font-serif text-xl leading-tight hover:underline focus-visible:outline-2 sm:text-2xl">
            {name}
            <ArrowUpRight size={16} aria-hidden />
          </LocalizedLink>
          <p className="mt-1 text-xs text-muted">{zh ? item.nameEn : item.name}</p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <button type="button" className={stepClass} onClick={() => onChange((index + items.length - 1) % items.length)} aria-label={zh ? "上一个示例" : "Previous example"}>
            <ChevronLeft size={16} aria-hidden />
          </button>
          <button type="button" className={stepClass} onClick={() => onChange((index + 1) % items.length)} aria-label={zh ? "下一个示例" : "Next example"}>
            <ChevronRight size={16} aria-hidden />
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-4">
        <div className="flex flex-1 gap-1">
          {items.map((entry, i) => (
            <button
              key={entry.slug}
              type="button"
              onClick={() => onChange(i)}
              aria-pressed={index === i}
              aria-label={zh ? entry.name : entry.nameEn}
              className="flex-1 py-2 focus-visible:outline-2"
            >
              <span aria-hidden className={cn("block h-px", i === index ? "bg-accent" : "bg-border")} />
            </button>
          ))}
        </div>
        <span className="min-w-12 text-right text-xs tabular-nums text-muted">{index + 1} / {items.length}</span>
      </div>
    </div>
  );
}

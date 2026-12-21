"use client";

import { useState } from "react";
import { Check, Layers3, Monitor, Smartphone } from "lucide-react";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { LayoutWireframe } from "@/components/layouts/layout-wireframe";
import { StyleStackPreview } from "@/components/styles/style-stack-preview";
import { MOTION_PACKS, getMotionPackById, type MotionPackId } from "@/lib/animations/packs";
import { useI18n } from "@/lib/i18n/context";
import { useKit } from "@/lib/kit/context";
import type { LayoutRecommendationReason } from "@/lib/styles/layout-recommendations";
import type { StackPreviewTokens } from "@/lib/styles/stack-preview";
import { cn } from "@/lib/utils";

interface LayoutOption {
  slug: string;
  name: string;
  nameEn: string;
  description?: string;
  reason: LayoutRecommendationReason;
  sharedScenarios: string[];
}

interface DesignStackBuilderProps {
  style: {
    slug: string;
    name: string;
    nameEn: string;
    cover: string;
    tokens: StackPreviewTokens;
  };
  layouts: LayoutOption[];
}

 type PreviewWidth = "wide" | "narrow";

const motionAnimationLabels: Record<string, { zh: string; en: string }> = {
  "fade-in-up": { zh: "淡入上移", en: "Fade in up" },
  "hover-lift": { zh: "悬停抬升", en: "Hover lift" },
  "slide-swap": { zh: "滑动切换", en: "Slide swap" },
  "scroll-reveal": { zh: "滚动显现", en: "Scroll reveal" },
  "text-reveal": { zh: "文字显现", en: "Text reveal" },
  "parallax-float": { zh: "视差漂浮", en: "Parallax float" },
  crossfade: { zh: "交叉淡入", en: "Crossfade" },
  "spotlight-card": { zh: "聚光卡片", en: "Spotlight card" },
  "magnetic-hover": { zh: "磁吸悬停", en: "Magnetic hover" },
  "confetti-burst": { zh: "彩纸爆发", en: "Confetti burst" },
  "pulse-ring": { zh: "脉冲圆环", en: "Pulse ring" },
};

function reasonLabel(
  reason: LayoutRecommendationReason,
  sharedScenarios: string[],
  zh: boolean,
): string {
  if (reason === "compatible") {
    const scenario = sharedScenarios[0];
    if (!scenario) return zh ? "编辑搭配" : "Curated pairing";
    return zh ? `编辑搭配 · ${scenario}` : `Curated · ${scenario}`;
  }
  if (reason === "scenario") {
    const scenarios = sharedScenarios.slice(0, 2).join(" · ");
    return zh ? `场景 · ${scenarios}` : `Matches ${scenarios}`;
  }
  return zh ? "扩展选择" : "Extended option";
}

function ReasonBadge({
  reason,
  sharedScenarios,
  zh,
  className,
}: {
  reason: LayoutRecommendationReason;
  sharedScenarios: string[];
  zh: boolean;
  className?: string;
}) {
  const strong = reason === "compatible";
  const weak = reason === "family";
  const label = reasonLabel(reason, sharedScenarios, zh);

  return (
    <span
      title={label}
      className={cn(
        "inline-flex max-w-full items-center border px-1.5 py-0.5 font-mono text-[9px] leading-tight tracking-[0.06em]",
        strong && "border-foreground/40 bg-foreground/[0.04] text-foreground",
        !strong && !weak && "border-border text-muted",
        weak && "border-dashed border-border text-muted",
        className,
      )}
    >
      <span className="truncate">{label}</span>
    </span>
  );
}

export function DesignStackBuilder({ style, layouts }: DesignStackBuilderProps) {
  const { locale } = useI18n();
  const { addItem, hasItem } = useKit();
  const zh = locale === "zh";
  const [layoutSlug, setLayoutSlug] = useState(layouts[0]?.slug ?? "");
  const [packId, setPackId] = useState<MotionPackId>("restrained");
  const [previewWidth, setPreviewWidth] = useState<PreviewWidth>("wide");
  const [saved, setSaved] = useState(false);

  if (layouts.length === 0) return null;

  const selectedLayout = layouts.find((layout) => layout.slug === layoutSlug) ?? layouts[0];
  const selectedPack = getMotionPackById(packId) ?? MOTION_PACKS[1];
  const styleName = zh ? style.name : style.nameEn || style.name;
  const layoutName = zh ? selectedLayout.name : selectedLayout.nameEn || selectedLayout.name;
  const packName = zh ? selectedPack.name : selectedPack.nameEn;
  const savedToKit = saved || hasItem("style", style.slug);

  const selectLayout = (slug: string) => {
    setLayoutSlug(slug);
    setSaved(false);
  };

  const selectPack = (id: MotionPackId) => {
    setPackId(id);
    setSaved(false);
  };

  const saveToKit = () => {
    addItem("style", style.slug);
    addItem("layout", selectedLayout.slug);
    for (const slug of selectedPack.animations) addItem("animation", slug);
    setSaved(true);
  };

  return (
    <section id="style-stack" className="border-b border-border scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-10 md:py-14">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs uppercase tracking-widest text-muted">
              {zh ? "风格优先 · 三步完成" : "Style-first · three steps"}
            </p>
            <h2 className="text-2xl md:text-3xl">{zh ? "用这个风格搭一套方案" : "Build a kit with this style"}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              {zh
                ? "先选页面结构，再定动效强度；右侧会实时组合，保存后即可导出完整设计上下文。"
                : "Choose a page structure and motion level; the preview updates live, then save one complete design context."}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 border border-border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            <Layers3 className="h-3.5 w-3.5" />
            {styleName}
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div className="space-y-6">
            <fieldset>
              <legend className="mb-2 flex items-baseline gap-2">
                <span className="font-mono text-[10px] text-muted">01</span>
                <span className="text-sm font-medium">{zh ? "选择布局" : "Choose a layout"}</span>
              </legend>
              <p className="mb-3 text-[10px] leading-relaxed text-muted">
                {zh
                  ? "推荐依据按「编辑搭配 → 场景重合 → 扩展选择」排序，卡片下方标出原因。"
                  : "Recommendations are ordered curated pairing → shared scenario → extended option; each card states why."}
              </p>
              <div className="grid gap-2 sm:grid-cols-3">
                {layouts.map((layout) => {
                  const active = layout.slug === selectedLayout.slug;
                  return (
                    <button
                      key={layout.slug}
                      type="button"
                      aria-pressed={active}
                      onClick={() => selectLayout(layout.slug)}
                      className={cn(
                        "group flex flex-col border p-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                        active ? "border-foreground bg-foreground/[0.04]" : "border-border hover:border-foreground",
                      )}
                    >
                      <span className="block aspect-[16/10] border border-border/70 bg-background p-2">
                        <LayoutWireframe slug={layout.slug} />
                      </span>
                      <span className="mt-2 flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-medium">
                          {zh ? layout.name : layout.nameEn || layout.name}
                        </span>
                        {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                      </span>
                      {layout.description && (
                        <span className="mt-1 line-clamp-2 block text-[10px] leading-relaxed text-muted">
                          {layout.description}
                        </span>
                      )}
                      <ReasonBadge
                        reason={layout.reason}
                        sharedScenarios={layout.sharedScenarios}
                        zh={zh}
                        className="mt-2 self-start"
                      />
                    </button>
                  );
                })}
              </div>
              <LocalizedLink href="/layouts" className="mt-3 inline-flex text-xs text-muted underline decoration-border underline-offset-4 hover:text-foreground">
                {zh ? "查看全部 18 种布局" : "Browse all 18 layouts"}
              </LocalizedLink>
            </fieldset>

            <fieldset>
              <legend className="mb-3 flex items-baseline gap-2">
                <span className="font-mono text-[10px] text-muted">02</span>
                <span className="text-sm font-medium">{zh ? "选择动效强度" : "Choose a motion pack"}</span>
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {MOTION_PACKS.map((pack) => {
                  const active = pack.id === selectedPack.id;
                  return (
                    <button
                      key={pack.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => selectPack(pack.id)}
                      className={cn(
                        "border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                        active ? "border-foreground bg-foreground/[0.04]" : "border-border hover:border-foreground",
                      )}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium">{zh ? pack.name : pack.nameEn}</span>
                        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                          {pack.animations.length > 0
                            ? `${pack.animations.length} ${zh ? "项动画" : "animations"}`
                            : zh
                              ? "无动画"
                              : "no animation"}
                        </span>
                      </span>
                      <span className="mt-1 block text-[11px] leading-relaxed text-muted">
                        {zh ? pack.description : pack.descriptionEn}
                      </span>
                      {pack.animations.length > 0 && (
                        <span className="mt-2 flex flex-wrap gap-1">
                          {pack.animations.map((slug) => (
                            <span
                              key={slug}
                              className="border border-border/80 px-1.5 py-0.5 text-[9px] leading-none text-muted"
                            >
                              {zh
                                ? motionAnimationLabels[slug]?.zh ?? slug
                                : motionAnimationLabels[slug]?.en ?? slug}
                            </span>
                          ))}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              <LocalizedLink
                href="/animations"
                className="mt-3 inline-flex text-xs text-muted underline decoration-border underline-offset-4 hover:text-foreground"
              >
                {zh ? "浏览全部动效与大预览" : "Browse all animations with large previews"}
              </LocalizedLink>
            </fieldset>
          </div>

          <div className="flex flex-col border border-border bg-foreground/[0.025]">
            <div className="flex items-end justify-between gap-3 border-b border-border px-4 py-3">
              <div>
                <p className="flex items-baseline gap-2 font-mono text-[10px] text-muted">
                  <span>03</span>
                  <span className="font-sans tracking-normal">{zh ? "组合预览" : "Composed preview"}</span>
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted">
                  {zh ? "用当前风格的颜色、边框、阴影和字体渲染" : "Rendered with this style's color, border, shadow, and type"}
                </p>
              </div>
              <div
                role="group"
                aria-label={zh ? "预览尺寸" : "Preview size"}
                className="inline-flex shrink-0 border border-border bg-background"
              >
                <button
                  type="button"
                  aria-pressed={previewWidth === "wide"}
                  aria-label={zh ? "宽屏预览" : "Wide preview"}
                  title={zh ? "宽屏预览" : "Wide preview"}
                  onClick={() => setPreviewWidth("wide")}
                  className={cn(
                    "inline-flex h-9 w-9 items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset",
                    previewWidth === "wide" ? "bg-foreground text-background" : "text-muted hover:text-foreground",
                  )}
                >
                  <Monitor className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-pressed={previewWidth === "narrow"}
                  aria-label={zh ? "窄屏预览" : "Narrow preview"}
                  title={zh ? "窄屏预览" : "Narrow preview"}
                  onClick={() => setPreviewWidth("narrow")}
                  className={cn(
                    "inline-flex h-9 w-9 items-center justify-center border-l border-border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset",
                    previewWidth === "narrow" ? "bg-foreground text-background" : "text-muted hover:text-foreground",
                  )}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="p-3 sm:p-4">
              <div
                className={cn(
                  "relative mx-auto overflow-hidden border border-border bg-background",
                  previewWidth === "narrow" ? "w-full max-w-[320px]" : "w-full",
                )}
              >
                <div className={previewWidth === "narrow" ? "h-[480px]" : "h-[380px] sm:h-[420px]"}>
                  <div
                    key={`${selectedLayout.slug}-${selectedPack.id}-${previewWidth}`}
                    className="h-full"
                    aria-hidden="true"
                  >
                    <StyleStackPreview
                      styleName={style.name}
                      styleNameEn={style.nameEn}
                      cover={style.cover}
                      tokens={style.tokens}
                      layoutSlug={selectedLayout.slug}
                      packId={selectedPack.id}
                      locale={zh ? "zh" : "en"}
                    />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-[10px] leading-relaxed text-muted">
                {zh
                  ? "预览展示结构、密度、风格令牌与动效强度；风格独有的插画和背景素材仍以完整页面为准。"
                  : "The preview shows structure, density, style tokens, and motion intensity; style-specific illustration and backgrounds remain on the full page."}
              </p>
              <p className="sr-only" aria-live="polite">
                {zh
                  ? `当前预览：${layoutName}，${packName}动效，${previewWidth === "narrow" ? "窄屏" : "宽屏"}。`
                  : `Current preview: ${layoutName}, ${packName}, ${previewWidth === "narrow" ? "narrow" : "wide"}.`}
              </p>
            </div>

            <div className="mt-auto border-t border-border p-4">
              <dl className="divide-y divide-border border-y border-border text-sm">
                <div className="grid grid-cols-[5rem_1fr] gap-3 py-2.5">
                  <dt className="text-muted">{zh ? "风格" : "Style"}</dt>
                  <dd>{styleName}</dd>
                </div>
                <div className="grid grid-cols-[5rem_1fr] gap-3 py-2.5">
                  <dt className="text-muted">{zh ? "布局" : "Layout"}</dt>
                  <dd className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2">
                      <span>{layoutName}</span>
                      <ReasonBadge
                        reason={selectedLayout.reason}
                        sharedScenarios={selectedLayout.sharedScenarios}
                        zh={zh}
                      />
                    </span>
                  </dd>
                </div>
                <div className="grid grid-cols-[5rem_1fr] gap-3 py-2.5">
                  <dt className="text-muted">{zh ? "动效" : "Motion"}</dt>
                  <dd>{packName}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={saveToKit}
                disabled={saved}
                className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 bg-foreground px-4 py-2 text-sm text-background transition-opacity hover:opacity-85 disabled:cursor-default disabled:opacity-60"
              >
                {saved ? <Check className="h-4 w-4" /> : <Layers3 className="h-4 w-4" />}
                {saved ? (zh ? "已保存到 Kit" : "Saved to Kit") : zh ? "保存到 Kit" : "Save to Kit"}
              </button>
              <p className="mt-3 text-[11px] leading-relaxed text-muted">
                {zh
                  ? "只保存你主动选择的项；之后可在 Kit 中替换布局或移除不想用的动效。"
                  : "Only the selected items are saved. You can swap the layout or remove motion later in your Kit."}
              </p>
              <div className="mt-3 flex flex-wrap gap-4">
                <LocalizedLink
                  href={`/styles/${selectedLayout.slug}`}
                  className="inline-flex text-xs underline decoration-border underline-offset-4 hover:text-foreground"
                >
                  {zh ? "查看所选布局详情" : "View selected layout"}
                </LocalizedLink>
                {savedToKit && (
                  <LocalizedLink href="/kit" className="inline-flex text-xs underline decoration-border underline-offset-4 hover:text-foreground">
                    {zh ? "打开 Kit 并导出" : "Open Kit and export"}
                  </LocalizedLink>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Check, Pause, Play } from "lucide-react";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { LayoutWireframe } from "@/components/layouts/layout-wireframe";
import { StyleCoverPreview } from "@/components/style-preview/style-cover-preview";
import { trackEvent } from "@/lib/analytics/events";
import type { HomeDiscovery, PreviewItem } from "@/lib/home/discovery";
import { useI18n } from "@/lib/i18n/context";
import { useKit } from "@/lib/kit/context";
import { getScenarioLabel } from "@/lib/styles/scenarios";
import { cn } from "@/lib/utils";

const MotionSample = dynamic(() => import("@/components/animations/mini-preview").then(
  ({ MiniPreview, MiniPreviewStyles }) => function MotionSample({ slug }: { slug: string }) {
    return (
      <>
        <MiniPreviewStyles />
        <div className="scale-110 sm:scale-150 lg:scale-[1.8]">
          <MiniPreview slug={slug} />
        </div>
      </>
    );
  }
));

const sectionButton = "inline-flex min-h-11 items-center justify-center gap-2 px-4 text-sm focus-visible:outline-2 focus-visible:outline-offset-2";

function Example({
  item, label, href, children,
}: {
  item: PreviewItem;
  label: string;
  href: string;
  children: ReactNode;
}) {
  const { locale } = useI18n();
  const name = locale === "zh" ? item.name : item.nameEn;
  return (
    <LocalizedLink
      href={href}
      className="group grid min-w-0 grid-cols-[32%_1fr_auto] items-center gap-x-4 gap-y-2 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 sm:grid-cols-[1fr_auto] sm:py-0"
    >
      <div aria-hidden className="relative row-span-2 aspect-[4/3] w-full overflow-hidden border border-border bg-foreground/[0.025] group-hover:border-foreground/45 sm:col-span-2 sm:row-span-1 sm:mb-2 sm:aspect-[16/10]">
        {children}
      </div>
      <span className="self-end text-xs text-muted">{label}</span>
      <h3 className="col-start-2 min-w-0 self-start text-base leading-snug group-hover:underline group-hover:underline-offset-4 sm:col-start-1 sm:text-xl">
        {name}
      </h3>
      <ArrowUpRight className="col-start-3 row-start-1 row-span-2 text-muted group-hover:text-foreground sm:col-start-2 sm:row-start-2" size={18} aria-hidden />
    </LocalizedLink>
  );
}

export function ScenarioPicks({ scenarios }: Pick<HomeDiscovery, "scenarios">) {
  const { t, locale } = useI18n();
  const { addItem, hasItem } = useKit();
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const zh = locale === "zh";
  const choice = scenarios[selected];
  if (!choice) return null;

  const { style, motion, layout, scenario, count } = choice;
  const label = getScenarioLabel(scenario, locale);
  const saved = hasItem("style", style.slug) && hasItem("animation", motion.slug) && hasItem("layout", layout.slug);

  function save() {
    addItem("style", style.slug);
    addItem("animation", motion.slug);
    addItem("layout", layout.slug);
  }

  return (
    <section id="home-style-catalog" className="scroll-mt-16 border-b border-border" aria-labelledby="scenarios-title">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 md:px-12">
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-4">
          <h2 id="scenarios-title" className="text-2xl leading-tight sm:text-3xl">
            {zh ? "按场景搭配" : "Designs by use case"}
          </h2>
          <div role="group" aria-labelledby="scenarios-title" className="grid w-full grid-cols-3 gap-1 rounded-lg bg-foreground/5 p-1 sm:flex sm:w-auto sm:flex-wrap">
            {scenarios.map((entry, index) => (
              <button
                key={entry.scenario}
                type="button"
                aria-pressed={selected === index}
                onClick={() => {
                  setSelected(index);
                  setPlaying(false);
                }}
                className={cn(
                  "min-h-10 rounded-md px-1 text-sm transition-colors focus-visible:outline-2 sm:px-3",
                  selected === index ? "bg-background font-medium shadow-sm" : "text-foreground/70 hover:text-foreground"
                )}
              >
                {getScenarioLabel(entry.scenario, locale)}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-3 divide-y divide-border sm:mt-7 sm:grid sm:grid-cols-3 sm:gap-5 sm:divide-y-0" aria-live="polite" aria-atomic="true">
          <Example label={t("nav.styles")} item={style} href={`/styles/${style.slug}`}>
            <StyleCoverPreview key={style.slug} styleSlug={style.slug} interactive={false} />
          </Example>
          <div className="relative">
            <Example label={t("nav.animations")} item={motion} href={`/animations/${motion.slug}`}>
              <div className={cn(
                "sk-preview-canvas absolute inset-0 grid place-items-center",
                !playing && "[&_.sk-mini-anim]:[animation-play-state:paused] [&_.sk-mini-anim]:[animation-delay:-1s]"
              )}>
                <MotionSample key={motion.slug} slug={motion.slug} />
              </div>
            </Example>
            <button
              type="button"
              onClick={() => setPlaying(!playing)}
              aria-label={playing ? (zh ? "暂停动效" : "Pause motion") : (zh ? "播放动效" : "Play motion")}
              className="absolute right-6 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-border bg-background text-foreground hover:border-foreground focus-visible:outline-2 motion-reduce:hidden sm:right-3 sm:top-3 sm:translate-y-0"
            >
              {playing ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
            </button>
          </div>
          <Example label={t("nav.layouts")} item={layout} href={`/styles/${layout.slug}`}>
            <LayoutWireframe slug={layout.slug} className="p-1.5 sm:p-4" />
          </Example>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 sm:mt-8">
          <LocalizedLink
            href={`/styles?scenario=${scenario}`}
            onClick={() => trackEvent("cta_click", { label: `scenario_${scenario}`, location: "home_scenarios" })}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm underline-offset-4 hover:underline focus-visible:outline-2"
          >
            {zh ? `查看 ${count} 种${label}风格` : `Explore ${count} ${label} styles`}
            <ArrowRight size={15} aria-hidden />
          </LocalizedLink>
          <div aria-live="polite">
            {saved ? (
              <LocalizedLink href="/kit" className={cn(sectionButton, "border border-border hover:border-foreground")}>
                <Check size={16} aria-hidden />
                {zh ? "已加入，查看工具箱" : "Saved. Open kit"}
              </LocalizedLink>
            ) : (
              <button type="button" onClick={save} className={cn(sectionButton, "border border-foreground/30 hover:border-foreground")}>
                <BriefcaseBusiness size={16} aria-hidden />
                {zh ? "整套加入工具箱" : "Add set to kit"}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

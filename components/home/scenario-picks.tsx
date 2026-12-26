"use client";

import { useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Check } from "lucide-react";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { LayoutWireframe } from "@/components/layouts/layout-wireframe";
import { trackEvent } from "@/lib/analytics/events";
import type { HomeDiscovery, PreviewItem } from "@/lib/home/discovery";
import { useI18n } from "@/lib/i18n/context";
import { useKit } from "@/lib/kit/context";
import { getScenarioLabel } from "@/lib/styles/scenarios";
import { cn } from "@/lib/utils";
import { getMotionHint, MotionPreview } from "./motion-preview";
import { navigateChoices } from "./navigate-choices";
import { ScenarioArtwork } from "./scenario-artwork";
import styles from "./scenario-picks.module.css";

const sectionButton = "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:transition-[scale,background-color] motion-safe:active:scale-[0.98]";

function Example({
  item, label, href, children, interactive = false,
}: {
  item: PreviewItem;
  label: string;
  href: string;
  children: ReactNode;
  interactive?: boolean;
}) {
  const { locale } = useI18n();
  const name = locale === "zh" ? item.name : item.nameEn;
  return (
    <div className="group @container relative min-w-0">
      <div className={styles.frame} aria-hidden={interactive ? undefined : true}>
        {interactive ? children : (
          <div className="h-full motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-sk-out motion-safe:group-hover:scale-[1.025]">
            {children}
          </div>
        )}
      </div>
      <div className="mt-3">
        <div className="flex items-center gap-2 text-xs text-muted">
          {label}
          {interactive && (
            <span className="hidden border-l border-border pl-2 @min-[260px]:inline">
              {getMotionHint(item.slug, locale)}
            </span>
          )}
        </div>
        <h3 className="text-lg leading-tight lg:text-xl">
          <LocalizedLink
            href={href}
            className={cn(
              "group/link flex min-h-11 items-center justify-between gap-2 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2",
              !interactive && "after:absolute after:inset-0"
            )}
          >
            {name}
            <ArrowUpRight className="shrink-0 text-muted group-hover/link:text-foreground motion-safe:transition-transform motion-safe:group-hover/link:translate-x-0.5 motion-safe:group-hover/link:-translate-y-0.5" size={18} aria-hidden />
          </LocalizedLink>
        </h3>
      </div>
    </div>
  );
}

export function ScenarioPicks({ scenarios }: Pick<HomeDiscovery, "scenarios">) {
  const { t, locale } = useI18n();
  const { addItem, hasItem } = useKit();
  const [selected, setSelected] = useState(0);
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
    <section id="home-style-catalog" className="scroll-mt-28 border-t border-border" aria-labelledby="scenarios-title">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 md:px-12">
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-4">
          <h2 id="scenarios-title" className="text-2xl leading-tight sm:text-3xl">
            {zh ? "按场景搭配" : "Designs by use case"}
          </h2>
          <div role="group" aria-labelledby="scenarios-title" onKeyDown={navigateChoices} className="grid w-full grid-cols-3 gap-1 rounded-lg bg-foreground/5 p-1 sm:flex sm:w-auto sm:flex-wrap">
            {scenarios.map((entry, index) => (
              <button
                key={entry.scenario}
                type="button"
                aria-pressed={selected === index}
                aria-controls="scenario-samples"
                onClick={() => setSelected(index)}
                className={cn(
                  "min-h-11 cursor-pointer rounded-md px-1 text-[13px] font-medium focus-visible:outline-2 motion-safe:transition-[color,background-color,scale] motion-safe:duration-150 motion-safe:active:scale-[0.97] sm:min-h-10 sm:px-3 sm:text-sm",
                  selected === index ? "bg-foreground text-background" : "text-foreground/70 hover:bg-foreground/5 hover:text-foreground"
                )}
              >
                {getScenarioLabel(entry.scenario, locale)}
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" role="status">
          {zh ? [style.name, motion.name, layout.name].join("、") : [style.nameEn, motion.nameEn, layout.nameEn].join(", ")}
        </p>
        <div id="scenario-samples" key={scenario} className="mt-5 grid grid-cols-1 gap-6 sm:mt-7 sm:grid-cols-3 sm:gap-4 lg:gap-5 motion-safe:animate-home-reveal-soft motion-safe:[animation-duration:200ms]">
          <Example label={t("nav.styles")} item={style} href={`/styles/${style.slug}`}>
            <ScenarioArtwork slug={style.slug} />
          </Example>
          <Example label={t("nav.animations")} item={motion} href={`/animations/${motion.slug}`} interactive>
            <MotionPreview slug={motion.slug} />
          </Example>
          <Example label={t("nav.layouts")} item={layout} href={`/styles/${layout.slug}`}>
            <LayoutWireframe slug={layout.slug} className={styles.layout} />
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
              <button type="button" onClick={save} className={cn(sectionButton, "cursor-pointer bg-foreground text-background hover:bg-foreground/85")}>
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

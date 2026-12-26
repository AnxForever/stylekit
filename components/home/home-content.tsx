"use client";

import { Suspense, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, ArrowUpRight, ChevronRight, Heart, LayoutTemplate, Palette, PlayCircle } from "lucide-react";
import { ConnectAiButton } from "@/components/ai/connect-ai-button";
import { CatalogAnalytics } from "@/components/analytics/catalog-analytics";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { FeaturedCarousel } from "@/components/home/featured-carousel";
import { HomeStyleCard } from "@/components/home/home-style-card";
import { RevealOnScroll } from "@/components/home/reveal-on-scroll";
import { ThankYouModal } from "@/components/home/thank-you-modal";
import featuredStyles from "./featured-styles.module.css";
import { LibraryPreview } from "./library-preview";
import { navigateChoices } from "./navigate-choices";
import { ScenarioPicks } from "./scenario-picks";
import { TrendingStylesSkeleton } from "./_skeletons";
import { HomeSupportCard } from "./_support-card";
import {
  Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger,
} from "@/components/ui/drawer";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { trackEvent } from "@/lib/analytics/events";
import type { HomeDiscovery } from "@/lib/home/discovery";
import { useI18n } from "@/lib/i18n/context";
import { localizeHref } from "@/lib/i18n/routing";
import { libraries, type LibraryPath } from "@/lib/nav-config";
import type { ThankYouEntry } from "@/lib/site/support";
import { cn } from "@/lib/utils";

const TrendingStyles = dynamic(
  () => import("./trending-styles").then((m) => m.TrendingStyles),
  { loading: () => <TrendingStylesSkeleton /> }
);

const BuiltForSection = dynamic(() => import("./built-for-section").then((m) => m.BuiltForSection));

const libraryCopy = {
  "/styles": {
    icon: Palette,
    zh: ["配色、字体与组件", "浏览全部风格"],
    en: ["Color, type and components", "Browse styles"],
  },
  "/animations": {
    icon: PlayCircle,
    zh: ["交互反馈与过渡", "浏览全部动效"],
    en: ["Feedback and transitions", "Browse animations"],
  },
  "/layouts": {
    icon: LayoutTemplate,
    zh: ["页面结构与信息层次", "浏览全部布局"],
    en: ["Page structure and hierarchy", "Browse layouts"],
  },
};

interface HomeContentProps {
  discovery: HomeDiscovery;
  templateCount: number;
  thankYouEntries: ThankYouEntry[];
}

function SupportButton() {
  const { locale } = useI18n();
  const zh = locale === "zh";
  const title = zh ? "支持维护" : "Support StyleKit";
  const href = localizeHref("/support", locale);
  const items = [
    { src: "/support/wechat-qr.png", title: zh ? "微信赞赏码" : "WeChat Tipping", hint: zh ? "微信赞赏" : "Tip via WeChat" },
    { src: "/support/alipay-qr.png", title: zh ? "支付宝" : "Alipay", hint: zh ? "支付宝扫码" : "Scan with Alipay" },
  ];
  const button = (
    <button type="button" className="inline-flex min-h-11 items-center gap-2 text-sm text-foreground/75 hover:text-foreground focus-visible:outline-2">
      <Heart size={16} aria-hidden />
      {title}
    </button>
  );

  return (
    <>
      <div className="md:hidden">
        <Drawer>
          <DrawerTrigger asChild>{button}</DrawerTrigger>
          <DrawerContent side="bottom" className="max-h-[88dvh] overflow-y-auto rounded-t-3xl px-4 pb-4 pt-8">
            <DrawerHeader className="sr-only">
              <DrawerTitle>{title}</DrawerTitle>
              <DrawerDescription>
                {zh ? "扫码支持 StyleKit 的服务器、域名和后续维护。" : "Support StyleKit hosting and maintenance."}
              </DrawerDescription>
            </DrawerHeader>
            <HomeSupportCard locale={locale} href={href} items={items} variant="mobile" />
          </DrawerContent>
        </Drawer>
      </div>
      <div className="hidden md:block">
        <Popover>
          <PopoverTrigger asChild>{button}</PopoverTrigger>
          <PopoverContent align="end" side="top" sideOffset={12} className="w-[28rem] border-0 bg-transparent p-0" aria-label={title}>
            <HomeSupportCard locale={locale} href={href} items={items} variant="desktop" />
          </PopoverContent>
        </Popover>
      </div>
    </>
  );
}

function DiscoveryHero({ discovery }: Pick<HomeContentProps, "discovery">) {
  const { t, locale } = useI18n();
  const [library, setLibrary] = useState<LibraryPath>("/styles");
  const [examples, setExamples] = useState({ "/animations": 0, "/layouts": 0 });
  const heroTitleLine1 = t("home.title.line1");
  const [heroTitleBeforeAi, heroTitleAfterAi] = heroTitleLine1.split("AI");
  const zh = locale === "zh";

  return (
    <section id="home-hero" className="home-hero-surface relative overflow-hidden border-b border-border">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-28 left-[-8rem] h-72 w-72 rounded-full bg-accent/10 blur-3xl dark:bg-accent/[0.05]" />
        <div className="absolute bottom-[-9rem] right-[-4rem] h-72 w-72 rounded-full bg-foreground/10 blur-3xl dark:bg-foreground/[0.06]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.04))] dark:bg-[linear-gradient(to_bottom,transparent,rgba(255,255,255,0.04))]" />
      </div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-9 px-4 pt-10 sm:gap-12 sm:px-6 sm:pt-16 md:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] md:gap-14 md:px-12 md:pt-20 lg:gap-20">
        <div className="@container min-w-0 md:self-end">
          <div className="mb-5 flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-accent" />
            <p className="text-[11px] tracking-[0.16em] uppercase text-muted">{zh ? "风格设计库" : "Design reference library"}</p>
          </div>
          <h1 className={cn(
            "text-[2.4rem] leading-[0.98] tracking-tight sm:text-5xl md:text-[3.4rem] lg:text-[4.2rem]",
            locale === "en" && "home-hero-title-en max-w-[17ch]"
          )}>
            {zh ? (
              <>{heroTitleBeforeAi}<span className="home-hero-ai-zh">AI</span>{heroTitleAfterAi}</>
            ) : (
              <span className="home-hero-editorial-line-en">{heroTitleLine1}</span>
            )}
            <br />
            {locale === "en" ? <span className="home-hero-editorial-line-en">{t("home.title.line2")}</span> : t("home.title.line2")}
            <br />
            <span className="home-hero-mark">
              <span className={cn("italic", locale === "en" && "home-hero-editorial-accent-en")}>
                {t("home.title.line3")}
              </span>
              <svg aria-hidden="true" focusable="false" className="home-hero-mark-stroke" viewBox="0 0 240 24" preserveAspectRatio="none">
                <path d="M5 16.5C48 10.5 112 7 172 8.6C201 9.4 222 11.4 235 14.5" pathLength={1} />
              </svg>
            </span>
          </h1>
          <p className="mb-7 mt-5 max-w-[34rem] text-[15px] leading-7 text-muted sm:mb-9 sm:text-[17px] sm:leading-8">
            {t("home.description")}
          </p>

          <div
            role="group"
            aria-label={zh ? "切换预览类别" : "Choose a preview library"}
            onKeyDown={navigateChoices}
            className="mt-5 grid grid-cols-3 rounded-lg bg-foreground/5 p-1 md:mt-7 md:block md:rounded-none md:border-y md:border-border md:bg-transparent md:p-0"
          >
            {libraries.map(({ href, labelKey }) => {
              const selected = library === href;
              const { icon: Icon } = libraryCopy[href];
              return (
                <button
                  key={href}
                  type="button"
                  onClick={() => setLibrary(href)}
                  aria-pressed={selected}
                  aria-controls="library-preview"
                  className={cn(
                    "group relative flex min-h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-md px-1 text-sm transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-foreground md:min-h-16 md:justify-start md:gap-3 md:rounded-none md:border-b md:border-border md:px-3 md:last:border-0",
                    selected
                      ? "bg-background shadow-sm md:bg-foreground/[0.04] md:shadow-none md:before:absolute md:before:inset-y-3 md:before:left-0 md:before:w-[3px] md:before:bg-accent"
                      : "text-foreground/70 hover:bg-foreground/[0.025] hover:text-foreground"
                  )}
                >
                  <Icon size={19} strokeWidth={1.7} className="hidden md:block" aria-hidden />
                  <span className={cn("md:text-base", selected && "font-semibold")}>
                    {t(labelKey)}
                  </span>
                  <span className="hidden text-sm text-foreground/65 lg:inline">{libraryCopy[href][locale][0]}</span>
                  <span className="text-xs tabular-nums text-foreground/65 md:ml-auto md:text-sm">{discovery.counts[href]}</span>
                  <ChevronRight aria-hidden size={16} className={cn("hidden md:block", !selected && "opacity-0 group-hover:opacity-60")} />
                </button>
              );
            })}
          </div>
        </div>

        <div id="library-preview" className="w-full min-w-0 md:col-start-2 md:row-span-2 md:row-start-1 md:justify-self-end">
          {library === "/styles" ? (
            <FeaturedCarousel styles={discovery.styles} />
          ) : (
            <LibraryPreview
              key={library}
              library={library}
              items={library === "/animations" ? discovery.animations : discovery.layouts}
              index={examples[library]}
              onChange={(index) => setExamples((previous) => ({ ...previous, [library]: index }))}
            />
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 md:col-start-1 md:row-start-2 md:self-start lg:gap-3">
          <LocalizedLink
            href={library}
            onClick={() => trackEvent("cta_click", { label: `browse_${library.slice(1)}`, location: "home_hero" })}
            className="inline-flex min-h-11 items-center justify-center gap-2 bg-foreground px-3 text-sm text-background transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-5"
          >
            {libraryCopy[library][locale][1]}
            <ArrowRight size={16} aria-hidden />
          </LocalizedLink>
          <ConnectAiButton />
        </div>
      </div>
    </section>
  );
}

function StyleCatalog({ styles }: Pick<HomeDiscovery, "styles">) {
  const { t } = useI18n();
  return (
    <section
      id="home-style-catalog"
      aria-labelledby="home-style-catalog-title"
      className="relative scroll-mt-24 bg-zinc-50/35 dark:bg-zinc-900/10 [content-visibility:auto] [contain-intrinsic-size:auto_720px]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,0,0,0.05),transparent_55%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.06),transparent_55%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-7 sm:py-12 md:py-16">
        <RevealOnScroll variant="soft" className="flex items-end justify-between gap-3 mb-5 sm:mb-8">
          <div>
            <p className="text-[11px] tracking-[0.16em] uppercase text-muted mb-2">{t("home.styleCollection")}</p>
            <h2 id="home-style-catalog-title" className="text-[1.6rem] sm:text-2xl md:text-3xl leading-tight tracking-tight">
              {t("home.styleCatalog")}
            </h2>
          </div>
          <LocalizedLink
            href="/styles"
            className="text-sm text-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-colors flex items-center gap-1"
          >
            {t("home.viewAll")} <span aria-hidden="true">&rarr;</span>
          </LocalizedLink>
        </RevealOnScroll>
        <CatalogAnalytics surface="home" contextKey="home-style-catalog" className={featuredStyles.grid}>
          {styles.map((style, index) => (
            <RevealOnScroll key={style.slug} variant="upSubtle" delayMs={60 + index * 30} disableDelayOnMobile>
              <HomeStyleCard style={style} analyticsRank={index + 1} />
            </RevealOnScroll>
          ))}
        </CatalogAnalytics>
      </div>
    </section>
  );
}

export function HomeContent({ discovery, templateCount, thankYouEntries }: HomeContentProps) {
  const { locale, t } = useI18n();
  const zh = locale === "zh";
  const more = [
    { href: "/templates", label: zh ? `${templateCount} 个页面模板` : `${templateCount} page templates` },
    { href: "/resources", label: zh ? "字体、渐变与背景" : "Fonts, gradients and backgrounds" },
    { href: "/animations/interactions", label: t("nav.interactionAtlas") },
    { href: "/recipes", label: zh ? "设计配方" : "Design recipes" },
  ];

  return (
    <>
      <Suspense fallback={null}>
        <ThankYouModal showOnHomepageOnly entries={thankYouEntries} allowAutomaticOpen={false} />
      </Suspense>
      <DiscoveryHero discovery={discovery} />
      <StyleCatalog styles={discovery.styles} />
      <div className="[content-visibility:auto] [contain-intrinsic-size:auto_720px]">
        <TrendingStyles styles={discovery.trending} />
      </div>
      <ScenarioPicks scenarios={discovery.scenarios} />
      <section className="border-y border-border" aria-label={zh ? "更多资源" : "More resources"}>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 px-4 py-4 sm:px-6 md:px-12 lg:gap-x-10">
          {more.map(({ href, label }) => (
            <LocalizedLink key={href} href={href} className="inline-flex min-h-11 items-center gap-2 text-sm hover:underline hover:underline-offset-4 focus-visible:outline-2">
              {label}
              <ArrowUpRight size={14} aria-hidden />
            </LocalizedLink>
          ))}
          <div className="flex items-center gap-5 md:ml-auto">
            {thankYouEntries.some((entry) => entry.receiptImage) && (
              <LocalizedLink href="/?support=thanks" scroll={false} className="inline-flex min-h-11 items-center text-sm hover:underline">
                {zh ? "支持者致谢" : "Our supporters"}
              </LocalizedLink>
            )}
            <SupportButton />
          </div>
        </div>
      </section>
      <div className="hidden md:block"><BuiltForSection /></div>
    </>
  );
}

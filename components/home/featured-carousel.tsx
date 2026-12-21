"use client";

import { useCallback, useEffect, useState, type AnimationEvent, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { useI18n } from "@/lib/i18n/context";
import type { StyleMeta } from "@/lib/styles/meta";
import { StyleCoverPreview } from "@/components/style-preview/style-cover-preview";
import { loadStylePreview } from "@/components/style-preview/delivery";
import { cn } from "@/lib/utils";

interface FeaturedCarouselProps {
  styles: StyleMeta[];
}

const stepButtonClassName =
  "w-9 h-9 flex items-center justify-center border border-border hover:border-foreground hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 focus-visible:ring-offset-background motion-safe:transition-[scale,border-color,background-color] motion-safe:duration-150 motion-safe:ease-sk-out motion-safe:active:scale-[0.96]";

export function FeaturedCarousel({ styles }: FeaturedCarouselProps) {
  const { t, locale } = useI18n();
  const [featuredIndex, setFeaturedIndex] = useState(0);
  // The style being covered while the next one wipes over it. It keeps its
  // key, so its loaded preview stays mounted underneath until the wipe ends.
  const [outgoingSlug, setOutgoingSlug] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [isDocumentHidden, setIsDocumentHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const normalizedIndex = styles.length > 0 ? featuredIndex % styles.length : 0;
  const featuredStyle = styles.length > 0 ? styles[normalizedIndex] : null;
  const upcomingSlug = styles.length > 1 ? styles[(normalizedIndex + 1) % styles.length].slug : null;
  // The carousel title must follow the page language; the other name stays as
  // a secondary label so bilingual readers can still match the catalog.
  const primaryName = featuredStyle
    ? locale === "zh"
      ? featuredStyle.name
      : featuredStyle.nameEn || featuredStyle.name
    : "";
  const secondaryName = featuredStyle
    ? locale === "zh"
      ? featuredStyle.nameEn
      : featuredStyle.name
    : "";
  const showSecondaryName = Boolean(
    secondaryName && secondaryName !== primaryName,
  );

  const showIndex = useCallback(
    (index: number) => {
      if (styles.length === 0) return;
      const target = ((index % styles.length) + styles.length) % styles.length;
      if (target === normalizedIndex) return;
      // Reduced motion swaps instantly, so nothing has to stay underneath.
      setOutgoingSlug(reducedMotion ? null : styles[normalizedIndex].slug);
      setFeaturedIndex(target);
    },
    [normalizedIndex, reducedMotion, styles],
  );
  const nextStyle = useCallback(() => showIndex(normalizedIndex + 1), [normalizedIndex, showIndex]);
  const prevStyle = useCallback(() => showIndex(normalizedIndex - 1), [normalizedIndex, showIndex]);
  const shouldAutoPlay =
    styles.length > 1 && !isHovered && !isFocusWithin && !isDocumentHidden && !reducedMotion;

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionChange = () => {
      setReducedMotion(mediaQuery.matches);
    };

    handleMotionChange();
    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleMotionChange);
    } else {
      mediaQuery.addListener(handleMotionChange);
    }

    return () => {
      if (typeof mediaQuery.removeEventListener === "function") {
        mediaQuery.removeEventListener("change", handleMotionChange);
      } else {
        mediaQuery.removeListener(handleMotionChange);
      }
    };
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;

    const handleVisibilityChange = () => {
      setIsDocumentHidden(document.hidden);
    };

    handleVisibilityChange();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // Warm the next style's preview chunk while the current one is on stage, so
  // the wipe uncovers the cover itself rather than its loading placeholder.
  useEffect(() => {
    if (!upcomingSlug) return;
    const warm = () => {
      void loadStylePreview(upcomingSlug);
    };
    if (typeof window.requestIdleCallback === "function") {
      const handle = window.requestIdleCallback(warm, { timeout: 2000 });
      return () => window.cancelIdleCallback(handle);
    }
    const timer = window.setTimeout(warm, 1200);
    return () => window.clearTimeout(timer);
  }, [upcomingSlug]);

  const handleWipeEnd = (event: AnimationEvent<HTMLDivElement>) => {
    // Previews may run animations of their own; only the stage wipe counts.
    if (event.target !== event.currentTarget) return;
    setOutgoingSlug(null);
  };

  // The active segment is the autoplay clock: it fills over the dwell time and
  // its end advances the carousel. Pausing it on hover, focus or a hidden tab
  // pauses the carousel exactly where the bar stands.
  const handleCountdownEnd = (event: AnimationEvent<HTMLSpanElement>) => {
    if (event.target !== event.currentTarget || !shouldAutoPlay) return;
    nextStyle();
  };

  const handleContainerKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextStyle();
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prevStyle();
    }
  };

  if (!featuredStyle) {
    return null;
  }

  const stageSlugs =
    outgoingSlug && outgoingSlug !== featuredStyle.slug
      ? [outgoingSlug, featuredStyle.slug]
      : [featuredStyle.slug];
  const isWiping = stageSlugs.length > 1;

  return (
    <div
      tabIndex={0}
      role="region"
      aria-label={t("home.featuredRegionLabel")}
      onKeyDown={handleContainerKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocusWithin(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsFocusWithin(false);
        }
      }}
      className="group/feature relative outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="mb-3 flex items-center justify-between border-b border-border pb-3">
        <p className="text-[10px] uppercase tracking-[0.18em] text-muted">{t("home.featuredRegionLabel")}</p>
        <span className="font-mono text-[10px] tabular-nums text-muted">SK / {String(normalizedIndex + 1).padStart(2, "0")}</span>
      </div>
      <LocalizedLink
        href={`/styles/${featuredStyle.slug}`}
        className="relative block aspect-[16/11] overflow-hidden border border-foreground/20 bg-background p-2 shadow-[10px_10px_0_color-mix(in_srgb,var(--foreground)_7%,transparent)] motion-safe:transition-[border-color,translate,box-shadow] motion-safe:duration-200 motion-safe:ease-sk-out hover:-translate-y-0.5 hover:border-foreground hover:shadow-[14px_14px_0_color-mix(in_srgb,var(--foreground)_9%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:aspect-[4/3] sm:p-3"
      >
        {/* Same structure, new style: the incoming style wipes across the
            outgoing one, which is the whole idea of StyleKit in one move. */}
        <div className="relative h-full overflow-hidden border border-border">
          {stageSlugs.map((slug) => {
            const isIncoming = slug === featuredStyle.slug;
            return (
              <div
                key={slug}
                aria-hidden={isIncoming ? undefined : true}
                onAnimationEnd={isIncoming ? handleWipeEnd : undefined}
                className={cn(
                  "absolute inset-0 bg-background",
                  isIncoming && isWiping && "motion-safe:animate-home-style-wipe",
                )}
              >
                <StyleCoverPreview styleSlug={slug} interactive={isIncoming} />
              </div>
            );
          })}
          {isWiping && (
            <span
              key={`wipe-edge-${featuredStyle.slug}`}
              aria-hidden="true"
              className="home-style-wipe-edge pointer-events-none absolute inset-0"
            />
          )}
        </div>
        <span className="absolute bottom-4 right-4 bg-background px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-foreground shadow-surface sm:bottom-5 sm:right-5">
          {t("home.featuredLivePreview")}
        </span>
      </LocalizedLink>

      <div className="mt-5 flex items-end justify-between gap-4">
        <LocalizedLink
          href={`/styles/${featuredStyle.slug}`}
          className="group min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          aria-live={isFocusWithin ? "polite" : "off"}
          aria-atomic="true"
        >
          <div key={featuredStyle.slug} className="motion-safe:animate-home-label-in">
            <p className="font-serif text-xl leading-none transition-colors group-hover:text-accent sm:text-2xl">
              {primaryName}
            </p>
            {showSecondaryName && (
              <p className="mt-1 text-xs uppercase tracking-[0.1em] text-muted truncate">{secondaryName}</p>
            )}
          </div>
        </LocalizedLink>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={prevStyle}
            className={stepButtonClassName}
            aria-label={t("home.featuredPrevStyle")}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={nextStyle}
            className={stepButtonClassName}
            aria-label={t("home.featuredNextStyle")}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {styles.length > 1 && (
        <div className="mt-3 flex items-center gap-4">
          <div className="flex flex-1 items-center gap-1" role="group" aria-label={t("home.featuredSlideNav")}>
            {styles.map((style, index) => {
              const isActive = index === normalizedIndex;
              return (
                <button
                  key={style.slug}
                  type="button"
                  aria-pressed={isActive}
                  aria-label={`${t("home.featuredSlide")} ${index + 1}`}
                  onClick={() => showIndex(index)}
                  className="group/segment flex-1 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 focus-visible:ring-offset-background"
                >
                  <span className="relative block h-px overflow-hidden bg-border transition-colors duration-150 group-hover/segment:bg-foreground/40">
                    {index < normalizedIndex && <span className="absolute inset-0 bg-foreground/40" />}
                    {isActive && (
                      <span
                        onAnimationEnd={handleCountdownEnd}
                        // Inline, because the animate utility's `animation`
                        // shorthand would reset a class-based play state.
                        style={{ animationPlayState: shouldAutoPlay ? "running" : "paused" }}
                        className="absolute inset-0 origin-left bg-accent motion-safe:animate-home-countdown"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          <span className="min-w-[3rem] text-right font-mono text-[10px] tabular-nums text-muted" aria-live={isFocusWithin ? "polite" : "off"}>
            {String(normalizedIndex + 1).padStart(2, "0")} / {String(styles.length).padStart(2, "0")}
          </span>
        </div>
      )}
    </div>
  );
}

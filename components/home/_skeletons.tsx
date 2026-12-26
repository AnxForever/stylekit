import featuredStyles from "./featured-styles.module.css";

/**
 * Skeleton placeholder for the TrendingStyles client island while it
 * lazy-loads. Rendered server-side via the dynamic() loader's
 * loading option, so it must not import any client-only hooks.
 */
export function TrendingStylesSkeleton() {
  return (
    <section id="home-trending" className="scroll-mt-28" aria-busy="true">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 md:px-12" aria-hidden="true">
        <div className="mb-3 h-11 w-40 rounded bg-foreground/5 sm:mb-7" />
        <div className="mb-5 h-13 rounded-lg bg-foreground/5 sm:hidden" />
        <div className={featuredStyles.grid}>
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="overflow-hidden rounded-xl border border-border motion-safe:animate-pulse">
              <div className={`${featuredStyles.cover} bg-foreground/5`} />
              <div className="h-32 space-y-4 p-3 sm:h-36 sm:p-4 md:h-38 md:p-5">
                <div className="h-4 w-2/3 rounded bg-foreground/10" />
                <div className="h-3 rounded bg-foreground/5" />
                <div className="h-3 w-1/2 rounded bg-foreground/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

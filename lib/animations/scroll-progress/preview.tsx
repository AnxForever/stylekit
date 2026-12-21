"use client";

import { useEffect, useRef } from "react";
import { PreviewContainer } from "../previews/_shared";
import { getScrollProgress, scrollProgressCss } from "./index";

const PARAGRAPHS = [
  "Motion should clarify where content goes, not compete with the reading experience.",
  "This indicator belongs to the container below rather than the page, so nested scrolling remains understandable.",
  "The scroll listener is passive and writes only a composited transform. React does not render on each scroll event.",
  "When content fits without scrolling, the available distance is zero and the indicator remains at its initial state.",
  "Keyboard users can focus this region and scroll it with standard keys. Resize updates keep the calculation current.",
];

function ScrollProgress() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    const fill = fillRef.current;
    const progress = progressRef.current;
    if (!container || !content || !fill || !progress) return;

    let previousPercentage = -1;
    const update = () => {
      const value = getScrollProgress(
        container.scrollTop,
        container.scrollHeight,
        container.clientHeight,
      );
      fill.style.transform = `scaleX(${value})`;
      const percentage = Math.round(value * 100);
      if (percentage !== previousPercentage) {
        progress.setAttribute("aria-valuenow", String(percentage));
        previousPercentage = percentage;
      }
    };

    update();
    container.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(container);
    observer.observe(content);

    return () => {
      container.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="mp-scroll-progress">
      <style>{scrollProgressCss}</style>
      <div
        className="mp-scroll-progress-track"
        ref={progressRef}
        role="progressbar"
        aria-label="Reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
      >
        <div className="mp-scroll-progress-fill" ref={fillRef} />
      </div>
      <div
        className="mp-scroll-progress-container"
        ref={containerRef}
        role="region"
        aria-label="Scrollable reading preview"
        tabIndex={0}
      >
        <div className="mp-scroll-progress-content" ref={contentRef}>
          <h3>Motion with a measurable purpose</h3>
          {PARAGRAPHS.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
      <p className="mp-scroll-progress-hint">Scroll inside the panel</p>
    </div>
  );
}

export function ScrollProgressPreview() {
  return (
    <PreviewContainer bg="light">
      <div className="flex min-w-0 flex-1 justify-center text-zinc-900 dark:text-zinc-100">
        <ScrollProgress />
      </div>
    </PreviewContainer>
  );
}

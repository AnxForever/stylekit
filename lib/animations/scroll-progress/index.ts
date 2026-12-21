import type { Animation } from "../types";

const motionPrimitivesLicense = `MIT License

Copyright (c) 2024 ibelick

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

export const scrollProgressCss = `
.mp-scroll-progress {
  width: min(100%, 380px);
  color: inherit;
  font: 400 14px/1.6 system-ui, sans-serif;
}
.mp-scroll-progress-track {
  height: 4px;
  overflow: hidden;
  border-radius: 999px;
  background: color-mix(in srgb, currentColor 12%, transparent);
}
.mp-scroll-progress-fill {
  width: 100%;
  height: 100%;
  border-radius: inherit;
  background: #2563eb;
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 80ms linear;
}
.mp-scroll-progress-container {
  height: 190px;
  margin-top: 10px;
  padding: 16px;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-gutter: stable;
  border: 1px solid color-mix(in srgb, currentColor 14%, transparent);
  border-radius: 10px;
  background: color-mix(in srgb, currentColor 3%, transparent);
}
.mp-scroll-progress-container:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}
.mp-scroll-progress-content h3 {
  margin: 0 0 8px;
  font-size: 16px;
  line-height: 1.4;
}
.mp-scroll-progress-content p {
  margin: 0 0 14px;
}
.mp-scroll-progress-content p:last-child {
  margin-bottom: 0;
}
.mp-scroll-progress-hint {
  margin: 8px 0 0;
  opacity: 0.65;
  font-size: 12px;
}
@media (prefers-reduced-motion: reduce) {
  .mp-scroll-progress-fill {
    transition: none;
  }
}
`;

export function getScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number,
): number {
  const scrollableDistance = scrollHeight - clientHeight;
  if (scrollableDistance <= 0) return 0;
  return Math.min(1, Math.max(0, scrollTop / scrollableDistance));
}

export const scrollProgress: Animation = {
  slug: "scroll-progress",
  name: "局部滚动进度",
  nameEn: "Scroll Progress",
  description: "局部滚动容器的顶部进度条，使用被动监听直接写入 transform，并正确处理不可滚动内容。",
  descriptionEn:
    "A local scroll-container progress bar using a passive listener and direct transform writes, including non-scrollable content handling.",
  category: "scroll",
  tags: ["scroll", "progress", "container", "reading"],
  trigger: "on-scroll",
  difficulty: "intermediate",
  duration: "Scroll-driven",
  easing: "linear",
  cssProperties: ["transform"],
  isGPUAccelerated: true,
  previewBg: "light",
  keywords: ["滚动进度", "阅读进度", "局部滚动", "scroll progress", "reading indicator", "passive listener"],
  useCases: ["长文阅读", "弹窗滚动内容", "局部面板进度"],
  relatedAnimations: ["progress-bar", "parallax-float"],
  recommendedStyles: ["minimalist-flat", "linear-style"],
  playgroundMode: "scroll-driven",
  intensity: "low",
  input: "pointer-any",
  performanceNotes: "scroll 事件不触发 React 渲染，直接写入合成层 transform；ResizeObserver 只在尺寸变化时重算。",
  accessibilityNotes: "滚动区域可键盘聚焦，进度以非 live 的 progressbar 暴露；减少动态效果时取消过渡，无弹簧。",
  recommendedUseCases: ["Long-form reading", "Scrollable dialogs", "Contained panel progress"],
  attribution: {
    source: "Motion Primitives",
    author: "ibelick",
    license: "MIT",
    url: "https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/components/core/scroll-progress.tsx",
  },
  codeSnippets: [
    {
      label: "React + CSS",
      language: "tsx",
      code: `"use client";

/*
${motionPrimitivesLicense}
*/

import { useEffect, useRef } from "react";

const css = \`${scrollProgressCss}\`;
const PARAGRAPHS = [
  "Motion should clarify where content goes, not compete with the reading experience.",
  "This indicator belongs to the container below rather than the page, so nested scrolling remains understandable.",
  "The scroll listener is passive and writes only a composited transform. React does not render on each scroll event.",
  "When content fits without scrolling, the available distance is zero and the indicator remains at its initial state.",
  "Keyboard users can focus this region and scroll it with standard keys. Resize updates keep the calculation current.",
];

function getScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number,
): number {
  const scrollableDistance = scrollHeight - clientHeight;
  if (scrollableDistance <= 0) return 0;
  return Math.min(1, Math.max(0, scrollTop / scrollableDistance));
}

export function ScrollProgress() {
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
      fill.style.transform = "scaleX(" + value + ")";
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
      <style>{css}</style>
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

export default function ScrollProgressDemo() {
  return <ScrollProgress />;
}`,
    },
  ],
};

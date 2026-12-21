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

export const textLoopCss = `
.mp-text-loop {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  color: inherit;
  font: 500 18px/1.5 system-ui, sans-serif;
}
.mp-text-loop-sentence {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.3em;
  align-items: baseline;
}
.mp-text-loop-viewport {
  display: inline-grid;
  min-width: 11ch;
  overflow: hidden;
  vertical-align: bottom;
}
.mp-text-loop-item {
  grid-area: 1 / 1;
  white-space: nowrap;
  animation: mp-text-loop-enter 200ms cubic-bezier(0.23, 1, 0.32, 1);
}
.mp-text-loop-controls {
  display: inline-flex;
  gap: 6px;
}
.mp-text-loop-control {
  min-height: 32px;
  padding: 4px 10px;
  border: 1px solid color-mix(in srgb, currentColor 18%, transparent);
  border-radius: 7px;
  background: transparent;
  color: inherit;
  font: 550 12px/1.2 system-ui, sans-serif;
  cursor: pointer;
}
.mp-text-loop-control:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}
.mp-text-loop-control:disabled {
  cursor: default;
  opacity: 0.55;
}
.mp-text-loop-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
@keyframes mp-text-loop-enter {
  from {
    opacity: 0;
    transform: translateY(0.65em);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes mp-text-loop-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .mp-text-loop-item {
    animation: mp-text-loop-fade 150ms cubic-bezier(0.23, 1, 0.32, 1);
  }
}
`;

export function getNextLoopIndex(currentIndex: number, itemCount: number): number {
  if (itemCount <= 0) return 0;
  const current = currentIndex >= 0 && currentIndex < itemCount ? currentIndex : 0;
  return (current + 1) % itemCount;
}

export const textLoop: Animation = {
  slug: "text-loop",
  name: "循环文字",
  nameEn: "Text Loop",
  description: "文字自动循环并可暂停或手动切换；后台标签页与减少动态效果模式停止自动轮播。",
  descriptionEn:
    "Automatically rotating text with pause and manual-next controls. Rotation stops in hidden tabs and under reduced motion.",
  category: "text",
  tags: ["text", "loop", "rotator", "autoplay", "pause"],
  trigger: "continuous",
  difficulty: "intermediate",
  duration: "200ms / 2.8s interval",
  easing: "cubic-bezier(0.23, 1, 0.32, 1)",
  cssProperties: ["transform", "opacity"],
  isGPUAccelerated: true,
  previewBg: "light",
  keywords: ["循环文字", "文字轮播", "自动切换", "text loop", "text rotator", "pause autoplay"],
  useCases: ["产品价值主张", "落地页标题", "轻量状态展示"],
  relatedAnimations: ["slide-swap", "text-gradient-flow"],
  recommendedStyles: ["minimalist-flat", "corporate-clean"],
  playgroundMode: "keyframe",
  intensity: "low",
  input: "pointer-any",
  performanceNotes: "每次切换仅保留一个 timeout，索引变化立即清理旧计时器；后台标签页不运行计时器。",
  accessibilityNotes: "提供暂停与手动下一条；自动切换不使用 aria-live，只有用户主动切换时礼貌播报。",
  recommendedUseCases: ["Product value propositions", "Landing page headings", "Lightweight status displays"],
  attribution: {
    source: "Motion Primitives",
    author: "ibelick",
    license: "MIT",
    url: "https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/components/core/text-loop.tsx",
  },
  codeSnippets: [
    {
      label: "React + CSS",
      language: "tsx",
      code: `"use client";

/*
${motionPrimitivesLicense}
*/

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const css = \`${textLoopCss}\`;
const DEFAULT_ITEMS = ["thoughtful", "expressive", "accessible", "memorable"];
const AUTO_INTERVAL = 2800;

function getNextLoopIndex(currentIndex: number, itemCount: number): number {
  if (itemCount <= 0) return 0;
  const current = currentIndex >= 0 && currentIndex < itemCount ? currentIndex : 0;
  return (current + 1) % itemCount;
}

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotionSnapshot() {
  return true;
}

function subscribeToVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

function getVisibilitySnapshot() {
  return !document.hidden;
}

function getServerVisibilitySnapshot() {
  return false;
}

export function TextLoop({ items = DEFAULT_ITEMS }: { items?: string[] }) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const indexRef = useRef(0);
  const itemCount = items.length;
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );
  const isPageVisible = useSyncExternalStore(
    subscribeToVisibility,
    getVisibilitySnapshot,
    getServerVisibilitySnapshot,
  );

  const advance = useCallback(
    (announce: boolean) => {
      const next = getNextLoopIndex(indexRef.current, itemCount);
      indexRef.current = next;
      setIndex(next);
      if (announce) setAnnouncement(items[next] ?? "");
    },
    [itemCount, items],
  );

  useEffect(() => {
    if (isPaused || reducedMotion || !isPageVisible || itemCount < 2) return;

    const timer = window.setTimeout(() => advance(false), AUTO_INTERVAL);
    return () => window.clearTimeout(timer);
  }, [advance, index, isPaused, isPageVisible, itemCount, reducedMotion]);

  return (
    <div className="mp-text-loop">
      <style>{css}</style>
      <span className="mp-text-loop-sentence">
        <span>Make every interaction</span>
        <span className="mp-text-loop-viewport">
          <span className="mp-text-loop-item" key={index}>
            {items[index] ?? items[0] ?? ""}
          </span>
        </span>
      </span>
      <span className="mp-text-loop-controls">
        <button
          type="button"
          className="mp-text-loop-control"
          onClick={() => setIsPaused((paused) => !paused)}
          disabled={reducedMotion || itemCount < 2}
          aria-pressed={isPaused}
        >
          {reducedMotion ? "Auto off" : isPaused ? "Resume" : "Pause"}
        </button>
        <button
          type="button"
          className="mp-text-loop-control"
          onClick={() => advance(true)}
          disabled={itemCount < 2}
        >
          Next
        </button>
      </span>
      <span className="mp-text-loop-sr" aria-live="polite" aria-atomic="true">
        {announcement}
      </span>
    </div>
  );
}

export default function TextLoopDemo() {
  return <TextLoop />;
}`,
    },
  ],
};

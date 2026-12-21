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

export const transitionPanelCss = `
.mp-transition-panel {
  width: min(100%, 380px);
  color: inherit;
  font: 400 14px/1.55 system-ui, sans-serif;
}
.mp-transition-panel-tabs {
  display: flex;
  gap: 4px;
  padding: 4px;
  border: 1px solid color-mix(in srgb, currentColor 12%, transparent);
  border-radius: 10px;
  background: color-mix(in srgb, currentColor 4%, transparent);
}
.mp-transition-panel-tab {
  flex: 1;
  min-width: 0;
  min-height: 34px;
  padding: 5px 8px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: inherit;
  font: 550 12px/1.2 system-ui, sans-serif;
  cursor: pointer;
}
.mp-transition-panel-tab[aria-selected="true"] {
  background: color-mix(in srgb, currentColor 10%, transparent);
  box-shadow: 0 1px 3px color-mix(in srgb, currentColor 12%, transparent);
}
.mp-transition-panel-tab:focus-visible,
.mp-transition-panel-panel:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}
.mp-transition-panel-viewport {
  position: relative;
  min-height: 142px;
  margin-top: 8px;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, currentColor 12%, transparent);
  border-radius: 10px;
}
.mp-transition-panel-panel,
.mp-transition-panel-exit {
  padding: 16px;
}
.mp-transition-panel-panel h3,
.mp-transition-panel-exit h3 {
  margin: 0 0 6px;
  font-size: 16px;
  line-height: 1.35;
}
.mp-transition-panel-panel p,
.mp-transition-panel-exit p {
  margin: 0;
  opacity: 0.72;
}
.mp-transition-panel-exit {
  position: absolute;
  inset: 0;
  visibility: hidden;
  pointer-events: none;
}
`;

export function getTransitionDirection(
  previousIndex: number,
  nextIndex: number,
): 1 | -1 {
  return nextIndex >= previousIndex ? 1 : -1;
}

export function getNextTabIndex(
  currentIndex: number,
  key: string,
  itemCount: number,
): number | null {
  if (itemCount <= 0) return null;

  switch (key) {
    case "ArrowRight":
      return (currentIndex + 1) % itemCount;
    case "ArrowLeft":
      return (currentIndex - 1 + itemCount) % itemCount;
    case "Home":
      return 0;
    case "End":
      return itemCount - 1;
    default:
      return null;
  }
}

export const transitionPanel: Animation = {
  slug: "transition-panel",
  name: "方向面板切换",
  nameEn: "Transition Panel",
  description: "语义化标签页按选择方向进出，支持方向键；快速切换会取消旧 WAAPI 动画而不堆叠。",
  descriptionEn:
    "Semantic tabs with directional enter and exit motion, arrow-key support, and cancellation of stale WAAPI animations during rapid switches.",
  category: "transition",
  tags: ["tabs", "panel", "directional", "waapi", "keyboard"],
  trigger: "on-click",
  difficulty: "advanced",
  duration: "200ms",
  easing: "cubic-bezier(0.23, 1, 0.32, 1)",
  cssProperties: ["transform", "opacity"],
  isGPUAccelerated: true,
  previewBg: "light",
  keywords: ["面板切换", "标签页动画", "方向过渡", "transition panel", "animated tabs", "WAAPI"],
  useCases: ["设置标签页", "功能介绍", "步骤内容切换"],
  relatedAnimations: ["slide-swap", "morph-transition"],
  recommendedStyles: ["apple-style", "linear-style"],
  playgroundMode: "js-driven",
  intensity: "medium",
  input: "pointer-any",
  performanceNotes: "仅使用 transform/opacity WAAPI；effect 清理与重新切换都会取消旧动画，避免快速操作堆叠。",
  accessibilityNotes: "完整 tablist/tab/tabpanel 语义与漫游 tabindex，支持左右方向键、Home、End；减少动态效果时仅短淡变。",
  recommendedUseCases: ["Settings tabs", "Feature explanations", "Step-based content"],
  attribution: {
    source: "Motion Primitives",
    author: "ibelick",
    license: "MIT",
    url: "https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/components/core/transition-panel.tsx",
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
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";

const css = \`${transitionPanelCss}\`;
const ITEMS = [
  {
    title: "Design",
    heading: "Purpose before decoration",
    body: "Directional movement preserves context while the selected content changes.",
  },
  {
    title: "Motion",
    heading: "Interruptible by default",
    body: "Starting another selection cancels stale animations instead of stacking them.",
  },
  {
    title: "Access",
    heading: "Keyboard and motion preferences",
    body: "Arrow keys move between tabs, and reduced motion replaces travel with a short fade.",
  },
];

type PanelItem = { title: string; heading: string; body: string };

function getTransitionDirection(
  previousIndex: number,
  nextIndex: number,
): 1 | -1 {
  return nextIndex >= previousIndex ? 1 : -1;
}

function getNextTabIndex(
  currentIndex: number,
  key: string,
  itemCount: number,
): number | null {
  if (itemCount <= 0) return null;
  switch (key) {
    case "ArrowRight":
      return (currentIndex + 1) % itemCount;
    case "ArrowLeft":
      return (currentIndex - 1 + itemCount) % itemCount;
    case "Home":
      return 0;
    case "End":
      return itemCount - 1;
    default:
      return null;
  }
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

export function TransitionPanel({ items = ITEMS }: { items?: PanelItem[] }) {
  const id = useId();
  const [panel, setPanel] = useState({
    active: 0,
    previous: null as number | null,
    direction: 1 as 1 | -1,
  });
  const activeRef = useRef(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const exitRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );

  const selectIndex = useCallback((next: number) => {
    const previous = activeRef.current;
    if (next === previous) return;
    activeRef.current = next;
    setPanel({
      active: next,
      previous,
      direction: getTransitionDirection(previous, next),
    });
  }, []);

  const onTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    const next = getNextTabIndex(currentIndex, event.key, items.length);
    if (next === null) return;
    event.preventDefault();
    selectIndex(next);
    tabRefs.current[next]?.focus();
  };

  useLayoutEffect(() => {
    const entering = panelRefs.current[panel.active];
    const exiting = exitRef.current;
    if (panel.previous === null || !entering || !exiting) return;

    let cancelled = false;
    const animations: Animation[] = [];
    const easing = "cubic-bezier(0.23, 1, 0.32, 1)";

    if (reducedMotion) {
      exiting.style.visibility = "hidden";
      animations.push(
        entering.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 150,
          easing,
          fill: "backwards",
        }),
      );
    } else {
      exiting.style.visibility = "visible";
      animations.push(
        entering.animate(
          [
            {
              opacity: 0,
              transform: "translateX(" + panel.direction * 24 + "px)",
            },
            { opacity: 1, transform: "translateX(0)" },
          ],
          { duration: 200, easing, fill: "backwards" },
        ),
      );
      const exit = exiting.animate(
        [
          { opacity: 1, transform: "translateX(0)" },
          {
            opacity: 0,
            transform: "translateX(" + panel.direction * -24 + "px)",
          },
        ],
        { duration: 180, easing, fill: "forwards" },
      );
      exit.onfinish = () => {
        if (!cancelled) exiting.style.visibility = "hidden";
      };
      animations.push(exit);
    }

    return () => {
      cancelled = true;
      for (const animation of animations) animation.cancel();
      exiting.style.visibility = "hidden";
    };
  }, [panel.active, panel.direction, panel.previous, reducedMotion]);

  const exitItem = panel.previous === null ? null : items[panel.previous];

  return (
    <div className="mp-transition-panel">
      <style>{css}</style>
      <div
        className="mp-transition-panel-tabs"
        role="tablist"
        aria-label="Motion principles"
        aria-orientation="horizontal"
      >
        {items.map((item, index) => (
          <button
            type="button"
            role="tab"
            id={id + "-tab-" + index}
            key={item.title}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            className="mp-transition-panel-tab"
            aria-selected={panel.active === index}
            aria-controls={id + "-panel-" + index}
            tabIndex={panel.active === index ? 0 : -1}
            onClick={() => selectIndex(index)}
            onKeyDown={(event) => onTabKeyDown(event, index)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div className="mp-transition-panel-viewport">
        {items.map((item, index) => (
          <div
            id={id + "-panel-" + index}
            key={item.title}
            ref={(node) => {
              panelRefs.current[index] = node;
            }}
            className="mp-transition-panel-panel"
            role="tabpanel"
            aria-labelledby={id + "-tab-" + index}
            hidden={panel.active !== index}
            tabIndex={0}
          >
            <h3>{item.heading}</h3>
            <p>{item.body}</p>
          </div>
        ))}
        {exitItem && panel.previous !== panel.active && (
          <div
            className="mp-transition-panel-exit"
            ref={exitRef}
            key={panel.previous}
            aria-hidden="true"
          >
            <h3>{exitItem.heading}</h3>
            <p>{exitItem.body}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TransitionPanelDemo() {
  return <TransitionPanel />;
}`,
    },
  ],
};

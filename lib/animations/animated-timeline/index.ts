import type { Animation } from "../types";

const animataLicense = `MIT License

Copyright (c) Animata

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`;

const STAGGER_MS = 80;
const LINE_OFFSET_MS = 40;

export function computeTimelineDelays(
  index: number,
  active: number | null,
  previous: number | null,
): { dotDelay: number; lineDelay: number } {
  const next = active ?? -1;
  const previousFrontier = previous ?? -1;

  if (next > previousFrontier) {
    if (previousFrontier < 0) {
      return {
        dotDelay: index * STAGGER_MS,
        lineDelay: index * STAGGER_MS + LINE_OFFSET_MS,
      };
    }

    return {
      dotDelay: index > previousFrontier ? (index - previousFrontier) * STAGGER_MS : 0,
      lineDelay:
        index === previousFrontier
          ? 0
          : index > previousFrontier
            ? (index - previousFrontier) * STAGGER_MS + LINE_OFFSET_MS
            : 0,
    };
  }

  if (next < previousFrontier) {
    return {
      dotDelay:
        index <= previousFrontier && index > next ? (previousFrontier - index) * STAGGER_MS : 0,
      lineDelay:
        index >= Math.max(next, 0) && index < previousFrontier
          ? (previousFrontier - 1 - index) * STAGGER_MS + LINE_OFFSET_MS
          : 0,
    };
  }

  return { dotDelay: 0, lineDelay: 0 };
}

export const animatedTimelineStyles = `.sk-animated-timeline {
  box-sizing: border-box; width: min(100%, 22rem); min-width: 0; color: #27272a;
  font: 500 13px/1.4 system-ui, sans-serif;
}
.sk-animated-timeline *, .sk-animated-timeline *::before, .sk-animated-timeline *::after { box-sizing: border-box; }
.sk-animated-timeline-list { margin: 0; padding: 0; list-style: none; }
.sk-animated-timeline-item {
  display: grid; grid-template-columns: 26px minmax(0, 1fr); column-gap: 10px;
  position: relative; min-width: 0;
}
.sk-animated-timeline-rail { position: relative; display: flex; justify-content: center; align-self: stretch; }
.sk-animated-timeline-track {
  position: absolute; top: 25px; bottom: 0; width: 2px; overflow: hidden;
  background: #dedfe3;
}
.sk-animated-timeline-line {
  position: absolute; inset: 0; background: #0f766e; opacity: 0;
  transform: scaleY(.01); transform-origin: top;
  transition: transform 180ms cubic-bezier(0.77, 0, 0.175, 1), opacity 160ms ease;
}
.sk-animated-timeline-line[data-active="true"] { opacity: 1; transform: scaleY(1); }
.sk-animated-timeline-dot {
  position: relative; z-index: 1; width: 14px; height: 14px; margin-top: 12px;
  border: 3px solid #0f766e; border-radius: 50%; background: #0f766e;
  box-shadow: 0 0 0 3px #fff; opacity: .28; transform: scale(.92);
  transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1), opacity 160ms ease;
}
.sk-animated-timeline-dot[data-active="true"] { opacity: 1; transform: scale(1.12); }
.sk-animated-timeline-button {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: 12px;
  width: 100%; min-width: 0; margin: 0; padding: 8px 8px 18px;
  border: 0; border-radius: 10px; background: transparent; color: inherit;
  text-align: left; cursor: pointer; touch-action: manipulation; font: inherit;
}
.sk-animated-timeline-item:last-child .sk-animated-timeline-button { padding-bottom: 8px; }
.sk-animated-timeline-button:focus-visible { outline: 2px solid #155e75; outline-offset: 1px; }
.sk-animated-timeline-button[aria-pressed="true"] { background: #f0fdfa; }
.sk-animated-timeline-title { min-width: 0; overflow-wrap: anywhere; font-size: 14px; font-weight: 700; }
.sk-animated-timeline-description {
  grid-column: 1 / -1; min-width: 0; overflow-wrap: anywhere; color: #606068; font-size: 12px;
}
.sk-animated-timeline-date { color: #606068; font-size: 11px; white-space: nowrap; }
@media (hover: hover) and (pointer: fine) {
  .sk-animated-timeline-button:hover { background: #f4f4f5; }
}
@media (prefers-reduced-motion: reduce) {
  .sk-animated-timeline-dot, .sk-animated-timeline-line {
    transition: opacity 100ms ease; transition-delay: 0ms !important;
  }
}`;

export const animatedTimeline: Animation = {
  slug: "animated-timeline",
  name: "级联时间线",
  nameEn: "Animated Timeline",
  description: "悬停、聚焦或触发时间线条目时，节点和连接线按方向级联展开或回收，键盘与触摸也可操作。",
  descriptionEn:
    "Hover, focus, or activate an entry to cascade timeline dots and connectors forward or in reverse, with keyboard and touch support.",
  category: "micro-interaction",
  tags: ["timeline", "stagger", "progress", "list"],
  trigger: "on-hover",
  difficulty: "intermediate",
  duration: "160–180ms + 80ms stagger",
  easing: "cubic-bezier(0.23, 1, 0.32, 1)",
  cssProperties: ["transform", "opacity"],
  isGPUAccelerated: true,
  previewBg: "light",
  keywords: ["时间线", "级联", "步骤进度", "animated timeline", "staggered list", "progress"],
  useCases: ["项目里程碑", "订单进度", "活动日程"],
  relatedAnimations: ["stagger-children", "progress-bar"],
  recommendedStyles: ["apple-style", "linear-style"],
  playgroundMode: "js-driven",
  intensity: "low",
  input: "pointer-any",
  performanceNotes: "State changes only on entry or focus. Each dot and connector receives its own delay and transitions only transform and opacity.",
  accessibilityNotes: "A semantic ordered list contains native toggle buttons with focus-visible styles. Focus and pointer exit reverse the cascade; reduced motion removes displacement and delays.",
  recommendedUseCases: ["Project milestones", "Order progress", "Event schedules"],
  attribution: {
    source: "Animata",
    author: "Codse",
    license: "MIT",
    url: "https://github.com/codse/animata/blob/660e134586ae006371098520065be7d44bcf3293/animata/list/animatedtimeline.tsx",
  },
  codeSnippets: [
    {
      label: "React + CSS",
      language: "tsx",
      code: `"use client";

/*
${animataLicense}
*/

import { useState, type FocusEvent, type PointerEvent } from "react";

const events = [
  { title: "Plan", description: "Align on scope and constraints.", date: "Jan 08", dateTime: "2026-01-08" },
  { title: "Build", description: "Implement and review the first slice.", date: "Jan 15", dateTime: "2026-01-15" },
  { title: "Ship", description: "Verify the flow and publish it.", date: "Jan 22", dateTime: "2026-01-22" },
];

const STAGGER_MS = 80;
const LINE_OFFSET_MS = 40;

function computeTimelineDelays(index: number, active: number | null, previous: number | null) {
  const next = active ?? -1;
  const previousFrontier = previous ?? -1;
  if (next > previousFrontier) {
    if (previousFrontier < 0) {
      return { dotDelay: index * STAGGER_MS, lineDelay: index * STAGGER_MS + LINE_OFFSET_MS };
    }
    return {
      dotDelay: index > previousFrontier ? (index - previousFrontier) * STAGGER_MS : 0,
      lineDelay: index === previousFrontier ? 0 : index > previousFrontier
        ? (index - previousFrontier) * STAGGER_MS + LINE_OFFSET_MS : 0,
    };
  }
  if (next < previousFrontier) {
    return {
      dotDelay: index <= previousFrontier && index > next ? (previousFrontier - index) * STAGGER_MS : 0,
      lineDelay: index >= Math.max(next, 0) && index < previousFrontier
        ? (previousFrontier - 1 - index) * STAGGER_MS + LINE_OFFSET_MS : 0,
    };
  }
  return { dotDelay: 0, lineDelay: 0 };
}

const animatedTimelineStyles = \`${animatedTimelineStyles}\`;

export function AnimatedTimeline() {
  const [state, setState] = useState<{ active: number | null; previous: number | null }>({
    active: null,
    previous: null,
  });

  function activate(active: number | null) {
    setState((current) => current.active === active ? current : { active, previous: current.active });
  }

  function onPointerEnter(event: PointerEvent<HTMLButtonElement>, index: number) {
    if (event.pointerType === "mouse") activate(index);
  }

  function onPointerLeave(event: PointerEvent<HTMLOListElement>) {
    if (event.pointerType === "mouse" && !event.currentTarget.contains(document.activeElement)) {
      activate(null);
    }
  }

  function onBlur(event: FocusEvent<HTMLOListElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) activate(null);
  }

  return (
    <div className="sk-animated-timeline">
      <style>{animatedTimelineStyles}</style>
      <ol className="sk-animated-timeline-list" aria-label="Project progress"
        onPointerLeave={onPointerLeave} onBlur={onBlur}>
        {events.map((event, index) => {
          const delays = computeTimelineDelays(index, state.active, state.previous);
          const dotActive = state.active !== null && index <= state.active;
          const lineActive = state.active !== null && index < state.active;
          return (
            <li className="sk-animated-timeline-item" key={event.title}>
              <span className="sk-animated-timeline-rail" aria-hidden="true">
                {index < events.length - 1 && (
                  <span className="sk-animated-timeline-track">
                    <span className="sk-animated-timeline-line" data-active={lineActive}
                      style={{ transitionDelay: delays.lineDelay + "ms" }} />
                  </span>
                )}
                <span className="sk-animated-timeline-dot" data-active={dotActive}
                  style={{ transitionDelay: delays.dotDelay + "ms" }} />
              </span>
              <button type="button" className="sk-animated-timeline-button"
                aria-pressed={state.active === index}
                aria-label={"Show progress through " + event.title}
                onPointerEnter={(pointerEvent) => onPointerEnter(pointerEvent, index)}
                onFocus={() => activate(index)}
                onClick={() => activate(index)}>
                <span className="sk-animated-timeline-title">{event.title}</span>
                <time className="sk-animated-timeline-date" dateTime={event.dateTime}>{event.date}</time>
                <span className="sk-animated-timeline-description">{event.description}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}`,
    },
  ],
};

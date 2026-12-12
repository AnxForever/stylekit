import type { Animation } from "../types";

export const segmentedControlCss = `
        .trip-map {
          width: min(308px, 100%); background: #fff; color: #192e46;
          border-radius: 18px; overflow: hidden; font: 600 14px/1.4 system-ui;
          box-shadow: 0 4px 14px #16284412, 0 0 0 1px #14285314;
        }
        .trip-map svg { width: 100%; display: block; background: #eceae3; }
        .trip-map output {
          display: flex; align-items: baseline; justify-content: space-between;
          padding: 10px 15px; font-variant-numeric: tabular-nums;
        }
        .trip-map strong { font-size: 18px; }
        .trip-map output span { color: #485f74; }
        .trip-modes {
          display: grid; grid-template-columns: repeat(3, 1fr); position: relative;
          margin: 0 10px 10px; background: #e8eef4; border-radius: 12px;
        }
        .trip-indicator {
          position: absolute; inset: 0 auto 0 0; width: calc(100% / 3); pointer-events: none;
          transition: transform 200ms cubic-bezier(0.77, 0, 0.175, 1);
        }
        .trip-indicator::before {
          content: ""; position: absolute; inset: 3px; background: white; border-radius: 9px;
          box-shadow: 0 1px 4px #10274429;
        }
        .trip-modes label {
          position: relative; display: grid; place-items: center; min-height: 44px;
          color: #455870; user-select: none;
        }
        .trip-modes input {
          position: absolute; inset: 0; width: 100%; height: 100%; margin: 0;
          opacity: 0; cursor: pointer; touch-action: manipulation;
        }
        .trip-modes input:active + span { opacity: .7; }
        .trip-modes input:checked + span { color: #154fc8; font-weight: 750; }
        .trip-modes label:has(:focus-visible) { outline: 2px solid #154fc8; border-radius: 10px; }
        @media (prefers-reduced-motion: reduce) { .trip-indicator { transition: none; } }
        @media (forced-colors: active) { .trip-modes input:checked + span { text-decoration: underline; } }
      `;

export const segmentedControl: Animation = {
  slug: "segmented-control",
  name: "动态分段选择器",
  nameEn: "Segmented Control",
  description: "切换步行、骑行或驾车，指示块滑向选中的单选项，地图路线、预计用时和里程同步更新。",
  descriptionEn:
    "Choose walking, cycling or driving. A single indicator slides to the checked radio while the map, travel time and distance update.",
  category: "micro-interaction",
  tags: ["segmented-control", "radio", "indicator", "route"],
  trigger: "on-click",
  difficulty: "beginner",
  duration: "200ms",
  easing: "cubic-bezier(0.77, 0, 0.175, 1)",
  cssProperties: ["transform"],
  isGPUAccelerated: true,
  previewBg: "light",
  keywords: ["动态分段选择器", "分段控件", "单选", "滑动指示器", "segmented control", "radio group", "sliding indicator"],
  useCases: ["地图出行方式", "日历视图切换", "图表时间范围"],
  relatedAnimations: ["slide-swap", "morph-transition"],
  recommendedStyles: ["apple-style", "linear-style"],
  playgroundMode: "js-driven",
  intensity: "low",
  input: "pointer-any",
  performanceNotes: "指示块与选项等宽，按选中序号平移，无需测量布局或逐帧渲染。",
  accessibilityNotes: "每组原生单选框独立命名，支持方向键切换。读屏可获取更新后的行程信息，减少动态效果时指示块直接就位。",
  recommendedUseCases: ["Travel modes", "Calendar views", "Chart time ranges"],
  codeSnippets: [
    {
      label: "React + CSS",
      language: "tsx",
      code: `"use client";

import { useId, useState } from "react";

const routes = [
  { mode: "Walk", time: "23 min", distance: "1.8 km", path: "M32 94H72L124 57H173L210 35H246" },
  { mode: "Bike", time: "9 min", distance: "2.2 km", path: "M32 94V57H92V24H173V57H246V35" },
  { mode: "Drive", time: "6 min", distance: "2.8 km", path: "M32 94H124V108H207V80H246V35" },
];

export function SegmentedControl() {
  const group = useId();
  const [choice, setChoice] = useState(1);
  const route = routes[choice];
  return (
    <div className="trip-map" dir="ltr">
      <style>{\`${segmentedControlCss}
      \`}</style>
      <svg viewBox="0 0 280 120" aria-hidden="true">
        <path fill="#bde5ca" d="M0 0H92V57H32V94H0ZM173 24h34v33h-34zM207 80h73v40h-73z" />
        <path d="M160-10C120 28 184 78 135 130" stroke="#a3d8f6" strokeWidth="22" fill="none" />
        <g stroke="white" fill="none" strokeWidth="6">
          <path d="M0 24H207V120M32 0V120M92 0V57M124 24V120M173 0V80H280M246 0V80" />
          <path d="M0 57H280M0 94H124V108H207" strokeWidth="9" />
          <path d="M72 94 124 57M173 57 210 35H280" strokeWidth="3" />
        </g>
        <g fill="none" strokeLinejoin="round">
          <path d={route.path} stroke="white" strokeWidth="9" />
          <path d={route.path} stroke="#2662df" strokeWidth="5" strokeDasharray={choice === 0 ? "5 3" : undefined} />
        </g>
        <circle cx="32" cy="94" r="7" fill="#2662df" stroke="white" strokeWidth="3" />
        <path fill="#e34a41" stroke="white" strokeWidth="2" d="M246 36Q235 25 235 18a11 11 0 1 1 22 0Q257 25 246 36Z" />
        <circle cx="246" cy="18" r="4" fill="white" />
      </svg>
      <output aria-live="polite" aria-atomic="true">
        <strong>{route.time}</strong> <span>{route.distance}</span>
      </output>
      <div className="trip-modes" role="radiogroup" aria-label="Travel mode">
        <span aria-hidden="true" className="trip-indicator" style={{ transform: "translateX(" + choice * 100 + "%)" }} />
        {routes.map(({ mode }, i) => (
          <label key={mode}>
            <input type="radio" name={group} value={mode} checked={choice === i} onChange={() => setChoice(i)} />
            <span>{mode}</span>
          </label>
        ))}
      </div>
    </div>
  );
}`,
    },
  ],
};

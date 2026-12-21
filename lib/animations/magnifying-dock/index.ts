import type { Animation } from "../types";

export const magnifyingDockCss = `
        .ink-dock {
          width: min(312px, 100%); padding: 16px 10px 9px;
          box-sizing: border-box; text-align: center; color: #29303c; border-radius: 20px;
          background: radial-gradient(#dcd8ce 0.8px, transparent 1px) center / 13px 13px #fffdf6;
          box-shadow: 0 1px 3px #25231820, inset 0 0 0 1px #362f201a;
        }
        .ink-dock output { font: 600 14px/20px system-ui; background: #fffdf6; padding: 0 6px; }
        .ink-dock > svg { display: block; width: 90%; height: 54px; margin: auto; }
        .ink-dock-row {
          display: flex; margin-top: 28px; border-radius: 14px; background: #eeebe4;
          box-shadow: inset 0 1px 3px #4628031f, 0 1px white;
        }
        .ink-dock-row button {
          display: grid; place-items: center; position: relative; flex: 1; min-width: 0;
          height: 84px; padding: 0 0 8px; border: none; background: none; border-radius: 12px;
          cursor: pointer; touch-action: manipulation; user-select: none;
        }
        .ink-dock-row button:active { background: #37250f0c; }
        .ink-dock-row button:focus-visible { outline: 2px solid #245ddd; outline-offset: -2px; }
        .ink-dock-row button[aria-pressed="true"]::after {
          content: ""; position: absolute; bottom: 6px; width: 16px; height: 4px;
          border-radius: 4px; background: currentColor;
        }
        .ink-dock-row svg { width: 26px; height: 66px; pointer-events: none; transform-origin: bottom; }
        @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
          .ink-dock-row svg {
            transform: scale(var(--zoom, 1));
            transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1);
          }
        }
      `;

export const magnifyingDock: Animation = {
  slug: "magnifying-dock",
  name: "放大式 Dock",
  nameEn: "Magnifying Dock",
  description: "画笔随指针靠近逐级放大，键盘聚焦时也会带起两侧工具。点击选定画笔并查看笔触，点击区域始终不动。",
  descriptionEn:
    "Drawing tools grow with pointer proximity or keyboard focus, without moving their hit areas. Select a tool to preview its stroke.",
  category: "pointer",
  tags: ["dock", "proximity", "magnification", "drawing"],
  trigger: "on-hover",
  difficulty: "intermediate",
  duration: "160ms",
  easing: "cubic-bezier(0.23, 1, 0.32, 1)",
  cssProperties: ["transform"],
  isGPUAccelerated: true,
  previewBg: "light",
  keywords: ["放大式 Dock", "工具栏", "距离衰减", "magnifying dock", "proximity scaling", "tool picker"],
  useCases: ["绘图工具栏", "应用启动栏", "编辑器快捷工具"],
  relatedAnimations: ["proximity-reveal", "hover-lift"],
  recommendedStyles: ["apple-style", "hand-drawn-doodle"],
  playgroundMode: "js-driven",
  intensity: "medium",
  input: "pointer-fine",
  performanceNotes: "每次指针移动只读取一次固定工具栏的边界，用等宽格计算距离。只缩放图标，不触发 React 状态更新。",
  accessibilityNotes: "用 Tab 聚焦、空格或回车选定。触屏和减少动态效果模式下图标保持原尺寸，选中标记和笔触照常更新。",
  recommendedUseCases: ["Drawing tools", "App launchers", "Editor shortcuts"],
  codeSnippets: [
    {
      label: "React + CSS",
      language: "tsx",
      code: `"use client";

import { useState, type PointerEvent } from "react";

const tools = [
  { name: "Pencil", ink: "#374151", width: 1.6, body: "#f6b536",
    tip: <><path fill="#f4d4ac" d="M13 3 6 25h14Z" /><path d="m13 3-2.5 8h5Z" /></> },
  { name: "Fountain pen", ink: "#305acc", width: 3.5, body: "#264785",
    tip: <><path fill="#efbd67" stroke="#ad7938" d="m13 3-8 14 4 11h8l4-11Z" />
      <path stroke="#634226" d="M13 5v12" /><circle cx="13" cy="17" r="1.7" /></> },
  { name: "Brush", ink: "#d44336", width: 7, body: "#d65a42",
    tip: <><path d="M12 2C13 12 0 14 8 26h10C26 15 18 8 12 2Z" />
      <path fill="#7e302b" d="M7 16q6 5 13-1 2 5-2 11H8q-3-6-1-10" /></> },
  { name: "Highlighter", ink: "#149576", width: 12, body: "#54dbb5",
    tip: <><path d="M7 12 19 6v14H7Z" /><path fill="#245750" d="M5 18h16l2 11H3Z" /></> },
];

// Distances are in fixed button widths, with zero at the first center.
function magnify(row: HTMLElement, center: number | null) {
  for (let i = 0; i < row.children.length; i++) {
    const icon = row.children[i].querySelector("svg");
    const distance = center === null ? 2 : Math.min(2, Math.abs(i - center));
    const weight = distance === 2 ? 0 : (1 + Math.cos(distance * Math.PI / 2)) / 2;
    icon?.style.setProperty("--zoom", String(1 + weight * 0.46));
  }
}

function follow(event: PointerEvent<HTMLDivElement>) {
  const row = event.currentTarget;
  if (event.pointerType === "touch") return;
  const { left, width } = row.getBoundingClientRect();
  magnify(row, (event.clientX - left) * tools.length / width - 0.5);
}

export function MagnifyingDock() {
  const [active, setActive] = useState(1);
  const tool = tools[active];
  return (
    <div className="ink-dock">
      <style>{\`${magnifyingDockCss}
      \`}</style>
      <output>{tool.name}</output>
      <svg viewBox="0 0 244 54" aria-hidden="true" fill="none" stroke={tool.ink}
        strokeWidth={tool.width} strokeLinecap={active === 3 ? "square" : "round"}>
        <path d="M12 38C50 5 108 4 81 27S57 54 115 26 141 49 174 32Q209 15 232 26" />
      </svg>
      <div className="ink-dock-row" dir="ltr" role="group" aria-label="Drawing tools"
        onPointerEnter={follow} onPointerMove={follow}
        onPointerDown={(e) => {
          if (e.pointerType === "touch") magnify(e.currentTarget, null);
        }}
        onPointerLeave={(e) => magnify(e.currentTarget, null)}
        onPointerCancel={(e) => magnify(e.currentTarget, null)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) magnify(e.currentTarget, null);
        }}>
        {tools.map(({ name, ink, body, tip }, i) => (
          <button key={name} type="button" aria-label={name} aria-pressed={active === i}
            style={{ color: ink }} onClick={() => setActive(i)}
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) magnify(e.currentTarget.parentElement!, i);
            }}>
            <svg viewBox="0 0 26 66" fill="currentColor" aria-hidden="true">
              {tip}
              <rect x="6" y="25" width="14" height="39" rx="2" fill={body} />
              <rect x="6" y="25" width="14" height="7" fill={i === 0 ? body : "#d0cec9"} />
              <path fill="#fff" opacity=".35" d="M8 25h2v38H8Z" />
              <path fill="#17181a" opacity=".19" d="M16 25h4v37l-2 2h-2Z" />
              <path stroke="#17181a" opacity=".35" d="M6 31h14M6 58h14" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}`,
    },
  ],
};

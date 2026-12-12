"use client";

import { useState, type PointerEvent } from "react";
import { PreviewContainer } from "../previews/_shared";
import { magnifyingDockCss } from "./index";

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

function MagnifyingDock() {
  const [active, setActive] = useState(1);
  const tool = tools[active];
  return (
    <div className="ink-dock">
      <style>{magnifyingDockCss}</style>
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
}

export function MagnifyingDockPreview() {
  return (
    <PreviewContainer>
      <div className="-mx-4 grid min-w-0 flex-1 justify-items-center">
        <MagnifyingDock />
      </div>
    </PreviewContainer>
  );
}

import type { Animation } from "../types";

export const stampCss = `.sk-stamp-editor { display: grid; justify-items: center; gap: 24px; }
.sk-stamp-paper {
  width: 124px; height: 124px; padding: 9px; box-sizing: border-box; background: #fff9de;
  mask: linear-gradient(black 0 0) center / calc(100% - 8px) calc(100% - 8px) no-repeat,
    radial-gradient(circle at 4px 4px, transparent 2px, black 2.4px) -4px -4px / 8px 8px;
}
.sk-stamp-editor figure { margin: 0; filter: drop-shadow(0 3px 3px #17272736); transform: rotate(-7deg); }
.sk-stamp-paper svg { display: block; width: 100%; height: 100%; }
.sk-stamp-editor button {
  display: grid; place-items: center; border-radius: 24px; cursor: pointer; color: #fff;
  background: transparent; padding: 0; border: 0; width: 44px; height: 44px;
  font: 600 14px/1 system-ui, sans-serif;
}
.sk-stamp-editor button:focus-visible { outline: 2px solid #fae791; outline-offset: -4px; }
.sk-stamp-editor button[aria-pressed="true"] { color: #132d2c; background: #b5edce; }
.sk-stamp-editor button:active { background: #46746b; color: white; }
.sk-stamp-bar {
  position: relative; direction: ltr; width: 176px; height: 44px; background: #163331;
  clip-path: inset(0 24px round 22px);
}
.sk-stamp-bar .sk-stamp-toggle {
  position: absolute; left: 0; grid-template-columns: 84px 44px; width: 128px; transform: translateX(24px);
}
.sk-stamp-toggle span { padding-left: 10px; white-space: nowrap; }
.sk-stamp-toggle svg { color: #b5edce; }
.sk-stamp-bar [role="toolbar"] {
  position: absolute; right: 0; display: flex; opacity: 0; transform: translateX(-24px); pointer-events: none;
}
.sk-stamp-bar[data-open="true"] { clip-path: inset(0 round 22px); }
.sk-stamp-bar[data-open="true"] .sk-stamp-toggle { transform: translateX(-84px); }
.sk-stamp-bar[data-open="true"] .sk-stamp-toggle:focus-visible { outline: none; }
.sk-stamp-bar[data-open="true"] .sk-stamp-toggle:focus-visible svg {
  outline: 2px solid #fae791; outline-offset: 6px; border-radius: 50%;
}
.sk-stamp-bar[data-open="true"] .sk-stamp-toggle svg { transform: rotate(45deg); }
.sk-stamp-bar[data-open="true"] [role="toolbar"] { opacity: 1; transform: none; pointer-events: auto; }
@media (prefers-reduced-motion: no-preference) {
  .sk-stamp-bar { transition: clip-path 180ms cubic-bezier(0.23, 1, 0.32, 1); }
  .sk-stamp-toggle, .sk-stamp-toggle svg, .sk-stamp-bar [role="toolbar"] {
    transition: transform 180ms cubic-bezier(0.23, 1, 0.32, 1), opacity 180ms;
  }
}
@media (hover: hover) and (pointer: fine) {
  .sk-stamp-editor button:not([aria-pressed="true"]):hover { background: #315951; }
}`;

export const expandingToolbar: Animation = {
  slug: "expanding-toolbar",
  name: "展开式工具栏",
  nameEn: "Expanding Toolbar",
  description: "编辑按钮向两侧展开，露出旋转、镜像和换墨工具。收起工具栏时，邮票保留修改结果。",
  descriptionEn: "A compact edit button unfolds into three stamp tools. Rotate the print, mirror it or switch inks, then tuck the tools away without losing edits.",
  category: "micro-interaction",
  tags: ["toolbar", "disclosure", "controls", "editor"],
  trigger: "on-click",
  difficulty: "intermediate",
  duration: "180ms",
  easing: "cubic-bezier(0.23, 1, 0.32, 1)",
  cssProperties: ["clip-path", "transform", "opacity"],
  isGPUAccelerated: true,
  previewBg: "light",
  playgroundMode: "js-driven",
  intensity: "low",
  input: "pointer-any",
  keywords: ["展开式工具栏", "折叠按钮", "快捷操作", "expanding toolbar", "inline editor", "quick actions"],
  useCases: ["图片旋转和翻转", "画布选区的快捷操作", "移动端排版工具"],
  relatedAnimations: ["collapse", "slide-swap", "ripple-click"],
  performanceNotes: "预留工具栏空间，用裁切、位移和透明度展开，不挤动其他内容。",
  accessibilityNotes: "按 Enter 或空格展开，左右方向键切换工具，Escape 收起并返回按钮。减少动态效果时直接显示工具。",
  codeSnippets: [
    {
      label: "React + CSS",
      language: "tsx",
      code: `"use client";

import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";

const stampCss = \`${stampCss}\`;

export function ExpandingToolbar() {
  const id = useId();
  const toggle = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [angle, setAngle] = useState(0);
  const [mirror, setMirror] = useState(false);
  const [red, setRed] = useState(false);

  useLayoutEffect(() => {
    if (open) first.current?.focus({ preventScroll: true });
  }, [open]);

  function collapse() {
    toggle.current?.focus({ preventScroll: true });
    setActive(0);
    setOpen(false);
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    const buttons = event.currentTarget.querySelectorAll("button");
    let next: number;
    switch (event.key) {
      case "ArrowLeft": next = (active + buttons.length - 1) % buttons.length; break;
      case "ArrowRight": next = (active + 1) % buttons.length; break;
      case "Home": next = 0; break;
      case "End": next = buttons.length - 1; break;
      default: return;
    }
    event.preventDefault();
    event.stopPropagation();
    buttons[next].focus({ preventScroll: true });
  }

  const tools = [
    { name: "Rotate 90 degrees", path: "M21 3v6h-6 M21 9a9 9 0 1 0 0 6", run: () => setAngle((angle + 90) % 360) },
    { name: "Mirror print", path: "M12 3v18 M8 6v12H2Z M16 6v12h6Z", pressed: mirror, run: () => setMirror(!mirror) },
    { name: "Red ink", path: "M12 2C10 6 5 10 5 14a7 7 0 0 0 14 0c0-4-5-8-7-12Z M9 14q0 3 3 3", pressed: red, run: () => setRed(!red) },
  ];

  return (
    <div className="sk-stamp-editor">
      <style>{stampCss}</style>
      <figure>
        <div className="sk-stamp-paper" style={{ transform: \`rotate(\${angle}deg)\` }}>
          <svg viewBox="0 0 106 106" role="img" aria-label={\`Coast stamp, \${angle} degrees, \${mirror ? "mirrored, " : ""}\${red ? "red" : "green"} ink\`}
            color={red ? "#ba312a" : "#155453"} fill="#fff9de">
            <rect width="106" height="106" fill="currentColor" />
            <g transform={mirror ? "translate(106) scale(-1 1)" : undefined}>
              <circle cx="77" cy="26" r="16" fill="#ffad50" />
              <path d="M0 53L35 20L60 49L73 38L106 71V79H0Z" />
              <path d="M35 20L24 47L36 41L29 70H0V57Z M73 38L57 68H35Z" fill="currentColor" />
              <path d="M0 61Q25 48 54 61T106 61V90H0Z" />
              <path d="M0 66Q25 53 54 66T106 66M0 73Q25 60 54 73T106 73M0 80Q25 67 54 80T106 80"
                fill="none" stroke="currentColor" strokeWidth="4" />
            </g>
            <path d="M0 82H106V106H0Z" fill="currentColor" />
            <text x="7" y="100" fontSize="13" fontWeight="700" letterSpacing="2">COAST</text>
            <text x="78" y="100" fontSize="18" fontFamily="Georgia, serif">25</text>
          </svg>
        </div>
      </figure>
      <div className="sk-stamp-bar" data-open={open} onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          collapse();
        }
      }}>
        <button ref={toggle} type="button" className="sk-stamp-toggle" aria-controls={id}
          aria-expanded={open} aria-label={open ? "Close stamp tools" : "Edit stamp"}
          onClick={() => open ? collapse() : setOpen(true)}>
          <span>Edit stamp</span>
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <div id={id} role="toolbar" aria-label="Stamp tools" aria-hidden={!open} inert={!open} onKeyDown={navigate}>
          {tools.map((tool, i) => (
            <button key={tool.name} ref={i === 0 ? first : undefined} type="button"
              title={tool.name} aria-label={tool.name} aria-pressed={tool.pressed}
              tabIndex={open && i === active ? 0 : -1} onFocus={() => setActive(i)}
              onClick={tool.run}>
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path d={tool.path} stroke="currentColor" strokeWidth="2" fill="none"
                  strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}`,
    },
  ],
};

import type { Animation } from "../types";

export const bloomCss = `.sk-bloom-pass, .sk-bloom-sheet {
  box-sizing: border-box; padding: 0; border: 0; border-radius: 16px;
  overflow: hidden; background: #fff6df; color: #28152a; text-align: left;
  font: 500 15px/1.45 system-ui, sans-serif;
}
.sk-bloom-pass {
  display: block; width: min(100%, 264px); cursor: pointer;
  box-shadow: 0 1px 2px #35172020, 0 8px 20px #35172014;
}
.sk-bloom-pass:has(+ .sk-bloom-sheet[open]) { opacity: 0; }
.sk-bloom-sheet {
  position: fixed; inset: 0; margin: auto; width: min(364px, 92vw); max-height: 90dvh;
  overflow-y: auto; overscroll-behavior: contain; transform-origin: top left;
}
.sk-bloom-sheet::backdrop { background: #14081db3; transition: opacity 240ms; }
.sk-bloom-sheet[data-closing]::backdrop { opacity: 0; }
@starting-style { .sk-bloom-sheet[open]::backdrop { opacity: 0; } }
.sk-bloom-poster { display: block; width: 100%; background: #ff916e; }
.sk-bloom-sheet ol { margin: 0; padding: 0 22px 14px; list-style: none; }
.sk-bloom-sheet li { display: flex; gap: 18px; border-top: 1px dashed #28152a55; padding: 13px 0; }
.sk-bloom-sheet time { font: 600 14px/1.55 monospace; }
.sk-bloom-sheet button {
  display: block; width: calc(100% - 40px); margin: 0 20px 20px; padding: 12px;
  background: #28152a; color: #fff6df; font: inherit; cursor: pointer; border: 0; border-radius: 10px;
}
.sk-bloom-pass:focus-visible, .sk-bloom-sheet button:focus-visible { outline: 3px solid #8060f6; outline-offset: 3px; }
.sk-bloom-pass:active, .sk-bloom-sheet button:active { filter: brightness(.92); }
@media (hover: hover) and (pointer: fine) {
  .sk-bloom-pass:hover .sk-bloom-arrow { fill: #533150; }
  .sk-bloom-sheet button:hover { background: #533150; }
}
@media (prefers-reduced-motion: reduce) {
  .sk-bloom-sheet::backdrop { transition: none; }
}`;

export const morphingDialog: Animation = {
  slug: "morphing-dialog",
  name: "形变弹窗",
  nameEn: "Morphing Dialog",
  description: "从印刷市集票卡的实际边界展开日程弹窗，关闭时沿原路收回票卡，焦点随之返回。",
  descriptionEn: "A print fair pass unfolds into a modal schedule. Closing it folds the sheet back into the pass and restores focus.",
  category: "transition",
  tags: ["dialog", "modal", "morph", "FLIP", "shared-element"],
  trigger: "on-click",
  difficulty: "advanced",
  duration: "240ms",
  easing: "cubic-bezier(0.77, 0, 0.175, 1)",
  cssProperties: ["transform", "clip-path", "opacity"],
  isGPUAccelerated: true,
  previewBg: "light",
  playgroundMode: "js-driven",
  intensity: "medium",
  input: "pointer-any",
  keywords: ["形变弹窗", "共享元素", "卡片展开", "对话框", "morphing dialog", "expand card", "FLIP"],
  useCases: ["从活动票卡查看日程", "从展品缩略图打开详情", "从订单摘要查看收据"],
  relatedAnimations: ["morph-transition", "flip-card", "scale-in"],
  performanceNotes: "仅在切换时测量边界，使用 Web Animations API 等比缩放并裁切内容，不逐帧修改布局。",
  accessibilityNotes: "原生模态框管理焦点；按 Escape 或关闭按钮收起，焦点返回票卡。减少动态效果时直接切换。",
  codeSnippets: [
    {
      label: "React + CSS",
      language: "tsx",
      code: `"use client";

import { useRef } from "react";

const bloomCss = \`${bloomCss}\`;

function Poster({ expanded = false }: { expanded?: boolean }) {
  return (
    <svg className="sk-bloom-poster" viewBox="0 0 264 168" aria-hidden="true" fill="#28152a">
      <g transform="translate(213 46)" fill="#f84137">
        {Array.from({ length: 12 }, (_, i) => (
          <ellipse key={i} cy="-38" rx="13" ry="39" transform={\`rotate(\${i * 30})\`} />
        ))}
        <circle r="19" fill="#28152a" />
        <circle r="6" fill="#f1f885" />
      </g>
      <text x="16" y="26" fontSize="13" fontWeight="700" letterSpacing="2">PRINT FAIR</text>
      <text x="14" y="82" fontFamily="Georgia, serif" fontStyle="italic" fontSize="46" letterSpacing="-2">In Bloom</text>
      <text x="17" y="104" fontSize="13" fontWeight="600">08 JUN / Hall 2</text>
      <path d="M0 120H264V168H0Z" fill="#fff6df" />
      <text x="17" y="150" fontSize="16" fontWeight="650">{expanded ? "Schedule" : "View schedule"}</text>
      {!expanded && (
        <g>
          <circle className="sk-bloom-arrow" cx="236" cy="144" r="17" />
          <path d="M230 150l12-12m-11 0h11v11" fill="none" stroke="#ff916e" strokeWidth="2.5" />
        </g>
      )}
    </svg>
  );
}

export function MorphingDialog() {
  const trigger = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  const motion = useRef<Animation | null>(null);

  function morph(open: boolean) {
    const dialog = sheet.current!;
    if (!open && dialog.hasAttribute("data-closing")) return;
    dialog.toggleAttribute("data-closing", !open);
    if (open) dialog.showModal();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (!open) dialog.close();
      return;
    }

    // Reverse an interrupted entrance in place. Otherwise remeasure after scrolling or resizing.
    if (!open && motion.current?.playState === "running") {
      motion.current.effect?.updateTiming({ fill: "both" });
      motion.current.reverse();
    } else {
      const from = trigger.current!.getBoundingClientRect();
      const to = dialog.getBoundingClientRect();
      const scale = from.width / to.width;
      // Scale the poster uniformly; crop the extra rows instead of squashing the type.
      const crop = Math.max(0, to.height - from.height / scale);
      motion.current = dialog.animate([
        {
          transform: \`translate(\${from.left - to.left}px, \${from.top - to.top}px) scale(\${scale})\`,
          clipPath: \`inset(0 0 \${crop}px round \${16 / scale}px)\`,
        },
        { transform: "none", clipPath: "inset(0 0 0px round 16px)" },
      ], {
        duration: 240, easing: "cubic-bezier(0.77, 0, 0.175, 1)",
        direction: open ? "normal" : "reverse",
        fill: open ? "none" : "both",
      });
    }
    if (!open) {
      const exit = motion.current;
      exit.onfinish = () => {
        dialog.close();
        exit.cancel();
      };
    }
  }

  return (
    <>
      <style>{bloomCss}</style>
      <button type="button" ref={trigger} className="sk-bloom-pass" aria-haspopup="dialog"
        aria-label="View schedule for In Bloom print fair" onClick={() => morph(true)}>
        <Poster />
      </button>
      <dialog ref={sheet} className="sk-bloom-sheet" aria-label="In Bloom print fair schedule, June 8, Hall 2"
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          morph(false);
        }}
        onCancel={(event) => { event.preventDefault(); morph(false); }}
        onClose={(event) => {
          if (event.currentTarget.open) return;
          motion.current = null;
          trigger.current?.focus({ preventScroll: true });
        }}>
        <Poster expanded />
        <ol>
          <li><time>10:00</time> Poster market</li>
          <li><time>13:30</time> Two-color risograph</li>
          <li><time>16:00</time> Zine exchange</li>
        </ol>
        <button type="button" onClick={() => morph(false)}>Close schedule</button>
      </dialog>
    </>
  );
}`,
    },
  ],
};

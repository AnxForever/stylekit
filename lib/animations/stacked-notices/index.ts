import type { Animation } from "../types";

export const stackedNoticesStyles = `.sk-press {
  width: min(100%, 22rem); min-width: 0; container-type: inline-size;
  font: 600 13px/1.3 system-ui, sans-serif;
  font-variant-numeric: tabular-nums;
}
.sk-press-head {
  display: flex; align-items: center; justify-content: space-between;
  flex-wrap: wrap; gap: 4px;
}
.sk-press button {
  border: 0; padding: 0; display: grid; place-items: center;
  height: 44px; min-width: 44px; cursor: pointer;
  background: transparent; color: #514c45; border-radius: 12px;
  touch-action: manipulation; font: inherit;
}
.sk-press button:focus-visible { outline: 3px solid #008879; outline-offset: -3px; }
.sk-press button:active { opacity: .65; }
.sk-press-head button {
  padding-inline: 12px; background: #1f3734; color: white;
  border: 1px solid #ffffff50; font-size: 12px;
}
.sk-press-stack {
  isolation: isolate; position: relative; height: 163px;
  margin: 8px 0 0; padding: 0; list-style: none;
}
.sk-press-ticket {
  position: absolute; inset: 0 0 auto; box-sizing: border-box;
  height: 63px; display: flex; align-items: center; gap: 9px;
  padding: 10px 5px 0 12px; border-radius: 16px;
  color: #2a302f; background: #fffefa; border: 1px solid #dfded5;
  box-shadow: 0 2px 3px #2415010a, 0 6px 10px #24150112;
  transform-origin: top center;
  transition: transform 220ms cubic-bezier(0.23, 1, 0.32, 1), opacity 220ms ease;
}
.sk-press-ticket[data-depth="0"] { z-index: 3; }
.sk-press-ticket[data-depth="1"] { z-index: 2; transform: translateY(50px) scale(.96); }
.sk-press-ticket[data-depth="2"] { z-index: 1; transform: translateY(100px) scale(.92); }
.sk-press-ticket[inert] { z-index: 0; opacity: 0; }
@starting-style {
  .sk-press-ticket[data-depth="0"] { opacity: 0; transform: translateY(-8px) scale(.96); }
}
.sk-press-print {
  flex: none; width: 30px; height: 34px; border-radius: 4px;
  background: linear-gradient(155deg, transparent 58%, #212f3c 59%),
    linear-gradient(28deg, #293e5099 40%, transparent 41%),
    radial-gradient(circle at 65% 32%, #fff6c7 15%, transparent 17%);
}
.sk-press-copy { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.sk-press-copy small { display: block; font-size: 11px; color: #54615d; font-weight: 500; }
.sk-press-empty { text-align: center; padding-top: 64px; }
.sk-press-status { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
@container (max-width: 210px) {
  .sk-press-ticket { padding-inline: 6px 2px; gap: 5px; }
  .sk-press-print { width: 21px; height: 26px; }
  .sk-press-head button { padding-inline: 7px; }
}
@media (hover: hover) and (pointer: fine) {
  .sk-press-ticket button:hover { background: #ecece5; }
  .sk-press-head button:hover { background: #315950; }
}
@media (prefers-reduced-motion: reduce) {
  .sk-press-ticket { transition: none; }
}`;

export const stackedNotices: Animation = {
  slug: "stacked-notices",
  name: "堆叠通知",
  nameEn: "Stacked Notices",
  description: "印刷完成通知逐张叠放，最多保留三张。加入新通知或关闭任意一张时，其余卡片滑动补位。",
  descriptionEn: "New print notices slide onto a stack of three. Dismiss any card and the others move forward to fill the gap.",
  category: "micro-interaction",
  tags: ["notifications", "toast", "stack", "dismiss"],
  trigger: "on-click",
  difficulty: "intermediate",
  duration: "220ms",
  easing: "cubic-bezier(0.23, 1, 0.32, 1)",
  cssProperties: ["transform", "opacity"],
  isGPUAccelerated: true,
  previewBg: "light",
  keywords: ["通知堆叠", "消息提醒", "关闭", "toast stack", "notifications", "queue"],
  useCases: ["印刷任务完成提醒", "批量文件导出", "上传结果通知"],
  relatedAnimations: ["slide-swap", "scale-in"],
  playgroundMode: "js-driven",
  intensity: "low",
  input: "pointer-any",
  performanceNotes: "Keep three keyed notices and at most one departing card. Transition transforms and opacity without measuring the stack.",
  accessibilityNotes: "Announce additions and removals politely. Every card has a named dismiss button. Focus moves to a neighbor or back to Add; reduced motion removes the transitions.",
  recommendedUseCases: ["Print queues", "Batch exports", "Upload feedback"],
  codeSnippets: [
    {
      label: "React + CSS",
      language: "tsx",
      code: `"use client";

import { useEffect, useRef, useState } from "react";

const papers = ["#eba661", "#98c8ca", "#dc9295", "#b2accf"];

export function StackedNotices() {
  const [ids, setIds] = useState([18, 17, 16]);
  const [leaving, setLeaving] = useState<{ id: number; depth: number } | null>(null);
  const [status, setStatus] = useState("");
  const nextId = useRef(19);
  const addButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (leaving === null) return;
    const timer = setTimeout(() => setLeaving(null), 220);
    return () => clearTimeout(timer);
  }, [leaving]);

  function add() {
    const id = nextId.current++;
    const oldest = ids[2];
    setIds([id, ...ids.slice(0, 2)]);
    setLeaving(oldest ? { id: oldest, depth: 2 } : null);
    setStatus("Print " + id + " ready." + (oldest ? " Removed print " + oldest + "." : ""));
  }

  function dismiss(id: number, button: HTMLButtonElement) {
    const card = button.closest("li");
    const next = card?.nextElementSibling;
    const neighbor = next && !next.hasAttribute("inert") ? next : card?.previousElementSibling;
    (neighbor?.querySelector("button") ?? addButton.current)?.focus({ preventScroll: true });
    setIds(ids.filter((item) => item !== id));
    setLeaving({ id, depth: ids.indexOf(id) });
    setStatus("Dismissed print " + id + "." + (ids.length === 1 ? " Queue empty." : ""));
  }

  const cards = leaving === null ? ids : [...ids, leaving.id];
  return (
    <div className="sk-press">
      <style>{\`${stackedNoticesStyles}\`}</style>
      <div className="sk-press-head">
        <span>Prints ({ids.length})</span>
        <button type="button" ref={addButton} onClick={add}>+ Add notice</button>
      </div>
      <ul className="sk-press-stack" aria-label="Finished prints">
        {cards.map((id, depth) => (
          <li key={id} className="sk-press-ticket" inert={id === leaving?.id}
            data-depth={id === leaving?.id ? leaving.depth : depth}>
            <span className="sk-press-print" style={{ backgroundColor: papers[id % papers.length] }} />
            <div className="sk-press-copy">Print #{id}<small>Ready for pickup</small></div>
            <button type="button" aria-label={"Dismiss print " + id}
              onClick={(event) => dismiss(id, event.currentTarget)}>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 4l8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </button>
          </li>
        ))}
        {!ids.length && <li className="sk-press-empty">All caught up</li>}
      </ul>
      <div className="sk-press-status" role="status" aria-live="polite" aria-atomic="true">{status}</div>
    </div>
  );
}`,
    },
  ],
};

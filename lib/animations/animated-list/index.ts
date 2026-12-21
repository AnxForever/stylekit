import type { Animation } from "../types";

const magicUiLicense = `MIT License

Copyright (c) Magic UI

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

export const MAX_VISIBLE_NOTIFICATIONS = 4;

export function getNotificationWindow<T>(
  items: readonly T[],
  maxItems = MAX_VISIBLE_NOTIFICATIONS,
): T[] {
  return items.slice(0, Math.max(0, Math.floor(maxItems)));
}

export function addNotificationToWindow<T>(
  items: readonly T[],
  item: T,
  maxItems = MAX_VISIBLE_NOTIFICATIONS,
): T[] {
  return getNotificationWindow([item, ...items], maxItems);
}

export const animatedListStyles = `.sk-list-demo {
  width: min(100%, 23rem); min-width: 0; color: #1e293b;
  font: 500 13px/1.35 system-ui, sans-serif;
}
.sk-list-head {
  display: flex; align-items: center; justify-content: space-between;
  flex-wrap: wrap; gap: 8px;
}
.sk-list-heading { display: flex; align-items: baseline; gap: 8px; }
.sk-list-heading strong { font-size: 14px; }
.sk-list-heading span { color: #64748b; font-size: 11px; }
.sk-list-actions { display: flex; gap: 6px; }
.sk-list-actions button {
  min-height: 36px; padding: 0 11px; border: 1px solid #d8e0e9;
  border-radius: 10px; cursor: pointer; touch-action: manipulation;
  color: #334155; background: #ffffff; font: 600 11px/1 system-ui, sans-serif;
}
.sk-list-actions button:first-child { color: #ffffff; background: #2563eb; border-color: #2563eb; }
.sk-list-actions button:focus-visible { outline: 3px solid #2563eb; outline-offset: 2px; }
.sk-list-actions button:disabled { cursor: default; opacity: .6; }
.sk-list-items {
  display: grid; gap: 9px; min-height: 74px; margin: 12px 0 0;
  padding: 0; list-style: none;
}
.sk-list-item {
  display: grid; grid-template-columns: 36px minmax(0, 1fr) auto;
  align-items: center; gap: 10px; min-width: 0; box-sizing: border-box;
  padding: 12px; border: 1px solid #e2e8f0; border-radius: 14px;
  background: #ffffff; box-shadow: 0 4px 14px #0f172a08;
  transform-origin: top center;
  transition: transform 220ms cubic-bezier(0.23, 1, 0.32, 1),
    opacity 220ms cubic-bezier(0.23, 1, 0.32, 1);
}
@starting-style {
  .sk-list-item[data-new="true"] { opacity: 0; transform: translateY(-6px) scale(.96); }
}
.sk-list-avatar {
  display: grid; place-items: center; width: 36px; height: 36px;
  border-radius: 11px; color: #334155; font-size: 10px; font-weight: 700;
}
.sk-list-copy { min-width: 0; }
.sk-list-copy strong { display: block; overflow-wrap: anywhere; font-size: 12px; }
.sk-list-copy p { margin: 2px 0 0; color: #64748b; overflow-wrap: anywhere; font-size: 11px; }
.sk-list-time { align-self: start; padding-top: 2px; color: #64748b; font-size: 10px; white-space: nowrap; }
.sk-list-empty {
  padding: 25px 12px; border: 1px dashed #cbd5e1; border-radius: 14px;
  color: #64748b; text-align: center;
}
.sk-list-status {
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip-path: inset(50%); white-space: nowrap;
}
@media (hover: hover) and (pointer: fine) {
  .sk-list-actions button:not(:disabled):hover { border-color: #94a3b8; background: #f1f5f9; }
  .sk-list-actions button:first-child:not(:disabled):hover { background: #1d4ed8; border-color: #1d4ed8; }
}
@media (max-width: 280px) {
  .sk-list-time { display: none; }
  .sk-list-item { grid-template-columns: 32px minmax(0, 1fr); padding: 10px; }
  .sk-list-avatar { width: 32px; height: 32px; }
}
@media (prefers-reduced-motion: reduce) {
  .sk-list-item { transition: none; }
}`;

export const animatedList: Animation = {
  slug: "animated-list",
  name: "动态通知列表",
  nameEn: "Animated List",
  description:
    "新通知从轻微缩小与透明状态进入顶部，最多保留四条；支持暂停自动播放和手动添加，后台不再堆积更新。",
  descriptionEn:
    "New notifications enter at the top from a subtle scale and fade. The list keeps four items, supports manual additions and pause, and avoids hidden-tab backlog.",
  category: "micro-interaction",
  tags: ["notifications", "list", "enter", "autoplay", "stable-keys"],
  trigger: "continuous",
  difficulty: "intermediate",
  duration: "220ms",
  easing: "cubic-bezier(0.23, 1, 0.32, 1)",
  cssProperties: ["transform", "opacity"],
  isGPUAccelerated: true,
  previewBg: "light",
  keywords: ["动态列表", "通知列表", "新消息", "animated list", "notifications", "list update"],
  useCases: ["实时活动流", "任务完成通知", "协作动态更新"],
  relatedAnimations: ["stacked-notices", "slide-swap", "scale-in"],
  playgroundMode: "js-driven",
  intensity: "low",
  input: "pointer-any",
  performanceNotes:
    "稳定 key 只让新增项执行 transform/opacity 入场；窗口固定为四项，定时器不逐帧渲染，后台恢复时重新计时而非补发。",
  accessibilityNotes:
    "提供手动添加与暂停按钮、清晰焦点和手动操作播报。减少动态效果时关闭自动播放及入场过渡，后台标签页停止计时。",
  recommendedUseCases: ["Live activity feeds", "Task completion updates", "Collaboration activity"],
  attribution: {
    source: "Magic UI",
    author: "Magic UI",
    license: "MIT",
    url: "https://github.com/magicuidesign/magicui/blob/6874efdc42dec5d5d52005743abc69bf0e8c9fe7/apps/www/registry/magicui/animated-list.tsx",
  },
  codeSnippets: [
    {
      label: "React + CSS",
      language: "tsx",
      code: `"use client";

/*
${magicUiLicense}
*/

// Adapted from Magic UI (MIT)
// https://github.com/magicuidesign/magicui/blob/6874efdc42dec5d5d52005743abc69bf0e8c9fe7/apps/www/registry/magicui/animated-list.tsx
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

const MAX_VISIBLE_NOTIFICATIONS = 4;

type NotificationItem = {
  id: number;
  initials: string;
  title: string;
  description: string;
  time: string;
  color: string;
};

type NotificationTemplate = Omit<NotificationItem, "id">;

function getNotificationWindow<T>(items: readonly T[], maxItems = MAX_VISIBLE_NOTIFICATIONS): T[] {
  return items.slice(0, Math.max(0, Math.floor(maxItems)));
}

function addNotificationToWindow<T>(
  items: readonly T[],
  item: T,
  maxItems = MAX_VISIBLE_NOTIFICATIONS,
): T[] {
  return getNotificationWindow([item, ...items], maxItems);
}

const templates: NotificationTemplate[] = [
  { initials: "PV", title: "Payment received", description: "Invoice #2048 was paid", time: "Just now", color: "#ccfbf1" },
  { initials: "US", title: "User signed up", description: "A new workspace member joined", time: "Just now", color: "#fef3c7" },
  { initials: "CM", title: "New comment", description: "A design review needs attention", time: "Just now", color: "#fce7f3" },
  { initials: "EV", title: "Event created", description: "Product sync starts at 14:00", time: "Just now", color: "#dbeafe" },
];

const initialNotifications: NotificationItem[] = [
  { id: 3, initials: "CM", title: "New comment", description: "The homepage was reviewed", time: "2m", color: "#fce7f3" },
  { id: 2, initials: "US", title: "User signed up", description: "Taylor joined the workspace", time: "5m", color: "#fef3c7" },
  { id: 1, initials: "PV", title: "Payment received", description: "Invoice #2047 was paid", time: "8m", color: "#ccfbf1" },
];

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return true;
}

export function AnimatedListDemo() {
  const [items, setItems] = useState<NotificationItem[]>(() =>
    getNotificationWindow(initialNotifications),
  );
  const [paused, setPaused] = useState(false);
  const [status, setStatus] = useState("");
  const [lastAddedId, setLastAddedId] = useState<number | null>(null);
  const nextId = useRef(4);
  const templateIndex = useRef(0);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const pushNotification = useCallback((announce: boolean) => {
    const template = templates[templateIndex.current % templates.length];
    const id = nextId.current++;
    templateIndex.current += 1;
    const notification = { ...template, id };
    setItems((current) => addNotificationToWindow(current, notification));
    setLastAddedId(id);
    if (announce) setStatus(\`Notification \${id} added: \${template.title}.\`);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;

    let timer: number | undefined;
    const stopTimer = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = undefined;
    };
    const schedule = () => {
      timer = window.setTimeout(() => {
        timer = undefined;
        if (document.hidden) return;
        pushNotification(false);
        schedule();
      }, 1800);
    };
    const onVisibilityChange = () => {
      if (document.hidden) stopTimer();
      else if (timer === undefined) schedule();
    };

    onVisibilityChange();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      stopTimer();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [paused, pushNotification, reducedMotion]);

  return (
    <div className="sk-list-demo">
      <style>{\`${animatedListStyles}\`}</style>
      <div className="sk-list-head">
        <div className="sk-list-heading">
          <strong>Activity</strong>
          <span>{paused || reducedMotion ? "Manual" : "Live"}</span>
        </div>
        <div className="sk-list-actions">
          <button type="button" onClick={() => pushNotification(true)}>Add</button>
          <button
            type="button"
            aria-pressed={paused}
            disabled={reducedMotion}
            onClick={() => setPaused((value) => !value)}
          >
            {reducedMotion ? "Autoplay off" : paused ? "Resume" : "Pause"}
          </button>
        </div>
      </div>
      <ul className="sk-list-items" aria-label="Recent notifications">
        {items.map((item) => (
          <li className="sk-list-item" key={item.id} data-new={item.id === lastAddedId}>
            <span className="sk-list-avatar" style={{ backgroundColor: item.color }} aria-hidden="true">
              {item.initials}
            </span>
            <div className="sk-list-copy">
              <strong>{item.title}</strong>
              <p>{item.description}</p>
            </div>
            <span className="sk-list-time">{item.time}</span>
          </li>
        ))}
        {items.length === 0 && <li className="sk-list-empty">No notifications yet</li>}
      </ul>
      <div className="sk-list-status" role="status" aria-live="polite" aria-atomic="true">
        {status}
      </div>
    </div>
  );
}`,
    },
  ],
};

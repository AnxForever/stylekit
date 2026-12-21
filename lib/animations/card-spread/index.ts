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

export const cardSpreadStyles = `.sk-card-spread {
  box-sizing: border-box; display: grid; justify-items: center; gap: 16px;
  width: min(100%, 18rem); min-width: 0; color: #27272a;
  font: 500 13px/1.35 system-ui, sans-serif;
}
.sk-card-spread *, .sk-card-spread *::before, .sk-card-spread *::after { box-sizing: border-box; }
.sk-card-spread-toggle {
  min-height: 44px; padding: 0 16px; border: 1px solid #d4d4d8; border-radius: 999px;
  background: #fff; color: #27272a; cursor: pointer; touch-action: manipulation;
  font: 600 13px/1 system-ui, sans-serif; transition: opacity 150ms ease;
}
.sk-card-spread-toggle:focus-visible { outline: 2px solid #155e75; outline-offset: 3px; }
.sk-card-spread-toggle:active { opacity: .7; }
.sk-card-spread-stage { position: relative; isolation: isolate; width: 100%; height: 172px; }
.sk-card-spread-card {
  position: absolute; left: 50%; bottom: 0; display: flex; flex-direction: column;
  width: 112px; height: 156px; margin: 0; padding: 12px; overflow: hidden;
  border: 1px solid #e4e4e7; border-radius: 16px; background: #fff;
  transform-origin: 50% 100%;
  transition: transform 200ms cubic-bezier(0.23, 1, 0.32, 1), opacity 180ms ease;
}
.sk-card-spread-card:nth-child(1) {
  z-index: 1; opacity: .84; transform: translateX(-50%) translateY(4px) rotate(-4deg);
}
.sk-card-spread-card:nth-child(2) {
  z-index: 2; opacity: .9; transform: translateX(-50%) translateY(2px) rotate(-1.5deg);
}
.sk-card-spread-card:nth-child(3) {
  z-index: 3; opacity: .95; transform: translateX(-50%) rotate(1.5deg);
}
.sk-card-spread-card:nth-child(4) {
  z-index: 4; transform: translateX(-50%) translateY(-2px) rotate(4deg);
}
.sk-card-spread[data-spread="true"] .sk-card-spread-card { opacity: 1; }
.sk-card-spread[data-spread="true"] .sk-card-spread-card:nth-child(1) {
  transform: translateX(-50%) translateX(-68px) translateY(8px) rotate(-8deg);
}
.sk-card-spread[data-spread="true"] .sk-card-spread-card:nth-child(2) {
  transform: translateX(-50%) translateX(-23px) rotate(-3deg);
}
.sk-card-spread[data-spread="true"] .sk-card-spread-card:nth-child(3) {
  transform: translateX(-50%) translateX(23px) rotate(3deg);
}
.sk-card-spread[data-spread="true"] .sk-card-spread-card:nth-child(4) {
  transform: translateX(-50%) translateX(68px) translateY(8px) rotate(8deg);
}
.sk-card-spread-label { font-size: 10px; font-weight: 750; letter-spacing: .08em; text-transform: uppercase; }
.sk-card-spread-title { margin-top: 3px; font-size: 13px; font-weight: 700; line-height: 1.2; }
.sk-card-spread-list {
  display: grid; gap: 4px; margin: auto 0 0; padding: 0; list-style: none;
  color: #606068; font-size: 11px;
}
.sk-card-spread-list li { overflow-wrap: anywhere; }
@media (hover: hover) and (pointer: fine) {
  .sk-card-spread-toggle:hover { background: #f4f4f5; }
}
@media (prefers-reduced-motion: reduce) {
  .sk-card-spread-card { transition: opacity 120ms ease; }
  .sk-card-spread-toggle { transition: none; }
}`;

export const cardSpread: Animation = {
  slug: "card-spread",
  name: "卡片展开",
  nameEn: "Card Spread",
  description: "通过原生按钮在四张卡的紧凑牌堆与扇形布局之间切换，使用短促的平移、旋转和透明度反馈。",
  descriptionEn:
    "A native button switches four cards between a compact stack and a fan with short transform and opacity transitions.",
  category: "micro-interaction",
  tags: ["cards", "stack", "fan", "toggle"],
  trigger: "on-click",
  difficulty: "beginner",
  duration: "200ms",
  easing: "cubic-bezier(0.23, 1, 0.32, 1)",
  cssProperties: ["transform", "opacity"],
  isGPUAccelerated: true,
  previewBg: "light",
  keywords: ["卡片展开", "牌堆", "扇形卡片", "card spread", "card fan", "deck"],
  useCases: ["卡片合集浏览", "轻量项目导航", "视觉化分类选择"],
  relatedAnimations: ["stagger-children", "slide-swap"],
  recommendedStyles: ["apple-style", "linear-style"],
  playgroundMode: "js-driven",
  intensity: "low",
  input: "pointer-any",
  performanceNotes: "Only transform and opacity transition on four absolutely positioned cards; no layout measurement or frame-by-frame React state.",
  accessibilityNotes: "The native toggle exposes aria-expanded and a visible focus indicator. Reduced motion keeps both layouts but removes animated displacement.",
  recommendedUseCases: ["Card collections", "Compact project navigation", "Visual category selection"],
  attribution: {
    source: "Animata",
    author: "Codse",
    license: "MIT",
    url: "https://github.com/codse/animata/blob/660e134586ae006371098520065be7d44bcf3293/animata/card/card-spread.tsx",
  },
  codeSnippets: [
    {
      label: "React + CSS",
      language: "tsx",
      code: `"use client";

/*
${animataLicense}
*/

import { useId, useState } from "react";

const cards = [
  { label: "Notes", title: "Kitchen remodel", items: ["Farmhouse sink", "Subway tiles"], color: "#a16207" },
  { label: "Shopping", title: "This week", items: ["Milk and eggs", "Spaghetti"], color: "#0369a1" },
  { label: "Reminders", title: "Saturday", items: ["Museum tickets", "Call mom"], color: "#be123c" },
  { label: "Ideas", title: "Weekend trip", items: ["Lake cabin", "Night hike"], color: "#047857" },
];

const cardSpreadStyles = \`${cardSpreadStyles}\`;

export function CardSpread() {
  const [spread, setSpread] = useState(false);
  const stageId = useId();

  return (
    <div className="sk-card-spread" data-spread={spread}>
      <style>{cardSpreadStyles}</style>
      <button
        type="button"
        className="sk-card-spread-toggle"
        aria-expanded={spread}
        aria-controls={stageId}
        onClick={() => setSpread((value) => !value)}
      >
        {spread ? "Stack cards" : "Spread cards"}
      </button>
      <div className="sk-card-spread-stage" id={stageId}>
        {cards.map((card) => (
          <article className="sk-card-spread-card" key={card.label}>
            <span className="sk-card-spread-label" style={{ color: card.color }}>{card.label}</span>
            <strong className="sk-card-spread-title">{card.title}</strong>
            <ul className="sk-card-spread-list">
              {card.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}`,
    },
  ],
};

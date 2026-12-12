import type { Animation } from "../types";

export const imageCompareStyles = `.sk-editions {
  width: min(100%, 29rem);
  min-width: 0;
  font: 600 12px/1.4 system-ui, sans-serif;
}
.sk-editions-window {
  position: relative;
  overflow: hidden;
  aspect-ratio: 2.25;
  min-height: 136px;
  border-radius: 14px;
  background: linear-gradient(#df614f, #ffcb86 54%, #fff0c5 70%);
  box-shadow: 0 5px 14px #241e381a;
  --sun: #fff6ce; --mist: #ffe4ab; --far: #d57361;
  --sea: #e48c66; --swell: #a35451; --land: #813e46; --ink: #38223a;
}
.sk-editions-blue {
  position: absolute;
  inset: 0;
  background: linear-gradient(#18254f, #5b80bc 50%, #c8e3ef 70%);
  --sun: #fff9de; --mist: #bedde9; --far: #577bb0;
  --sea: #3c609a; --swell: #24437a; --land: #1b3767; --ink: #0d1a3a;
}
.sk-editions-window > svg, .sk-editions-blue > svg {
  display: block; width: 100%; height: 100%; position: absolute;
}
.sk-editions-rule {
  position: absolute; inset: 0;
  box-shadow: inset 2px 0 white;
  margin-left: -1px; margin-right: 1px;
}
.sk-editions-rule svg {
  position: absolute; top: 50%; left: 1px;
  transform: translate(-50%, -50%);
  background: white; border-radius: 50%;
  box-shadow: 0 2px 9px #07182b55;
}
.sk-editions-window input {
  position: absolute; inset: 0; width: 100%; height: 100%;
  appearance: none; margin: 0; padding: 0; border: 0;
  opacity: 0; cursor: ew-resize; touch-action: pan-y pinch-zoom;
}
/* Let the native thumb travel the entire width of the artwork. */
.sk-editions-window input::-webkit-slider-thumb { appearance: none; width: 1px; }
.sk-editions-window input::-moz-range-thumb { width: 1px; border: 0; }
.sk-editions-window:has(input:focus-visible) { outline: 3px solid #3982ef; outline-offset: 3px; }
.sk-editions-key {
  display: flex; justify-content: space-between; gap: 4px;
  margin-top: 10px; font-variant-numeric: tabular-nums;
}`;

export const imageCompare: Animation = {
  slug: "image-compare",
  name: "图片对比滑块",
  nameEn: "Image Compare",
  description: "拖动分界线，对比同一幅灯塔版画的暮蓝与落日配色。两层画面始终对齐，只有裁切边界随滑块移动。",
  descriptionEn: "Drag the divider to compare blue-hour and sunset editions of a lighthouse print. Both layers stay registered as the crop moves.",
  category: "micro-interaction",
  tags: ["image", "comparison", "range", "clip-path"],
  trigger: "manual",
  difficulty: "beginner",
  duration: "continuous",
  easing: "linear",
  cssProperties: ["clip-path", "transform"],
  isGPUAccelerated: false,
  previewBg: "light",
  keywords: ["图片对比", "前后对照", "调色", "before and after", "image slider", "color grading"],
  useCases: ["摄影调色前后对比", "建筑翻新方案", "印刷配色打样"],
  relatedAnimations: ["crossfade", "image-distortion"],
  playgroundMode: "js-driven",
  intensity: "low",
  input: "pointer-any",
  performanceNotes: "Reuse the same artwork at full size. Update the inset and divider only on input; clipping may require a repaint.",
  accessibilityNotes: "Use a named native range with both proportions in its value text. Arrow keys, Home and End work without a drag. No autoplay or easing.",
  recommendedUseCases: ["Photo retouching", "Renovation studies", "Print proofs"],
  codeSnippets: [
    {
      label: "React + CSS",
      language: "tsx",
      code: `"use client";

import { useState } from "react";

// Render the same plate in both palettes, without rescaling the clipped copy.
const plate = (
  <svg aria-hidden="true" viewBox="0 0 480 240" preserveAspectRatio="xMidYMid slice">
    <circle cx="147" cy="91" r="42" fill="var(--sun)" />
    <path fill="var(--mist)" opacity=".7" d="M0 63h56l18 4h58L0 70ZM183 45h47l14-4h74ZM104 105h87l13-4h70Z" />
    <path fill="var(--far)" d="M0 78l43 17 19-1 46 21 33 5 35 17 41 6 36-10 42-1 48-19 62 7 75-30v70H0Z" />
    <path fill="var(--land)" d="M0 106l44 8 23 14 38 6 11 10 65 11H0Z" />
    <path fill="var(--sea)" d="M0 151h480v89H0Z" />
    <path fill="var(--swell)" d="M0 165l108 5-65 3 63 6-106 4ZM209 183l88-7-13 11ZM68 220l188-22-34 8 33 7Z" />
    <path fill="none" stroke="var(--sun)" strokeWidth="2" d="M118 155h61m-45 5h24m-58 6h32m9 0h36m-56 7h42m-9 8h24m-54 5h22m-37 9h60m-16 12h35m-85 5h30" />
    <path fill="var(--land)" d="M480 88l-61 26-23 19-51 6-47 12-12 19-22 9 17 8-44 22 243 9Z" />
    <path fill="var(--ink)" d="M480 119l-43 20-10 32-29-5-26 20-33 6-7 13-49 3-40 18-98 14h335ZM0 186l45 9 16 18 30 1 53 26H0Z" />
    <g transform="translate(342 49)">
      <path fill="var(--ink)" d="M-16 16 0 3l16 13ZM-11 16h22v14h5v4h-32v-4h5Z" />
      <path fill="var(--sun)" d="M-7 18H6v11H-7ZM-9 34H9l7 57h-32Z" />
      <path fill="var(--land)" d="M-11 49h22l2 12h-26ZM3 34h6l7 57H6Z" />
      <path stroke="var(--ink)" strokeWidth="3" d="M0 0v6m-4 63v6m1 6v10" />
    </g>
    <path fill="var(--ink)" d="M303 135l26-2 20 5 37-6-23 12-69 11Z" />
    <path fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" d="M209 69q6-1 10 4 4-7 11-7m9-9q4-1 7 3 3-5 8-5m-18 27q4-1 6 2 3-4 7-4" />
  </svg>
);

export function ImageCompare() {
  const [split, setSplit] = useState(50);

  return (
    <div className="sk-editions" dir="ltr">
      <style>{\`${imageCompareStyles}\`}</style>
      <div className="sk-editions-window">
        {plate}
        <div className="sk-editions-blue" style={{ clipPath: "inset(0 " + (100 - split) + "% 0 0)" }}>
          {plate}
        </div>
        <div className="sk-editions-rule" style={{ transform: "translateX(" + split + "%)" }}>
          <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
            <path d="M16 15l-5 5 5 5m8-10 5 5-5 5" fill="none" stroke="#172b44" strokeWidth="2" />
          </svg>
        </div>
        <input
          type="range" min="0" max="100" step="1" value={split}
          aria-label="Compare lighthouse prints"
          aria-valuetext={split + "% blue hour, " + (100 - split) + "% sunset"}
          onChange={(event) => setSplit(event.currentTarget.valueAsNumber)}
        />
      </div>
      <div className="sk-editions-key" aria-hidden="true">
        <span>Blue hour {split}%</span>
        <span>Sunset {100 - split}%</span>
      </div>
    </div>
  );
}`,
    },
  ],
};

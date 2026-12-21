import type { Animation } from "../types";

const motionPrimitivesLicense = `MIT License

Copyright (c) 2024 ibelick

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

export const textRollCss = `
.mp-text-roll {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 0;
  border: 0;
  border-radius: 3px;
  background: transparent;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.mp-text-roll:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 6px;
}
.mp-text-roll-visual {
  display: inline-flex;
}
.mp-text-roll-character {
  position: relative;
  display: inline-block;
  perspective: 400px;
  transform-style: preserve-3d;
}
.mp-text-roll-sizer {
  display: inline-block;
  visibility: hidden;
}
.mp-text-roll-face {
  position: absolute;
  top: 0;
  left: 0;
  display: inline-block;
  backface-visibility: hidden;
  transition: transform 180ms cubic-bezier(0.23, 1, 0.32, 1);
  transition-delay: var(--mp-text-roll-delay, 0ms);
}
.mp-text-roll-front {
  transform: rotateX(0deg);
  transform-origin: 50% 0%;
}
.mp-text-roll-back {
  transform: rotateX(-90deg);
  transform-origin: 50% 100%;
}
.mp-text-roll-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
@media (hover: hover) and (pointer: fine) {
  .mp-text-roll:hover .mp-text-roll-front {
    transform: rotateX(90deg);
  }
  .mp-text-roll:hover .mp-text-roll-back {
    transform: rotateX(0deg);
  }
}
.mp-text-roll:focus-visible .mp-text-roll-front {
  transform: rotateX(90deg);
}
.mp-text-roll:focus-visible .mp-text-roll-back {
  transform: rotateX(0deg);
}
.mp-text-roll-demo {
  color: inherit;
  font: 650 30px/1.2 system-ui, sans-serif;
  letter-spacing: -0.035em;
}
@media (prefers-reduced-motion: reduce) {
  .mp-text-roll-face {
    transform: none;
    transition: opacity 160ms cubic-bezier(0.23, 1, 0.32, 1);
    transition-delay: 0ms;
  }
  .mp-text-roll-back {
    opacity: 0;
  }
  .mp-text-roll:focus-visible .mp-text-roll-front {
    opacity: 0;
    transform: none;
  }
  .mp-text-roll:focus-visible .mp-text-roll-back {
    opacity: 1;
    transform: none;
  }
}
@media (prefers-reduced-motion: reduce) and (hover: hover) and (pointer: fine) {
  .mp-text-roll:hover .mp-text-roll-front {
    opacity: 0;
    transform: none;
  }
  .mp-text-roll:hover .mp-text-roll-back {
    opacity: 1;
    transform: none;
  }
}
`;

export function getTextRollCharacters(text: string): string[] {
  return Array.from(text, (character) =>
    character === " " ? "\u00A0" : character,
  );
}

export function getTextRollDelay(index: number, characterCount: number): number {
  if (characterCount <= 1) return 0;
  return Math.round((index / (characterCount - 1)) * 50);
}

export const textRoll: Animation = {
  slug: "text-roll",
  name: "字符翻滚",
  nameEn: "Text Roll",
  description: "悬停或键盘聚焦时，字符以紧凑错峰完成 3D 翻滚；减少动态效果时仅交叉淡变。",
  descriptionEn:
    "Characters roll in 3D with a tightly bounded stagger on hover or keyboard focus, with a fade-only reduced-motion variant.",
  category: "hover",
  tags: ["text", "roll", "3d", "hover", "focus"],
  trigger: "on-hover",
  difficulty: "intermediate",
  duration: "230ms",
  easing: "cubic-bezier(0.23, 1, 0.32, 1)",
  cssProperties: ["transform", "opacity"],
  isGPUAccelerated: true,
  previewBg: "light",
  keywords: ["字符翻滚", "文字悬停", "3D 文字", "text roll", "character rotation", "hover text"],
  useCases: ["导航链接", "作品展示标题", "交互式按钮标签"],
  relatedAnimations: ["counter-roll", "text-reveal"],
  recommendedStyles: ["minimalist-flat", "linear-style"],
  playgroundMode: "keyframe",
  intensity: "medium",
  input: "pointer-any",
  performanceNotes: "只过渡 transform 与 opacity；错峰总时长封顶 230ms，不为长文本累积延迟。",
  accessibilityNotes: "视觉字符整体对读屏隐藏，仅保留一份完整文本；支持 focus-visible，减少动态效果时无 3D 位移。",
  recommendedUseCases: ["Navigation links", "Portfolio headings", "Interactive button labels"],
  attribution: {
    source: "Motion Primitives",
    author: "ibelick",
    license: "MIT",
    url: "https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/components/core/text-roll.tsx",
  },
  codeSnippets: [
    {
      label: "React + CSS",
      language: "tsx",
      code: `"use client";

/*
${motionPrimitivesLicense}
*/

import type { CSSProperties } from "react";

const css = \`${textRollCss}\`;

function getTextRollCharacters(text: string): string[] {
  return Array.from(text, (character) =>
    character === " " ? "\\u00A0" : character,
  );
}

function getTextRollDelay(index: number, characterCount: number): number {
  if (characterCount <= 1) return 0;
  return Math.round((index / (characterCount - 1)) * 50);
}

export function TextRoll({ text }: { text: string }) {
  const characters = getTextRollCharacters(text);

  return (
    <button type="button" className="mp-text-roll">
      <span className="mp-text-roll-visual" aria-hidden="true">
        {characters.map((character, index) => (
          <span
            className="mp-text-roll-character"
            key={index}
            style={{
              "--mp-text-roll-delay":
                getTextRollDelay(index, characters.length) + "ms",
            } as CSSProperties}
          >
            <span className="mp-text-roll-sizer">{character}</span>
            <span className="mp-text-roll-face mp-text-roll-front">
              {character}
            </span>
            <span className="mp-text-roll-face mp-text-roll-back">
              {character}
            </span>
          </span>
        ))}
      </span>
      <span className="mp-text-roll-sr">{text}</span>
    </button>
  );
}

export default function TextRollDemo() {
  return (
    <div className="mp-text-roll-demo">
      <style>{css}</style>
      <TextRoll text="Design in motion" />
    </div>
  );
}`,
    },
  ],
};

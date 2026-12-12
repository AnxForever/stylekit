import type { Motif } from "./motifs";
import { momentsSource } from "./catalog";

export const license = `Adapted from UI Moments by Guanmo
${momentsSource}
MIT License

Copyright (c) 2026 guanmo-ai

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

export interface LoaderSettings {
  size: number;
  color: string;
  seconds: number;
}

export function loaderCSS({ className, css }: Motif) {
  return `.${className} {
  position: relative;
  display: block;
  width: var(--size);
  aspect-ratio: 1;
  color: var(--color);
}
.${className}, .${className} * { box-sizing: border-box; }
${css}
@media (prefers-reduced-motion: reduce) {
  .${className}, .${className} *, .${className} *::before, .${className} *::after {
    animation-play-state: paused !important;
  }
}`;
}

export function loaderSnippet(motif: Motif, settings: LoaderSettings) {
  const parts = motif.parts.map((part) => `        <span className="${part}" />`).join("\n");
  return `/* ${license} */
import type { CSSProperties } from "react";

export default function LoadingIndicator() {
  return (
    <div role="status" aria-label="Loading">
      <style>{\`${loaderCSS(motif)}\`}</style>
      <span aria-hidden="true" className="${motif.className}" style={{
        "--size": "${settings.size}px", "--color": "${settings.color}", "--period": "${settings.seconds}s"
      } as CSSProperties}>
${parts}
      </span>
    </div>
  );
}`;
}

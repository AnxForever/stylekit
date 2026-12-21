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

export interface BeamPoint {
  x: number;
  y: number;
}

export function buildQuadraticPath(
  start: BeamPoint,
  end: BeamPoint,
  curvature = 0,
  reverse = false,
): string {
  const control = {
    x: (start.x + end.x) / 2,
    y: start.y - curvature,
  };
  const from = reverse ? end : start;
  const to = reverse ? start : end;

  return `M ${from.x},${from.y} Q ${control.x},${control.y} ${to.x},${to.y}`;
}

export const animatedBeamStyles = `.sk-beam-demo {
  isolation: isolate; position: relative; box-sizing: border-box;
  display: flex; align-items: center; justify-content: space-between;
  width: min(100%, 26rem); height: 184px; padding: 24px;
  overflow: hidden; container-type: inline-size; border: 1px solid #dce3ec;
  border-radius: 16px; color: #1e293b; background: #f8fafc;
  font: 600 12px/1.3 system-ui, sans-serif;
}
.sk-beam-svg {
  position: absolute; inset: 0; width: 100%; height: 100%;
  overflow: visible; pointer-events: none;
}
.sk-beam-base { stroke: #cbd5e1; stroke-width: 1.5; }
.sk-beam-runner {
  stroke-width: 3; stroke-linecap: round;
  stroke-dasharray: 18 82; stroke-dashoffset: 100;
}
.sk-beam-node {
  position: relative; z-index: 1; display: grid; place-items: center;
  align-content: center; gap: 7px; flex: none; width: 68px; height: 78px;
  box-sizing: border-box; border: 1px solid #dbe3ed; border-radius: 14px;
  background: #ffffff;
}
.sk-beam-node svg { width: 25px; height: 25px; }
.sk-beam-node span { color: #475569; }
.sk-beam-source svg { color: #0284c7; }
.sk-beam-target svg { color: #7c3aed; }
.sk-beam-caption {
  position: absolute; inset: auto 0 13px; text-align: center;
  color: #64748b; font-size: 11px; font-weight: 500;
}
@container (max-width: 250px) {
  .sk-beam-node { width: 56px; height: 66px; border-radius: 12px; }
  .sk-beam-node span { font-size: 10px; }
  .sk-beam-caption { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .sk-beam-runner { display: none; }
}`;

export const animatedBeam: Animation = {
  slug: "animated-beam",
  name: "节点连接光束",
  nameEn: "Animated Beam",
  description:
    "连接真实源节点与目标节点的二次曲线路径，高光沿路径持续流动；尺寸变化时直接重算 SVG，后台自动暂停。",
  descriptionEn:
    "A quadratic path joins real source and target nodes while a highlight travels along it. Resize updates bypass React and hidden tabs pause playback.",
  category: "background",
  tags: ["beam", "svg", "connector", "resize-observer", "waapi"],
  trigger: "continuous",
  difficulty: "advanced",
  duration: "2.8s",
  easing: "linear",
  cssProperties: ["stroke-dashoffset"],
  isGPUAccelerated: false,
  previewBg: "light",
  keywords: ["连接光束", "节点连线", "数据流", "animated beam", "svg path", "connector"],
  useCases: ["数据同步流程", "集成节点关系图", "自动化工作流连接"],
  relatedAnimations: ["border-beam", "border-trace"],
  recommendedStyles: ["dark-mode", "cyberpunk-neon", "linear-style"],
  playgroundMode: "js-driven",
  intensity: "medium",
  performanceNotes:
    "ResizeObserver 只在容器或端点尺寸变化时读取布局并直接更新 SVG 属性；WAAPI 驱动 dash offset，不逐帧触发 React 渲染。",
  accessibilityNotes:
    "SVG 为装饰性内容，源与目标保留文本标签。减少动态效果时仅显示静态路径，后台标签页暂停光束。",
  recommendedUseCases: ["Data synchronization", "Integration diagrams", "Automation workflows"],
  attribution: {
    source: "Magic UI",
    author: "Magic UI",
    license: "MIT",
    url: "https://github.com/magicuidesign/magicui/blob/6874efdc42dec5d5d52005743abc69bf0e8c9fe7/apps/www/registry/magicui/animated-beam.tsx",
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
// https://github.com/magicuidesign/magicui/blob/6874efdc42dec5d5d52005743abc69bf0e8c9fe7/apps/www/registry/magicui/animated-beam.tsx
import { useEffect, useId, useRef } from "react";

type BeamPoint = { x: number; y: number };

function buildQuadraticPath(
  start: BeamPoint,
  end: BeamPoint,
  curvature = 0,
  reverse = false,
): string {
  const control = { x: (start.x + end.x) / 2, y: start.y - curvature };
  const from = reverse ? end : start;
  const to = reverse ? start : end;
  return \`M \${from.x},\${from.y} Q \${control.x},\${control.y} \${to.x},\${to.y}\`;
}

export function AnimatedBeamDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sourceRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const baseRef = useRef<SVGPathElement>(null);
  const beamRef = useRef<SVGPathElement>(null);
  const gradientId = useId().replace(/:/g, "");

  useEffect(() => {
    const container = containerRef.current;
    const source = sourceRef.current;
    const target = targetRef.current;
    const svg = svgRef.current;
    const base = baseRef.current;
    const beam = beamRef.current;
    if (!container || !source || !target || !svg || !base || !beam) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation: Animation | null = null;

    const measure = () => {
      const containerRect = container.getBoundingClientRect();
      const sourceRect = source.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const start = {
        x: sourceRect.left - containerRect.left + sourceRect.width / 2,
        y: sourceRect.top - containerRect.top + sourceRect.height / 2,
      };
      const end = {
        x: targetRect.left - containerRect.left + targetRect.width / 2,
        y: targetRect.top - containerRect.top + targetRect.height / 2,
      };
      const path = buildQuadraticPath(start, end, 48, false);

      svg.setAttribute(
        "viewBox",
        \`0 0 \${containerRect.width} \${containerRect.height}\`,
      );
      base.setAttribute("d", path);
      beam.setAttribute("d", path);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(source);
    observer.observe(target);
    measure();

    const syncPlayback = () => {
      if (reducedMotion.matches) {
        animation?.cancel();
        animation = null;
        beam.style.opacity = "0";
        return;
      }

      beam.style.opacity = "1";
      if (!animation) {
        animation = beam.animate(
          [{ strokeDashoffset: "100" }, { strokeDashoffset: "0" }],
          { duration: 2800, easing: "linear", iterations: Infinity },
        );
      }
      if (document.hidden) animation.pause();
      else animation.play();
    };

    const onVisibilityChange = () => {
      if (reducedMotion.matches) return;
      if (document.hidden) animation?.pause();
      else animation?.play();
    };

    syncPlayback();
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.addEventListener("change", syncPlayback);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotion.removeEventListener("change", syncPlayback);
      animation?.cancel();
    };
  }, []);

  return (
    <div className="sk-beam-demo" ref={containerRef}>
      <style>{\`${animatedBeamStyles}\`}</style>
      <svg ref={svgRef} className="sk-beam-svg" aria-hidden="true" fill="none">
        <defs>
          <linearGradient id={gradientId} x1="0%" x2="100%" y1="0%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <path ref={baseRef} className="sk-beam-base" />
        <path
          ref={beamRef}
          className="sk-beam-runner"
          pathLength="100"
          stroke={\`url(#\${gradientId})\`}
        />
      </svg>
      <div className="sk-beam-node sk-beam-source" ref={sourceRef}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M4 7.5h16M4 12h16M4 16.5h16" strokeLinecap="round" />
        </svg>
        <span>Source</span>
      </div>
      <div className="sk-beam-node sk-beam-target" ref={targetRef}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>Target</span>
      </div>
      <div className="sk-beam-caption">Live connection</div>
    </div>
  );
}`,
    },
  ],
};

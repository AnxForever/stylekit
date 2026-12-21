"use client";

import { useEffect, useId, useRef } from "react";
import { PreviewContainer } from "../previews/_shared";
import { animatedBeamStyles, buildQuadraticPath } from "./index";

export function AnimatedBeamPreview() {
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
        `0 0 ${containerRect.width} ${containerRect.height}`,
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
    <PreviewContainer bg="light">
      <div className="sk-beam-demo" ref={containerRef}>
        <style>{animatedBeamStyles}</style>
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
            stroke={`url(#${gradientId})`}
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
    </PreviewContainer>
  );
}

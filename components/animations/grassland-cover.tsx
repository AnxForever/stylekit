"use client";

import { useEffect, useRef } from "react";
import { usePointerFine, useReducedMotion } from "@/components/pointer-interactions/hooks";
import { createGrasslandRenderer } from "@/lib/animations/grassland";

const MAX_PIXEL_RATIO = 2;
const MAX_POINTER_SPEED = 2.8;

export function GrasslandCover({ zh }: { zh: boolean }) {
  const surface = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const fine = usePointerFine();

  useEffect(() => {
    const container = surface.current;
    const field = canvas.current;
    if (!container || !field) return;

    const renderer = createGrasslandRenderer(field);
    if (!renderer) {
      field.hidden = true;
      return;
    }

    let animationFrame = 0;
    let isVisible = false;
    let isDocumentVisible = !document.hidden;
    let elapsed = 0;
    let previousFrame = 0;
    let lastPointerTime = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let velocityX = 0;
    let velocityY = 0;
    let pointerStrength = 0;
    let hasPointer = false;

    const resize = () => {
      const bounds = container.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      const width = Math.max(1, Math.round(bounds.width * pixelRatio));
      const height = Math.max(1, Math.round(bounds.height * pixelRatio));
      if (field.width !== width) field.width = width;
      if (field.height !== height) field.height = height;
      renderer.draw(reduced ? 0 : elapsed, pointerX, pointerY, velocityX, velocityY, reduced ? 0 : pointerStrength);
    };

    const stop = () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      previousFrame = 0;
      velocityX = 0;
      velocityY = 0;
      pointerStrength = 0;
    };

    const draw = (now: number) => {
      animationFrame = 0;
      if (!isVisible || !isDocumentVisible || reduced) return;
      const delta = previousFrame ? Math.min((now - previousFrame) / 1000, 0.05) : 0;
      previousFrame = now;
      elapsed += delta;
      const decay = Math.exp(-delta * 7.5);
      velocityX *= decay;
      velocityY *= decay;
      pointerStrength *= Math.exp(-delta * 9.0);
      renderer.draw(elapsed, pointerX, pointerY, velocityX, velocityY, pointerStrength);
      animationFrame = window.requestAnimationFrame(draw);
    };

    const schedule = () => {
      if (!reduced && isVisible && isDocumentVisible && !animationFrame) {
        animationFrame = window.requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!fine || !event.isPrimary || (event.pointerType !== "mouse" && event.pointerType !== "pen")) return;
      const bounds = container.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const nextX = (event.clientX - bounds.left) / bounds.width;
      const nextY = 1 - (event.clientY - bounds.top) / bounds.height;
      const now = event.timeStamp || performance.now();
      const delta = hasPointer
        ? Math.max(1 / 240, Math.min((now - lastPointerTime) / 1000, 0.06))
        : 1 / 60;
      const moveX = hasPointer ? nextX - pointerX : event.movementX / bounds.width;
      const moveY = hasPointer ? nextY - pointerY : -event.movementY / bounds.height;
      const nextVelocityX = moveX / delta;
      const nextVelocityY = moveY / delta;
      const speed = Math.hypot(nextVelocityX * (bounds.width / bounds.height), nextVelocityY);
      const scale = speed > MAX_POINTER_SPEED ? MAX_POINTER_SPEED / speed : 1;
      velocityX = nextVelocityX * scale;
      velocityY = nextVelocityY * scale;
      pointerX = nextX;
      pointerY = nextY;
      lastPointerTime = now;
      hasPointer = true;
      pointerStrength = 1;
    };

    const onPointerLeave = (event: PointerEvent) => {
      if (event.pointerType !== "touch") hasPointer = false;
    };

    const onVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
      if (isDocumentVisible) schedule();
      else stop();
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) {
        resize();
        schedule();
      } else {
        stop();
      }
    });
    const resizeObserver = new ResizeObserver(resize);

    resizeObserver.observe(container);
    observer.observe(container);
    document.addEventListener("visibilitychange", onVisibilityChange);
    if (fine) {
      container.addEventListener("pointermove", onPointerMove);
      container.addEventListener("pointerleave", onPointerLeave);
    }
    field.hidden = false;
    renderer.draw(0, pointerX, pointerY, 0, 0, 0);

    return () => {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [fine, reduced]);

  return (
    <div
      ref={surface}
      role="img"
      aria-label={zh ? "深绿色手绘草原封面，写着 Welcome" : "Hand-drawn green grassland cover reading Welcome"}
      className="relative aspect-[722/376] w-full overflow-hidden bg-[#f7f7f5]"
    >
      <canvas ref={canvas} aria-hidden="true" width={722} height={376} className="absolute inset-0 block h-full w-full touch-pan-y touch-pinch-zoom" />
    </div>
  );
}

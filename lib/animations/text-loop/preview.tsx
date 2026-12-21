"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { PreviewContainer } from "../previews/_shared";
import { getNextLoopIndex, textLoopCss } from "./index";

const ITEMS = ["thoughtful", "expressive", "accessible", "memorable"];
const AUTO_INTERVAL = 2800;

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotionSnapshot() {
  return true;
}

function subscribeToVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

function getVisibilitySnapshot() {
  return !document.hidden;
}

function getServerVisibilitySnapshot() {
  return false;
}

function TextLoop() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const indexRef = useRef(0);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );
  const isPageVisible = useSyncExternalStore(
    subscribeToVisibility,
    getVisibilitySnapshot,
    getServerVisibilitySnapshot,
  );

  const advance = useCallback((announce: boolean) => {
    const next = getNextLoopIndex(indexRef.current, ITEMS.length);
    indexRef.current = next;
    setIndex(next);
    if (announce) setAnnouncement(ITEMS[next]);
  }, []);

  useEffect(() => {
    if (isPaused || reducedMotion || !isPageVisible) return;

    const timer = window.setTimeout(() => advance(false), AUTO_INTERVAL);
    return () => window.clearTimeout(timer);
  }, [advance, index, isPaused, isPageVisible, reducedMotion]);

  return (
    <div className="mp-text-loop">
      <style>{textLoopCss}</style>
      <span className="mp-text-loop-sentence">
        <span>Make every interaction</span>
        <span className="mp-text-loop-viewport">
          <span className="mp-text-loop-item" key={index}>
            {ITEMS[index]}
          </span>
        </span>
      </span>
      <span className="mp-text-loop-controls">
        <button
          type="button"
          className="mp-text-loop-control"
          onClick={() => setIsPaused((paused) => !paused)}
          disabled={reducedMotion}
          aria-pressed={isPaused}
        >
          {reducedMotion ? "Auto off" : isPaused ? "Resume" : "Pause"}
        </button>
        <button
          type="button"
          className="mp-text-loop-control"
          onClick={() => advance(true)}
        >
          Next
        </button>
      </span>
      <span className="mp-text-loop-sr" aria-live="polite" aria-atomic="true">
        {announcement}
      </span>
    </div>
  );
}

export function TextLoopPreview() {
  return (
    <PreviewContainer bg="light">
      <div className="min-w-0 text-zinc-900 dark:text-zinc-100">
        <TextLoop />
      </div>
    </PreviewContainer>
  );
}

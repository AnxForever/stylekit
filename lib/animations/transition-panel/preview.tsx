"use client";

import {
  useCallback,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import { PreviewContainer } from "../previews/_shared";
import {
  getNextTabIndex,
  getTransitionDirection,
  transitionPanelCss,
} from "./index";

const ITEMS = [
  {
    title: "Design",
    heading: "Purpose before decoration",
    body: "Directional movement preserves context while the selected content changes.",
  },
  {
    title: "Motion",
    heading: "Interruptible by default",
    body: "Starting another selection cancels stale animations instead of stacking them.",
  },
  {
    title: "Access",
    heading: "Keyboard and motion preferences",
    body: "Arrow keys move between tabs, and reduced motion replaces travel with a short fade.",
  },
];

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

function TransitionPanel() {
  const id = useId();
  const [panel, setPanel] = useState({
    active: 0,
    previous: null as number | null,
    direction: 1 as 1 | -1,
  });
  const activeRef = useRef(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const exitRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );

  const selectIndex = useCallback((next: number) => {
    const previous = activeRef.current;
    if (next === previous) return;
    activeRef.current = next;
    setPanel({
      active: next,
      previous,
      direction: getTransitionDirection(previous, next),
    });
  }, []);

  const onTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    const next = getNextTabIndex(currentIndex, event.key, ITEMS.length);
    if (next === null) return;
    event.preventDefault();
    selectIndex(next);
    tabRefs.current[next]?.focus();
  };

  useLayoutEffect(() => {
    const entering = panelRefs.current[panel.active];
    const exiting = exitRef.current;
    if (panel.previous === null || !entering || !exiting) return;

    let cancelled = false;
    const animations: Animation[] = [];
    const easing = "cubic-bezier(0.23, 1, 0.32, 1)";

    if (reducedMotion) {
      exiting.style.visibility = "hidden";
      animations.push(
        entering.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 150,
          easing,
          fill: "backwards",
        }),
      );
    } else {
      exiting.style.visibility = "visible";
      animations.push(
        entering.animate(
          [
            {
              opacity: 0,
              transform: `translateX(${panel.direction * 24}px)`,
            },
            { opacity: 1, transform: "translateX(0)" },
          ],
          { duration: 200, easing, fill: "backwards" },
        ),
      );
      const exit = exiting.animate(
        [
          { opacity: 1, transform: "translateX(0)" },
          {
            opacity: 0,
            transform: `translateX(${panel.direction * -24}px)`,
          },
        ],
        { duration: 180, easing, fill: "forwards" },
      );
      exit.onfinish = () => {
        if (!cancelled) exiting.style.visibility = "hidden";
      };
      animations.push(exit);
    }

    return () => {
      cancelled = true;
      for (const animation of animations) animation.cancel();
      exiting.style.visibility = "hidden";
    };
  }, [panel.active, panel.direction, panel.previous, reducedMotion]);

  const exitItem = panel.previous === null ? null : ITEMS[panel.previous];

  return (
    <div className="mp-transition-panel">
      <style>{transitionPanelCss}</style>
      <div
        className="mp-transition-panel-tabs"
        role="tablist"
        aria-label="Motion principles"
        aria-orientation="horizontal"
      >
        {ITEMS.map((item, index) => (
          <button
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            key={item.title}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            className="mp-transition-panel-tab"
            aria-selected={panel.active === index}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={panel.active === index ? 0 : -1}
            onClick={() => selectIndex(index)}
            onKeyDown={(event) => onTabKeyDown(event, index)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div className="mp-transition-panel-viewport">
        {ITEMS.map((item, index) => (
          <div
            id={`${id}-panel-${index}`}
            key={item.title}
            ref={(node) => {
              panelRefs.current[index] = node;
            }}
            className="mp-transition-panel-panel"
            role="tabpanel"
            aria-labelledby={`${id}-tab-${index}`}
            hidden={panel.active !== index}
            tabIndex={0}
          >
            <h3>{item.heading}</h3>
            <p>{item.body}</p>
          </div>
        ))}
        {exitItem && panel.previous !== panel.active && (
          <div
            className="mp-transition-panel-exit"
            ref={exitRef}
            key={panel.previous}
            aria-hidden="true"
          >
            <h3>{exitItem.heading}</h3>
            <p>{exitItem.body}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function TransitionPanelPreview() {
  return (
    <PreviewContainer bg="light">
      <div className="flex min-w-0 flex-1 justify-center text-zinc-900 dark:text-zinc-100">
        <TransitionPanel />
      </div>
    </PreviewContainer>
  );
}

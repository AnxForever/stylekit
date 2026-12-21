"use client";

import { useState, type FocusEvent, type PointerEvent } from "react";
import { PreviewContainer } from "../previews/_shared";
import { animatedTimelineStyles, computeTimelineDelays } from "./index";

const events = [
  { title: "Plan", description: "Align on scope and constraints.", date: "Jan 08", dateTime: "2026-01-08" },
  { title: "Build", description: "Implement and review the first slice.", date: "Jan 15", dateTime: "2026-01-15" },
  { title: "Ship", description: "Verify the flow and publish it.", date: "Jan 22", dateTime: "2026-01-22" },
];

function AnimatedTimelineDemo() {
  const [state, setState] = useState<{ active: number | null; previous: number | null }>({
    active: null,
    previous: null,
  });

  function activate(active: number | null) {
    setState((current) => current.active === active ? current : { active, previous: current.active });
  }

  function onPointerEnter(event: PointerEvent<HTMLButtonElement>, index: number) {
    if (event.pointerType === "mouse") activate(index);
  }

  function onPointerLeave(event: PointerEvent<HTMLOListElement>) {
    if (event.pointerType === "mouse" && !event.currentTarget.contains(document.activeElement)) {
      activate(null);
    }
  }

  function onBlur(event: FocusEvent<HTMLOListElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) activate(null);
  }

  return (
    <div className="sk-animated-timeline">
      <style>{animatedTimelineStyles}</style>
      <ol
        className="sk-animated-timeline-list"
        aria-label="Project progress"
        onPointerLeave={onPointerLeave}
        onBlur={onBlur}
      >
        {events.map((event, index) => {
          const delays = computeTimelineDelays(index, state.active, state.previous);
          const dotActive = state.active !== null && index <= state.active;
          const lineActive = state.active !== null && index < state.active;
          return (
            <li className="sk-animated-timeline-item" key={event.title}>
              <span className="sk-animated-timeline-rail" aria-hidden="true">
                {index < events.length - 1 && (
                  <span className="sk-animated-timeline-track">
                    <span
                      className="sk-animated-timeline-line"
                      data-active={lineActive}
                      style={{ transitionDelay: delays.lineDelay + "ms" }}
                    />
                  </span>
                )}
                <span
                  className="sk-animated-timeline-dot"
                  data-active={dotActive}
                  style={{ transitionDelay: delays.dotDelay + "ms" }}
                />
              </span>
              <button
                type="button"
                className="sk-animated-timeline-button"
                aria-pressed={state.active === index}
                aria-label={"Show progress through " + event.title}
                onPointerEnter={(pointerEvent) => onPointerEnter(pointerEvent, index)}
                onFocus={() => activate(index)}
                onClick={() => activate(index)}
              >
                <span className="sk-animated-timeline-title">{event.title}</span>
                <time className="sk-animated-timeline-date" dateTime={event.dateTime}>{event.date}</time>
                <span className="sk-animated-timeline-description">{event.description}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function AnimatedTimelinePreview() {
  return (
    <PreviewContainer bg="light">
      <div className="-mx-4 grid min-w-0 flex-1 justify-items-center">
        <AnimatedTimelineDemo />
      </div>
    </PreviewContainer>
  );
}

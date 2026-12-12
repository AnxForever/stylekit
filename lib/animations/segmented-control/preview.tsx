"use client";

import { useId, useState } from "react";
import { PreviewContainer } from "../previews/_shared";
import { segmentedControlCss } from "./index";

const routes = [
  { mode: "Walk", time: "23 min", distance: "1.8 km", path: "M32 94H72L124 57H173L210 35H246" },
  { mode: "Bike", time: "9 min", distance: "2.2 km", path: "M32 94V57H92V24H173V57H246V35" },
  { mode: "Drive", time: "6 min", distance: "2.8 km", path: "M32 94H124V108H207V80H246V35" },
];

function SegmentedControl() {
  const group = useId();
  const [choice, setChoice] = useState(1);
  const route = routes[choice];
  return (
    <div className="trip-map" dir="ltr">
      <style>{segmentedControlCss}</style>
      <svg viewBox="0 0 280 120" aria-hidden="true">
        <path fill="#bde5ca" d="M0 0H92V57H32V94H0ZM173 24h34v33h-34zM207 80h73v40h-73z" />
        <path d="M160-10C120 28 184 78 135 130" stroke="#a3d8f6" strokeWidth="22" fill="none" />
        <g stroke="white" fill="none" strokeWidth="6">
          <path d="M0 24H207V120M32 0V120M92 0V57M124 24V120M173 0V80H280M246 0V80" />
          <path d="M0 57H280M0 94H124V108H207" strokeWidth="9" />
          <path d="M72 94 124 57M173 57 210 35H280" strokeWidth="3" />
        </g>
        <g fill="none" strokeLinejoin="round">
          <path d={route.path} stroke="white" strokeWidth="9" />
          <path d={route.path} stroke="#2662df" strokeWidth="5" strokeDasharray={choice === 0 ? "5 3" : undefined} />
        </g>
        <circle cx="32" cy="94" r="7" fill="#2662df" stroke="white" strokeWidth="3" />
        <path fill="#e34a41" stroke="white" strokeWidth="2" d="M246 36Q235 25 235 18a11 11 0 1 1 22 0Q257 25 246 36Z" />
        <circle cx="246" cy="18" r="4" fill="white" />
      </svg>
      <output aria-live="polite" aria-atomic="true">
        <strong>{route.time}</strong> <span>{route.distance}</span>
      </output>
      <div className="trip-modes" role="radiogroup" aria-label="Travel mode">
        <span aria-hidden="true" className="trip-indicator" style={{ transform: "translateX(" + choice * 100 + "%)" }} />
        {routes.map(({ mode }, i) => (
          <label key={mode}>
            <input type="radio" name={group} value={mode} checked={choice === i} onChange={() => setChoice(i)} />
            <span>{mode}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

export function SegmentedControlPreview() {
  return (
    <PreviewContainer>
      <div className="-mx-4 grid min-w-0 flex-1 justify-items-center">
        <SegmentedControl />
      </div>
    </PreviewContainer>
  );
}

"use client";

import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { PreviewContainer } from "../previews/_shared";
import { stampCss } from "./index";

function ExpandingToolbar() {
  const id = useId();
  const toggle = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [angle, setAngle] = useState(0);
  const [mirror, setMirror] = useState(false);
  const [red, setRed] = useState(false);

  useLayoutEffect(() => {
    if (open) first.current?.focus({ preventScroll: true });
  }, [open]);

  function collapse() {
    toggle.current?.focus({ preventScroll: true });
    setActive(0);
    setOpen(false);
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    const buttons = event.currentTarget.querySelectorAll("button");
    let next: number;
    switch (event.key) {
      case "ArrowLeft": next = (active + buttons.length - 1) % buttons.length; break;
      case "ArrowRight": next = (active + 1) % buttons.length; break;
      case "Home": next = 0; break;
      case "End": next = buttons.length - 1; break;
      default: return;
    }
    event.preventDefault();
    event.stopPropagation();
    buttons[next].focus({ preventScroll: true });
  }

  const tools = [
    { name: "Rotate 90 degrees", path: "M21 3v6h-6 M21 9a9 9 0 1 0 0 6", run: () => setAngle((angle + 90) % 360) },
    { name: "Mirror print", path: "M12 3v18 M8 6v12H2Z M16 6v12h6Z", pressed: mirror, run: () => setMirror(!mirror) },
    { name: "Red ink", path: "M12 2C10 6 5 10 5 14a7 7 0 0 0 14 0c0-4-5-8-7-12Z M9 14q0 3 3 3", pressed: red, run: () => setRed(!red) },
  ];

  return (
    <div className="sk-stamp-editor">
      <style>{stampCss}</style>
      <figure>
        <div className="sk-stamp-paper" style={{ transform: `rotate(${angle}deg)` }}>
          <svg viewBox="0 0 106 106" role="img" aria-label={`Coast stamp, ${angle} degrees, ${mirror ? "mirrored, " : ""}${red ? "red" : "green"} ink`}
            color={red ? "#ba312a" : "#155453"} fill="#fff9de">
            <rect width="106" height="106" fill="currentColor" />
            <g transform={mirror ? "translate(106) scale(-1 1)" : undefined}>
              <circle cx="77" cy="26" r="16" fill="#ffad50" />
              <path d="M0 53L35 20L60 49L73 38L106 71V79H0Z" />
              <path d="M35 20L24 47L36 41L29 70H0V57Z M73 38L57 68H35Z" fill="currentColor" />
              <path d="M0 61Q25 48 54 61T106 61V90H0Z" />
              <path d="M0 66Q25 53 54 66T106 66M0 73Q25 60 54 73T106 73M0 80Q25 67 54 80T106 80"
                fill="none" stroke="currentColor" strokeWidth="4" />
            </g>
            <path d="M0 82H106V106H0Z" fill="currentColor" />
            <text x="7" y="100" fontSize="13" fontWeight="700" letterSpacing="2">COAST</text>
            <text x="78" y="100" fontSize="18" fontFamily="Georgia, serif">25</text>
          </svg>
        </div>
      </figure>
      <div className="sk-stamp-bar" data-open={open} onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          collapse();
        }
      }}>
        <button ref={toggle} type="button" className="sk-stamp-toggle" aria-controls={id}
          aria-expanded={open} aria-label={open ? "Close stamp tools" : "Edit stamp"}
          onClick={() => open ? collapse() : setOpen(true)}>
          <span>Edit stamp</span>
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <div id={id} role="toolbar" aria-label="Stamp tools" aria-hidden={!open} inert={!open} onKeyDown={navigate}>
          {tools.map((tool, i) => (
            <button key={tool.name} ref={i === 0 ? first : undefined} type="button"
              title={tool.name} aria-label={tool.name} aria-pressed={tool.pressed}
              tabIndex={open && i === active ? 0 : -1} onFocus={() => setActive(i)}
              onClick={tool.run}>
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path d={tool.path} stroke="currentColor" strokeWidth="2" fill="none"
                  strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ExpandingToolbarPreview() {
  return (
    <PreviewContainer bg="light">
      <ExpandingToolbar />
    </PreviewContainer>
  );
}

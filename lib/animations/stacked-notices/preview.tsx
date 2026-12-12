"use client";

import { useEffect, useRef, useState } from "react";
import { PreviewContainer } from "../previews/_shared";
import { stackedNoticesStyles } from "./index";

const papers = ["#eba661", "#98c8ca", "#dc9295", "#b2accf"];

export function StackedNoticesPreview() {
  const [ids, setIds] = useState([18, 17, 16]);
  const [leaving, setLeaving] = useState<{ id: number; depth: number } | null>(null);
  const [status, setStatus] = useState("");
  const nextId = useRef(19);
  const addButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (leaving === null) return;
    const timer = setTimeout(() => setLeaving(null), 220);
    return () => clearTimeout(timer);
  }, [leaving]);

  function add() {
    const id = nextId.current++;
    const oldest = ids[2];
    setIds([id, ...ids.slice(0, 2)]);
    setLeaving(oldest ? { id: oldest, depth: 2 } : null);
    setStatus("Print " + id + " ready." + (oldest ? " Removed print " + oldest + "." : ""));
  }

  function dismiss(id: number, button: HTMLButtonElement) {
    const card = button.closest("li");
    const next = card?.nextElementSibling;
    const neighbor = next && !next.hasAttribute("inert") ? next : card?.previousElementSibling;
    (neighbor?.querySelector("button") ?? addButton.current)?.focus({ preventScroll: true });
    setIds(ids.filter((item) => item !== id));
    setLeaving({ id, depth: ids.indexOf(id) });
    setStatus("Dismissed print " + id + "." + (ids.length === 1 ? " Queue empty." : ""));
  }

  const cards = leaving === null ? ids : [...ids, leaving.id];
  return (
    <PreviewContainer bg="light">
      <div className="sk-press">
        <style>{stackedNoticesStyles}</style>
        <div className="sk-press-head">
          <span>Prints ({ids.length})</span>
          <button type="button" ref={addButton} onClick={add}>+ Add notice</button>
        </div>
        <ul className="sk-press-stack" aria-label="Finished prints">
          {cards.map((id, depth) => (
            <li key={id} className="sk-press-ticket" inert={id === leaving?.id}
              data-depth={id === leaving?.id ? leaving.depth : depth}>
              <span className="sk-press-print" style={{ backgroundColor: papers[id % papers.length] }} />
              <div className="sk-press-copy">Print #{id}<small>Ready for pickup</small></div>
              <button type="button" aria-label={"Dismiss print " + id}
                onClick={(event) => dismiss(id, event.currentTarget)}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 4l8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </button>
            </li>
          ))}
          {!ids.length && <li className="sk-press-empty">All caught up</li>}
        </ul>
        <div className="sk-press-status" role="status" aria-live="polite" aria-atomic="true">{status}</div>
      </div>
    </PreviewContainer>
  );
}

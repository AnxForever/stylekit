"use client";

import { useRef } from "react";
import { PreviewContainer } from "../previews/_shared";
import { bloomCss } from "./index";

function Poster({ expanded = false }: { expanded?: boolean }) {
  return (
    <svg className="sk-bloom-poster" viewBox="0 0 264 168" aria-hidden="true" fill="#28152a">
      <g transform="translate(213 46)" fill="#f84137">
        {Array.from({ length: 12 }, (_, i) => (
          <ellipse key={i} cy="-38" rx="13" ry="39" transform={`rotate(${i * 30})`} />
        ))}
        <circle r="19" fill="#28152a" />
        <circle r="6" fill="#f1f885" />
      </g>
      <text x="16" y="26" fontSize="13" fontWeight="700" letterSpacing="2">PRINT FAIR</text>
      <text x="14" y="82" fontFamily="Georgia, serif" fontStyle="italic" fontSize="46" letterSpacing="-2">In Bloom</text>
      <text x="17" y="104" fontSize="13" fontWeight="600">08 JUN / Hall 2</text>
      <path d="M0 120H264V168H0Z" fill="#fff6df" />
      <text x="17" y="150" fontSize="16" fontWeight="650">{expanded ? "Schedule" : "View schedule"}</text>
      {!expanded && (
        <g>
          <circle className="sk-bloom-arrow" cx="236" cy="144" r="17" />
          <path d="M230 150l12-12m-11 0h11v11" fill="none" stroke="#ff916e" strokeWidth="2.5" />
        </g>
      )}
    </svg>
  );
}

function MorphingDialog() {
  const trigger = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  const motion = useRef<Animation | null>(null);

  function morph(open: boolean) {
    const dialog = sheet.current!;
    if (!open && dialog.hasAttribute("data-closing")) return;
    dialog.toggleAttribute("data-closing", !open);
    if (open) dialog.showModal();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (!open) dialog.close();
      return;
    }

    // Reverse an interrupted entrance in place. Otherwise remeasure after scrolling or resizing.
    if (!open && motion.current?.playState === "running") {
      motion.current.effect?.updateTiming({ fill: "both" });
      motion.current.reverse();
    } else {
      const from = trigger.current!.getBoundingClientRect();
      const to = dialog.getBoundingClientRect();
      const scale = from.width / to.width;
      // Scale the poster uniformly; crop the extra rows instead of squashing the type.
      const crop = Math.max(0, to.height - from.height / scale);
      motion.current = dialog.animate([
        {
          transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${scale})`,
          clipPath: `inset(0 0 ${crop}px round ${16 / scale}px)`,
        },
        { transform: "none", clipPath: "inset(0 0 0px round 16px)" },
      ], {
        duration: 240, easing: "cubic-bezier(0.77, 0, 0.175, 1)",
        direction: open ? "normal" : "reverse",
        fill: open ? "none" : "both",
      });
    }
    if (!open) {
      const exit = motion.current;
      exit.onfinish = () => {
        dialog.close();
        exit.cancel();
      };
    }
  }

  return (
    <>
      <style>{bloomCss}</style>
      <button type="button" ref={trigger} className="sk-bloom-pass" aria-haspopup="dialog"
        aria-label="View schedule for In Bloom print fair" onClick={() => morph(true)}>
        <Poster />
      </button>
      <dialog ref={sheet} className="sk-bloom-sheet" aria-label="In Bloom print fair schedule, June 8, Hall 2"
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          morph(false);
        }}
        onCancel={(event) => { event.preventDefault(); morph(false); }}
        onClose={(event) => {
          if (event.currentTarget.open) return;
          motion.current = null;
          trigger.current?.focus({ preventScroll: true });
        }}>
        <Poster expanded />
        <ol>
          <li><time>10:00</time> Poster market</li>
          <li><time>13:30</time> Two-color risograph</li>
          <li><time>16:00</time> Zine exchange</li>
        </ol>
        <button type="button" onClick={() => morph(false)}>Close schedule</button>
      </dialog>
    </>
  );
}

export function MorphingDialogPreview() {
  return (
    <PreviewContainer bg="light">
      <MorphingDialog />
    </PreviewContainer>
  );
}

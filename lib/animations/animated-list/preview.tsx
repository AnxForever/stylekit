"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PreviewContainer } from "../previews/_shared";
import {
  addNotificationToWindow,
  animatedListStyles,
  getNotificationWindow,
} from "./index";

type NotificationItem = {
  id: number;
  initials: string;
  title: string;
  description: string;
  time: string;
  color: string;
};

type NotificationTemplate = Omit<NotificationItem, "id">;

const templates: NotificationTemplate[] = [
  { initials: "PV", title: "Payment received", description: "Invoice #2048 was paid", time: "Just now", color: "#ccfbf1" },
  { initials: "US", title: "User signed up", description: "A new workspace member joined", time: "Just now", color: "#fef3c7" },
  { initials: "CM", title: "New comment", description: "A design review needs attention", time: "Just now", color: "#fce7f3" },
  { initials: "EV", title: "Event created", description: "Product sync starts at 14:00", time: "Just now", color: "#dbeafe" },
];

const initialNotifications: NotificationItem[] = [
  { id: 3, initials: "CM", title: "New comment", description: "The homepage was reviewed", time: "2m", color: "#fce7f3" },
  { id: 2, initials: "US", title: "User signed up", description: "Taylor joined the workspace", time: "5m", color: "#fef3c7" },
  { id: 1, initials: "PV", title: "Payment received", description: "Invoice #2047 was paid", time: "8m", color: "#ccfbf1" },
];

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return true;
}

export function AnimatedListPreview() {
  const [items, setItems] = useState<NotificationItem[]>(() =>
    getNotificationWindow(initialNotifications),
  );
  const [paused, setPaused] = useState(false);
  const [status, setStatus] = useState("");
  const [lastAddedId, setLastAddedId] = useState<number | null>(null);
  const nextId = useRef(4);
  const templateIndex = useRef(0);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const pushNotification = useCallback((announce: boolean) => {
    const template = templates[templateIndex.current % templates.length];
    const id = nextId.current++;
    templateIndex.current += 1;
    const notification = { ...template, id };
    setItems((current) => addNotificationToWindow(current, notification));
    setLastAddedId(id);
    if (announce) setStatus(`Notification ${id} added: ${template.title}.`);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;

    let timer: number | undefined;
    const stopTimer = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = undefined;
    };
    const schedule = () => {
      timer = window.setTimeout(() => {
        timer = undefined;
        if (document.hidden) return;
        pushNotification(false);
        schedule();
      }, 1800);
    };
    const onVisibilityChange = () => {
      if (document.hidden) stopTimer();
      else if (timer === undefined) schedule();
    };

    onVisibilityChange();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      stopTimer();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [paused, pushNotification, reducedMotion]);

  return (
    <PreviewContainer bg="light">
      <div className="sk-list-demo">
        <style>{animatedListStyles}</style>
        <div className="sk-list-head">
          <div className="sk-list-heading">
            <strong>Activity</strong>
            <span>{paused || reducedMotion ? "Manual" : "Live"}</span>
          </div>
          <div className="sk-list-actions">
            <button type="button" onClick={() => pushNotification(true)}>Add</button>
            <button
              type="button"
              aria-pressed={paused}
              disabled={reducedMotion}
              onClick={() => setPaused((value) => !value)}
            >
              {reducedMotion ? "Autoplay off" : paused ? "Resume" : "Pause"}
            </button>
          </div>
        </div>
        <ul className="sk-list-items" aria-label="Recent notifications">
          {items.map((item) => (
            <li className="sk-list-item" key={item.id} data-new={item.id === lastAddedId}>
              <span className="sk-list-avatar" style={{ backgroundColor: item.color }} aria-hidden="true">
                {item.initials}
              </span>
              <div className="sk-list-copy">
                <strong>{item.title}</strong>
                <p>{item.description}</p>
              </div>
              <span className="sk-list-time">{item.time}</span>
            </li>
          ))}
          {items.length === 0 && <li className="sk-list-empty">No notifications yet</li>}
        </ul>
        <div className="sk-list-status" role="status" aria-live="polite" aria-atomic="true">
          {status}
        </div>
      </div>
    </PreviewContainer>
  );
}

import type { KeyboardEvent } from "react";
import { getNextTabIndex } from "@/lib/animations/transition-panel";

// Only bind this to a group of choices. The demos have their own arrow keys.
export function navigateChoices(event: KeyboardEvent<HTMLDivElement>) {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const buttons = Array.from(event.currentTarget.querySelectorAll("button"));
  const index = buttons.findIndex((button) => button === event.target);
  if (index < 0) return;

  const next = getNextTabIndex(index, event.key, buttons.length);
  if (next === null) return;
  event.preventDefault();
  buttons[next].focus();
  buttons[next].click();
}

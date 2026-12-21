import { trackEvent } from "@/lib/analytics/events";

// LazyCommandPalette listens for this shortcut before its search index is loaded.
export function openCommandPalette(location: "header" | "mobile_menu" | "mobile_tabs") {
  trackEvent("cta_click", { label: "open_search", location });
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true, bubbles: true }));
}

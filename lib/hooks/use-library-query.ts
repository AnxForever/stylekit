"use client";

import { useMemo, useSyncExternalStore } from "react";

const changeEvent = "stylekit:library-query";

function subscribe(refresh: () => void) {
  window.addEventListener("popstate", refresh);
  window.addEventListener(changeEvent, refresh);
  return () => {
    window.removeEventListener("popstate", refresh);
    window.removeEventListener(changeEvent, refresh);
  };
}

function replaceFilters(changes: Record<string, string | null>) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(changes)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (url.search === window.location.search) return;
  // All results are already on the client. Keep the current history entry,
  // scroll position, unrelated parameters and fragment without a route fetch.
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(changeEvent));
}

// The static HTML shows the unfiltered catalog. Subscribe after hydration so
// a shared URL and Back/Forward restore exactly the filters the reader saw.
export function useLibraryQuery() {
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => "");
  const params = useMemo(() => new URLSearchParams(search), [search]);
  return [params, replaceFilters] as const;
}

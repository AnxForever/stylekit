// Style hashes track content drift. Only a supplied release history can tell
// us when a version shipped or which changes were announced.

import type { StyleVersionRegistry } from "./types";
import { styles } from "../styles";
import { getStyleTokens } from "../styles/tokens-registry";
import { getStyleRecipes } from "../recipes";

/**
 * Simple deterministic hash (djb2) for content comparison.
 * Not cryptographic — just fast and stable for change detection.
 */
function djb2Hash(str: string): string {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash + str.charCodeAt(i)) >>> 0;
  }
  return hash.toString(36);
}

/** Compute a content hash from a style's tokens and recipes */
export function computeStyleHash(slug: string): string {
  const tokens = getStyleTokens(slug);
  const recipes = getStyleRecipes(slug);

  // A replacer array would whitelist keys at *every* nesting level. Sort
  // object keys recursively while preserving class and variant array order.
  const payload = JSON.stringify({ tokens, recipes }, (_key, value: unknown) => {
    if (!value || typeof value !== "object" || Array.isArray(value)) return value;
    const record = value as Record<string, unknown>;
    return Object.fromEntries(Object.keys(record).sort().map((key) => [key, record[key]]));
  });
  return djb2Hash(payload);
}

function bumpPatch(version: string): string {
  const parts = version.split(".").map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return "1.0.1";
  parts[2]++;
  return parts.join(".");
}

let snapshotRegistry: StyleVersionRegistry | undefined;

/** Reconcile a caller-provided snapshot without modifying its release records. */
export function loadVersionSnapshot(stored: StyleVersionRegistry | null): StyleVersionRegistry {
  const registry: StyleVersionRegistry = {};
  for (const { slug } of styles) {
    const contentHash = computeStyleHash(slug);
    const existing = stored?.[slug];
    // Hashes alone cannot identify specific changes or their publication date.
    const current = existing && existing.contentHash !== contentHash
      ? bumpPatch(existing.current)
      : existing?.current ?? "1.0.0";

    registry[slug] = { current, contentHash, versions: existing?.versions ?? [] };
  }
  snapshotRegistry = registry;
  return registry;
}

export function getVersionData(): StyleVersionRegistry {
  return snapshotRegistry ?? loadVersionSnapshot(null);
}

/** Get a serializable snapshot for persistence. */
export function getVersionSnapshot(): StyleVersionRegistry {
  return structuredClone(getVersionData());
}

export function refreshVersions(): StyleVersionRegistry {
  return loadVersionSnapshot(snapshotRegistry ?? null);
}

// Legacy export for backward compatibility
export const versionData: StyleVersionRegistry = new Proxy({} as StyleVersionRegistry, {
  get(_target, prop: string) {
    return getVersionData()[prop];
  },
  ownKeys() {
    return Object.keys(getVersionData());
  },
  getOwnPropertyDescriptor(_target, prop: string) {
    const data = getVersionData();
    if (prop in data) {
      return { configurable: true, enumerable: true, value: data[prop] };
    }
    return undefined;
  },
  has(_target, prop: string) {
    return prop in getVersionData();
  },
});

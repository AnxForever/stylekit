import { describe, it, expect } from "vitest";
import { getStyleTokens } from "@/lib/styles/tokens-registry";
import { getStyleRecipes } from "@/lib/recipes";
import {
  computeStyleHash,
  getVersionSnapshot,
  loadVersionSnapshot,
  refreshVersions,
} from "@/lib/versioning/version-data";
import {
  getCurrentVersion,
  getChangelog,
  getStyleVersion,
  getAllVersions,
} from "@/lib/versioning/registry";

const VALID_SLUG = "neo-brutalist";
const INVALID_SLUG = "nonexistent-style-zzzzz";

// ---------------------------------------------------------------------------
// computeStyleHash
// ---------------------------------------------------------------------------

describe("computeStyleHash", () => {
  it("returns a non-empty string for a valid slug", () => {
    const hash = computeStyleHash(VALID_SLUG);
    expect(typeof hash).toBe("string");
    expect(hash.length).toBeGreaterThan(0);
  });

  it("returns consistent hash for the same slug", () => {
    const hash1 = computeStyleHash(VALID_SLUG);
    const hash2 = computeStyleHash(VALID_SLUG);
    expect(hash1).toBe(hash2);
  });

  it("distinguishes different styles and nested token or recipe changes", () => {
    const originalHash = computeStyleHash(VALID_SLUG);
    expect(computeStyleHash("glassmorphism")).not.toBe(originalHash);
    const tokens = getStyleTokens(VALID_SLUG)!;
    const recipe = getStyleRecipes(VALID_SLUG)!.recipes.button;
    const text = tokens.colors.text;
    const baseClasses = recipe.skeleton.baseClasses;
    try {
      tokens.colors.text = { muted: text.muted, secondary: text.secondary, primary: text.primary };
      expect(computeStyleHash(VALID_SLUG)).toBe(originalHash);
      tokens.colors.text.primary = "text-[#abcd12]";
      expect(computeStyleHash(VALID_SLUG)).not.toBe(originalHash);
      tokens.colors.text = text;
      recipe.skeleton.baseClasses = [...baseClasses, "px-7"];
      expect(computeStyleHash(VALID_SLUG)).not.toBe(originalHash);
      recipe.skeleton.baseClasses = [...baseClasses].reverse();
      expect(computeStyleHash(VALID_SLUG)).not.toBe(originalHash);
    } finally {
      tokens.colors.text = text;
      recipe.skeleton.baseClasses = baseClasses;
    }
  });

  it("returns a hash even for a slug with no tokens/recipes", () => {
    // Even invalid slugs produce a hash (of null/undefined serialized)
    const hash = computeStyleHash(INVALID_SLUG);
    expect(typeof hash).toBe("string");
  });
});

// ---------------------------------------------------------------------------
// getCurrentVersion
// ---------------------------------------------------------------------------

describe("getCurrentVersion", () => {
  it("returns a semver string for a valid slug", () => {
    const version = getCurrentVersion(VALID_SLUG);
    expect(version).toMatch(/^\d+\.\d+\.\d+$/);
  });

  it("returns 0.0.0 for an unknown slug", () => {
    expect(getCurrentVersion(INVALID_SLUG)).toBe("0.0.0");
  });
});

// ---------------------------------------------------------------------------
// getChangelog
// ---------------------------------------------------------------------------

describe("getChangelog", () => {
  it("does not present initialization or discovery as a release", () => {
    expect(getChangelog(VALID_SLUG)).toEqual([]);
    expect(loadVersionSnapshot({})[VALID_SLUG].versions).toEqual([]);
  });

  it("preserves documented releases without guessing dates or changes on a hash mismatch", () => {
    const recorded = { version: "2.0.0", date: "2025-01-02", changes: ["Adjusted button spacing"] };
    try {
      const stored = {
        [VALID_SLUG]: { current: recorded.version, contentHash: "previous", versions: [recorded] },
      };
      const current = loadVersionSnapshot(stored)[VALID_SLUG];
      expect(current.contentHash).toBe(computeStyleHash(VALID_SLUG));
      expect(current.current).not.toBe(recorded.version);
      expect(getChangelog(VALID_SLUG)).toEqual([recorded]);
      expect(refreshVersions()[VALID_SLUG]).toEqual(current);
      expect(stored[VALID_SLUG].contentHash).toBe("previous");
    } finally {
      loadVersionSnapshot(null);
    }
  });

  it("returns an empty array for an unknown slug", () => {
    expect(getChangelog(INVALID_SLUG)).toHaveLength(0);
  });
});

// ---------------------------------------------------------------------------
// getStyleVersion
// ---------------------------------------------------------------------------

describe("getStyleVersion", () => {
  it("returns version history for a valid slug", () => {
    const history = getStyleVersion(VALID_SLUG);
    expect(history).toBeDefined();
    expect(history).toHaveProperty("current");
    expect(history).toHaveProperty("contentHash");
    expect(history).toHaveProperty("versions");
  });

  it("returns undefined for an unknown slug", () => {
    expect(getStyleVersion(INVALID_SLUG)).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// getAllVersions
// ---------------------------------------------------------------------------

describe("getAllVersions", () => {
  it("returns a registry object with style slugs as keys", () => {
    const all = getAllVersions();
    expect(typeof all).toBe("object");
    expect(Object.keys(all).length).toBeGreaterThan(0);
    expect(all[VALID_SLUG]).toBeDefined();
  });
});

// ---------------------------------------------------------------------------
// getVersionSnapshot
// ---------------------------------------------------------------------------

describe("getVersionSnapshot", () => {
  it("returns a copy of the version data", () => {
    const snap = getVersionSnapshot();
    expect(typeof snap).toBe("object");
    expect(Object.keys(snap).length).toBeGreaterThan(0);
  });
});

// ---------------------------------------------------------------------------
// refreshVersions
// ---------------------------------------------------------------------------

describe("refreshVersions", () => {
  it("returns a registry after refresh", () => {
    const registry = refreshVersions();
    expect(typeof registry).toBe("object");
    expect(Object.keys(registry).length).toBeGreaterThan(0);
  });

  it("preserves existing versions after refresh with no changes", () => {
    const before = getCurrentVersion(VALID_SLUG);
    refreshVersions();
    const after = getCurrentVersion(VALID_SLUG);
    expect(after).toBe(before);
  });
});

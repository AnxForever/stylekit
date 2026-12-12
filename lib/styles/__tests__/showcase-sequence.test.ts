import { describe, it, expect } from "vitest";
import { getAllStylesMeta, getShowcaseSequence } from "../meta";
import { getShowcaseNeighbors } from "../showcase-sequence";

const sequence = getShowcaseSequence();

describe("showcase sequence", () => {
  it("matches getAllStylesMeta() slugs exactly, in catalog order", () => {
    expect(sequence.map(([slug]) => slug)).toEqual(
      getAllStylesMeta().map((style) => style.slug)
    );
  });

  it("carries the registry English display name for every entry", () => {
    const nameEnBySlug = new Map(
      getAllStylesMeta().map((style) => [style.slug, style.nameEn])
    );
    for (const [slug, name] of sequence) {
      expect(name).toBe(nameEnBySlug.get(slug));
    }
  });

  it("has no duplicate slugs", () => {
    const slugs = sequence.map(([slug]) => slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe("getShowcaseNeighbors", () => {
  const first = sequence[0];
  const second = sequence[1];
  const last = sequence[sequence.length - 1];

  it("returns adjacent entries for a middle slug", () => {
    const neighbors = getShowcaseNeighbors(second[0], sequence);
    expect(neighbors).not.toBeNull();
    expect(neighbors?.index).toBe(1);
    expect(neighbors?.total).toBe(sequence.length);
    expect(neighbors?.prev).toEqual(first);
    expect(neighbors?.next).toEqual(sequence[2]);
  });

  it("wraps the first slug back to the last entry", () => {
    const neighbors = getShowcaseNeighbors(first[0], sequence);
    expect(neighbors?.prev).toEqual(last);
    expect(neighbors?.next).toEqual(second);
  });

  it("wraps the last slug forward to the first entry", () => {
    const neighbors = getShowcaseNeighbors(last[0], sequence);
    expect(neighbors?.prev).toEqual(
      sequence[sequence.length - 2]
    );
    expect(neighbors?.next).toEqual(first);
  });

  it("does not point a one-item gallery back to itself", () => {
    expect(getShowcaseNeighbors(first[0], [first])).toBeNull();
  });

  it("returns null for a slug outside the catalog", () => {
    expect(getShowcaseNeighbors("not-a-style", sequence)).toBeNull();
  });
});

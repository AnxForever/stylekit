import { describe, expect, it } from "vitest";
import { FOIL_FACETS, facetBackground, foilPanelPreview } from "@/lib/styles/diffraction-foil-art";

const box = { width: 540, height: 300 };
const lamps = [
  { x: 60, y: -20 },
  { x: 270, y: 150 },
  { x: 480, y: 20 },
  { x: -80, y: 300 },
];

/** Every gradient stop of the panel under one lamp, as [r, g, b]. */
function stops(lamp: { x: number; y: number }) {
  return FOIL_FACETS.flatMap((facet) =>
    [...facetBackground(facet, lamp, box.width, box.height).matchAll(/rgb\((\d+) (\d+) (\d+)\)/g)].map((match) =>
      match.slice(1).map(Number),
    ),
  );
}

const isSpectral = (color: number[]) => Math.max(...color) - Math.min(...color) > 90;

describe("diffraction foil facets", () => {
  it("keeps most of the panel silver while some facets catch the spectrum", () => {
    for (const lamp of lamps) {
      const colors = stops(lamp);
      const share = colors.filter(isSpectral).length / colors.length;
      expect(share).toBeGreaterThan(0.05);
      expect(share).toBeLessThan(0.5);
    }
  });

  it("repaints facets when the lamp moves", () => {
    const moved = FOIL_FACETS.filter(
      (facet) =>
        facetBackground(facet, lamps[0], box.width, box.height) !==
        facetBackground(facet, lamps[2], box.width, box.height),
    );
    expect(moved).toHaveLength(FOIL_FACETS.length);
  });

  it("renders the whole panel for static previews", () => {
    expect(foilPanelPreview.match(/clip-path/g)).toHaveLength(FOIL_FACETS.length);
    expect(foilPanelPreview).not.toContain("NaN");
  });
});

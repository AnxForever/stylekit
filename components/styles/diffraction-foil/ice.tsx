import { FOIL_FACETS, facetClipPath, stillFacetBackground } from "@/lib/styles/diffraction-foil-art";

/**
 * Cracked-ice foil filling its parent. The parent brings position and size; with
 * data-foil="ice" on it, the lamp runtime repaints each facet, otherwise it stays a still.
 */
export function FoilIce() {
  return FOIL_FACETS.map((facet, index) => (
    <span
      key={index}
      data-facet={index}
      aria-hidden="true"
      className="absolute inset-0"
      style={{ clipPath: facetClipPath(facet), background: stillFacetBackground(facet) }}
    />
  ));
}

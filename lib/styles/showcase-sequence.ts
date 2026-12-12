export type ShowcaseSequenceEntry = readonly [slug: string, name: string];

export interface ShowcaseNeighbors {
  index: number;
  total: number;
  prev: ShowcaseSequenceEntry;
  next: ShowcaseSequenceEntry;
}

export function getShowcaseNeighbors(
  slug: string,
  sequence: readonly ShowcaseSequenceEntry[],
): ShowcaseNeighbors | null {
  const total = sequence.length;
  const index = sequence.findIndex((entry) => entry[0] === slug);
  if (index === -1 || total < 2) {
    return null;
  }

  return {
    index,
    total,
    prev: sequence[(index - 1 + total) % total],
    next: sequence[(index + 1) % total],
  };
}

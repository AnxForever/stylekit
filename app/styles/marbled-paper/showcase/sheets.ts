import { paletteOf, patternOf, type Palette, type Pattern } from "./patterns";

/** A printed sheet. Everything the shop makes is covered in the one in use. */
export type Sheet = { id: string; url: string; pattern: Pattern; palette: Palette };
const stock = (pattern: string, palette: string): Sheet => ({ id: pattern, url: `/styles/marbled-paper/sheet-${pattern}-${palette}.webp`, pattern: patternOf(pattern), palette: paletteOf(palette) });
export const STOCK = [stock("bouquet", "library"), stock("nonpareil", "harbour"), stock("stone", "orchard"), stock("snail", "lagoon")];
/** The line holds this many. The oldest printed sheet comes down first. */
export const ROOM = 6;

export const hang = (line: Sheet[], sheet: Sheet) => [sheet, ...line].slice(0, ROOM);

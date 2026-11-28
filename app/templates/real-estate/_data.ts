import { Archivo, IBM_Plex_Mono, Libre_Caslon_Text } from "next/font/google";

/* ------------------------------------------------------------------ */
/* Type                                                               */
/* ------------------------------------------------------------------ */

export const archivo = Archivo({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
export const serif = Libre_Caslon_Text({ subsets: ["latin"], weight: ["400", "700"] });
export const serifItalic = Libre_Caslon_Text({ subsets: ["latin"], weight: "400", style: "italic" });
export const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"] });

export type FacadeVariant = "villa" | "gable" | "warehouse" | "courtyard" | "shed" | "colonnade";
export type PaletteName = "dawn" | "dusk" | "sand" | "slate" | "clay" | "sage";

export interface Palette {
  sky: string;
  wall: string;
  wallShade: string;
  window: string;
  ink: string;
  glow: string;
  ground: string;
}

export interface GalleryFrame {
  label: string;
  note: string;
  facade: FacadeVariant;
  palette: PaletteName;
}

export interface PropertyFact {
  label: string;
  value: string;
}

export interface Property {
  slug: string;
  name: string;
  region: string;
  neighborhood: string;
  address: string;
  kind: string;
  era: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  caption: string;
  facade: FacadeVariant;
  palette: PaletteName;
  listed: string;
  description: string[];
  features: string[];
  facts: PropertyFact[];
  gallery: GalleryFrame[];
  agent: string;
  mapNote: string;
  coords: string;
}

export interface Agent {
  name: string;
  role: string;
  area: string;
  note: string;
  phone: string;
  phoneHref: string;
  email: string;
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

export const LOCATIONS = ["All areas", "Marin County", "Hudson Valley", "Providence", "East Hampton", "Bend", "Savannah"];
export const KINDS = ["All types", "Modernist", "New Build", "Conversion", "Coastal", "Historic"];
export const PRICES = ["Any price", "Under $1M", "$1M - $2M", "$2M - $3M", "$3M+"];

export const PALETTES: Record<PaletteName, Palette> = {
  dawn: { sky: "#EBE4DB", wall: "#DBD3C6", wallShade: "#C9C0B0", window: "#A7ADAE", ink: "#4A4438", glow: "#C9754E", ground: "#D7CFC1" },
  dusk: { sky: "#CBD3DA", wall: "#AEB7C1", wallShade: "#99A4B0", window: "#5F6E7C", ink: "#2C333C", glow: "#C9754E", ground: "#B4BCC4" },
  sand: { sky: "#EEE4D2", wall: "#E1D3BA", wallShade: "#D0C0A2", window: "#AD9C7E", ink: "#574A34", glow: "#B4552D", ground: "#DDCFB4" },
  slate: { sky: "#DEDED9", wall: "#C6C6C0", wallShade: "#B0B0A9", window: "#83837C", ink: "#3B3B35", glow: "#C9754E", ground: "#CBCBC4" },
  clay: { sky: "#ECE0D5", wall: "#DEC8B6", wallShade: "#CAB29B", window: "#9C8875", ink: "#4E3A2B", glow: "#B4552D", ground: "#DBC7B6" },
  sage: { sky: "#E0E4DA", wall: "#C8CFBE", wallShade: "#B4BCA9", window: "#7E8874", ink: "#3A4133", glow: "#C9754E", ground: "#CFD4C6" },
};

export const HERO: Palette = { sky: "#F1EADF", wall: "#DDD3C4", wallShade: "#CFC4B2", window: "#8E9AA1", ink: "#2C2A24", glow: "#C9754E", ground: "#E6D6C1" };

export const PROPERTIES: Property[] = [
  {
    slug: "ridgeline-house",
    name: "The Ridgeline House",
    region: "Marin County",
    neighborhood: "Sausalito Hills",
    address: "44 Overlook Path, Sausalito, CA",
    kind: "Modernist",
    era: "Built 1971 · Restored 2023",
    price: 2150000,
    beds: 4,
    baths: 3,
    sqft: 3120,
    caption: "A hillside modernist brought back to its bones — clerestory light, terrazzo underfoot, and a living room that cantilevers over the eucalyptus.",
    facade: "villa",
    palette: "dusk",
    listed: "Listed 12 October 2026",
    description: [
      "A hillside modernist from 1971, returned to its original section by a two-year restoration that replaced every system without moving a wall. The house steps down the slope in three levels, and each principal room keeps its line of sight through the eucalyptus to the bay.",
      "Terrazzo runs from the entry through the living room, where the far wall of glass cantilevers over the drop. The kitchen is a single stainless run under a clerestory, and the bedrooms sit a half level up, away from the road.",
    ],
    features: [
      "Clerestory glazing on three elevations",
      "Original terrazzo floors, restored in place",
      "Cantilevered living room with bay view",
      "Detached studio with independent entry",
      "Carport for two cars, plus storage",
    ],
    facts: [
      { label: "Lot", value: "0.41 acres" },
      { label: "Parking", value: "Carport, 2 cars" },
      { label: "Zoning", value: "R-1 residential" },
      { label: "HOA", value: "None" },
    ],
    gallery: [
      { label: "WEST ELEVATION", note: "Approach from Overlook Path, at dusk", facade: "villa", palette: "dusk" },
      { label: "GARDEN ELEVATION", note: "Living level opening to the slope", facade: "villa", palette: "dawn" },
      { label: "THE STUDIO", note: "Detached workroom at the north corner", facade: "gable", palette: "sage" },
    ],
    agent: "Marguerite Vance",
    mapNote: "On the west slope above Bridgeway, four minutes from the Sausalito ferry landing.",
    coords: "37.8591 N / 122.4853 W",
  },
  {
    slug: "slatewood-residence",
    name: "Slatewood Residence",
    region: "Hudson Valley",
    neighborhood: "Rhinebeck",
    address: "1207 Kingfisher Lane, Rhinebeck, NY",
    kind: "New Build",
    era: "Completed 2022",
    price: 1395000,
    beds: 3,
    baths: 2,
    sqft: 2480,
    caption: "Black-stained cedar under a steep gable, sited to catch the morning field. A wood-burning core, radiant concrete, and glass that opens the whole south wall.",
    facade: "gable",
    palette: "dawn",
    listed: "Listed 2 October 2026",
    description: [
      "A new house drawn for a working meadow: a steep gable in black-stained cedar, set low so the roofline reads as a barn from the road. The plan is one room deep on the south side, which is where the light comes from.",
      "A masonry core holds the wood stove and the flue, and the concrete slab carries radiant heat through the winter. In summer the deep overhang shades the glass; in October the whole south wall opens onto the field.",
    ],
    features: [
      "Black-stained cedar rainscreen",
      "Masonry core with wood-burning stove",
      "Radiant concrete slab, whole ground floor",
      "South wall of sliding glass",
      "Standing-seam roof, snow guards fitted",
    ],
    facts: [
      { label: "Lot", value: "3.2 acres" },
      { label: "Outbuilding", value: "Pole barn, 900 sqft" },
      { label: "Well", value: "Drilled, 2021" },
      { label: "HOA", value: "None" },
    ],
    gallery: [
      { label: "SOUTH ELEVATION", note: "The meadow side, morning", facade: "gable", palette: "dawn" },
      { label: "FARM ELEVATION", note: "Approach from Kingfisher Lane", facade: "gable", palette: "slate" },
      { label: "THE BARN", note: "Timber outbuilding at the field edge", facade: "shed", palette: "sage" },
    ],
    agent: "Theo Okonkwo",
    mapNote: "Ten minutes east of Rhinebeck village, on a gravel lane off a quiet county road.",
    coords: "41.9268 N / 73.9126 W",
  },
  {
    slug: "foundry-loft",
    name: "The Foundry Loft",
    region: "Providence",
    neighborhood: "Jewelry District",
    address: "88 Carver Street, Unit 4, Providence, RI",
    kind: "Conversion",
    era: "Brass works, 1908 · Converted 2016",
    price: 845000,
    beds: 2,
    baths: 2,
    sqft: 1760,
    caption: "A former brass-works floor turned open loft. Steel-sash windows, exposed trusses, and twelve-foot ceilings that keep their old factory hush.",
    facade: "warehouse",
    palette: "slate",
    listed: "Listed 24 September 2026",
    description: [
      "One floor of a 1908 brass works, converted in 2016 with the heavy parts left alone. The trusses, the brick, and the timber deck are original; the kitchens, baths, and mechanicals are new and quiet.",
      "Twelve-foot ceilings and a run of steel-sash windows give the loft its even, north light. The building keeps a freight elevator, a shared roof deck, and the kind of thick walls that make a city street disappear.",
    ],
    features: [
      "Original steel-sash windows, reglazed",
      "Exposed timber trusses and brick",
      "Freight elevator, restored",
      "Shared roof deck with city view",
      "Deeded parking space in the yard",
    ],
    facts: [
      { label: "Floor", value: "4 of 6" },
      { label: "Ceilings", value: "12 ft" },
      { label: "HOA", value: "$410 / month" },
      { label: "Heat", value: "Gas, forced air" },
    ],
    gallery: [
      { label: "CARVER STREET", note: "Street elevation, late afternoon", facade: "warehouse", palette: "slate" },
      { label: "YARD ELEVATION", note: "Loading court and parking", facade: "warehouse", palette: "dawn" },
      { label: "THE ROOF", note: "Shared deck above the sixth floor", facade: "courtyard", palette: "dusk" },
    ],
    agent: "Theo Okonkwo",
    mapNote: "Between Carver and Dean, two blocks from the river and the train.",
    coords: "41.8175 N / 71.4112 W",
  },
  {
    slug: "dune-court",
    name: "Dune Court",
    region: "East Hampton",
    neighborhood: "Amagansett",
    address: "3 Marram Way, Amagansett, NY",
    kind: "Coastal",
    era: "Completed 2019",
    price: 3480000,
    beds: 5,
    baths: 4,
    sqft: 4050,
    caption: "Two cedar volumes turned inward around a sheltered court, braced against the Atlantic wind. Ipe decks, an outdoor hearth, and dune grass to the sand.",
    facade: "courtyard",
    palette: "sand",
    listed: "Listed 18 September 2026",
    description: [
      "Two cedar volumes set at right angles around a walled court, the whole composition turned away from the prevailing wind. The court is the first room you enter and the one the house is organised around.",
      "Ipe decks step down toward the dune, with an outdoor hearth at the protected corner. The main volume holds the living rooms and the primary suite; the smaller one holds three bedrooms and a studio over the garage.",
    ],
    features: [
      "Sheltered entry court with outdoor hearth",
      "Cedar siding, oiled and maintained",
      "Ipe decks at two levels",
      "Studio over the detached garage",
      "Outdoor shower and dune path",
    ],
    facts: [
      { label: "Lot", value: "0.68 acres" },
      { label: "Pool", value: "Heated, 16 x 36" },
      { label: "Garage", value: "Detached, 2 cars" },
      { label: "Flood zone", value: "X, outside SFHA" },
    ],
    gallery: [
      { label: "COURT ELEVATION", note: "The sheltered entry, mid-morning", facade: "courtyard", palette: "sand" },
      { label: "DUNE ELEVATION", note: "Garden front toward the ocean", facade: "courtyard", palette: "clay" },
      { label: "THE GARAGE", note: "Studio volume above the cars", facade: "gable", palette: "dawn" },
    ],
    agent: "Theo Okonkwo",
    mapNote: "South of the highway, at the end of a private lane, four hundred feet from the sand.",
    coords: "40.9734 N / 72.1436 W",
  },
  {
    slug: "shed-house",
    name: "The Shed House",
    region: "Bend",
    neighborhood: "Old Mill",
    address: "512 Alder Grade, Bend, OR",
    kind: "New Build",
    era: "Completed 2021",
    price: 720000,
    beds: 3,
    baths: 2,
    sqft: 1940,
    caption: "One sweeping mono-pitch roof over an open plan, glazed to the ponderosa. Built for snow load and warmed by a river-rock flue that anchors the room.",
    facade: "shed",
    palette: "sage",
    listed: "Listed 9 September 2026",
    description: [
      "A single mono-pitch roof sweeps up from the entry to the tree line, covering one open room and two bedrooms in a compact 1,940 square feet. The roof is engineered for the snow load and the glazing faces the ponderosa, not the street.",
      "A river-rock flue anchors the living end of the plan. The kitchen is a narrow galley along the north wall, which leaves the south side entirely to light and the view.",
    ],
    features: [
      "Mono-pitch roof, engineered for snow load",
      "River-rock masonry flue",
      "Triple-glazed south glazing",
      "Heated concrete floors",
      "Covered woodshed at the entry",
    ],
    facts: [
      { label: "Lot", value: "0.29 acres" },
      { label: "Roof", value: "Standing seam, 2021" },
      { label: "Heat", value: "Hydronic slab" },
      { label: "HOA", value: "None" },
    ],
    gallery: [
      { label: "ALDER GRADE", note: "Street elevation, winter", facade: "shed", palette: "sage" },
      { label: "TREE ELEVATION", note: "Glazed front to the ponderosa", facade: "shed", palette: "dawn" },
      { label: "THE WOODSHED", note: "Covered store at the entry", facade: "gable", palette: "clay" },
    ],
    agent: "Marguerite Vance",
    mapNote: "In the Old Mill blocks, a short walk to the river trail and the westside market.",
    coords: "44.0488 N / 121.3357 W",
  },
  {
    slug: "colonnade-twelve",
    name: "Colonnade Twelve",
    region: "Savannah",
    neighborhood: "Historic District",
    address: "12 Ashby Row, Savannah, GA",
    kind: "Historic",
    era: "Greek Revival, 1854 · Restored 2020",
    price: 1180000,
    beds: 4,
    baths: 3,
    sqft: 2900,
    caption: "A restored Revival townhouse on a live-oak square. Heart-pine floors, a double parlor, and a columned porch that has watched the district for a century.",
    facade: "colonnade",
    palette: "clay",
    listed: "Listed 1 September 2026",
    description: [
      "A Greek Revival townhouse of 1854, restored in 2020 with the porches, shutters, and heart-pine floors kept in place. The double parlor still opens through its original pocket doors, and the columned porch still faces the square.",
      "The restoration rebuilt the rear wing, added a ground-floor bath, and brought the systems up to date without changing the street elevation. A walled garden sits behind the house, off the kitchen.",
    ],
    features: [
      "Original heart-pine floors",
      "Double parlor with pocket doors",
      "Columned porch facing the square",
      "Walled garden off the kitchen",
      "Off-street parking for one car",
    ],
    facts: [
      { label: "Lot", value: "0.12 acres" },
      { label: "Historic", value: "Contributing, district" },
      { label: "Parking", value: "Off-street, 1 car" },
      { label: "HOA", value: "None" },
    ],
    gallery: [
      { label: "ASHBY ROW", note: "Street elevation and porch", facade: "colonnade", palette: "clay" },
      { label: "GARDEN ELEVATION", note: "Rear wing and walled garden", facade: "colonnade", palette: "sand" },
      { label: "THE CARRIAGE", note: "Outbuilding at the lane", facade: "warehouse", palette: "slate" },
    ],
    agent: "Camille Aldous",
    mapNote: "On the east side of a live-oak square, three blocks from the river walk.",
    coords: "32.0742 N / 81.0918 W",
  },
];

export const NEIGHBORHOODS = [
  { name: "Sausalito Hills", place: "Marin County, CA", count: 18, note: "Hillside modernism above the bay." },
  { name: "Rhinebeck", place: "Hudson Valley, NY", count: 11, note: "Field houses and barn conversions." },
  { name: "Jewelry District", place: "Providence, RI", count: 24, note: "Loft floors in the old brass works." },
  { name: "Old Mill", place: "Bend, OR", count: 9, note: "Timber-frame along the river bend." },
  { name: "Historic District", place: "Savannah, GA", count: 15, note: "Revival townhouses on the squares." },
];

export const STEPS = [
  { no: "01", title: "Brief", body: "Tell us how you actually live. We translate light, rooms, and commute into a working shortlist — usually inside a week." },
  { no: "02", title: "Tour", body: "Walk the shortlist with an agent who reads the drawings, not just the listing sheet. We note the bones and the honest compromises." },
  { no: "03", title: "Offer", body: "We price against the block, structure the terms, and go in with the survey already in hand. No guessing, no theatre." },
  { no: "04", title: "Keys", body: "Inspection, closing, and handover are coordinated end to end — so the only thing you carry across the threshold is a box." },
];

export const AGENTS: Agent[] = [
  {
    name: "Marguerite Vance",
    role: "Principal Broker",
    area: "West Coast",
    note: "Two decades placing modernist and mid-century houses across Northern California.",
    phone: "(415) 555-0170",
    phoneHref: "tel:+14155550170",
    email: "marguerite@haus.example",
  },
  {
    name: "Theo Okonkwo",
    role: "Partner, Northeast",
    area: "Northeast",
    note: "Loft conversions and new-build timber from Providence to the Hudson Valley.",
    phone: "(845) 555-0142",
    phoneHref: "tel:+18455550142",
    email: "theo@haus.example",
  },
  {
    name: "Camille Aldous",
    role: "Partner, Southeast",
    area: "Southeast",
    note: "Historic restorations and coastal courtyards from Savannah to the barrier islands.",
    phone: "(912) 555-0138",
    phoneHref: "tel:+19125550138",
    email: "camille@haus.example",
  },
];

export const STATS = [
  { value: "$1.2B", label: "in homes placed since the firm opened its doors in 2011" },
  { value: "31", label: "median days from first tour to an accepted offer" },
  { value: "98%", label: "of list price achieved across last year's closings" },
  { value: "4.9", label: "average client rating, out of five, over 600 sales" },
];

export const PULL_QUOTE = {
  quote:
    "We came in with a vague idea of something with light and left with a house we cannot picture leaving. HAUS read the plans better than we could, and never once showed us a place that was not right.",
  name: "The Merriweathers",
  detail: "Buyers · The Ridgeline House, Marin County",
};

export const STUDIO = {
  address: ["1 Harbor Point Road", "Sausalito, CA 94965"],
  hours: "Monday to Friday, 9am to 5pm. Tours by appointment.",
  phone: "(415) 555-0170",
  phoneHref: "tel:+14155550170",
  email: "studio@haus.example",
  note: "The studio sits at the north end of the ferry landing, in the old chandlery. There is parking in the yard and coffee across the street.",
};

export const ABOUT = {
  eyebrow: "THE FIRM",
  lede: "HAUS opened in 2011 with one rule: only list a house we would walk through ourselves. Fifteen years and 410 placements later, the rule has not moved.",
  story: [
    "The firm began in a converted chandlery in Sausalito, with three agents and a shared drawing board. We had all come out of architectural practices or conservation work, and we were tired of listing sheets that flattened a good house into a row of numbers.",
    "So we wrote our own. Every HAUS listing starts with the drawings, the section, and the site — then the honest compromises. We walk each house before we take it on, and we turn down more than we list.",
    "Today the bench is still three partners, one per region, each with a decade of closings behind them. The studio in Sausalito is still the only office. Everything else happens at the kitchen table of the house in question.",
  ],
  principles: [
    { no: "01", title: "Read the drawings", body: "We study the section before the photographs. Light, ceiling height, and how a plan actually lives matter more than a staged room." },
    { no: "02", title: "Say the hard part", body: "Every house has a compromise. We put it in the write-up and in the tour, early, so nobody discovers it at inspection." },
    { no: "03", title: "Stay small", body: "Three partners, one studio, no branch offices. The person who takes your brief is the person at the closing table." },
  ],
};

export const SERVICES = [
  {
    no: "01",
    title: "Buyer representation",
    body: "A written brief, a working shortlist inside a week, and tours led by an agent who has read the drawings. We price against the block and structure the offer with the survey already in hand.",
  },
  {
    no: "02",
    title: "Listing and marketing",
    body: "Measured drawings, a proper photographic set, and a write-up that tells the truth about the house. We place listings with the architects, the preservation trusts, and the people who read them.",
  },
  {
    no: "03",
    title: "Valuation and advisory",
    body: "Pre-purchase surveys of the bones, restoration budgets, and honest valuations for owners who are deciding whether to sell, hold, or draw an addition.",
  },
  {
    no: "04",
    title: "Private sales",
    body: "Some houses never reach the open market. We keep a quiet register of buyers and sellers and introduce them when the fit is right, on both sides.",
  },
];

export const FOOTER_COLS = [
  {
    title: "Buy",
    links: [
      { label: "Listings", href: "/templates/real-estate/listings" },
      { label: "Neighborhoods", href: "/templates/real-estate#neighborhoods" },
      { label: "New developments", href: "/templates/real-estate/listings" },
      { label: "Private sales", href: "/templates/real-estate/about#services" },
    ],
  },
  {
    title: "Sell",
    links: [
      { label: "List with HAUS", href: "/templates/real-estate/about#contact" },
      { label: "Valuation", href: "/templates/real-estate/about#services" },
      { label: "Marketing", href: "/templates/real-estate/about#services" },
      { label: "Our process", href: "/templates/real-estate#process" },
    ],
  },
  {
    title: "Firm",
    links: [
      { label: "About", href: "/templates/real-estate/about" },
      { label: "Agents", href: "/templates/real-estate/about#agents" },
      { label: "Careers", href: "/templates/real-estate/about#contact" },
      { label: "Journal", href: "/templates/real-estate/about#story" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Sausalito studio", href: "/templates/real-estate/about#contact" },
      { label: "By appointment", href: "/templates/real-estate/about#contact" },
      { label: "Contact", href: "/templates/real-estate/about#contact" },
      { label: "Press", href: "/templates/real-estate/about#contact" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

function priceMatch(price: number, bracket: string): boolean {
  switch (bracket) {
    case "Under $1M":
      return price < 1000000;
    case "$1M - $2M":
      return price >= 1000000 && price < 2000000;
    case "$2M - $3M":
      return price >= 2000000 && price < 3000000;
    case "$3M+":
      return price >= 3000000;
    default:
      return true;
  }
}

export function filterProperties(location: string, homeType: string, price: string): Property[] {
  return PROPERTIES.filter(
    (p) =>
      (location === "All areas" || p.region === location) &&
      (homeType === "All types" || p.kind === homeType) &&
      priceMatch(p.price, price),
  );
}

export const LISTING_BASE = "/templates/real-estate/listings";

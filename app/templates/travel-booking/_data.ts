import { BadgeCheck, Compass, Plane, Route, Search } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Routes and shared values                                            */
/* ------------------------------------------------------------------ */

export const TRAVEL_BASE = "/templates/travel-booking";

export const TRAVEL_ROUTES = {
  home: TRAVEL_BASE,
  stays: `${TRAVEL_BASE}/stays`,
  journeys: `${TRAVEL_BASE}#journeys`,
  journal: `${TRAVEL_BASE}#journal`,
  about: `${TRAVEL_BASE}/about`,
} as const;

export function stayHref(slug: string) {
  return `${TRAVEL_BASE}/stays/${slug}`;
}

export const BOOKING = {
  taxRate: 0.12,
  note: "No booking fees. Free cancellation up to 48 hours before check-in.",
} as const;

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export type TravelPageKey = "home" | "stays" | "journeys" | "journal" | "about";

export const NAV_LINKS: Array<{ key: TravelPageKey; label: string; href: string }> = [
  { key: "stays", label: "Destinations", href: TRAVEL_ROUTES.stays },
  { key: "journeys", label: "Journeys", href: TRAVEL_ROUTES.journeys },
  { key: "journal", label: "The Journal", href: TRAVEL_ROUTES.journal },
  { key: "about", label: "About", href: TRAVEL_ROUTES.about },
];

/* ------------------------------------------------------------------ */
/* Home content                                                        */
/* ------------------------------------------------------------------ */

export const HERO_BODY =
  "Wayfare is a booking house run by travel editors. We sleep in the rooms, walk the routes, and hand you the trip already solved -- flights, stays, and the small print folded into one honest price.";

export const HERO_TRUST = ["No booking fees", "Free cancellation", "24/7 human desk"];

export const TICKER = ["Kyoto", "Merzouga", "Reykjavik", "Amalfi Coast", "Jaipur", "Banff", "Lisbon", "Hakone"];

/* ------------------------------------------------------------------ */
/* Stays                                                               */
/* ------------------------------------------------------------------ */

export type SceneKind = "kyoto" | "sahara" | "reykjavik" | "amalfi" | "jaipur" | "banff";

export interface StayGalleryBlock {
  frame: string;
  caption: string;
}

export interface StayRoom {
  name: string;
  detail: string;
  sleeps: number;
  price: number;
}

export interface Destination {
  slug: string;
  scene: SceneKind;
  place: string;
  country: string;
  stay: string;
  coords: string;
  price: number;
  rating: number;
  reviews: number;
  tags: string[];
  blurb: string;
  region: string;
  summary: string;
  editorNote: string;
  host: { name: string; note: string };
  amenities: string[];
  rooms: StayRoom[];
  gallery: StayGalleryBlock[];
  cleaningFee: number;
  maxGuests: number;
  bestMonths: string[];
  policies: string[];
  gettingThere: string;
  deskNote: string;
}

export const DESTINATIONS: Destination[] = [
  {
    slug: "kyoto-tawaraya",
    scene: "kyoto",
    place: "Kyoto",
    country: "Japan",
    stay: "Tawaraya Ryokan",
    coords: "35.01 N / 135.77 E",
    price: 312,
    rating: 4.9,
    reviews: 218,
    tags: ["Ryokan", "Onsen", "Garden"],
    blurb: "Tatami mornings and a private garden the colour of moss and rain.",
    region: "Kansai, central Japan",
    summary:
      "Six tatami rooms set around a moss garden, kept by the same family since 1948. The cypress bath is drawn at six, dinner arrives in your room at half past, and nobody hurries you out of either.",
    editorNote:
      "The Tawaraya does not perform ryokan for guests. It simply is one -- down to the handwritten note left on the pillow, which mentions the weather for tomorrow and nothing else.",
    host: {
      name: "The Sato family",
      note: "Fourth generation, and the reason the garden looks the way it does in the second week of November.",
    },
    amenities: [
      "Private garden view",
      "Cypress onsen bath",
      "Kaiseki dinner included",
      "Tatami rooms with futon",
      "Yukata and slippers",
      "Bicycles on request",
    ],
    rooms: [
      {
        name: "Garden room",
        detail: "Eight tatami mats, a low table, and shoji that slide back onto the moss.",
        sleeps: 2,
        price: 312,
      },
      {
        name: "Corner suite",
        detail: "Two rooms, a private veranda, and the maple at its loudest in late November.",
        sleeps: 3,
        price: 468,
      },
    ],
    gallery: [
      { frame: "01 / THE GATE", caption: "A noren curtain, a stone step worn round by arrivals." },
      { frame: "02 / THE BATH", caption: "Hinoki cypress, filled at six, steaming until midnight." },
      { frame: "03 / THE GARDEN", caption: "Moss, a maple, and one lantern the family refuses to replace." },
    ],
    cleaningFee: 40,
    maxGuests: 3,
    bestMonths: ["March", "April", "May", "October"],
    policies: [
      "Check-in from 15:00, check-out by 11:00",
      "Dinner is served at 18:30; tell us about allergies when you book",
      "Children over twelve are welcome",
      "Two-night minimum in April and October",
    ],
    gettingThere:
      "Seventeen minutes on the Karasuma line from Kyoto Station, then a five-minute walk north of Shijo. We send a map drawn by the family, not a pin.",
    deskNote: "The desk answers in Japanese and English, around the clock, from the kitchen telephone.",
  },
  {
    slug: "merzouga-erg-chebbi",
    scene: "sahara",
    place: "Merzouga",
    country: "Morocco",
    stay: "Erg Chebbi Camp",
    coords: "31.10 N / 4.01 W",
    price: 189,
    rating: 4.8,
    reviews: 164,
    tags: ["Desert camp", "Stargazing", "Full board"],
    blurb: "A tented suite at the foot of the dunes, silent but for the wind.",
    region: "Erg Chebbi, southern Morocco",
    summary:
      "Eight tented suites at the foot of the dunes, each with a wood stove and a real bed. Dinner is cooked in camp, the telescope comes out after it, and the only thing on the schedule is the light.",
    editorNote:
      "You will hear the wind all night and think, once or twice, that it is someone breathing. By the second morning you will miss it when it stops.",
    host: {
      name: "Youssef and Hakima",
      note: "Berber hosts who grew up in the village at the edge of the erg and still keep a house there.",
    },
    amenities: [
      "Tented suite with wood stove",
      "Full board, cooked in camp",
      "Stargazing with an astronomer",
      "Camel or 4x4 transfer",
      "Solar power and hot water",
      "Hammam tent",
    ],
    rooms: [
      {
        name: "Dune suite",
        detail: "Canvas walls, a real bed, and a rug woven two villages away.",
        sleeps: 2,
        price: 189,
      },
      {
        name: "Family tent",
        detail: "Two compartments sharing a stove, with a private washroom behind.",
        sleeps: 4,
        price: 264,
      },
    ],
    gallery: [
      { frame: "01 / THE APPROACH", caption: "The last paved turn, then forty minutes of sand track." },
      { frame: "02 / THE CAMP", caption: "Eight tents, one long table, and a fire that starts at dusk." },
      { frame: "03 / THE NIGHT", caption: "No village light for thirty kilometres in any direction." },
    ],
    cleaningFee: 30,
    maxGuests: 4,
    bestMonths: ["March", "April", "October"],
    policies: [
      "Check-in from 16:00, check-out by 10:00",
      "Transfers leave Merzouga village at 15:00 and 17:00",
      "Children over six are welcome",
      "Closed for the height of summer, July and August",
    ],
    gettingThere:
      "Fly to Errachidia, then two hours by road. The camp collects you at the last paved turn so you never drive the sand yourself.",
    deskNote: "The camp radio is monitored from Marrakech all night; the office calls back within the hour.",
  },
  {
    slug: "reykjavik-borealis",
    scene: "reykjavik",
    place: "Reykjavik",
    country: "Iceland",
    stay: "Hotel Borealis",
    coords: "64.15 N / 21.94 W",
    price: 268,
    rating: 4.7,
    reviews: 302,
    tags: ["Aurora", "Geothermal", "Design"],
    blurb: "Glass angled straight at the aurora, a hot spring waiting below.",
    region: "Capital region, Iceland",
    summary:
      "A glass-walled hotel on the old harbour, angled at the northern sky and heated from below. The plunge pool is geothermal, the bread is baked in it, and the aurora call comes by text.",
    editorNote:
      "The forecast arrives as one line on your phone, no lobby announcement, no group tour. You get up. By the time you are outside, the sky is already doing it.",
    host: {
      name: "Sigrun Jonsdottir",
      note: "Third-generation hotelier who keeps the aurora forecast open on three screens and one old radio.",
    },
    amenities: [
      "Glass aurora lounge",
      "Geothermal plunge pool",
      "Aurora wake-up calls",
      "Harbour-view breakfast",
      "Sauna and steam room",
      "Winter gear to borrow",
    ],
    rooms: [
      {
        name: "Aurora room",
        detail: "One glass wall facing north, blackout curtains you will not use.",
        sleeps: 2,
        price: 268,
      },
      {
        name: "Corner glass suite",
        detail: "Two glazed sides, a reading bench, and a bath you can watch the weather from.",
        sleeps: 3,
        price: 412,
      },
    ],
    gallery: [
      { frame: "01 / THE HARBOUR", caption: "Whaling ships at rest and the mountain across the water." },
      { frame: "02 / THE LOUNGE", caption: "Heated glass, low lamps, and the forecast on a chalk board." },
      { frame: "03 / THE SKY", caption: "Two clear nights in five, and the desk tells you which." },
    ],
    cleaningFee: 45,
    maxGuests: 3,
    bestMonths: ["March", "September", "October"],
    policies: [
      "Check-in from 14:00, check-out by 11:00",
      "Aurora calls run between 21:00 and 02:00, September to April",
      "Children over eight are welcome",
      "Storm nights may close the airport road; the desk rebooks without a fee",
    ],
    gettingThere:
      "Twenty minutes from Keflavik on the airport coach, five minutes on foot from the old harbour. Bring the coat; the walk is worth it.",
    deskNote: "The night desk is staffed in person from 06:00 to 02:00 and by telephone after that.",
  },
  {
    slug: "amalfi-villa-lucia",
    scene: "amalfi",
    place: "Amalfi",
    country: "Italy",
    stay: "Villa Lucia",
    coords: "40.63 N / 14.60 E",
    price: 395,
    rating: 4.9,
    reviews: 276,
    tags: ["Sea view", "Terrace", "Breakfast"],
    blurb: "Lemon terraces stacked above a sea that refuses to be one blue.",
    region: "Costiera Amalfitana, Italy",
    summary:
      "A working lemon farm with rooms above the water, six terraces, and breakfast carried up from the kitchen. The swimming ladder drops straight into the bay at the bottom of the last stair.",
    editorNote:
      "Villa Lucia grows the lemons it puts in your water. The walk down to the sea is 214 steps, and the family will tell you so before you commit to it.",
    host: {
      name: "Lucia Ferraro",
      note: "Runs the terraces with her brother and has refused, twice, to cut a single tree for a car park.",
    },
    amenities: [
      "Sea-view terrace",
      "Breakfast on the terrace",
      "Private swimming ladder",
      "Lemon-grove tour",
      "Boat transfer on request",
      "Air-conditioned rooms",
    ],
    rooms: [
      {
        name: "Terrace double",
        detail: "A door onto the second terrace, a table for two, and the sea below it.",
        sleeps: 2,
        price: 395,
      },
      {
        name: "Lemon suite",
        detail: "Two rooms under the pergola, shaded by the trees that perfume the whole floor.",
        sleeps: 4,
        price: 540,
      },
    ],
    gallery: [
      { frame: "01 / THE STAIRS", caption: "214 steps, a handrail, and someone to carry the bags." },
      { frame: "02 / THE TERRACES", caption: "Six levels of lemon trees held up by dry-stone walls." },
      { frame: "03 / THE WATER", caption: "A ladder into the bay, and a boat that waits if you ask." },
    ],
    cleaningFee: 60,
    maxGuests: 4,
    bestMonths: ["May", "June", "September"],
    policies: [
      "Check-in from 15:00, check-out by 10:30",
      "Breakfast is served 08:00 to 10:30 on the terrace",
      "Children over ten are welcome",
      "The stairs make the house unsuitable for guests with limited mobility",
    ],
    gettingThere:
      "Ferry from Salerno to Amalfi, then the family car up the hill road. Do not attempt the drive yourself in August.",
    deskNote: "Lucia answers the house telephone between 07:00 and 22:00, and the porter never sleeps.",
  },
  {
    slug: "jaipur-rambagh-haveli",
    scene: "jaipur",
    place: "Jaipur",
    country: "India",
    stay: "Rambagh Haveli",
    coords: "26.91 N / 75.79 E",
    price: 224,
    rating: 4.8,
    reviews: 189,
    tags: ["Palace", "Courtyard", "Pool"],
    blurb: "A restored haveli of pink sandstone, courtyards cool as dusk.",
    region: "Rajasthan, northern India",
    summary:
      "A pink-sandstone haveli around two shaded courtyards, restored room by room over nine years. There is a rooftop pool, a kitchen that starts at five, and a cook who will teach you what she is doing.",
    editorNote:
      "The haveli is quiet in a way Indian cities rarely are. Then the call to prayer, then the birds, then chai at the door of your room before you have asked.",
    host: {
      name: "Meera Rathore",
      note: "Brought the family house back herself, one carpenter and one monsoon at a time.",
    },
    amenities: [
      "Two shaded courtyards",
      "Rooftop pool",
      "Morning yoga on the terrace",
      "Cooking class with the kitchen",
      "Airport transfer",
      "Laundry and pressing",
    ],
    rooms: [
      {
        name: "Courtyard room",
        detail: "A carved window onto the first courtyard and a bed wide enough to get lost in.",
        sleeps: 2,
        price: 224,
      },
      {
        name: "Haveli suite",
        detail: "Two rooms, a sitting alcove, and the small balcony over the street.",
        sleeps: 4,
        price: 365,
      },
    ],
    gallery: [
      { frame: "01 / THE COURTYARD", caption: "Pink sandstone, one fountain, and shade until four." },
      { frame: "02 / THE ROOF", caption: "A pool, a line of washing, and the fort on the ridge." },
      { frame: "03 / THE KITCHEN", caption: "Five in the morning: dough, cardamom, and the day's plan." },
    ],
    cleaningFee: 35,
    maxGuests: 4,
    bestMonths: ["March", "October"],
    policies: [
      "Check-in from 13:00, check-out by 11:00",
      "Breakfast and one cooking class are included",
      "Children over six are welcome",
      "The roof closes during the monsoon, June to September",
    ],
    gettingThere:
      "Twenty-five minutes from Jaipur International. The driver meets you inside arrivals with a card, not a shouted name.",
    deskNote: "The desk is staffed in person from 06:00 to 23:00 and answers the telephone after that.",
  },
  {
    slug: "banff-moraine-lodge",
    scene: "banff",
    place: "Banff",
    country: "Canada",
    stay: "Moraine Lodge",
    coords: "51.18 N / 115.57 W",
    price: 342,
    rating: 4.7,
    reviews: 241,
    tags: ["Alpine", "Lake", "Fireplace"],
    blurb: "Timber and glass on a glacier lake, pines right to the waterline.",
    region: "Alberta, Canadian Rockies",
    summary:
      "Timber and glass on the shore of a glacier lake, forty minutes from the nearest lift. Canoes live on the dock, the fireplace runs from October, and the warden-turned-host knows which trails close when.",
    editorNote:
      "The lake is three colours before nine in the morning. The lodge hands you a canoe and a flask and does not ask what you plan to do with either.",
    host: {
      name: "Duncan MacLeod",
      note: "Twenty-two years a park warden, now the man who tells you honestly whether the trail is open.",
    },
    amenities: [
      "Lakefront rooms",
      "Fireplace lounge",
      "Canoes and paddleboards",
      "Breakfast and packed lunches",
      "Cedar sauna",
      "Trail shuttle",
    ],
    rooms: [
      {
        name: "Lake room",
        detail: "Ground floor, a wood stove, and the water three steps past the window.",
        sleeps: 2,
        price: 342,
      },
      {
        name: "Loft suite",
        detail: "A sleeping loft under the gable, a big table, and room for the whole family.",
        sleeps: 5,
        price: 498,
      },
    ],
    gallery: [
      { frame: "01 / THE SHORE", caption: "Cold water, warm timber, and a dock that floats with the melt." },
      { frame: "02 / THE LOUNGE", caption: "One fireplace, twenty-two years of maps on the wall." },
      { frame: "03 / THE TRAIL", caption: "The shuttle runs at seven; the bears keep their own hours." },
    ],
    cleaningFee: 55,
    maxGuests: 5,
    bestMonths: ["May", "June", "September"],
    policies: [
      "Check-in from 16:00, check-out by 10:00",
      "Canoes are included; the shuttle to the trailhead is not",
      "Children over five are welcome",
      "The road closes without notice in heavy snow; we hold your room",
    ],
    gettingThere:
      "Ninety minutes from Calgary on the Trans-Canada, or the lodge shuttle that leaves the airport at 13:00 on Fridays.",
    deskNote: "Duncan answers the lodge telephone himself, 06:00 to 22:00, and knows the road report.",
  },
];

export function getDestination(slug: string) {
  return DESTINATIONS.find((destination) => destination.slug === slug);
}

export function nearbyDestinations(slug: string, limit = 3) {
  const current = getDestination(slug);
  if (!current) return DESTINATIONS.slice(0, limit);
  const others = DESTINATIONS.filter((destination) => destination.slug !== slug);
  const sameCurrencyPrice = others.filter((destination) => Math.abs(destination.price - current.price) <= 120);
  return [...sameCurrencyPrice, ...others].filter(
    (destination, index, list) => list.findIndex((entry) => entry.slug === destination.slug) === index,
  ).slice(0, limit);
}

/* ------------------------------------------------------------------ */
/* Home sections                                                       */
/* ------------------------------------------------------------------ */

export interface RouteCity {
  name: string;
  x: number;
  y: number;
  arc: string;
}

export const HUB = { name: "London", x: 360, y: 150 };

export const ROUTE_CITIES: RouteCity[] = [
  { name: "Reykjavik", x: 330, y: 92, arc: "M360,150 Q322,74 330,92" },
  { name: "Banff", x: 150, y: 132, arc: "M360,150 Q240,86 150,132" },
  { name: "Marrakech", x: 348, y: 252, arc: "M360,150 Q340,208 348,252" },
  { name: "Amalfi", x: 432, y: 182, arc: "M360,150 Q404,148 432,182" },
  { name: "Jaipur", x: 598, y: 216, arc: "M360,150 Q492,118 598,216" },
  { name: "Kyoto", x: 690, y: 178, arc: "M360,150 Q540,92 690,178" },
];

export const WHY = [
  {
    icon: Compass,
    label: "We go first",
    body: "Every stay is booked, slept in, and written up by our own editors before it ever reaches your screen. No stock photos, no surprises at check-in.",
  },
  {
    icon: BadgeCheck,
    label: "One honest price",
    body: "The nightly rate is the rate. Taxes, the cleaning charge, the resort fee that is not really a fee -- all folded in and shown before you commit a cent.",
  },
  {
    icon: Route,
    label: "The whole thread",
    body: "Rooms, trains, the guide who knows the back roads. We book the journey end to end so the day you land is a day you enjoy, not a day you spend fixing.",
  },
];

export const SPOTLIGHT = {
  kicker: "Guided journey",
  title: "The Nakasendo, on foot",
  lede: "Six days along the old post road through the Kiso Valley -- cedar forest, wooden inns, and the slower Japan the bullet trains forgot.",
  price: 2480,
  duration: "6 days",
  group: "Max 8 walkers",
  season: "May to November",
  days: [
    { day: "Day 01", title: "Arrive Magome", body: "Meet at dusk in the stone-paved hill town. A kaiseki dinner at the inn and an early night before the trail begins." },
    { day: "Day 02", title: "Magome to Tsumago", body: "The classic pass through cedar and waterfalls -- eight kilometres on the old cobbled road, ringing the bear bells as you climb." },
    { day: "Day 03", title: "Tsumago to Nojiri", body: "A quieter trail between tea houses and rice terraces, ending at a family-run minshuku with a deep cypress bath." },
    { day: "Day 04", title: "Kiso-Fukushima", body: "The old barrier town and its onsen. An afternoon free to wander the sake cellars and the steep riverside lanes." },
    { day: "Day 05", title: "Narai-juku", body: "The longest of the post towns, a full kilometre of dark timber. Lacquerware workshops and lantern-lit evenings." },
    { day: "Day 06", title: "On to Matsumoto", body: "A local line down to the black crow castle and a farewell lunch of cold soba before the group parts ways." },
  ],
};

export const TESTIMONIALS = [
  {
    quote:
      "I have booked a lot of trips. This is the first time the itinerary read like it was written by a friend who actually lived there -- and every single reservation simply worked.",
    name: "Marisol Vantieghem",
    trip: "Amalfi Coast, in May",
  },
  {
    quote:
      "They put us in inns I could never have found, with hosts who waited up past midnight. The walking notes were precise down to the turn at the broken torii.",
    name: "Theo Okonkwo",
    trip: "Kiso Valley, last autumn",
  },
  {
    quote:
      "An aurora forecast by text at eleven at night, a car already warm outside the door. Wayfare thinks about the parts of a trip you forget until they go wrong.",
    name: "Greta Lindholm",
    trip: "Reykjavik, in winter",
  },
];

export const NEWSLETTER_DONE = "You are on the list. The first dispatch lands in your inbox within the week.";

export const MONTHS = ["Any month", "March", "April", "May", "June", "September", "October"];

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export interface FooterLink {
  label: string;
  href: string;
}

export const FOOTER_COLS: Array<{ title: string; links: FooterLink[] }> = [
  {
    title: "Destinations",
    links: DESTINATIONS.map((destination) => ({
      label: destination.country,
      href: stayHref(destination.slug),
    })),
  },
  {
    title: "Journeys",
    links: ["Walking", "By rail", "Culinary", "Off-season", "Family"].map((label) => ({
      label,
      href: TRAVEL_ROUTES.journeys,
    })),
  },
  {
    title: "Company",
    links: [
      { label: "Our editors", href: `${TRAVEL_ROUTES.about}#editors` },
      { label: "How we book", href: `${TRAVEL_ROUTES.about}#how-we-book` },
      { label: "Careers", href: `${TRAVEL_ROUTES.about}#careers` },
      { label: "Press", href: `${TRAVEL_ROUTES.about}#press` },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help desk", href: `${TRAVEL_ROUTES.about}#desk` },
      { label: "Manage booking", href: `${TRAVEL_ROUTES.about}#manage` },
      { label: "Cancellation", href: `${TRAVEL_ROUTES.about}#cancellation` },
      { label: "Contact", href: `${TRAVEL_ROUTES.about}#contact` },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Search tabs                                                         */
/* ------------------------------------------------------------------ */

export const TAB_CTA: Record<"hotels" | "flights" | "journeys", { label: string; icon: typeof Search; href: string }> = {
  hotels: { label: "Search stays", icon: Search, href: TRAVEL_ROUTES.stays },
  flights: { label: "Find flights", icon: Plane, href: TRAVEL_ROUTES.stays },
  journeys: { label: "Browse journeys", icon: Compass, href: TRAVEL_ROUTES.journeys },
};

export const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6] as const;

/* ------------------------------------------------------------------ */
/* About content                                                       */
/* ------------------------------------------------------------------ */

export const ABOUT_INTRO =
  "Wayfare began as a notebook passed between three editors who kept meeting in the wrong cities. Eleven years later it is a small booking house in London, still run by the people who write it.";

export const ABOUT_STATS = [
  { value: "72", label: "countries mapped" },
  { value: "1,900+", label: "stays slept in" },
  { value: "11", label: "years of field notes" },
];

export const BOOKING_STEPS = [
  {
    step: "01",
    title: "Tell us the shape of the trip",
    body: "Dates, company, how far you are willing to walk, and what you would rather not do again. Two lines is enough to start; a phone call is better.",
  },
  {
    step: "02",
    title: "We hold the rooms",
    body: "Your editor checks availability with the house directly, not through a switchboard, and holds it for 72 hours at the rate we quote.",
  },
  {
    step: "03",
    title: "One confirmation, one price",
    body: "Flights, trains, transfers and stays arrive as a single reference number with the tax already inside the number. No card is charged until you say yes.",
  },
  {
    step: "04",
    title: "The desk stays on",
    body: "From the day you leave to the day you are home, a named person at the desk has your itinerary and a number that a human answers.",
  },
];

export const TRUST_LEDGER = [
  {
    title: "Paid only after we confirm",
    body: "No card is taken at checkout. We charge once the house, the carrier and the transfer have all said yes in writing.",
  },
  {
    title: "The price is the price",
    body: "City tax, cleaning, resort fees and the small airport charge are folded into the figure you are shown. If something new appears, we cover it.",
  },
  {
    title: "Cancellation in plain words",
    body: "Free up to 48 hours before check-in on every stay we sell. Inside 48 hours you pay the first night, never the full booking.",
  },
  {
    title: "Your data stays with the desk",
    body: "Itineraries are kept for seven years for tax reasons and shared with nobody. We do not sell a list, and we do not send a newsletter you did not ask for.",
  },
];

export const EDITORS = [
  {
    name: "Marisol Vantieghem",
    role: "Southern Europe, rail",
    note: "Twelve years in Naples. Writes the timetables by hand before they go on the web.",
  },
  {
    name: "Theo Okonkwo",
    role: "Japan, walking routes",
    note: "Has walked the Nakasendo eleven times, twice in February, once by mistake.",
  },
  {
    name: "Greta Lindholm",
    role: "Iceland, the far north",
    note: "Keeps a weather station on the roof and a standing bet about the aurora.",
  },
];

export const DESK_CARDS = [
  {
    id: "desk",
    title: "Help desk",
    body: "A named editor, a direct number, and a real answer within the hour -- including at three in the morning your time.",
  },
  {
    id: "manage",
    title: "Manage a booking",
    body: "Change dates, add a night, move a train. Sign in with the reference number we emailed and the desk picks it up from there.",
  },
  {
    id: "cancellation",
    title: "Cancellations",
    body: "Free up to 48 hours before check-in. Tell us once, in writing, and we handle the house and the carrier.",
  },
];

export const CONTACT = {
  email: "desk@wayfare.example",
  phone: "+44 20 7946 0812",
  address: "14 Rivington Street, London EC2A 3DU",
  hours: "The desk is staffed 24 hours, every day of the year.",
};

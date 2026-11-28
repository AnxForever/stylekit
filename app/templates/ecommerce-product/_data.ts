import { Leaf, ShieldCheck, Truck } from "lucide-react";
import { Familjen_Grotesk, Space_Mono } from "next/font/google";

export const display = Familjen_Grotesk({ subsets: ["latin"] });
export const mono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"] });

/* ------------------------------------------------------------------ */
/* Palette                                                             */
/* ------------------------------------------------------------------ */

export const SAFFRON = "#E8A317";
export const INK = "#1B1712";
export const SHADOW = "#241f16";

/* ------------------------------------------------------------------ */
/* Routes                                                              */
/* ------------------------------------------------------------------ */

export const ROUTES = {
  home: "/templates/ecommerce-product",
  shop: "/templates/ecommerce-product/shop",
  about: "/templates/ecommerce-product/about",
} as const;

export type PageKey = "home" | "shop" | "product" | "about";

export function productHref(id: string): string {
  return `${ROUTES.shop}/${id}`;
}

/* ------------------------------------------------------------------ */
/* Types + Content                                                     */
/* ------------------------------------------------------------------ */

export type ProductKind =
  | "arcLamp"
  | "tableLamp"
  | "loungeChair"
  | "barStool"
  | "speaker"
  | "turntable"
  | "watch"
  | "carafe";

export type Category = "Lighting" | "Seating" | "Audio" | "Objects";

export interface Finish {
  name: string;
  swatch: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: Category;
  kind: ProductKind;
  price: number;
  material: string;
  rating: number;
  reviews: number;
  color: string;
  badge?: string;
  description: string;
  sizes: string[];
  finishes: Finish[];
}

export const FILTERS: ("All" | Category)[] = ["All", "Lighting", "Seating", "Audio", "Objects"];

export const PRODUCTS: Product[] = [
  {
    id: "halo-arc",
    name: "Halo Arc Lamp",
    sku: "MG-L01",
    category: "Lighting",
    kind: "arcLamp",
    price: 340,
    material: "Powder-coated steel, linen shade",
    rating: 4.8,
    reviews: 214,
    color: "#9B8A52",
    badge: "Signature",
    description:
      "A long powder-coated arm leans over a reading chair without ever asking for table space. The linen shade lifts the light upward and lets it fall back down soft, so the room stays warm at eye level.",
    sizes: ["Short 120 cm", "Long 165 cm"],
    finishes: [
      { name: "Saffron", swatch: "#9B8A52" },
      { name: "Ink", swatch: "#3A342A" },
      { name: "Bone", swatch: "#D4C9AE" },
    ],
  },
  {
    id: "ridge-table",
    name: "Ridge Table Lamp",
    sku: "MG-L04",
    category: "Lighting",
    kind: "tableLamp",
    price: 190,
    material: "Turned ash, cotton shade",
    rating: 4.6,
    reviews: 132,
    color: "#BC7B54",
    description:
      "A turned ash column with a cotton shade narrow enough for a shelf. A steel disc in the base keeps it standing its ground when the room gets busy.",
    sizes: ["Small 38 cm", "Large 46 cm"],
    finishes: [
      { name: "Ash", swatch: "#BC7B54" },
      { name: "Oak", swatch: "#A97F4E" },
      { name: "Pale", swatch: "#D8C4A2" },
    ],
  },
  {
    id: "perch-lounge",
    name: "Perch Lounge Chair",
    sku: "MG-S02",
    category: "Seating",
    kind: "loungeChair",
    price: 890,
    material: "Solid oak, full-grain leather",
    rating: 4.9,
    reviews: 96,
    color: "#B0674A",
    badge: "Best seller",
    description:
      "A low, leaning lounge chair built around a solid oak frame and a single panel of full-grain leather that only softens with the years. Every part is designed to be re-strung and re-oiled — so it ages into the room instead of out of it.",
    sizes: ["Standard", "Wide"],
    finishes: [
      { name: "Cognac", swatch: "#B0674A" },
      { name: "Charcoal", swatch: "#35302A" },
      { name: "Olive", swatch: "#6B6F52" },
    ],
  },
  {
    id: "tuck-stool",
    name: "Tuck Bar Stool",
    sku: "MG-S07",
    category: "Seating",
    kind: "barStool",
    price: 240,
    material: "Solid oak, woven cord seat",
    rating: 4.5,
    reviews: 178,
    color: "#7D8B66",
    description:
      "Four tapered legs and a seat woven from paper cord, tucked into a footprint smaller than most bar stools. The counter height slides under a 90 cm bench without a fight.",
    sizes: ["Counter 65 cm", "Bar 75 cm"],
    finishes: [
      { name: "Natural", swatch: "#7D8B66" },
      { name: "Smoked", swatch: "#4B4636" },
    ],
  },
  {
    id: "monolith-speaker",
    name: "Monolith Bookshelf Speaker",
    sku: "MG-A03",
    category: "Audio",
    kind: "speaker",
    price: 520,
    material: "Walnut cabinet, silk dome",
    rating: 4.7,
    reviews: 88,
    color: "#4C4C55",
    description:
      "A sealed walnut cabinet with a silk-dome tweeter and a paper cone that stays composed in small rooms. Wire it in pairs and it disappears; listen alone and it still holds the middle.",
    sizes: ["Single", "Pair"],
    finishes: [
      { name: "Walnut", swatch: "#4C4C55" },
      { name: "Black", swatch: "#26262B" },
    ],
  },
  {
    id: "revox-turntable",
    name: "Revox Turntable",
    sku: "MG-A08",
    category: "Audio",
    kind: "turntable",
    price: 460,
    material: "Aluminium platter, MDF plinth",
    rating: 4.6,
    reviews: 74,
    color: "#5E7688",
    badge: "New",
    description:
      "A machined aluminium platter on a damped MDF plinth, with a factory-set tonearm you will never have to adjust. The dust cover folds flat so the deck can live on a shelf.",
    sizes: ["Belt drive", "Direct drive"],
    finishes: [
      { name: "Graphite", swatch: "#5E7688" },
      { name: "Bone", swatch: "#CFC7B4" },
    ],
  },
  {
    id: "meridian-watch",
    name: "Meridian Field Watch",
    sku: "MG-O05",
    category: "Objects",
    kind: "watch",
    price: 280,
    material: "Brushed steel, calf leather",
    rating: 4.8,
    reviews: 203,
    color: "#414C3C",
    description:
      "A brushed steel case with a clean dial, a screw-down back, and a calf strap that breaks in within a week. Sized for a field jacket sleeve rather than a dinner jacket.",
    sizes: ["38 mm", "42 mm"],
    finishes: [
      { name: "Field green", swatch: "#414C3C" },
      { name: "Sand", swatch: "#B9A184" },
    ],
  },
  {
    id: "vessel-carafe",
    name: "Vessel Glass Carafe",
    sku: "MG-O11",
    category: "Objects",
    kind: "carafe",
    price: 68,
    material: "Mouth-blown borosilicate",
    rating: 4.4,
    reviews: 156,
    color: "#B98C4A",
    badge: "Last few",
    description:
      "Mouth-blown borosilicate with a narrow neck that pours cleanly and a base wide enough to stand in a full sink. Dishwasher safe, though it looks better hand-washed.",
    sizes: ["0.75 L", "1 L"],
    finishes: [
      { name: "Clear", swatch: "#B98C4A" },
      { name: "Smoke", swatch: "#7C7468" },
    ],
  },
];

export const HERO = PRODUCTS[0];
export const FEATURED = PRODUCTS[2];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export const MATERIALS_MARQUEE = [
  "Solid oak",
  "Mouth-blown glass",
  "Powder-coated steel",
  "Full-grain leather",
  "Turned ash",
  "Brushed steel",
  "Woven cord",
  "Silk-dome drivers",
];

export const FEATURED_SPECS: { label: string; value: string }[] = [
  { label: "Dimensions", value: "72 × 78 × 84 cm" },
  { label: "Seat height", value: "38 cm" },
  { label: "Frame", value: "Solid white oak" },
  { label: "Upholstery", value: "Aniline leather" },
  { label: "Weight", value: "14 kg" },
  { label: "Warranty", value: "10 years" },
];

export const FEATURED_MATERIALS = ["White oak", "Aniline leather", "Brass fixings", "Wool webbing"];

export const STANDARDS: { icon: typeof ShieldCheck; title: string; body: string }[] = [
  {
    icon: ShieldCheck,
    title: "Ten-year warranty",
    body: "Every joint, finish, and driver is covered for a decade. We ship spare parts and repair kits before we ever suggest a replacement.",
  },
  {
    icon: Leaf,
    title: "Honest materials",
    body: "Solid wood, real metal, mouth-blown glass. No veneer, no plastic pretending to be brass. What you see is the whole object.",
  },
  {
    icon: Truck,
    title: "Considered delivery",
    body: "Flat-packed with care, carbon-offset on every route, and complimentary over $150. We collect your old pieces for recycling too.",
  },
];

export const TESTIMONIALS: { quote: string; name: string; role: string }[] = [
  {
    quote:
      "The arc lamp is the first thing guests notice and the last thing they forget. Six months in, it still feels like a small daily luxury.",
    name: "Nora Whitfield",
    role: "Interior stylist, London",
  },
  {
    quote:
      "I have bought a lot of so-called design furniture that fell apart in a year. The Perch chair is the one my back and my landlord both approve of.",
    name: "Daniel Osei",
    role: "Architect, Accra",
  },
  {
    quote:
      "Ordered the carafe on a whim and ended up furnishing half my kitchen. This catalog is dangerous in the most well-made way.",
    name: "Maya Lindqvist",
    role: "Home cook, Malmö",
  },
];

export const FOOTER_COLS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "Lighting", href: ROUTES.shop },
      { label: "Seating", href: ROUTES.shop },
      { label: "Audio", href: ROUTES.shop },
      { label: "Objects", href: ROUTES.shop },
      { label: "Gift cards", href: ROUTES.shop },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "Our story", href: ROUTES.about },
      { label: "Materials", href: ROUTES.about },
      { label: "Makers", href: ROUTES.about },
      { label: "Journal", href: ROUTES.about },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Shipping", href: ROUTES.about },
      { label: "Returns", href: ROUTES.about },
      { label: "Care guide", href: ROUTES.about },
      { label: "Contact", href: ROUTES.about },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: ROUTES.about },
      { label: "Terms", href: ROUTES.about },
      { label: "Warranty", href: ROUTES.about },
    ],
  },
];

export const FOOTER_SOCIALS: { label: string; href: string }[] = [
  { label: "INSTAGRAM", href: ROUTES.about },
  { label: "PINTEREST", href: ROUTES.about },
  { label: "JOURNAL", href: ROUTES.about },
];

export const NAV_LINKS: { key: PageKey; label: string; href: string }[] = [
  { key: "shop", label: "Catalog", href: ROUTES.shop },
  { key: "shop", label: "Lighting", href: ROUTES.shop },
  { key: "shop", label: "Seating", href: ROUTES.shop },
  { key: "about", label: "Standards", href: ROUTES.about },
];

export const PURCHASE_NOTES = [
  "MADE TO ORDER · SHIPS IN 3–4 WEEKS",
  "FREE WHITE-GLOVE DELIVERY OVER $150",
  "60-DAY RETURNS · 10-YEAR WARRANTY",
];

/* ------------------------------------------------------------------ */
/* About page content                                                  */
/* ------------------------------------------------------------------ */

export const STUDIO_FACTS: { label: string; value: string }[] = [
  { label: "Founded", value: "2016" },
  { label: "Studio", value: "Copenhagen" },
  { label: "Objects", value: "Eight" },
  { label: "Warranty", value: "10 years" },
];

export const STUDIO_STORY: string[] = [
  "Mono Goods started in a Copenhagen workshop with one arc lamp and a stubborn idea: a catalog should be short enough that you can remember everything in it.",
  "We design lighting, seating, and tabletop pieces from solid wood, real metal, and mouth-blown glass. Nothing is veneered, nothing pretends to be something it is not, and every object is built so a single part can be replaced instead of the whole thing.",
  "We would rather make fewer things properly. That means a piece only joins the catalog once it has lived in a room for a season, and it leaves only when the materials stop being honest.",
];

export const SHIPPING_ROWS: { title: string; body: string }[] = [
  {
    title: "Complimentary over $150",
    body: "Orders above $150 ship free, carbon-offset on every route. Below that, we charge the real cost and nothing more.",
  },
  {
    title: "Made to order",
    body: "Seating and large lighting are built after you order. Expect three to four weeks before dispatch, with tracking from the workshop door.",
  },
  {
    title: "White-glove delivery",
    body: "Oversized pieces arrive by appointment. We carry them in, place them where you want them, and take the packaging away.",
  },
];

export const RETURNS_ROWS: { title: string; body: string }[] = [
  {
    title: "60 days to decide",
    body: "Live with the object for two months. If it does not earn its place, we collect it and refund you in full.",
  },
  {
    title: "Repair before replace",
    body: "Spare parts, re-oiling kits, and re-webbing instructions are free for ten years. Most repairs take one visit.",
  },
  {
    title: "Returns that stay in use",
    body: "Returned pieces are refurbished and sold through the studio archive, or stripped for parts. Nothing goes to landfill.",
  },
];

export function money(value: number): string {
  return "$" + value.toLocaleString("en-US");
}

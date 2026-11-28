export const TEMPLATE_BASE = "/templates/portfolio-gallery";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

export type Category = "Design" | "Development" | "Branding" | "Motion";
export type FilterCategory = "All" | Category;
export type ViewMode = "grid" | "list";
export type PortfolioPageKey = "home" | "work" | "about";
export type NavItemKey = PortfolioPageKey | "contact";

export interface Project {
  slug: string;
  id: string;
  title: string;
  category: Category;
  year: string;
  tags: string[];
  description: string;
  techStack: string[];
  color: string;
  role: string;
  client: string;
}

export interface NavItem {
  key: NavItemKey;
  label: string;
  href: string;
}

export interface StudioFact {
  label: string;
  value: string;
}

export interface Service {
  title: string;
  description: string;
  deliverables: string[];
}

export interface Client {
  name: string;
  sector: string;
  projectSlug: string;
}

export interface ElsewhereChannel {
  id: string;
  label: string;
  handle: string;
  note: string;
}

export interface ProjectNeighbours {
  previousProject?: Project;
  nextProject?: Project;
}

// ─────────────────────────────────────────────
// Site
// ─────────────────────────────────────────────

export const SITE = {
  name: "STUDIO",
  accent: ".",
  eyebrow: "Portfolio — Creative Direction",
  description:
    "A curated body of work spanning brand identity, digital product design, full-stack engineering, and motion direction.",
  availability: "Available for work",
  email: "hello@studio.example",
  copyright: "Copyright 2026.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { key: "work", label: "Work", href: `${TEMPLATE_BASE}/work` },
  { key: "about", label: "About", href: `${TEMPLATE_BASE}/about` },
  { key: "contact", label: "Contact", href: `${TEMPLATE_BASE}/about#contact` },
];

// ─────────────────────────────────────────────
// Projects
// ─────────────────────────────────────────────

export const PROJECTS: Project[] = [
  {
    slug: "luminary-brand-system",
    id: "01",
    title: "Luminary Brand System",
    category: "Branding",
    year: "2026",
    tags: ["Identity", "Visual System"],
    description:
      "A comprehensive brand overhaul for a luxury wellness startup entering international markets. The system spans logo, typography, color palette, and an extensive 80-page brand guidelines document. Every touchpoint was designed to communicate calm authority and premium positioning.",
    techStack: ["Figma", "Illustrator", "After Effects"],
    color: "bg-gradient-to-br from-violet-500 to-indigo-700",
    role: "Lead Designer",
    client: "Luminary Wellness",
  },
  {
    slug: "apex-finance-dashboard",
    id: "02",
    title: "Apex Finance Dashboard",
    category: "Development",
    year: "2026",
    tags: ["SaaS", "Data Viz"],
    description:
      "A full-stack financial analytics platform built for institutional investors managing multi-asset portfolios. Real-time market data, interactive charting, and a powerful filtering engine allow analysts to surface insights in seconds. Handles over 2M rows of time-series data with sub-200ms query performance.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Recharts"],
    color: "bg-gradient-to-br from-sky-500 to-cyan-600",
    role: "Full Stack Dev",
    client: "Apex Capital Partners",
  },
  {
    slug: "neon-pulse-campaign",
    id: "03",
    title: "Neon Pulse Campaign",
    category: "Motion",
    year: "2025",
    tags: ["3D", "Motion Graphics"],
    description:
      "A kinetic brand campaign for a consumer electronics launch featuring 60-second hero films, social cut-downs, and animated display ads. The visual language leans into high-contrast neon against deep black, creating an unmistakably electric aesthetic. Delivered across 12 formats for global rollout.",
    techStack: ["Cinema 4D", "After Effects", "DaVinci Resolve"],
    color: "bg-gradient-to-br from-pink-500 to-rose-600",
    role: "Motion Director",
    client: "Neon Electronics",
  },
  {
    slug: "verdant-ecommerce",
    id: "04",
    title: "Verdant E-Commerce",
    category: "Development",
    year: "2025",
    tags: ["E-Commerce", "Headless"],
    description:
      "A headless commerce experience for an organic food brand, built on a custom storefront with edge-deployed product pages. The cart, checkout, and loyalty flows were rebuilt from scratch to reduce friction and improve conversion. Average page load time dropped from 4.2s to 0.9s after launch.",
    techStack: ["Next.js", "Shopify Storefront API", "Tailwind CSS", "Stripe"],
    color: "bg-gradient-to-br from-emerald-500 to-teal-600",
    role: "Lead Engineer",
    client: "Verdant Foods Co.",
  },
  {
    slug: "solstice-editorial-design",
    id: "05",
    title: "Solstice Editorial Design",
    category: "Design",
    year: "2025",
    tags: ["Print", "Editorial"],
    description:
      "A limited-edition annual report and companion digital experience for a global sustainability foundation. The print edition runs 128 pages with bespoke illustration and data visualization. The digital counterpart extends the narrative with interactive timelines and embedded video essays.",
    techStack: ["InDesign", "Figma", "Webflow"],
    color: "bg-gradient-to-br from-amber-500 to-orange-600",
    role: "Art Director",
    client: "Solstice Foundation",
  },
  {
    slug: "phantom-os-concept",
    id: "06",
    title: "Phantom OS Concept",
    category: "Design",
    year: "2025",
    tags: ["UX", "Speculative Design"],
    description:
      "A speculative operating system UI concept exploring spatial computing paradigms for augmented reality headsets. The project maps out 40+ screen flows, gesture vocabularies, and context-aware layout states. Published as an open case study, it has been featured in three design publications.",
    techStack: ["Figma", "ProtoPie", "Spline"],
    color: "bg-gradient-to-br from-slate-500 to-gray-700",
    role: "UX Researcher & Designer",
    client: "Self-Initiated",
  },
  {
    slug: "drift-agency-identity",
    id: "07",
    title: "Drift Agency Identity",
    category: "Branding",
    year: "2024",
    tags: ["Wordmark", "Motion Brand"],
    description:
      "A full identity system for an independent creative agency with studios in Berlin and Seoul. The core mark is an animated wordmark that morphs between language scripts, representing the agency's cross-cultural DNA. Delivered as a Lottie animation library alongside static brand assets.",
    techStack: ["Illustrator", "After Effects", "Bodymovin"],
    color: "bg-gradient-to-br from-fuchsia-500 to-purple-700",
    role: "Brand Strategist & Designer",
    client: "Drift Creative Agency",
  },
  {
    slug: "obsidian-dev-platform",
    id: "08",
    title: "Obsidian Dev Platform",
    category: "Development",
    year: "2024",
    tags: ["Internal Tools", "Platform"],
    description:
      "An internal developer portal and API management platform for a fintech infrastructure company serving 300+ engineering teams. Includes API key management, usage analytics, sandboxed testing environments, and a component-driven documentation system. Reduced developer onboarding time by 65%.",
    techStack: ["React", "Node.js", "OpenAPI", "Redis"],
    color: "bg-gradient-to-br from-zinc-600 to-neutral-800",
    role: "Frontend Lead",
    client: "Obsidian Fintech",
  },
  {
    slug: "aurelius-type-specimen",
    id: "09",
    title: "Aurelius Type Specimen",
    category: "Design",
    year: "2024",
    tags: ["Typography", "Micro-site"],
    description:
      "An interactive type specimen microsite for a new variable font release from an independent foundry. The site demonstrates the font's full axis range through live sliders, editorial layouts, and a custom text sandbox. Designed to feel like a magazine shoot — not a spec sheet.",
    techStack: ["Next.js", "Framer Motion", "CSS Variable Fonts"],
    color: "bg-gradient-to-br from-yellow-500 to-amber-600",
    role: "Design & Dev",
    client: "Aurelius Type Foundry",
  },
  {
    slug: "vortex-product-launch-film",
    id: "10",
    title: "Vortex Product Launch Film",
    category: "Motion",
    year: "2024",
    tags: ["CGI", "Brand Film"],
    description:
      "A 90-second CGI product launch film for a next-generation smartwatch. Hyper-realistic material simulation, dramatic camera choreography, and a custom sound design were created to match the brand's premium positioning. The film premiered at a global press event and streamed to 4M viewers.",
    techStack: ["Blender", "Houdini", "After Effects", "Pro Tools"],
    color: "bg-gradient-to-br from-blue-600 to-violet-700",
    role: "Creative Director",
    client: "Vortex Technology",
  },
  {
    slug: "meridian-restaurant-brand",
    id: "11",
    title: "Meridian Restaurant Brand",
    category: "Branding",
    year: "2023",
    tags: ["F&B", "Packaging"],
    description:
      "Brand identity, signage system, and packaging design for a high-end tasting-menu restaurant in Manhattan. The visual language draws from modernist grid theory and mid-century Scandinavian design, rendered in a palette of deep forest green and warm off-white. Menus, packaging, and environmental graphics all designed.",
    techStack: ["Figma", "Illustrator", "Photoshop"],
    role: "Lead Designer",
    color: "bg-gradient-to-br from-green-700 to-emerald-900",
    client: "Meridian Restaurant Group",
  },
  {
    slug: "cascade-motion-reel",
    id: "12",
    title: "Cascade Motion Reel",
    category: "Motion",
    year: "2023",
    tags: ["Showreel", "Experimental"],
    description:
      "An experimental motion reel exploring the intersection of generative code, physical simulation, and hand-drawn frame animation. Each sequence uses a different production methodology to push the limits of the medium. The reel has been screened at Motionographer's MoGraph Mondays and Eyeo Festival.",
    techStack: ["TouchDesigner", "p5.js", "After Effects", "Procreate"],
    color: "bg-gradient-to-br from-red-500 to-orange-600",
    role: "Motion Artist",
    client: "Self-Initiated",
  },
];

export const FILTER_CATEGORIES: FilterCategory[] = [
  "All",
  "Design",
  "Development",
  "Branding",
  "Motion",
];

export const CATEGORY_COLORS: Record<Category, string> = {
  Design: "bg-violet-500/20 text-violet-300 border border-violet-500/30",
  Development: "bg-sky-500/20 text-sky-300 border border-sky-500/30",
  Branding: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
  Motion: "bg-rose-500/20 text-rose-300 border border-rose-500/30",
};

// ─────────────────────────────────────────────
// About
// ─────────────────────────────────────────────

export const STUDIO_INTRO =
  "An independent design and development studio for brands and products that would rather be understood than merely seen.";

export const STUDIO_BIO: string[] = [
  "STUDIO. is an independent design and development practice working with founders, cultural institutions, and product teams that care about how things feel.",
  "The work moves between brand systems, digital products, and motion — not out of restlessness, but because a launch rarely needs only one of them. A wordmark, a dashboard, and a launch film can come out of the same conversation.",
  "Every engagement starts with a short discovery sprint and ends with a system someone else can run. No layers, no hand-off theatre: the people who design the work are the people who ship it.",
];

export const STUDIO_FACTS: StudioFact[] = [
  { label: "Based in", value: "Berlin / Seoul" },
  { label: "Founded", value: "2016" },
  { label: "Team", value: "Two partners and a trusted network" },
  { label: "Availability", value: "Selected projects from Q1 2026" },
];

export const SERVICES: Service[] = [
  {
    title: "Brand Identity",
    description:
      "Positioning, naming, and the visual system that keeps a brand intact after launch day. Strategy and craft are handled in the same room.",
    deliverables: ["Positioning", "Wordmark", "Guidelines"],
  },
  {
    title: "Digital Product Design",
    description:
      "Interfaces for products people use every day: research, flows, design systems, and the prototypes that settle arguments early.",
    deliverables: ["UX research", "UI design", "Design system"],
  },
  {
    title: "Full-Stack Development",
    description:
      "Implementation by the people who designed it. Fast, accessible front ends backed by straightforward infrastructure.",
    deliverables: ["Next.js", "TypeScript", "CMS integration"],
  },
  {
    title: "Motion Direction",
    description:
      "Launch films, product animation, and the small transitions that make a product feel considered rather than assembled.",
    deliverables: ["Brand film", "3D", "UI motion"],
  },
];

export const CLIENTS: Client[] = [
  { name: "Luminary Wellness", sector: "Wellness", projectSlug: "luminary-brand-system" },
  { name: "Apex Capital Partners", sector: "Finance", projectSlug: "apex-finance-dashboard" },
  { name: "Neon Electronics", sector: "Consumer tech", projectSlug: "neon-pulse-campaign" },
  { name: "Verdant Foods Co.", sector: "Food & drink", projectSlug: "verdant-ecommerce" },
  { name: "Solstice Foundation", sector: "Culture", projectSlug: "solstice-editorial-design" },
  { name: "Drift Creative Agency", sector: "Creative services", projectSlug: "drift-agency-identity" },
  { name: "Obsidian Fintech", sector: "Developer tools", projectSlug: "obsidian-dev-platform" },
  { name: "Aurelius Type Foundry", sector: "Typography", projectSlug: "aurelius-type-specimen" },
  { name: "Vortex Technology", sector: "Hardware", projectSlug: "vortex-product-launch-film" },
  { name: "Meridian Restaurant Group", sector: "Hospitality", projectSlug: "meridian-restaurant-brand" },
];

export const ELSEWHERE: ElsewhereChannel[] = [
  {
    id: "dribbble",
    label: "Dribbble",
    handle: "@studio.design",
    note: "Process shots and half-finished explorations.",
  },
  {
    id: "behance",
    label: "Behance",
    handle: "/studiostudio",
    note: "Long-form case studies, updated quarterly.",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@studio.studio",
    note: "Studio notes, type finds, and launch days.",
  },
];

export const CONTACT = {
  eyebrow: "Start a project",
  title: "Tell us what you are building.",
  description:
    "A short note about the project, the timeline, and who else is in the room is enough to start. We answer every serious enquiry, even when the timing is wrong.",
  responseTime: "Replies within two business days.",
} as const;

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

export function getProjectHref(slug: string): string {
  return `${TEMPLATE_BASE}/work/${slug}`;
}

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): ProjectNeighbours {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  if (index === -1) return {};
  return {
    previousProject: index > 0 ? PROJECTS[index - 1] : undefined,
    nextProject: index < PROJECTS.length - 1 ? PROJECTS[index + 1] : undefined,
  };
}

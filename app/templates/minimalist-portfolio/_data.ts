// Shared content for the Minimalist Portfolio template.
// Every route reads from this file, so copy edits happen in one place.

export const PORTFOLIO_SITE = {
  name: "Mira Chen",
  monogram: "MC",
  role: "Digital Designer",
  email: "mira@miachen.design",
  phone: "+1 (415) 555-0197",
  phoneHref: "tel:+14155550197",
  location: "San Francisco / Remote",
  responseTime: "Within 24 hours",
  availability: "Available for new projects — Q2 2026",
  footerNote: "MIRA CHEN, 2026 — UI/UX Designer & Front-end Developer",
  homeHref: "/templates/minimalist-portfolio",
  socials: [
    { label: "Twitter", handle: "@miachen" },
    { label: "Dribbble", handle: "dribbble.com/mirachen" },
    { label: "LinkedIn", handle: "linkedin.com/in/mirachen" },
  ],
} as const;

export const WORK_HREF = `${PORTFOLIO_SITE.homeHref}/work`;
export const ABOUT_HREF = `${PORTFOLIO_SITE.homeHref}/about`;
export const CONTACT_HREF = `${PORTFOLIO_SITE.homeHref}#contact`;

export function projectHref(slug: string) {
  return `${WORK_HREF}/${slug}`;
}

export type ProjectCategory =
  | "Brand Identity"
  | "Web Design"
  | "UI/UX Design"
  | "Typography"
  | "Motion Design";

export interface ProjectOutcome {
  value: string;
  label: string;
}

export interface ProjectSection {
  heading: string;
  body: string;
}

export interface PortfolioProject {
  slug: string;
  id: string;
  num: string;
  title: string;
  category: ProjectCategory;
  year: string;
  color: string;
  description: string;
  techStack: string[];
  tags: string[];
  client: string;
  role: string;
  timeline: string;
  outcomes: ProjectOutcome[];
  sections: ProjectSection[];
  deliverables: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "voya-brand-identity",
    id: "p01",
    num: "01",
    title: "Voya Brand Identity",
    category: "Brand Identity",
    year: "2025",
    color: "bg-[#ff3366]",
    description:
      "A full visual identity system for Voya, a sustainable travel startup redefining how people explore the world. The brand needed to feel adventurous yet responsible, bold yet approachable. I developed a modular logo system, a warm-earthy color palette, and a complete print and digital style guide spanning over 80 touchpoints.",
    techStack: ["Figma", "Illustrator", "After Effects", "Notion"],
    tags: ["Branding", "Identity", "Sustainability"],
    client: "Voya",
    role: "Identity design, art direction, style guide",
    timeline: "12 weeks, 2025",
    outcomes: [
      { value: "80+", label: "Touchpoints documented" },
      { value: "3", label: "Logo lockups for travel contexts" },
      { value: "1", label: "Modular system the team can extend" },
    ],
    sections: [
      {
        heading: "The brief",
        body: "Voya wanted to look like a travel company without borrowing the visual language of one. The brand had to carry sustainability without turning every asset into a badge of virtue, and it had to work on a boarding pass as well as it worked on a billboard.",
      },
      {
        heading: "The work",
        body: "I built a modular logo system around a single curved route mark that can be cropped, rotated, and reused as a container for photography. The palette moves from warm sand to deep forest, with one signal red reserved for moments that ask the viewer to act.",
      },
      {
        heading: "The handover",
        body: "The guide documents typography, motion, photographic direction, and over 80 touchpoints, from app onboarding to luggage tags. Everything is written as rules the in-house team can extend instead of a finished deck they have to protect.",
      },
    ],
    deliverables: [
      "Modular logo system",
      "Colour and type specifications",
      "Photography direction",
      "Eighty-page brand book",
    ],
  },
  {
    slug: "luma-ecommerce-redesign",
    id: "p02",
    num: "02",
    title: "Luma E-Commerce Redesign",
    category: "Web Design",
    year: "2025",
    color: "bg-[#00d4aa]",
    description:
      "End-to-end redesign of Luma's e-commerce platform, a luxury home-goods retailer with over 200k monthly visitors. The goal was to reduce cart abandonment by 30% and improve product discoverability. Through extensive user research, journey mapping, and iterative prototyping I delivered a new information architecture and a React-based component library.",
    techStack: ["Figma", "React", "Next.js", "Tailwind CSS", "Framer Motion"],
    tags: ["E-Commerce", "Conversion", "React"],
    client: "Luma",
    role: "Product design lead, research, design system",
    timeline: "16 weeks, 2025",
    outcomes: [
      { value: "30%", label: "Reduction in cart abandonment" },
      { value: "41%", label: "Less time to reach a first product" },
      { value: "120+", label: "Components in the React library" },
    ],
    sections: [
      {
        heading: "The brief",
        body: "Luma sold considered objects through a catalogue that behaved like a spreadsheet. Shoppers could find a candle only if they already knew its name, and the checkout asked for an account before it asked what they wanted.",
      },
      {
        heading: "The work",
        body: "I mapped twelve real shopping journeys, then rebuilt the catalogue around material, room, and collection instead of SKU numbers. Product pages got a consistent visual rhythm, and the cart became a two-step review rather than a second registration form.",
      },
      {
        heading: "The result",
        body: "The component library shipped as the production front end, so design decisions survived implementation. Cart abandonment dropped by the target 30% in the first measured quarter, and the merchandising team now publishes collections without a developer.",
      },
    ],
    deliverables: [
      "Journey maps and research synthesis",
      "New information architecture",
      "React component library",
      "Prototype test reports",
    ],
  },
  {
    slug: "finch-mobile-banking",
    id: "p03",
    num: "03",
    title: "Finch Mobile Banking",
    category: "UI/UX Design",
    year: "2024",
    color: "bg-[#ffcc00]",
    description:
      "Product design for Finch, a neobank targeting Gen-Z first-time savers. I conducted 18 user interviews, built 3 research-backed personas, and designed a complete mobile app across iOS and Android guidelines. The resulting design cut onboarding time from 9 minutes to under 3 minutes in usability testing, and achieved a SUS score of 87.",
    techStack: ["Figma", "Maze", "Lottie", "Principle"],
    tags: ["Fintech", "Mobile", "UX Research"],
    client: "Finch",
    role: "Product design, UX research, prototyping",
    timeline: "20 weeks, 2024",
    outcomes: [
      { value: "87", label: "System Usability Scale score" },
      { value: "3 min", label: "Onboarding, down from 9" },
      { value: "18", label: "User interviews" },
    ],
    sections: [
      {
        heading: "The brief",
        body: "Finch was asking first-time savers to trust an app they had never used with money they had just earned. The product needed to feel calm and specific, and onboarding had to stop reading like a compliance checklist.",
      },
      {
        heading: "The work",
        body: "Eighteen interviews turned into three working personas and a single rule: show one number at a time. I designed the onboarding as a short conversation about goals, then let the home screen grow with the account instead of presenting every feature on day one.",
      },
      {
        heading: "The result",
        body: "In moderated testing, the new flow moved people from install to funded account in under three minutes. The savings goals pattern, which began as a prototype, became the product's most used screen within two releases.",
      },
    ],
    deliverables: [
      "Research synthesis and personas",
      "iOS and Android screen library",
      "Onboarding flow",
      "Usability test report",
    ],
  },
  {
    slug: "pulse-data-dashboard",
    id: "p04",
    num: "04",
    title: "Pulse Data Dashboard",
    category: "UI/UX Design",
    year: "2024",
    color: "bg-black",
    description:
      "A real-time analytics dashboard for Pulse, a SaaS company serving enterprise marketing teams. The challenge was presenting over 40 KPI metrics without overwhelming operators who check the board every 30 seconds. I designed a dark-mode-first layout with progressive disclosure, customizable widget grids, and data-ink ratio principles drawn from Tufte's work.",
    techStack: ["Figma", "React", "Recharts", "TypeScript"],
    tags: ["Data Viz", "Dashboard", "SaaS"],
    client: "Pulse",
    role: "Product design, data visualisation",
    timeline: "10 weeks, 2024",
    outcomes: [
      { value: "40+", label: "KPI metrics on one board" },
      { value: "30s", label: "Glance cycle the layout supports" },
      { value: "9", label: "Widget types shipped" },
    ],
    sections: [
      {
        heading: "The brief",
        body: "Operators opened Pulse dozens of times a day for a few seconds at a time. Forty metrics were competing for those seconds, and every one of them was drawn with the same weight.",
      },
      {
        heading: "The work",
        body: "I designed a dark-mode-first board with three levels of disclosure: a status line, a widget grid, and a detail drawer. Colour is reserved for change, never for decoration, and every chart was rebuilt on a shared scale so two widgets can be read against each other.",
      },
      {
        heading: "The result",
        body: "The widget grid let each team arrange the board around its own definitions of a good day. Chart specifications were documented alongside the tokens, which kept the React implementation faithful to the design for the first time.",
      },
    ],
    deliverables: [
      "Dashboard layout system",
      "Widget library",
      "Dark-mode palette",
      "Chart specifications",
    ],
  },
  {
    slug: "neue-type-specimen",
    id: "p05",
    num: "05",
    title: "Neue Type Specimen",
    category: "Typography",
    year: "2024",
    color: "bg-[#6366f1]",
    description:
      "A typographic microsite showcasing Neue Display, an open-source variable font I co-developed with a type foundry in Berlin. The site doubles as an interactive specimen allowing users to manipulate weight, width, and optical size axes in real time. Built entirely with vanilla CSS variable fonts and a minimal JavaScript layer.",
    techStack: ["HTML", "CSS Variable Fonts", "Vanilla JS", "GSAP"],
    tags: ["Typography", "Variable Fonts", "Open Source"],
    client: "Neue Type Foundry",
    role: "Type design, web design, front-end",
    timeline: "14 weeks, 2024",
    outcomes: [
      { value: "3", label: "Variable axes exposed to the reader" },
      { value: "360", label: "Weight instances tested" },
      { value: "0", label: "Frameworks in the build" },
    ],
    sections: [
      {
        heading: "The brief",
        body: "A specimen has to demonstrate a typeface rather than describe it. Neue Display has three axes, and the brief asked for a page where a reader could feel the difference between them within a few seconds.",
      },
      {
        heading: "The work",
        body: "The site treats the axes as three sliders that rewrite a single live paragraph. Nothing is loaded on demand, so the letterforms change as the reader drags, and the default setting is always a readable sentence rather than a display alphabet.",
      },
      {
        heading: "The result",
        body: "The specimen shipped with the font release and became the documentation for the family: every weight in the download is reachable from the page. It stays under 60 KB of JavaScript because scroll choreography is the only thing scripted.",
      },
    ],
    deliverables: [
      "Interactive specimen",
      "Axis playground",
      "CSS usage documentation",
      "Release page copy",
    ],
  },
  {
    slug: "orbit-design-system",
    id: "p06",
    num: "06",
    title: "Orbit Design System",
    category: "UI/UX Design",
    year: "2023",
    color: "bg-[#ff3366]",
    description:
      "Led the creation of Orbit, a multi-brand design system adopted across 4 product teams at a Series-B startup. I defined the token architecture, component API contracts, and documentation standards. The system ships as an npm package with Storybook documentation and achieves WCAG 2.1 AA compliance across all 120+ components.",
    techStack: ["Figma", "Storybook", "React", "Styled Components", "Chromatic"],
    tags: ["Design System", "Accessibility", "Component Library"],
    client: "Orbit, four product teams",
    role: "Design systems lead",
    timeline: "9 months, 2023",
    outcomes: [
      { value: "4", label: "Product teams on one system" },
      { value: "120+", label: "Components at AA contrast" },
      { value: "1", label: "npm package for every brand" },
    ],
    sections: [
      {
        heading: "The brief",
        body: "Four teams had built four versions of the same button, and each brand wanted its own look without its own components. The system had to be one codebase with themable tokens and no forks.",
      },
      {
        heading: "The work",
        body: "I defined a three-tier token architecture, wrote component API contracts before any UI was drawn, and documented every state in Storybook. Component reviews used a shared checklist covering keyboard access, contrast, and focus order.",
      },
      {
        heading: "The result",
        body: "Orbit is now the only component source for all four brands. The accessible states are the default, not an appendix, and Chromatic catches visual regressions before a release reaches a product team.",
      },
    ],
    deliverables: [
      "Token architecture",
      "Component API contracts",
      "Storybook documentation",
      "Accessibility audit",
    ],
  },
  {
    slug: "solstice-motion-branding",
    id: "p07",
    num: "07",
    title: "Solstice Motion Branding",
    category: "Motion Design",
    year: "2023",
    color: "bg-[#00d4aa]",
    description:
      "Motion identity package for Solstice, an independent music label releasing experimental electronic albums. The brief called for kinetic logos, animated album art, and a set of social media motion templates. Each animation is driven by audio-reactive rigs built in After Effects with the MIDI-to-keyframe workflow I documented and published openly.",
    techStack: ["After Effects", "Cinema 4D", "Audition", "Illustrator"],
    tags: ["Motion", "Music", "Audio-Reactive"],
    client: "Solstice Records",
    role: "Motion design, art direction",
    timeline: "8 weeks, 2023",
    outcomes: [
      { value: "12", label: "Animated album covers" },
      { value: "6", label: "Kinetic logo variants" },
      { value: "1", label: "Published audio-reactive workflow" },
    ],
    sections: [
      {
        heading: "The brief",
        body: "A label built on experimental electronic music needed an identity that moves, but a motion system that only works for one artist is a trailer, not a brand. The package had to scale to releases nobody had recorded yet.",
      },
      {
        heading: "The work",
        body: "The core mark reacts to audio through a MIDI-to-keyframe rig, so every cover inherits the tempo of its own track. I set limits on amplitude and rotation so the system stays recognisable no matter how loud the source is.",
      },
      {
        heading: "The result",
        body: "Twelve covers, six logo variants, and a set of social templates came out of one rig. The workflow notes are published openly, and the label now animates new releases without a studio booking.",
      },
    ],
    deliverables: [
      "Kinetic logo kit",
      "Animated album art system",
      "Social motion templates",
      "MIDI workflow notes",
    ],
  },
  {
    slug: "zero-state-developer-portfolio",
    id: "p08",
    num: "08",
    title: "Zero-State Developer Portfolio",
    category: "Web Design",
    year: "2023",
    color: "bg-[#ffcc00]",
    description:
      "A self-initiated open-source portfolio template for developers who hate designing. The project explores how typographic hierarchy and whitespace alone can communicate craft and taste without illustration or photography. Released under MIT license, it has been forked over 2,000 times on GitHub and featured in CSS-Tricks and Smashing Magazine.",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
    tags: ["Open Source", "Template", "Typography"],
    client: "Open source",
    role: "Design and development",
    timeline: "6 weeks, 2023",
    outcomes: [
      { value: "2,000+", label: "Forks on GitHub" },
      { value: "2", label: "Press features" },
      { value: "1", label: "MIT-licensed repository" },
    ],
    sections: [
      {
        heading: "The brief",
        body: "Most portfolio templates solve the design problem by adding more design. This one starts from zero: a name, a list of projects, and enough typographic hierarchy to make both feel deliberate.",
      },
      {
        heading: "The work",
        body: "The layout runs on a single scale of type sizes and two rules of spacing. There is no hero image and no illustration set, so the content has to carry the page, and the template documents how to edit that content in one file.",
      },
      {
        heading: "The result",
        body: "The repository passed 2,000 forks within a year and was written up by CSS-Tricks and Smashing Magazine. The most common piece of feedback is also the point: it looks finished before you have added anything.",
      },
    ],
    deliverables: [
      "Next.js template",
      "Tailwind theme",
      "Content documentation",
      "MIT license",
    ],
  },
];

export function getPortfolioProject(slug: string) {
  return PORTFOLIO_PROJECTS.find((project) => project.slug === slug);
}

export const PORTFOLIO_SKILLS = [
  "UI Design",
  "UX Research",
  "Prototyping",
  "Design Systems",
  "Typography",
  "Motion Design",
  "Front-end Dev",
  "Figma",
  "React",
  "Next.js",
  "Accessibility",
  "Brand Identity",
];

export interface PortfolioStat {
  value: string;
  label: string;
}

export const PORTFOLIO_STATS: PortfolioStat[] = [
  { value: "10+", label: "Years experience" },
  { value: "80+", label: "Projects shipped" },
  { value: "30+", label: "Clients served" },
];

export const ABOUT_BIO = [
  "I've spent the past 10 years at the intersection of design and technology, helping startups and established brands bring their most ambitious ideas to life. My work spans product design, visual identity, and front-end engineering — I believe the best designers can build what they design.",
  "My design philosophy is rooted in restraint. Every element on screen should earn its place. I draw inspiration from Swiss International Style, Bauhaus principles, and the quiet confidence of well-made physical objects. If something feels unnecessary, it is.",
  "My core toolset includes Figma (for everything), React and Next.js for implementation, and After Effects for motion work. I'm also the co-author of an open-source variable type specimen that's been used by designers across 42 countries.",
];

export interface PortfolioService {
  num: string;
  title: string;
  body: string;
}

export const PORTFOLIO_SERVICES: PortfolioService[] = [
  {
    num: "01",
    title: "Brand Identity",
    body: "Logo systems, palettes, and guidelines that keep a small team consistent without a full-time design operations layer.",
  },
  {
    num: "02",
    title: "Product Design",
    body: "Research, flows, and interface work for products people return to daily: banking, dashboards, commerce, and internal tools.",
  },
  {
    num: "03",
    title: "Design Systems",
    body: "Tokens, component contracts, and documentation that survive handoff and the third redesign after launch.",
  },
  {
    num: "04",
    title: "Front-end Build",
    body: "React and Next.js implementations of the designs I ship, so the built product matches the file it came from.",
  },
];

export interface ContactDetail {
  label: string;
  value: string;
  href?: string;
}

export const CONTACT_DETAILS: ContactDetail[] = [
  { label: "Email", value: PORTFOLIO_SITE.email, href: `mailto:${PORTFOLIO_SITE.email}` },
  { label: "Phone", value: PORTFOLIO_SITE.phone, href: PORTFOLIO_SITE.phoneHref },
  { label: "Based in", value: PORTFOLIO_SITE.location },
  { label: "Response time", value: PORTFOLIO_SITE.responseTime },
];

export const CONTACT_SUBJECTS = ["New Project", "Collaboration", "Consulting", "Other"];

// Shared content for the DEV_AVANT_GARDE template project.
// Every route in app/templates/anx-blog reads from this file.

export type PageKey = "home" | "blog" | "about" | "lab";

export interface NavItem {
  label: string;
  href: string;
  tone: string;
  page?: PageKey;
}

export interface LabItem {
  index: string;
  slug: string;
  title: string;
  description: string;
  tags: string[];
  year: string;
  status: string;
  body: string[];
}

export interface PostSection {
  heading: string;
  paragraphs: string[];
}

export interface PostItem {
  index: string;
  slug: string;
  category: string;
  title: string;
  date: string;
  isoDate: string;
  excerpt: string;
  lede: string;
  readingTime: string;
  tags: string[];
  sections: PostSection[];
  quote?: string;
}

export interface Skill {
  label: string;
  value: number;
}

export const BLOG_SITE = {
  brand: "DEV_AVANT_GARDE",
  name: "ANX",
  role: "Full Stack / Creative Dev",
  email: "anxforever@qq.com",
  github: "https://github.com/AnxForever",
  status: [
    "// system status",
    "const creativity = Infinity;",
    "let bugs = 0;",
    "/* ready to deploy */",
  ],
  bio: [
    "I am ANX, a full-stack developer and creative coder finishing a computer science degree. This site keeps the work that does not fit into a portfolio grid: experiments, notes, and interfaces that are still moving.",
    "Most of my days go into React and TypeScript. Most of my nights go into WebGL, audio-reactive sketches, and a blog that keeps growing one weekend at a time.",
  ],
  focus: [
    "Interface engineering with React and Next.js",
    "Realtime visuals with WebGL and Canvas",
    "Data storytelling and generative typography",
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Work",
    href: "/templates/anx-blog#work",
    tone: "hover:bg-[var(--accent-pink)]",
    page: "home",
  },
  {
    label: "About",
    href: "/templates/anx-blog/about",
    tone: "hover:bg-[var(--accent-green)]",
    page: "about",
  },
  {
    label: "Blog",
    href: "/templates/anx-blog/blog",
    tone: "hover:bg-[var(--accent-blue)]",
    page: "blog",
  },
  {
    label: "Lab",
    href: "/templates/anx-blog#lab",
    tone: "hover:bg-[var(--accent-yellow)]",
    page: "lab",
  },
  {
    label: "Contact",
    href: "/templates/anx-blog#contact",
    tone: "hover:bg-[var(--accent-orange)]",
  },
];

export const LAB_ITEMS: LabItem[] = [
  {
    index: "01",
    slug: "neural-field-visualizer",
    title: "Neural Field Visualizer",
    description:
      "Watch hidden layers, attention drift, and loss surface geometry in real time.",
    tags: ["THREE.JS", "WEBGL"],
    year: "2026",
    status: "ONGOING",
    body: [
      "The first prototype rendered a network as a static diagram. Useful for a slide, useless for understanding. The second version let the camera move through the layers while training ran, and the geometry finally became readable.",
      "Attention is drawn as light that travels between nodes. When the loss drops, the paths settle. When it spikes, the whole field shakes for a frame or two. The shake is not decorative; it is the actual gradient norm mapped to displacement.",
      "The gradient values are sampled every few batches, so the visual is closer to a pulse reading than a live debugger. That trade keeps the frame budget sane and makes the structure easier to follow.",
    ],
  },
  {
    index: "02",
    slug: "audio-reactive-particles",
    title: "Audio Reactive Particles",
    description:
      "A particle swarm that bends to live microphone energy and beat density.",
    tags: ["WEB AUDIO", "CANVAS"],
    year: "2025",
    status: "EXPERIMENT",
    body: [
      "A short study in mapping sound to motion without a single beat-detection library. A low-pass envelope drives the swarm radius, while a high-pass band controls turbulence.",
      "The interesting part is the lag. Particles chase a target that is always one frame behind the audio, which is what makes the movement feel like a response instead of a readout.",
      "It runs in a single canvas with no shader dependencies, so the whole thing fits in one file and starts from a microphone permission prompt.",
    ],
  },
  {
    index: "03",
    slug: "generative-typography",
    title: "Generative Typography",
    description:
      "Letterforms split, snap, and recover as pointer velocity changes.",
    tags: ["SVG", "GSAP"],
    year: "2025",
    status: "EXPERIMENT",
    body: [
      "Each glyph is split into contour segments, then reassembled along the pointer path. Slow movement keeps the letter intact; fast movement pulls the segments apart.",
      "Recovery is handled by a spring per segment rather than a global timeline. That small decision means the word never fades back in as a single unit, which is what makes it feel alive.",
      "The technique is cheap enough for headings and too expensive for body copy, so the scope stayed deliberately narrow.",
    ],
  },
  {
    index: "04",
    slug: "physics-layout-engine",
    title: "Physics Layout Engine",
    description:
      "Cards collide and settle with constraints that still feel tactile and playful.",
    tags: ["MATTER.JS", "REACT"],
    year: "2024",
    status: "ARCHIVED",
    body: [
      "A drag-and-drop grid where cards have mass, friction, and a small amount of restitution. The goal was a layout tool that felt like moving paper on a desk rather than snapping tiles into a matrix.",
      "The hard part was making settling predictable. Physics engines love to jitter, so every card gets a sleep threshold and a tiny gravity vector that keeps the composition grounded.",
      "It is archived now, but the constraint system survives in later interfaces that needed drag without the physics.",
    ],
  },
];

export const POST_ITEMS: PostItem[] = [
  {
    index: "01",
    slug: "vibe-coding",
    category: "Coding Philosophy",
    title: "Vibe Coding: Shipping With Taste and Constraint",
    date: "// 2026.02.01",
    isoDate: "2026-02-01",
    excerpt:
      "Shipping fast is not the same as shipping carelessly. The difference is a small set of rules you refuse to break.",
    lede: "Vibe coding gets a bad reputation when speed is mistaken for care. The fastest pages I have built were also the most opinionated ones.",
    readingTime: "05 MIN",
    tags: ["PROCESS", "CRAFT"],
    sections: [
      {
        heading: "Speed is a side effect",
        paragraphs: [
          "When a layout has one accent color, one type scale, and one way to open a section, every new page takes minutes instead of evenings. The constraint does the deciding before I arrive.",
          "That is the part people miss about working quickly: it is not a lack of thought. It is thought compressed into a rule you only have to make once.",
        ],
      },
      {
        heading: "Taste is a filter, not a mood",
        paragraphs: [
          "I keep a folder of decisions that worked: borders, spacing, the exact shadow offset on a card. When a new screen feels wrong, the answer is usually that it ignored one of them.",
          "Taste is not a mysterious gift. It is a short list of refusals, applied consistently enough that other people start to recognize them.",
        ],
      },
      {
        heading: "Ship the constraint",
        paragraphs: [
          "The last step is never polish. It is deletion. If a feature does not survive the rules, it does not ship, and the page gets faster in every sense.",
          "A site built this way is easy to extend and easy to explain, which matters more after the launch than during it.",
        ],
      },
    ],
    quote:
      "Fast work is not careless work. It is work that decided what to ignore before it started.",
  },
  {
    index: "02",
    slug: "music-memory",
    category: "Data Storytelling",
    title: "Visualizing My Music Memory With Python",
    date: "// 2026.01.21",
    isoDate: "2026-01-21",
    excerpt: "A year of listening, projected onto a grid of color and time.",
    lede: "I wanted to see what a year of music looked like when it was not sorted by taste but by time of day.",
    readingTime: "06 MIN",
    tags: ["PYTHON", "DATA VIZ"],
    sections: [
      {
        heading: "Start with the data you already have",
        paragraphs: [
          "Most streaming exports are unglamorous: a timestamp, a track, an artist, a play count. The interesting structure only appears when those rows are joined against the clock.",
          "I cleaned the file in pandas, dropped the silent months, and kept the boring columns. Boring columns are the ones you can trust.",
        ],
      },
      {
        heading: "From timestamps to texture",
        paragraphs: [
          "Each hour of the week became a cell, and each cell took a color from the average energy of the songs played inside it. The result looked less like a chart and more like a heat map of a semester.",
          "Late nights were saturated. Monday mornings were almost white. I had never seen my own habits laid out so plainly.",
        ],
      },
      {
        heading: "What the chart could not show",
        paragraphs: [
          "The visualization knows when I listened, not why. It cannot tell the difference between a deadline and a long train ride.",
          "That is the honest limit of every data story: the picture is a doorway, and the meaning still needs a sentence.",
        ],
      },
    ],
    quote: "The chart knows when I listened, not why.",
  },
  {
    index: "03",
    slug: "anime-physical-presence",
    category: "AI Experiments",
    title: "When Anime Characters Gain Physical Presence",
    date: "// 2026.01.11",
    isoDate: "2026-01-11",
    excerpt:
      "Small physics details are what make a flat character feel like it occupies space.",
    lede: "An anime character in a browser is a collection of textures until something in the scene reacts to gravity.",
    readingTime: "04 MIN",
    tags: ["AI", "WEBGL"],
    sections: [
      {
        heading: "Presence is mass",
        paragraphs: [
          "The first version moved perfectly, which is why it felt dead. Nothing overshot, nothing settled, nothing pushed back.",
          "Adding weight was not a rendering problem. It was a timing problem, solved by letting the body arrive a few frames late.",
        ],
      },
      {
        heading: "The uncanny spring",
        paragraphs: [
          "Springs are the cheapest way to fake a body. Tune the stiffness too high and the character becomes a robot; too low and it turns into jelly.",
          "The setting that finally worked was slightly worse than correct. A little imperfection read as life, and the perfectly tuned version read as animation.",
        ],
      },
      {
        heading: "Leave the seams visible",
        paragraphs: [
          "I kept the debug skeleton on a toggle, and sometimes on by default. Seeing the mechanism is part of the charm for this kind of experiment.",
          "The project is not a product. It is a demonstration that a few lines of physics can carry a surprising amount of personality.",
        ],
      },
    ],
    quote: "The setting that worked was slightly worse than correct.",
  },
  {
    index: "04",
    slug: "blog-and-university",
    category: "Notes",
    title: "Building a Blog While Finishing University",
    date: "// 2025.12.28",
    isoDate: "2025-12-28",
    excerpt:
      "Deadlines, dorm-room deployments, and a site that grew one weekend at a time.",
    lede: "I built this blog during the busiest semester of my degree, which is exactly why it survived.",
    readingTime: "03 MIN",
    tags: ["NOTES", "LIFE"],
    sections: [
      {
        heading: "Ship in one weekend",
        paragraphs: [
          "The first version had a home page, an index, and a hard-coded article. It was online before the design was finished, and that turned out to be the only way I would ever finish it.",
          "A small site that exists beats a perfect site that waits for a free month that never arrives.",
        ],
      },
      {
        heading: "Notes as a second brain",
        paragraphs: [
          "Every time I learned something in a lecture that did not fit the syllabus, it became a draft. Half of those drafts are still open, which is fine.",
          "The blog is not a portfolio. It is a place where unfinished thinking is allowed to sit in public.",
        ],
      },
      {
        heading: "The last chapter is not the end",
        paragraphs: [
          "Graduation will not retire the site. If anything, the free evenings make the backlog worse.",
          "The plan for next semester is simple: publish the drafts that are already 80 percent done, and stop redesigning the parts nobody reads.",
        ],
      },
    ],
  },
];

export const SKILLS: Skill[] = [
  { label: "React", value: 95 },
  { label: "Next.js", value: 90 },
  { label: "TypeScript", value: 86 },
  { label: "WebGL", value: 72 },
  { label: "Design", value: 82 },
  { label: "Node", value: 77 },
];

export function getPost(slug: string) {
  return POST_ITEMS.find((post) => post.slug === slug);
}

export function getLabItem(slug: string) {
  return LAB_ITEMS.find((item) => item.slug === slug);
}

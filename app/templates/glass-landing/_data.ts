import {
  Boxes,
  Compass,
  Download,
  Gem,
  Layers,
  Sliders,
  Waves,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Routes                                                              */
/* ------------------------------------------------------------------ */

export const TEMPLATE_BASE = "/templates/glass-landing";

export type PageKey = "home" | "features" | "pricing" | "contact" | "privacy" | "terms";

export const ROUTES = {
  home: TEMPLATE_BASE,
  features: `${TEMPLATE_BASE}/features`,
  pricing: `${TEMPLATE_BASE}/pricing`,
  contact: `${TEMPLATE_BASE}/contact`,
  privacy: `${TEMPLATE_BASE}/privacy`,
  terms: `${TEMPLATE_BASE}/terms`,
} as const;

export interface NavItem {
  key: PageKey;
  label: string;
  href: string;
}

export const NAV_LINKS: NavItem[] = [
  { key: "features", label: "Engine", href: ROUTES.features },
  { key: "features", label: "Spaces", href: ROUTES.features },
  { key: "pricing", label: "Pricing", href: ROUTES.pricing },
  { key: "contact", label: "Questions", href: ROUTES.contact },
];

/* ------------------------------------------------------------------ */
/* Identity                                                            */
/* ------------------------------------------------------------------ */

export const SITE = {
  name: "Nocturne",
  tagline: "Spatial audio for people who do their best listening after dark.",
  email: "studio@nocturne.audio",
  inbox: "support@nocturne.audio",
  location: "Lisbon / Remote",
  hours: "MON-FRI / 09:00-18:00 WET",
  copyright: "\u00a9 2026 NOCTURNE AUDIO",
  status: "MASTERED IN THE DARK",
} as const;

/* ------------------------------------------------------------------ */
/* Hero and press                                                      */
/* ------------------------------------------------------------------ */

export const PRESS = [
  "Resonance",
  "The Mix Review",
  "Audio Frontier",
  "Pitch & Tone",
  "Studio Weekly",
  "Waveform",
  "The Listening Room",
];

// Deterministic waveform for the hero player (runs at build under force-static).
export const WAVEFORM = Array.from({ length: 58 }, (_, i) => {
  const envelope = Math.sin((i / 57) * Math.PI);
  const texture = 0.5 + 0.5 * Math.abs(Math.sin(i * 1.27) * Math.cos(i * 0.63));
  return Math.round(16 + envelope * texture * 80);
});

export const WAVE_PROGRESS = 0.36;

/* ------------------------------------------------------------------ */
/* Engine                                                              */
/* ------------------------------------------------------------------ */

export interface Feature {
  icon: LucideIcon;
  label: string;
  title: string;
  body: string;
  detail: string;
  points: string[];
}

export const FEATURES: Feature[] = [
  {
    icon: Compass,
    label: "HEAD-TRACKED",
    title: "The stage holds still",
    body: "Turn your head and the singer stays center, the cello stays stage-left. Motion sensors keep the room fixed in place, the way a real one would.",
    detail:
      "Nocturne reads motion from the sensors already inside your earbuds, headset, or phone, then counter-rotates the soundstage against every turn. The correction lands in twelve milliseconds, well before your ears can catch the room sliding.",
    points: [
      "Twelve-millisecond correction, measured end to end",
      "Works with earbuds, headsets, or a phone held flat",
      "Free-look mode for when you would rather the room spin",
    ],
  },
  {
    icon: Sliders,
    label: "REAL-TIME",
    title: "Mastered as it plays",
    body: "Loudness, width, and depth balance live against a reference curve. No bounce, no render queue, no waiting around to hear the change land.",
    detail:
      "Loudness, width, and depth are balanced inside the playback thread itself. Nothing is queued for later and nothing is written to disk, so every move is audible while the transport is still rolling.",
    points: [
      "Reference curves for streaming, cinema, and club",
      "A/B against the untouched stereo master at any point",
      "No bounce, no render queue, no export dialog",
    ],
  },
  {
    icon: Layers,
    label: "STEMS",
    title: "Every part, placed",
    body: "Pull the vocal up front, push the pads to the back wall, lift the strings overhead. Each stem gets real coordinates in three dimensions.",
    detail:
      "Every stem carries its own coordinate: azimuth, elevation, and distance. Move one part and the rest of the image holds still, exactly as it would if you walked up to that player on a real stage.",
    points: [
      "Azimuth, elevation, and distance per stem",
      "Sub-degree placement resolution",
      "Groups that travel together without collapsing the mix",
    ],
  },
  {
    icon: Gem,
    label: "LOSSLESS",
    title: "Nothing thrown away",
    body: "Twenty-four bit source, up to 192 kHz, rendered without a single re-encode. What you master is exactly what reaches the listener.",
    detail:
      "The twenty-four bit source stays twenty-four bit all the way to the render. Up to 192 kHz, no intermediate encodes, and a checksum beside the output so you can prove the file that arrived is the file you mastered.",
    points: [
      "24-bit pipeline, 48 kHz through 192 kHz",
      "No intermediate encodes anywhere in the chain",
      "An output checksum beside every render",
    ],
  },
  {
    icon: Boxes,
    label: "ROOMS",
    title: "Borrow any acoustics",
    body: "Model a late-night jazz club, a stone cathedral, or the inside of a moving car. Swap the room and the whole mix breathes differently.",
    detail:
      "Room profiles are measured impulse responses, not presets bolted onto a reverb send. Swap a jazz club for a stone cathedral and the early reflections, the decay, and the low-end bloom all move together.",
    points: [
      "Six signature rooms on the Listener plan",
      "Custom rooms built from your own impulse response",
      "Per-stem wet and dry balance",
    ],
  },
  {
    icon: Download,
    label: "OFFLINE",
    title: "Spatial on the flight",
    body: "Cache full head-tracked mixes straight to the device. Thirty-eight thousand feet, airplane mode, still surrounded on every side.",
    detail:
      "Cache a full head-tracked mix to the device and the geometry travels with it. Cabin pressure, airplane mode, and a dead connection change nothing about what you hear.",
    points: [
      "Full spatial cache, no streaming required",
      "Automatic re-sync the moment a connection returns",
      "Twenty cached tracks on the free plan",
    ],
  },
];

export const STAGE_SOURCES = [
  { label: "Vocals", top: "20%", left: "50%", delay: "0s" },
  { label: "Piano", top: "40%", left: "23%", delay: "0.7s" },
  { label: "Strings", top: "34%", left: "77%", delay: "1.2s" },
  { label: "Bass", top: "72%", left: "37%", delay: "1.7s" },
  { label: "Percussion", top: "70%", left: "67%", delay: "2.3s" },
];

export const ENGINE_POINTS = [
  "Object-based mixing, not fixed channels",
  "Sub-degree placement resolution",
  "Binaural render for any pair of headphones",
];

export const SPACE_PROFILES = [
  {
    name: "Late-night jazz club",
    detail:
      "Close walls, a low ceiling, and a bass that blooms a half second behind the kick. The trumpet sits near enough to hear the valves.",
  },
  {
    name: "Stone cathedral",
    detail:
      "Nine seconds of tail, long early reflections, and a midrange that leaves strings hanging in the air above the listener's head.",
  },
  {
    name: "Moving car",
    detail:
      "Road noise, a tilted stage, and hard glass on one side. Percussion sits low and forward, exactly where the door speaker put it.",
  },
  {
    name: "Scoring stage",
    detail:
      "A wide, dry floor with the orchestra spread across the front, built for sessions that need size without reverb arriving first.",
  },
];

export const METRICS = [
  { value: "12 ms", label: "motion-to-sound latency, measured head-tracked end to end" },
  { value: "128", label: "independent audio objects placed in a single session" },
  { value: "192 kHz", label: "lossless rendering ceiling, 24-bit, never re-encoded" },
  { value: "3,200+", label: "hours of spatial catalog, remastered and growing weekly" },
];

export const TESTIMONIALS = [
  {
    quote:
      "I ran our last record through the cathedral profile and heard reverb tails I had been missing for a decade. It is the first spatial tool that stops feeling like a trick.",
    name: "Mara Oyelaran",
    role: "Mastering Engineer, Goldline",
  },
  {
    quote:
      "Head-tracking is the part nobody oversells enough. You turn, the mix stays put, and a plain pair of headphones becomes a room you are standing inside.",
    name: "Devin Ashcroft",
    role: "Producer, Lower Third",
  },
  {
    quote:
      "We release every single in stereo and Nocturne spatial now. Listeners feel the difference before they can name it, and they stay to the very last bar.",
    name: "Yuki Tanaka",
    role: "A&R, Nightglass Records",
  },
];

/* ------------------------------------------------------------------ */
/* Pricing                                                             */
/* ------------------------------------------------------------------ */

export interface Plan {
  name: string;
  monthly: number | null;
  yearly: number | null;
  blurb: string;
  features: string[];
  cta: string;
  featured: boolean;
}

export const PLANS: Plan[] = [
  {
    name: "Listener",
    monthly: 0,
    yearly: 0,
    blurb: "Immersive playback on the headphones you already own.",
    features: [
      "Head-tracked spatial playback",
      "Lossless streaming to 48 kHz",
      "Six signature room profiles",
      "Offline cache, twenty tracks",
    ],
    cta: "Start listening",
    featured: false,
  },
  {
    name: "Studio",
    monthly: 18,
    yearly: 15,
    blurb: "Compose, place, and master a full mix in real space.",
    features: [
      "Everything in Listener",
      "24-bit rendering up to 192 kHz",
      "128 audio objects per session",
      "Every room profile, plus custom rooms",
      "Real-time mastering suite",
      "Spatial and stereo stem export",
    ],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    name: "Label",
    monthly: null,
    yearly: null,
    blurb: "Ship spatial across an entire back catalog.",
    features: [
      "Everything in Studio",
      "Batch spatial rendering",
      "Catalog retention analytics",
      "SSO and shared team seats",
      "A dedicated mastering engineer",
    ],
    cta: "Talk to us",
    featured: false,
  },
];

export const PLAN_INCLUDES = [
  "Head-tracked playback on any pair of stereo headphones",
  "The full spatial catalog, remastered and refreshed weekly",
  "Room profiles that swap mid-track without a reload",
  "A stereo fold-down beside every spatial render",
  "Plan changes and cancellations without a phone call",
  "Stereo masters stay exactly where you left them",
];

export const BILLING_NOTES = [
  {
    label: "BILLED YEARLY",
    body: "Yearly billing works out to fifteen dollars a month, charged once for the year. The seventeen percent saving is the whole saving; there is no onboarding fee behind it.",
  },
  {
    label: "NO CARD TO START",
    body: "The fourteen-day Studio trial opens without payment details. When it ends, the account falls back to Listener instead of a surprise invoice.",
  },
  {
    label: "LEAVE WHENEVER",
    body: "Downgrades and cancellations take effect at the end of the paid period. Anything already cached as a spatial mix stays on the device.",
  },
];

export const FAQS = [
  {
    q: "Do I need special headphones?",
    a: "Any stereo headphones work. Head-tracking uses the motion sensors already in modern earbuds and headsets, or your phone held steady in front of you. There is no proprietary hardware to buy, ever.",
  },
  {
    q: "Will spatial change how my stereo master sounds?",
    a: "Never. Your stereo master stays untouched. Nocturne renders a separate spatial layer beside it, and you can A/B the two instantly at any point in the session.",
  },
  {
    q: "What can I export?",
    a: "Dolby Atmos ADM BWF, binaural stereo, and a standard stereo fold-down in a single pass. Stems carry their spatial coordinates with them, so a mix reopens anywhere with its geometry intact.",
  },
  {
    q: "Is the Listener plan really free?",
    a: "Yes, free for as long as you want it, including head-tracked playback and lossless streaming. Creators begin on a 14-day Studio trial that needs no card up front.",
  },
];

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export interface ContactOption {
  icon: LucideIcon;
  label: string;
  title: string;
  body: string;
  meta: string;
}

export const CONTACT_OPTIONS: ContactOption[] = [
  {
    icon: Waves,
    label: "LISTENERS",
    title: "Playback and devices",
    body: "Head-tracking that drifts, a cache that will not clear, or a pair of headphones that refuses to behave. Send the model and the track.",
    meta: "SUPPORT INBOX",
  },
  {
    icon: Sliders,
    label: "CREATORS",
    title: "Sessions and renders",
    body: "Stem placement, export geometry, or a render that does not match what you heard in the room. Include the session file if you can.",
    meta: "A MASTERING ENGINEER REPLIES",
  },
  {
    icon: Gem,
    label: "LABELS",
    title: "Catalog and licensing",
    body: "Batch renders, retention, shared seats, and what happens to a back catalog when a contract changes shape.",
    meta: "THE LABEL TEAM REPLIES",
  },
];

export const CONTACT_TOPICS = ["Studio trial", "Label catalog", "Billing", "Something else"];

export const CONTACT_PROMISES = [
  "A real engineer answers, not a routing bot",
  "Reply within one business day",
  "No card and no demo calendar",
];

/* ------------------------------------------------------------------ */
/* Footer and legal                                                    */
/* ------------------------------------------------------------------ */

export interface FooterColumn {
  title: string;
  links: Array<{ label: string; href: string }>;
}

export const FOOTER_COLS: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Engine", href: ROUTES.features },
      { label: "Room profiles", href: ROUTES.features },
      { label: "Mastering", href: ROUTES.features },
      { label: "Spatial export", href: ROUTES.features },
      { label: "Desktop app", href: ROUTES.features },
    ],
  },
  {
    title: "Listen",
    links: [
      { label: "Catalog", href: ROUTES.features },
      { label: "New releases", href: ROUTES.features },
      { label: "Sessions", href: ROUTES.features },
      { label: "Gift a year", href: ROUTES.pricing },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Studio", href: ROUTES.contact },
      { label: "Careers", href: ROUTES.contact },
      { label: "Press kit", href: ROUTES.contact },
      { label: "Contact", href: ROUTES.contact },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: ROUTES.privacy },
      { label: "Terms", href: ROUTES.terms },
      { label: "Licensing", href: ROUTES.pricing },
      { label: "Credits", href: ROUTES.terms },
    ],
  },
];

export interface LegalSection {
  title: string;
  body: string;
}

export const LEGAL_UPDATED = "Last updated 12 November 2026";

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    title: "What this template collects",
    body: "Nothing. The template is static, the contact form keeps its answers in the browser, and there are no analytics scripts, cookies, or third-party embeds inside the download.",
  },
  {
    title: "The contact form",
    body: "Fields you type stay in local component state until the tab closes. Submitting shows a success panel and sends no request anywhere, so the form is safe to demo without a backend.",
  },
  {
    title: "If you connect a real endpoint",
    body: "Point the form at your own handler and describe it here: which fields travel, which processor receives them, how long messages are kept, and how a listener asks for deletion.",
  },
  {
    title: "Playback and measurement",
    body: "Spatial playback happens on the device. Head-tracking data is read from local motion sensors and used for the current frame only; nothing about the listener's movement leaves the machine.",
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    title: "Plans and billing",
    body: "Listener is free for as long as you keep an account. Studio is billed monthly or yearly and renews automatically until cancelled; the trial period ends into Listener unless you choose a plan.",
  },
  {
    title: "Masters and ownership",
    body: "You keep every right to the masters, stems, and spatial renders you create. Nocturne claims no license over your catalog, and nothing is used to train models.",
  },
  {
    title: "Renders and rooms",
    body: "Room profiles are licensed for use inside Nocturne sessions. Custom rooms built from your own impulse responses remain yours and can be exported with the session that contains them.",
  },
  {
    title: "Cancellation and refunds",
    body: "Cancellations take effect at the end of the current paid period. Unused months inside a yearly term are refunded pro rata on request, minus any processing fee the processor charges.",
  },
  {
    title: "Credits",
    body: "Type is set in Cormorant Garamond, Albert Sans, and JetBrains Mono. Room profiles are measured in-house with the studios credited inside the app.",
  },
];

/* ------------------------------------------------------------------ */
/* Surfaces                                                            */
/* ------------------------------------------------------------------ */

// Signature glass surfaces reused across the page.
export const GLASS =
  "border border-white/10 bg-gradient-to-b from-white/[0.09] to-white/[0.02] backdrop-blur-xl shadow-[0_30px_80px_-32px_rgba(0,0,0,0.9),inset_0_1px_0_0_rgba(255,255,255,0.16)]";
export const GLASS_SOFT =
  "border border-white/10 bg-white/[0.035] backdrop-blur-xl shadow-[0_20px_50px_-30px_rgba(0,0,0,0.85),inset_0_1px_0_0_rgba(255,255,255,0.10)]";

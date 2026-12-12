export const TEMPLATE_BASE = "/templates/magazine-landing";

export type TemplatePageKey = "home" | "issues" | "about";

export interface NavItem {
  key: Exclude<TemplatePageKey, "home">;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { key: "issues", label: "Issues", href: `${TEMPLATE_BASE}/issues` },
  { key: "about", label: "About", href: `${TEMPLATE_BASE}/about` },
];

export interface FooterLink {
  label: string;
  href: string;
}

export const FOOTER_LINKS: FooterLink[] = [
  { label: "Issues", href: `${TEMPLATE_BASE}/issues` },
  { label: "About", href: `${TEMPLATE_BASE}/about` },
  { label: "Contact", href: `${TEMPLATE_BASE}/about#contact` },
];

export const FOOTER_META_LINKS: FooterLink[] = [
  { label: "Masthead", href: `${TEMPLATE_BASE}/about#masthead` },
  { label: "Contribute", href: `${TEMPLATE_BASE}/about#contribute` },
  { label: "Subscribe", href: `${TEMPLATE_BASE}#subscribe` },
];

export const SITE = {
  name: "The Broadsheet",
  tagline: "Politics · Culture · Technology · Business",
  established: "Est. 2021 · Independent Journalism",
  description:
    "An independent magazine of politics, culture, technology, and business, published for readers who would rather be informed than reassured.",
  founded: "Independent journalism since 2021.",
  copyright: "Copyright 2026",
  email: "desk@thebroadsheet.example",
  editorInChief: "Catherine Moore",
  subscribeHref: `${TEMPLATE_BASE}#subscribe`,
  subscribeLabel: "Subscribe",
} as const;

export const EDITOR_QUOTE = {
  quote:
    "The value of independent journalism is not neutrality — it is rigor. We are not trying to be balanced. We are trying to be right.",
  attribution: "Catherine Moore, Editor-in-Chief",
} as const;

export const BREAKING_ITEMS = [
  "Federal Reserve holds rates steady for third consecutive quarter",
  "Global chip shortage shows first signs of easing as TSMC expands capacity",
  "Record-breaking winter storm reshapes travel across the Northeast",
  "Tech giant announces layoffs affecting 8,000 positions worldwide",
  "Climate summit reaches partial accord on methane emissions targets",
  "Three nations sign historic digital trade framework in Brussels",
];

export type ArticleCategory =
  | "Technology"
  | "Culture"
  | "Politics"
  | "Business"
  | "Sports";

export interface Article {
  id: number;
  slug: string;
  category: ArticleCategory;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  accentColor: string;
  isFeatured?: boolean;
}

export const ARTICLES: Article[] = [
  {
    id: 1,
    slug: "quiet-revolution-ai-software-industry",
    category: "Technology",
    title: "The Quiet Revolution: How AI is Reshaping the Software Industry",
    excerpt:
      "Beneath the hype cycle, a more fundamental shift is underway — AI is changing not just what developers build, but how they think about building it.",
    content: `The past two years have seen an avalanche of proclamations about artificial intelligence transforming every industry overnight. The reality, as usual, is more nuanced — and arguably more interesting.

What is actually happening in software development is less a sudden revolution and more a quiet, persistent reshaping of workflows. Developers who once spent hours on boilerplate are now focusing on architecture and edge cases. Code review has shifted from catching syntax errors to evaluating design decisions.

The more significant change is cultural. Teams that adopt AI tooling effectively tend to ship more, but the nature of what they ship changes too. There is less tolerance for technical debt when generating clean code takes seconds. Documentation, long neglected, is suddenly more feasible to maintain.

The companies succeeding with AI integration share a common trait: they treat the tools as force multipliers for their best engineers, not replacements for their weakest ones. The delta between a senior and junior developer has not narrowed — if anything, it has widened, because AI amplifies existing judgment.

What the next five years look like depends heavily on how organizations answer a deceptively simple question: are they using AI to do the same things faster, or are they rethinking what they do entirely?`,
    author: "James Harrington",
    authorRole: "Technology Editor",
    date: "February 18, 2026",
    readTime: "9 min read",
    accentColor: "bg-slate-800",
    isFeatured: true,
  },
  {
    id: 2,
    slug: "museum-learned-to-stream",
    category: "Culture",
    title: "The Museum Is Not Dead — It Just Learned to Stream",
    excerpt:
      "From the Louvre to the Smithsonian, cultural institutions are discovering that digital access does not cannibalize physical attendance. It amplifies it.",
    content: `When museums first began digitizing their collections, the anxiety was palpable in curatorial circles. Would people still bother flying to Paris if they could zoom into the Mona Lisa at 8K resolution from their living rooms?

The data from the past five years offers a decisive answer: yes, overwhelmingly. Institutions that invested most aggressively in digital access — high-resolution scans, virtual walkthroughs, robust online learning programs — have seen the strongest rebounds in physical attendance post-pandemic.

The mechanism is counterintuitive but, in retrospect, obvious. Digital access creates familiarity, and familiarity creates desire. A teenager in rural Nebraska who spends an afternoon exploring the Rijksmuseum's online collection develops a relationship with those objects. That relationship, more often than not, eventually produces a plane ticket.

What is changing is the nature of the physical visit. People arrive having done extensive research. They come with specific intentions — to see a particular painting, to attend a curator talk. The serendipitous wander through galleries still happens, but it now competes with a more purposeful mode of visiting.

For institutions with smaller collections and less international draw, the calculus is different. For them, digital presence is not a supplement — it may be the primary venue through which they reach a global audience.`,
    author: "Priya Anand",
    authorRole: "Arts Correspondent",
    date: "February 15, 2026",
    readTime: "7 min read",
    accentColor: "bg-amber-700",
    isFeatured: true,
  },
  {
    id: 3,
    slug: "infrastructure-bill-nobody-talks-about",
    category: "Politics",
    title: "The Infrastructure Bill That Nobody Is Talking About",
    excerpt:
      "Buried in a 1,200-page spending package is a provision that could reshape broadband access for 40 million Americans. Why is it getting so little attention?",
    content: `Legislative attention is a zero-sum resource. When Congress is debating several high-profile bills simultaneously, the ones that generate the most heat tend to consume all available oxygen — leaving genuinely consequential provisions to pass quietly into law.

The broadband allocation in the current infrastructure package is a case study in this phenomenon. The provision allocates $28 billion toward last-mile connectivity, with specific carve-outs for tribal lands, rural counties with fewer than 50,000 residents, and what the bill calls "persistent connectivity deserts" — urban areas with infrastructure but prohibitively high costs.

Telecommunications analysts have described it as the most substantive federal action on broadband equity since the 1996 Telecommunications Act. Several have noted that implementation details will determine whether it succeeds or becomes another line item absorbed by incumbent carriers with little reaching underserved communities.

The fight will play out at the state level over the next three years, as grant applications are reviewed and contracts awarded. The organizations best positioned to benefit — smaller municipal providers, rural electric cooperatives, and community networks — are also the least equipped to navigate federal procurement bureaucracy.

Whether the money reaches its intended targets will depend on whether the administration invests in technical assistance for smaller applicants. Early signs are mixed.`,
    author: "Theodora Walsh",
    authorRole: "Policy Reporter",
    date: "February 12, 2026",
    readTime: "11 min read",
    accentColor: "bg-blue-900",
  },
  {
    id: 4,
    slug: "remote-works-second-act",
    category: "Business",
    title: "Remote Work's Second Act: What the Data Now Shows",
    excerpt:
      "Three years after the great return-to-office debate dominated every boardroom, researchers are finally getting a clearer picture of what actually happened to productivity.",
    content: `The return-to-office debate generated enormous heat and very little light for most of 2022 and 2023. Executives spoke of collaboration dying on muted Zoom calls. Employees cited commute times and mortgage payments. Both sides claimed to have data. Almost nobody did.

The longitudinal studies are now available, and the picture they paint is more complex than either camp predicted. Productivity — measured rigorously, accounting for output quality rather than hours logged — did not collapse in remote settings for knowledge workers. In some roles, particularly those requiring deep focus and individual output, it modestly increased.

What suffered, consistently, was a different category: organizational cohesion, informal knowledge transfer, and what researchers are calling "ambient awareness" — the low-grade situational understanding of what colleagues are working on and struggling with.

The hybrid arrangements that have emerged in most large organizations represent an implicit recognition of this tradeoff. Two to three days in office, often Tuesday through Thursday, has become a de facto standard in financial services and technology. Fully remote arrangements persist primarily in companies that were remote-native before 2020.

The more interesting question now is whether the next generation of collaboration tools can recover some of what was lost — and whether recovering it matters as much as originally feared.`,
    author: "Marcus Chen",
    authorRole: "Business Desk",
    date: "February 10, 2026",
    readTime: "8 min read",
    accentColor: "bg-green-900",
  },
  {
    id: 5,
    slug: "analytics-revolution-limits",
    category: "Sports",
    title: "The Analytics Revolution Has Reached Its Limits — Coaches Are Fighting Back",
    excerpt:
      "A growing cohort of elite coaches is pushing back on data-driven roster management, arguing that what matters most in sport resists quantification.",
    content: `The sports analytics movement has delivered genuine value. Inefficiencies in player valuation have been corrected. Draft decisions have improved. Lineup optimization has become more rigorous across basketball, baseball, and football.

But something has shifted in the past two seasons. A cohort of high-performing coaches — several of whom operate at the highest professional levels — are beginning to articulate a critique that was once considered career-limiting to voice publicly: the models are running out of signal.

Their argument is not that data is useless. It is that the easy inefficiencies have been captured, and what remains is precisely the domain where human judgment, relationship quality, and read-the-room intelligence matters most.

The specific flashpoint has been player development. Analytics departments can identify talent and project performance curves with considerable accuracy. What they struggle to model is the developmental arc of a 22-year-old who is technically gifted but psychologically volatile — whose trajectory will depend heavily on coaching relationship quality, team culture, and sequence of challenges.

Several teams have quietly restructured the relationship between coaches and analytics staff — giving coaches final authority on roster decisions that were previously analytics-driven. The results are too recent to evaluate definitively. But the organizational acknowledgment that the pendulum swung too far is itself significant.`,
    author: "DeShawn Rivers",
    authorRole: "Sports Editor",
    date: "February 8, 2026",
    readTime: "10 min read",
    accentColor: "bg-red-900",
  },
  {
    id: 6,
    slug: "open-source-sustainability-new-model",
    category: "Technology",
    title: "Open Source Sustainability Has a New Model — and It Might Actually Work",
    excerpt:
      "After years of maintainers burning out and critical projects collapsing for lack of funding, a new wave of sustainable open source arrangements is showing promise.",
    content: `The open source sustainability crisis has been well-documented for years. Critical infrastructure — libraries used by millions of applications, tools embedded in production systems at the world's largest companies — maintained by one or two unpaid volunteers working evenings and weekends.

The solutions tried so far have produced mixed results. Donation drives create spikes and then trail off. Bounty systems optimize for visible features over maintenance. Corporate sponsorship is unpredictable and often comes with implicit expectations that compromise project neutrality.

What is showing more durable results is a newer arrangement sometimes called the "maintainer cooperative" model. Small groups of two to six engineers operate as a collective — legally structured as a cooperative or LLC — and collectively negotiate with companies that depend heavily on their software.

The key innovation is not financial but relational. Rather than anonymous donations, these arrangements establish explicit service relationships: priority support, input into the roadmap, security disclosure before public announcements. Companies understand this model. It maps onto vendor relationships they already have.

Several cooperatives now operating this way have achieved annual revenue in the low millions with team sizes small enough to remain sustainable. More importantly, the maintainers report something previously rare in open source: a sense that the work is financially viable long-term.`,
    author: "Elena Vasquez",
    authorRole: "Tech Policy Correspondent",
    date: "February 5, 2026",
    readTime: "12 min read",
    accentColor: "bg-violet-900",
  },
  {
    id: 7,
    slug: "literary-fictions-comeback",
    category: "Culture",
    title: "Literary Fiction's Unexpected Comeback Among Young Readers",
    excerpt:
      "After a decade of decline, publishers are reporting that serious literary fiction is finding new audiences in their twenties — and BookTok is only part of the story.",
    content: `The narrative about young people and literary fiction has been grim for fifteen years. Attention spans shortened by social media. Competition for time from streaming. The rise of genre fiction as the dominant commercial force. Serious novels were presumed to be aging out of cultural relevance.

The sales data from the past 18 months complicates this story considerably. Several major publishers are reporting that their literary fiction titles — long-form, character-driven, stylistically ambitious work — are finding their strongest audiences in the 22-34 demographic for the first time in a decade.

BookTok is part of the explanation, but not in the way usually assumed. The platform's dominant aesthetic is not quick content — it is the opposite. Long unboxing rituals, extended reading vlogs, multi-part discussions of single novels. The parasocial intimacy of the format maps well onto the experience of reading, which is itself intimate.

But there is something else operating underneath the algorithm. Several booksellers and librarians who work closely with young readers point to a generation that grew up with infinite content and is making increasingly deliberate choices to invest time in things with density and difficulty. Friction, paradoxically, has become part of the appeal.

Whether publishers will read this correctly — and resist the temptation to produce more accessible, less demanding literary fiction — will determine whether the moment persists or dissolves.`,
    author: "Sophie Lindqvist",
    authorRole: "Books Editor",
    date: "February 2, 2026",
    readTime: "9 min read",
    accentColor: "bg-amber-900",
  },
  {
    id: 8,
    slug: "consulting-industry-crisis",
    category: "Business",
    title: "Why the Consulting Industry Is in Its Deepest Crisis in Forty Years",
    excerpt:
      "Strategy consulting firms that have defined corporate thinking for generations are facing a convergence of pressures that is reshaping the industry from top to bottom.",
    content: `McKinsey, Bain, Boston Consulting Group — the names have been synonymous with corporate strategy for so long that it is easy to forget they are businesses, subject to the same disruption forces they have spent decades helping clients navigate.

The current moment is genuinely precarious. Several converging pressures have materialized simultaneously in a way that individually manageable but collectively destabilizing.

AI has compressed the timeline and cost of the analytical work that historically justified consulting fees. Market analysis that required a team of associates working for two weeks can now be produced, in rough form, in hours. The value of the insight has not changed. The value of the labor required to generate it has dropped sharply.

Simultaneously, clients have become more sophisticated. The knowledge asymmetry that consulting firms relied on — clients simply not knowing what best practice looked like — has eroded as internal strategy functions have built capability and alumni networks have diffused firm methodologies broadly.

The firms that are navigating this best are those that have moved aggressively up the value chain — toward implementation, toward ongoing advisory relationships, toward proprietary data products that cannot be replicated by a language model. The firms still competing on traditional deliverable quality are under severe margin pressure.

The talent implication is already visible. The premium that consulting firms historically commanded in recruiting — the combination of compensation and perceived prestige — is narrowing at elite universities, where technology and finance remain more attractive destinations.`,
    author: "Nathaniel Osei",
    authorRole: "Business Analyst",
    date: "January 30, 2026",
    readTime: "13 min read",
    accentColor: "bg-stone-800",
  },
];

export const CATEGORIES = [
  "All",
  "Politics",
  "Culture",
  "Technology",
  "Business",
  "Sports",
] as const;

export type CategoryFilter = (typeof CATEGORIES)[number];

export interface IssueBrief {
  title: string;
  note: string;
}

export interface Issue {
  slug: string;
  number: string;
  title: string;
  kicker: string;
  date: string;
  coverAccent: string;
  summary: string;
  coverLines: string[];
  editorialNote: string[];
  articleSlugs: string[];
  briefs: IssueBrief[];
}

export const ISSUES: Issue[] = [
  {
    slug: "issue-42",
    number: "No. 42",
    title: "The Quiet Revolution",
    kicker: "Technology",
    date: "February 23, 2026",
    coverAccent: "bg-slate-800",
    summary:
      "Two years of AI announcements, and the work itself has changed more slowly than the headlines suggest. This issue looks at what actually shifted in software teams, and at the maintainers who found a business model that does not depend on goodwill.",
    coverLines: [
      "Inside the maintainer cooperatives",
      "What AI did to code review",
      "The diligence that never got automated",
    ],
    editorialNote: [
      "Every era of software has its own vocabulary of inevitability. Ours says that machine intelligence will reorganize the industry from the top down. The reporting in this issue suggests something narrower and more interesting: the tools changed the texture of the work long before they changed the shape of the organizations doing it.",
      "Both stories here are about leverage. One is about engineers who discovered that leverage can be negotiated rather than donated. The other is about teams that learned to spend their new speed on judgment instead of volume. Neither is a revolution. Both are the kind of change that lasts.",
    ],
    articleSlugs: ["quiet-revolution-ai-software-industry", "open-source-sustainability-new-model"],
    briefs: [
      {
        title: "The cost of fast code",
        note: "Three engineering leads on why review time, not generation time, is now the bottleneck.",
      },
      {
        title: "Documentation as infrastructure",
        note: "Why neglected docs suddenly look like an operational risk rather than a chore.",
      },
    ],
  },
  {
    slug: "issue-41",
    number: "No. 41",
    title: "Second Acts",
    kicker: "Culture",
    date: "February 16, 2026",
    coverAccent: "bg-amber-700",
    summary:
      "Institutions that were supposed to be disrupted by screens have instead learned to use them. This issue follows museums into the streaming era and asks why serious literary fiction is suddenly selling to readers in their twenties.",
    coverLines: [
      "The museum after the screen",
      "BookTok's long-form turn",
      "Why friction became a feature",
    ],
    editorialNote: [
      "The stories we were told about digital culture were stories about replacement. Streaming would replace the theatre, the scan would replace the visit, the feed would replace the novel. A decade of attendance and sales data has not been kind to that prediction.",
      "What replaced instead was attention. The institutions in this issue did not compete with screens; they used them to make the physical thing feel worth the trip. That is a harder strategy than it sounds, and it requires trusting the audience with something difficult.",
    ],
    articleSlugs: ["museum-learned-to-stream", "literary-fictions-comeback"],
    briefs: [
      {
        title: "The reading vlog economy",
        note: "How a nine-minute video about one novel became a reliable sales channel.",
      },
      {
        title: "Curators as programmers",
        note: "Inside the small teams building museum collections for the open web.",
      },
    ],
  },
  {
    slug: "issue-40",
    number: "No. 40",
    title: "The Systems We Don't See",
    kicker: "Politics",
    date: "February 13, 2026",
    coverAccent: "bg-blue-900",
    summary:
      "A spending package nobody debated, a workplace arrangement nobody planned, and the quiet machinery that decides how both of them turn out. This issue is about the parts of public life that run on defaults.",
    coverLines: [
      "The broadband clause that could outlast the bill",
      "Ambient awareness and the hybrid office",
      "Procurement as policy",
    ],
    editorialNote: [
      "Legislation and workplace policy share a failure mode: the visible argument gets all the attention, while the implementation quietly decides the outcome. The $28 billion in connectivity funding in this issue's lead story is a case study, but the pattern is general.",
      "We asked both reporters to follow the mechanics rather than the speeches. Who reviews the applications, who signs the contracts, who notices when the money stops short of the people it was meant for. That is slower reporting, and it is the only kind that tells you what a policy will actually do.",
    ],
    articleSlugs: ["infrastructure-bill-nobody-talks-about", "remote-works-second-act"],
    briefs: [
      {
        title: "The grant application problem",
        note: "Small municipal providers describe a process designed for firms with compliance departments.",
      },
      {
        title: "What the office is for now",
        note: "Three organizations on the meetings they kept after the commute came back.",
      },
    ],
  },
  {
    slug: "issue-39",
    number: "No. 39",
    title: "The Limits of the Model",
    kicker: "Business",
    date: "February 9, 2026",
    coverAccent: "bg-green-900",
    summary:
      "Two industries built on quantification are discovering the edge of what a model can tell them. This issue looks at coaches who have started overruling their analytics desks, and at consulting firms whose core product is being repriced in public.",
    coverLines: [
      "The roster decision the spreadsheet cannot make",
      "Consulting after the knowledge asymmetry",
      "Where judgment still commands a fee",
    ],
    editorialNote: [
      "Quantification is a technology of attention: it tells you what to look at. The mistake is treating it as a technology of decision. Both stories in this issue are about organizations that mistook a good instrument for a complete answer, and then had to walk it back.",
      "The correction is not a rejection of data. It is a more careful account of what the data is for. Coaches are keeping the models and reclaiming the judgment calls. The consulting firms that are growing did the same thing at a larger scale, moving from analysis to implementation because that is where the ambiguity still lives.",
    ],
    articleSlugs: ["analytics-revolution-limits", "consulting-industry-crisis"],
    briefs: [
      {
        title: "The development curve",
        note: "Why a projection for a 22-year-old is really a projection about a coach.",
      },
      {
        title: "Recruiting the same ten people",
        note: "Elite campus hiring is narrowing, and the firms have noticed.",
      },
    ],
  },
];

export const MASTHEAD = [
  {
    name: "Catherine Moore",
    role: "Editor-in-Chief",
    beat: "Runs the desk and writes the weekly note. Previously covered courts and state budgets.",
  },
  {
    name: "James Harrington",
    role: "Technology Editor",
    beat: "Software, infrastructure, and the people who maintain both.",
  },
  {
    name: "Priya Anand",
    role: "Arts Correspondent",
    beat: "Museums, publishing, and the economics of cultural attention.",
  },
  {
    name: "Theodora Walsh",
    role: "Policy Reporter",
    beat: "Federal spending, procurement, and the implementation nobody campaigns on.",
  },
  {
    name: "Marcus Chen",
    role: "Business Desk",
    beat: "Work, management, and the organizations that keep reorganizing themselves.",
  },
  {
    name: "DeShawn Rivers",
    role: "Sports Editor",
    beat: "Coaching, player development, and the limits of the box score.",
  },
  {
    name: "Elena Vasquez",
    role: "Tech Policy Correspondent",
    beat: "Open source, platform governance, and technical labor.",
  },
  {
    name: "Sophie Lindqvist",
    role: "Books Editor",
    beat: "Literary fiction, reading culture, and the publishing supply chain.",
  },
  {
    name: "Nathaniel Osei",
    role: "Business Analyst",
    beat: "Professional services, pricing, and the talent market.",
  },
];

export const EDITORIAL_STANCE = {
  heading: "Editorial stance",
  lead: "The Broadsheet is independent, reader-funded, and deliberately small. We publish fewer stories than we could because we would rather get them right.",
  body: [
    "We cover institutions from the inside: the procurement clause, the review meeting, the maintenance schedule. Explanations are more useful than verdicts, and we try to leave readers with a clearer picture of how something works rather than a stronger opinion about who to blame.",
    "We are not neutral about facts. When the evidence points somewhere, we say so, and we show the work that got us there.",
  ],
  principles: [
    {
      title: "Rigor over balance",
      body: "A story is not finished because both sides were quoted. It is finished when the record is clear, the numbers reconcile, and the reader can see how we know what we claim to know.",
    },
    {
      title: "Report the mechanics",
      body: "Policy, software, and organizations all fail in the details. We spend our reporting budget on the details: who signs, who pays, who maintains, who is left out of the room.",
    },
    {
      title: "Corrections in the open",
      body: "Every correction is published at the top of the story with the date and the original language. Quiet edits are a way of borrowing trust you have not earned.",
    },
  ],
  quote: EDITOR_QUOTE.quote,
} as const;

export const CONTACT = {
  heading: "Contact the desk",
  lead: "We read everything sent to the desk, though we cannot always reply quickly. If your note is time-sensitive, say so in the subject line.",
  email: SITE.email,
  address: ["The Broadsheet", "48 Lantern Street, Floor 6", "New York, NY 10013"],
  hours: "Monday to Friday, 9am to 6pm ET",
  channels: [
    {
      label: "News tips",
      email: "tips@thebroadsheet.example",
      description: "Documents, leads, and anything you think we should be looking at. Signal available on request.",
    },
    {
      label: "Pitches and contributions",
      email: "pitches@thebroadsheet.example",
      description: "One paragraph on the story, one on why you are the person to report it, and two recent clips.",
    },
    {
      label: "Corrections",
      email: "corrections@thebroadsheet.example",
      description: "Include the story, the paragraph, and the source that settles it. Corrections are published within one business day.",
    },
    {
      label: "Letters to the editor",
      email: "letters@thebroadsheet.example",
      description: "Short responses to published work. We print a selection each Friday with the writer's permission.",
    },
  ],
  pitchGuidance: [
    "We commission reported pieces, not opinion. A pitch should tell us what is unknown and how you would find it out.",
    "Rates start at $1.20 per word for reported features and $450 for short front-of-book items. We pay on acceptance, not on publication.",
    "We do not accept sponsored content, and contributors do not see coverage decisions about their own work.",
  ],
} as const;

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function getArticleHref(slug: string): string {
  return `${TEMPLATE_BASE}/articles/${slug}`;
}

export function getIssue(slug: string): Issue | undefined {
  return ISSUES.find((issue) => issue.slug === slug);
}

export function getIssueHref(slug: string): string {
  return `${TEMPLATE_BASE}/issues/${slug}`;
}

export function getIssueArticles(issue: Issue): Article[] {
  return issue.articleSlugs
    .map((slug) => getArticle(slug))
    .filter((article): article is Article => article !== undefined);
}

export function getIssueForArticle(slug: string): Issue | undefined {
  return ISSUES.find((issue) => issue.articleSlugs.includes(slug));
}

export function getFeaturedArticles(): Article[] {
  return ARTICLES.filter((article) => article.isFeatured);
}

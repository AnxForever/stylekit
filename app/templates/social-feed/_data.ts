export type PageKey =
  | "home"
  | "explore"
  | "notifications"
  | "bookmarks"
  | "profile";

export const TEMPLATE_BASE = "/templates/social-feed";

export const ROUTES = {
  home: TEMPLATE_BASE,
  explore: `${TEMPLATE_BASE}/explore`,
  notifications: `${TEMPLATE_BASE}/notifications`,
  bookmarks: `${TEMPLATE_BASE}/bookmarks`,
} as const;

const avatarPalette = [
  "bg-blue-500",
  "bg-violet-500",
  "bg-rose-500",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-cyan-600",
  "bg-fuchsia-500",
  "bg-teal-500",
] as const;

export function avatarColor(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 997;
  }
  return avatarPalette[hash % avatarPalette.length];
}

export interface Post {
  id: number;
  author: string;
  handle: string;
  avatar: string;
  time: string;
  content: string;
  image?: "editor" | "sunrise";
  likes: number;
  comments: number;
  reposts: number;
  liked: boolean;
  bookmarked: boolean;
  reposted: boolean;
}

export interface Notification {
  id: number;
  type: "like" | "follow" | "repost" | "mention";
  user: string;
  avatar: string;
  content: string;
  time: string;
  read: boolean;
  postPreview?: string;
}

export interface UserProfile {
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  location: string;
  website: string;
  joinDate: string;
  following: number;
  followers: number;
}

export interface TrendingTopic {
  tag: string;
  posts: string;
  category: string;
}

export interface SuggestedUser {
  name: string;
  handle: string;
  avatar: string;
  bio: string;
}

export const initialPosts: Post[] = [
  {
    id: 1,
    author: "Sarah Chen",
    handle: "@sarahchen",
    avatar: "SC",
    time: "2h",
    content:
      "Just shipped our new design system after 6 months of work. The component library now has 120+ components with full accessibility support. Super proud of the team!",
    likes: 284,
    comments: 42,
    reposts: 67,
    liked: false,
    bookmarked: false,
    reposted: false,
  },
  {
    id: 2,
    author: "Alex Rivera",
    handle: "@alexrivera",
    avatar: "AR",
    time: "4h",
    content:
      "Hot take: TypeScript strict mode should be the default for every project. The initial friction pays off tenfold in maintainability.",
    image: "editor",
    likes: 1203,
    comments: 187,
    reposts: 312,
    liked: true,
    bookmarked: false,
    reposted: false,
  },
  {
    id: 3,
    author: "Mika Tanaka",
    handle: "@mikatanaka",
    avatar: "MT",
    time: "5h",
    content:
      "Beautiful sunrise from my morning run today. Sometimes the best debugging happens away from the keyboard.",
    image: "sunrise",
    likes: 542,
    comments: 28,
    reposts: 15,
    liked: false,
    bookmarked: true,
    reposted: false,
  },
  {
    id: 4,
    author: "David Park",
    handle: "@davidpark",
    avatar: "DP",
    time: "8h",
    content:
      "TIL: You can use CSS container queries to create truly responsive components that adapt to their parent container, not just the viewport. Game changer for component libraries.",
    likes: 876,
    comments: 95,
    reposts: 203,
    liked: false,
    bookmarked: false,
    reposted: false,
  },
  {
    id: 5,
    author: "Lisa Wang",
    handle: "@lisawang",
    avatar: "LW",
    time: "12h",
    content:
      "Interviewing candidates this week. Reminder: your side projects matter more than your leetcode score. Show me what you built, not what you memorized.",
    likes: 3421,
    comments: 456,
    reposts: 891,
    liked: false,
    bookmarked: false,
    reposted: false,
  },
  {
    id: 6,
    author: "You",
    handle: "@yourhandle",
    avatar: "U",
    time: "1d",
    content:
      "Working on something exciting with the new React Server Components. The mental model shift is real but the DX improvements are worth it.",
    likes: 156,
    comments: 23,
    reposts: 31,
    liked: false,
    bookmarked: false,
    reposted: false,
  },
];

export const trendingTopics: TrendingTopic[] = [
  { tag: "#DesignSystems", posts: "12.4K", category: "Technology" },
  { tag: "#TypeScript", posts: "8.9K", category: "Programming" },
  { tag: "#WebDev", posts: "45.2K", category: "Technology" },
  { tag: "#OpenSource", posts: "6.1K", category: "Community" },
  { tag: "#ReactConf", posts: "3.8K", category: "Events" },
  { tag: "#TailwindCSS", posts: "5.2K", category: "Programming" },
  { tag: "#Accessibility", posts: "2.1K", category: "Design" },
  { tag: "#DevOps", posts: "7.7K", category: "Engineering" },
];

export const suggestedUsers: SuggestedUser[] = [
  { name: "Emma Wilson", handle: "@emmawilson", avatar: "EW", bio: "UX Designer at Figma" },
  { name: "James Lee", handle: "@jameslee", avatar: "JL", bio: "Full-stack developer" },
  { name: "Priya Sharma", handle: "@priyasharma", avatar: "PS", bio: "DevRel at Vercel" },
  { name: "Carlos Ruiz", handle: "@carlosruiz", avatar: "CR", bio: "Open source maintainer" },
  { name: "Nina Patel", handle: "@ninapatel", avatar: "NP", bio: "Frontend architect" },
];

export const initialNotifications: Notification[] = [
  { id: 1, type: "like", user: "Sarah Chen", avatar: "SC", content: "liked your post", time: "2m", read: false, postPreview: "Working on something exciting with the new React Server Components..." },
  { id: 2, type: "follow", user: "Alex Rivera", avatar: "AR", content: "followed you", time: "15m", read: false },
  { id: 3, type: "repost", user: "Mika Tanaka", avatar: "MT", content: "reposted your post", time: "1h", read: false, postPreview: "Working on something exciting with the new React Server Components..." },
  { id: 4, type: "mention", user: "David Park", avatar: "DP", content: "mentioned you in a post", time: "3h", read: true, postPreview: "@yourhandle great thread on container queries, check this out..." },
  { id: 5, type: "like", user: "Lisa Wang", avatar: "LW", content: "liked your post", time: "5h", read: true, postPreview: "Working on something exciting with the new React Server Components..." },
  { id: 6, type: "follow", user: "Emma Wilson", avatar: "EW", content: "followed you", time: "8h", read: true },
  { id: 7, type: "like", user: "James Lee", avatar: "JL", content: "liked your post", time: "1d", read: true, postPreview: "Working on something exciting with the new React Server Components..." },
  { id: 8, type: "repost", user: "Priya Sharma", avatar: "PS", content: "reposted your post", time: "1d", read: true, postPreview: "Working on something exciting with the new React Server Components..." },
];

export const currentProfile: UserProfile = {
  name: "You",
  handle: "@yourhandle",
  avatar: "U",
  bio: "Full-stack developer building beautiful interfaces. Open source enthusiast. Coffee addict.",
  location: "San Francisco, CA",
  website: "yoursite.dev",
  joinDate: "Joined March 2023",
  following: 342,
  followers: 1247,
};

export const PROFILES: UserProfile[] = [
  currentProfile,
  {
    name: "Sarah Chen",
    handle: "@sarahchen",
    avatar: "SC",
    bio: "Design systems lead. Building accessible component libraries and writing about the craft of shipping them.",
    location: "Seattle, WA",
    website: "sarahchen.design",
    joinDate: "Joined January 2021",
    following: 512,
    followers: 18400,
  },
  {
    name: "Alex Rivera",
    handle: "@alexrivera",
    avatar: "AR",
    bio: "TypeScript maximalist. Staff engineer, occasional conference speaker, reluctant hot-take author.",
    location: "Austin, TX",
    website: "alexrivera.dev",
    joinDate: "Joined June 2019",
    following: 289,
    followers: 9230,
  },
  {
    name: "Mika Tanaka",
    handle: "@mikatanaka",
    avatar: "MT",
    bio: "Product designer. Morning runner, sunset collector, chronic note taker.",
    location: "Portland, OR",
    website: "mikatanaka.studio",
    joinDate: "Joined September 2020",
    following: 401,
    followers: 5210,
  },
  {
    name: "David Park",
    handle: "@davidpark",
    avatar: "DP",
    bio: "Frontend platform engineer. CSS, container queries, and the parts of the browser nobody documents.",
    location: "New York, NY",
    website: "davidpark.io",
    joinDate: "Joined February 2018",
    following: 233,
    followers: 7680,
  },
  {
    name: "Lisa Wang",
    handle: "@lisawang",
    avatar: "LW",
    bio: "Engineering manager. Hiring for curiosity, not trivia. Still reviews pull requests on Fridays.",
    location: "San Francisco, CA",
    website: "lisawang.work",
    joinDate: "Joined April 2017",
    following: 618,
    followers: 24100,
  },
  {
    name: "Emma Wilson",
    handle: "@emmawilson",
    avatar: "EW",
    bio: "UX Designer at Figma",
    location: "Brooklyn, NY",
    website: "emmawilson.design",
    joinDate: "Joined May 2021",
    following: 312,
    followers: 4320,
  },
  {
    name: "James Lee",
    handle: "@jameslee",
    avatar: "JL",
    bio: "Full-stack developer",
    location: "Chicago, IL",
    website: "jameslee.codes",
    joinDate: "Joined November 2019",
    following: 275,
    followers: 1890,
  },
  {
    name: "Priya Sharma",
    handle: "@priyasharma",
    avatar: "PS",
    bio: "DevRel at Vercel",
    location: "London, UK",
    website: "priyasharma.dev",
    joinDate: "Joined March 2020",
    following: 508,
    followers: 11200,
  },
  {
    name: "Carlos Ruiz",
    handle: "@carlosruiz",
    avatar: "CR",
    bio: "Open source maintainer",
    location: "Madrid, Spain",
    website: "carlosruiz.xyz",
    joinDate: "Joined August 2016",
    following: 190,
    followers: 6740,
  },
  {
    name: "Nina Patel",
    handle: "@ninapatel",
    avatar: "NP",
    bio: "Frontend architect",
    location: "Toronto, Canada",
    website: "ninapatel.ca",
    joinDate: "Joined July 2018",
    following: 364,
    followers: 5100,
  },
];

export function formatCount(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  return String(n);
}

export function profileSlug(handle: string): string {
  return handle.replace(/^@/, "");
}

export function profileHref(handle: string): string {
  return `${TEMPLATE_BASE}/profile/${profileSlug(handle)}`;
}

export function getProfile(handleOrSlug: string): UserProfile | undefined {
  const slug = profileSlug(handleOrSlug).toLowerCase();
  return PROFILES.find(
    (profile) => profileSlug(profile.handle).toLowerCase() === slug
  );
}

export function postsByHandle(posts: Post[], handle: string): Post[] {
  return posts.filter((post) => post.handle === handle);
}

export function trendId(tag: string): string {
  return `trend-${tag.replace(/^#/, "").toLowerCase()}`;
}

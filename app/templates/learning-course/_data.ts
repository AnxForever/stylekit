export const SITE = {
  name: "LearnHub",
  tagline: "Practical courses for people who build.",
  description:
    "An online course platform with progress tracking, a lesson player, notes, achievements, and a course catalog.",
  email: "hello@learnhub.example",
  supportEmail: "support@learnhub.example",
  location: "Remote-first, based in Singapore",
  level: "Level 5",
  learnerInitial: "J",
  launched: "2025",
} as const;

export const COURSE_CATEGORIES = ["Programming", "Design", "Data Science", "Business"] as const;

export type CourseCategory = (typeof COURSE_CATEGORIES)[number];
export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export interface Lesson {
  title: string;
  duration: string;
  completed?: boolean;
  current?: boolean;
}

export interface Course {
  slug: string;
  title: string;
  instructor: string;
  instructorTitle: string;
  instructorBio: string;
  progress: number;
  lessons: number;
  completed: number;
  duration: string;
  rating: number;
  students: number;
  gradient: string;
  category: CourseCategory;
  level: CourseLevel;
  summary: string;
  outcomes: string[];
  curriculum: Lesson[];
}

export const CURRENT_LESSONS: Lesson[] = [
  { title: "Generic Constraints", duration: "18 min", completed: true, current: false },
  { title: "Conditional Types", duration: "22 min", completed: true, current: false },
  { title: "Template Literal Types", duration: "15 min", completed: true, current: false },
  { title: "Mapped Types Deep Dive", duration: "25 min", completed: false, current: true },
  { title: "Discriminated Unions", duration: "20 min", completed: false, current: false },
  { title: "Type Guards & Narrowing", duration: "17 min", completed: false, current: false },
  { title: "Recursive Types", duration: "30 min", completed: false, current: false },
  { title: "Module Augmentation", duration: "12 min", completed: false, current: false },
];

export const COURSES: Course[] = [
  {
    slug: "advanced-typescript-patterns",
    title: "Advanced TypeScript Patterns",
    instructor: "Sarah Chen",
    instructorTitle: "Staff Engineer, Type Systems",
    instructorBio:
      "Sarah has spent a decade on developer tooling and type-heavy codebases. She teaches the patterns she uses to keep large TypeScript projects readable.",
    progress: 68,
    lessons: 24,
    completed: 16,
    duration: "12h 30m",
    rating: 4.9,
    students: 3420,
    gradient: "bg-gradient-to-br from-blue-500 to-indigo-600",
    category: "Programming",
    level: "Advanced",
    summary:
      "Go beyond the basics of TypeScript and learn to model complex domains with generics, conditional types, and mapped types.",
    outcomes: [
      "Design generic APIs with constraints that stay readable",
      "Compose conditional and mapped types without losing inference",
      "Model discriminated unions that exhaustiveness checks can verify",
      "Ship type utilities your team can actually maintain",
    ],
    curriculum: CURRENT_LESSONS,
  },
  {
    slug: "ui-ux-design-fundamentals",
    title: "UI/UX Design Fundamentals",
    instructor: "Marcus Rivera",
    instructorTitle: "Design Lead, Northlight Studio",
    instructorBio:
      "Marcus leads product design at a small studio and has shipped interface systems for fintech, health, and civic tools.",
    progress: 45,
    lessons: 18,
    completed: 8,
    duration: "8h 15m",
    rating: 4.7,
    students: 5180,
    gradient: "bg-gradient-to-br from-purple-500 to-pink-600",
    category: "Design",
    level: "Beginner",
    summary:
      "A practical introduction to interface design: layout, type, color, and the small interaction decisions that make a product feel considered.",
    outcomes: [
      "Build layouts on a consistent grid and spacing scale",
      "Pair typefaces and set a readable hierarchy",
      "Use color and contrast with intent, not decoration",
      "Prototype and test an interaction before polishing it",
    ],
    curriculum: [
      { title: "Reading an Interface", duration: "16 min" },
      { title: "Grids and Spacing Scales", duration: "21 min" },
      { title: "Type Hierarchy in Practice", duration: "19 min" },
      { title: "Color, Contrast, and States", duration: "24 min" },
      { title: "Components That Hold Up", duration: "18 min" },
      { title: "Interaction and Motion Basics", duration: "22 min" },
      { title: "Prototyping a Flow", duration: "20 min" },
      { title: "Running a Usability Test", duration: "17 min" },
    ],
  },
  {
    slug: "machine-learning-with-python",
    title: "Machine Learning with Python",
    instructor: "Dr. Yuki Tanaka",
    instructorTitle: "Machine Learning Researcher",
    instructorBio:
      "Yuki researches applied machine learning and has taught Python and statistics to working engineers for six years.",
    progress: 22,
    lessons: 32,
    completed: 7,
    duration: "20h 45m",
    rating: 4.8,
    students: 8920,
    gradient: "bg-gradient-to-br from-emerald-500 to-teal-600",
    category: "Data Science",
    level: "Intermediate",
    summary:
      "From linear models to neural networks: build, evaluate, and debug machine learning systems in Python with real datasets.",
    outcomes: [
      "Prepare and validate datasets without leaking information",
      "Train and compare baseline models with scikit-learn",
      "Diagnose overfitting with the right metrics",
      "Package a model behind a simple inference API",
    ],
    curriculum: [
      { title: "Framing a Learning Problem", duration: "22 min" },
      { title: "Data Cleaning and Splits", duration: "28 min" },
      { title: "Linear and Logistic Baselines", duration: "26 min" },
      { title: "Feature Pipelines", duration: "24 min" },
      { title: "Trees, Forests, and Boosting", duration: "31 min" },
      { title: "Metrics That Match the Goal", duration: "23 min" },
      { title: "Intro to Neural Networks", duration: "35 min" },
      { title: "Serving a Model Safely", duration: "27 min" },
    ],
  },
  {
    slug: "product-management-essentials",
    title: "Product Management Essentials",
    instructor: "Alex Thompson",
    instructorTitle: "Product Director",
    instructorBio:
      "Alex has led product teams from seed-stage tools to platform products, with a focus on discovery and clear decision-making.",
    progress: 90,
    lessons: 15,
    completed: 13,
    duration: "6h 20m",
    rating: 4.6,
    students: 2150,
    gradient: "bg-gradient-to-br from-amber-500 to-orange-600",
    category: "Business",
    level: "Intermediate",
    summary:
      "Learn how product teams decide what to build: discovery, prioritization, specs, and the metrics that keep a roadmap honest.",
    outcomes: [
      "Run discovery interviews that produce decisions",
      "Prioritize a roadmap with clear trade-offs",
      "Write specs engineers can build from",
      "Choose metrics that reflect real user value",
    ],
    curriculum: [
      { title: "What Product Managers Actually Do", duration: "15 min" },
      { title: "Discovery Interviews", duration: "20 min" },
      { title: "Problem Statements and Jobs", duration: "18 min" },
      { title: "Prioritization Without Politics", duration: "22 min" },
      { title: "Writing a Useful Spec", duration: "19 min" },
      { title: "Working With Design and Engineering", duration: "17 min" },
      { title: "Metrics and Guardrails", duration: "21 min" },
      { title: "Shipping, Learning, Repeating", duration: "16 min" },
    ],
  },
];

export interface Note {
  text: string;
  timestamp: string;
}

export const NOTES: Note[] = [
  {
    text: "Generic constraints limit the types that can be used as type arguments. Use 'extends' keyword.",
    timestamp: "Lesson 1, 03:45",
  },
  {
    text: "Conditional types follow the pattern: T extends U ? X : Y. They are distributive over unions.",
    timestamp: "Lesson 2, 08:12",
  },
  {
    text: "Template literal types can construct new string types. Combine with mapped types for powerful patterns.",
    timestamp: "Lesson 3, 05:30",
  },
];

export type BadgeIcon = "trophy" | "star" | "graduationCap" | "fileText";

export interface Badge {
  name: string;
  description: string;
  icon: BadgeIcon;
  earned: boolean;
}

export const BADGES: Badge[] = [
  { name: "Quick Learner", description: "Complete 5 lessons in one day", icon: "trophy", earned: true },
  { name: "Consistent", description: "7-day learning streak", icon: "star", earned: true },
  { name: "Scholar", description: "Complete a full course", icon: "graduationCap", earned: false },
  { name: "Note Taker", description: "Write 20 notes", icon: "fileText", earned: false },
];

export const PLATFORM_STORY = [
  "LearnHub started as a shared notes folder between four people teaching part-time. The lessons were too long, the slides were too pretty, and almost nothing survived the week after a workshop.",
  "So we rebuilt the format around the work: one idea per lesson, one small exercise at the end, and a dashboard that shows what you finished instead of what you watched. The first four courses still follow that shape.",
  "Today the platform is a small, deliberately limited catalog. Every course is taught by someone who still ships the work they teach, and every lesson is reviewed by a second practitioner before it goes live.",
];

export const PLATFORM_STATS = [
  { value: "19,670", label: "Learners enrolled" },
  { value: "4.8", label: "Average course rating" },
  { value: "56%", label: "Average completion" },
  { value: SITE.launched, label: "Platform launched" },
];

export const TEACHING_PRINCIPLES = [
  {
    title: "Short lessons, real projects",
    body: "Every lesson ends with something you can apply to the work in front of you. No 90-minute lectures, no theory that never leaves the slide deck.",
  },
  {
    title: "Progress you can see",
    body: "Completion, notes, streaks, and lesson checkmarks are part of the course, not decoration. The dashboard answers one question: what should I open next?",
  },
  {
    title: "Instructors who still build",
    body: "Courses are taught by practitioners who use the material in their own work, and each lesson is reviewed by a second person before release.",
  },
];

export const CONTACT_CHANNELS = [
  { label: "General questions", value: SITE.email },
  { label: "Course support", value: SITE.supportEmail },
  { label: "Partnerships", value: "partners@learnhub.example" },
];

export function getCourse(slug: string) {
  return COURSES.find((course) => course.slug === slug);
}

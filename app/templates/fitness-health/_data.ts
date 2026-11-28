import {
  Activity,
  Award,
  Dumbbell,
  Flame,
  Footprints,
  Heart,
  Moon,
  Zap,
  type LucideIcon,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Site
// ---------------------------------------------------------------------------

export const FITNESS_SITE = {
  name: "FitPulse",
  eyebrow: "Training studio",
  tagline: "Training that fits the week you actually have.",
  description:
    "FitPulse is a small coaching studio for strength, endurance, and mobility. Six structured programs, weekly check-ins, and a dashboard that keeps the numbers honest.",
  email: "hello@fitpulse.studio",
  phone: "+1 (415) 555-0142",
  address: "88 Mission Row, San Francisco, CA",
  hours: "Mon-Fri 5:30 AM - 9:00 PM, Sat-Sun 7:00 AM - 4:00 PM",
  established: "2016",
} as const;

export type FitnessPageKey = "home" | "programs" | "about" | "policies";

export const FITNESS_NAV: ReadonlyArray<{ key: "home" | "programs" | "about"; label: string; href: string }> = [
  { key: "home", label: "Home", href: "/templates/fitness-health" },
  { key: "programs", label: "Programs", href: "/templates/fitness-health/programs" },
  { key: "about", label: "About", href: "/templates/fitness-health/about" },
];

export const FITNESS_LEGAL_LINKS: ReadonlyArray<{ label: string; href: string }> = [
  { label: "Privacy", href: "/templates/fitness-health/policies#privacy" },
  { label: "Terms", href: "/templates/fitness-health/policies#terms" },
  { label: "Support", href: "/templates/fitness-health/policies#support" },
];

// ---------------------------------------------------------------------------
// Dashboard
// ---------------------------------------------------------------------------

export type Intensity = "Low" | "Medium" | "High";

export interface FitnessStat {
  label: string;
  value: string;
  target: string;
  icon: LucideIcon;
  color: string;
  bg: string;
  progress: number;
}

export const FITNESS_STATS: FitnessStat[] = [
  { label: "Steps", value: "8,432", target: "10,000", icon: Footprints, color: "text-blue-500", bg: "bg-blue-50", progress: 84 },
  { label: "Calories", value: "1,847", target: "2,200", icon: Flame, color: "text-orange-500", bg: "bg-orange-50", progress: 84 },
  { label: "Heart Rate", value: "72", target: "bpm", icon: Heart, color: "text-red-500", bg: "bg-red-50", progress: 72 },
  { label: "Sleep", value: "7.2", target: "8h goal", icon: Moon, color: "text-indigo-500", bg: "bg-indigo-50", progress: 90 },
];

export interface FitnessWorkout {
  name: string;
  type: string;
  duration: string;
  calories: number;
  date: string;
  intensity: Intensity;
}

export const FITNESS_WORKOUTS: FitnessWorkout[] = [
  { name: "Morning Run", type: "Cardio", duration: "32 min", calories: 320, date: "Today", intensity: "Medium" },
  { name: "Upper Body Strength", type: "Strength", duration: "45 min", calories: 280, date: "Today", intensity: "High" },
  { name: "Yoga Flow", type: "Flexibility", duration: "30 min", calories: 150, date: "Yesterday", intensity: "Low" },
  { name: "HIIT Circuit", type: "Cardio", duration: "25 min", calories: 380, date: "Yesterday", intensity: "High" },
  { name: "Leg Day", type: "Strength", duration: "50 min", calories: 310, date: "2 days ago", intensity: "High" },
  { name: "Swimming", type: "Cardio", duration: "40 min", calories: 400, date: "3 days ago", intensity: "Medium" },
];

export const FITNESS_WEEKLY: ReadonlyArray<{ day: string; value: number }> = [
  { day: "Mon", value: 65 },
  { day: "Tue", value: 80 },
  { day: "Wed", value: 45 },
  { day: "Thu", value: 90 },
  { day: "Fri", value: 70 },
  { day: "Sat", value: 55 },
  { day: "Sun", value: 40 },
];

export const FITNESS_PERIODS = ["This Week", "Last Week", "This Month"] as const;

export const FITNESS_GOALS: ReadonlyArray<{ name: string; progress: number; deadline: string }> = [
  { name: "Run 5K under 25 min", progress: 78, deadline: "Mar 15" },
  { name: "Bench press 100kg", progress: 65, deadline: "Apr 1" },
  { name: "30-day yoga streak", progress: 43, deadline: "Feb 28" },
  { name: "Lose 3kg body fat", progress: 55, deadline: "Mar 30" },
];

export interface FitnessAchievement {
  name: string;
  description: string;
  icon: LucideIcon;
  earned: boolean;
}

export const FITNESS_ACHIEVEMENTS: FitnessAchievement[] = [
  { name: "Early Bird", description: "5 workouts before 7 AM", icon: Zap, earned: true },
  { name: "Iron Will", description: "30-day streak", icon: Award, earned: true },
  { name: "Cardio King", description: "100km total running", icon: Activity, earned: false },
  { name: "Powerlifter", description: "Bench press 1.5x body weight", icon: Dumbbell, earned: false },
];

export interface FitnessMacro {
  label: string;
  current: number;
  target: number;
  color: string;
  unit: string;
}

export const FITNESS_MACROS: FitnessMacro[] = [
  { label: "Protein", current: 95, target: 140, color: "bg-blue-500", unit: "g" },
  { label: "Carbs", current: 180, target: 250, color: "bg-amber-500", unit: "g" },
  { label: "Fat", current: 52, target: 70, color: "bg-red-500", unit: "g" },
  { label: "Fiber", current: 18, target: 30, color: "bg-green-500", unit: "g" },
];

export interface FitnessMeal {
  meal: string;
  time: string;
  items: string[];
  cal: number;
}

export const FITNESS_MEALS: FitnessMeal[] = [
  { meal: "Breakfast", time: "7:30 AM", items: ["Oatmeal with berries", "Protein shake"], cal: 420 },
  { meal: "Snack", time: "10:00 AM", items: ["Greek yogurt", "Almonds"], cal: 280 },
  { meal: "Lunch", time: "12:30 PM", items: ["Grilled chicken salad", "Brown rice"], cal: 580 },
  { meal: "Post-Workout", time: "3:00 PM", items: ["Protein bar", "Banana"], cal: 320 },
  { meal: "Dinner", time: "7:00 PM", items: ["Salmon", "Sweet potato", "Vegetables"], cal: 650 },
];

export const FITNESS_WATER = { filled: 5, total: 8 } as const;

export const FITNESS_CALORIES = { consumed: "2,250", goal: "2,400" } as const;

export const FITNESS_EXERCISES: ReadonlyArray<{ name: string; sets: string }> = [
  { name: "Warm-up", sets: "1 x 5 min" },
  { name: "Main Exercise A", sets: "4 x 12 reps" },
  { name: "Main Exercise B", sets: "3 x 10 reps" },
  { name: "Superset Circuit", sets: "3 rounds" },
  { name: "Cool-down Stretch", sets: "1 x 5 min" },
];

export const FITNESS_HEART_RATE = [45, 60, 78, 92, 88, 95, 82, 70, 65, 55, 48, 42];

export function intensityColor(intensity: Intensity): string {
  if (intensity === "Low") return "text-green-600 bg-green-50";
  if (intensity === "Medium") return "text-amber-600 bg-amber-50";
  return "text-red-600 bg-red-50";
}

// ---------------------------------------------------------------------------
// Programs
// ---------------------------------------------------------------------------

export type ProgramType = "Cardio" | "Strength" | "Flexibility";
export type ProgramLevel = "All levels" | "Beginner" | "Intermediate" | "Advanced";

export interface ProgramSession {
  day: string;
  time: string;
  focus: string;
  duration: string;
}

export interface Program {
  slug: string;
  name: string;
  type: ProgramType;
  level: ProgramLevel;
  intensity: Intensity;
  duration: string;
  price: number;
  dropIn: number;
  calories: number;
  coachSlug: string;
  summary: string;
  description: string;
  outcomes: string[];
  includes: string[];
  schedule: ProgramSession[];
}

export const FITNESS_PROGRAMS: Program[] = [
  {
    slug: "morning-run-club",
    name: "Morning Run Club",
    type: "Cardio",
    level: "All levels",
    intensity: "Medium",
    duration: "8 weeks",
    price: 49,
    dropIn: 18,
    calories: 320,
    coachSlug: "maya-chen",
    summary: "Easy-paced group runs that build an aerobic base before the workday starts.",
    description:
      "Three mornings a week we meet at the studio door and run the waterfront loop together. The pace stays conversational, the mileage climbs slowly, and nobody gets dropped. By week eight the 5K time on your dashboard is a byproduct of showing up, not the point of it.",
    outcomes: [
      "A steady 25-30 km weekly base",
      "A 5K time trial in week eight",
      "A warm-up and stride routine you can repeat alone",
    ],
    includes: [
      "3 coached sessions per week",
      "Weekly pace targets in the dashboard",
      "Studio shower and locker access",
      "Program group chat with your coach",
    ],
    schedule: [
      { day: "Monday", time: "6:00 AM", focus: "Easy waterfront loop", duration: "40 min" },
      { day: "Wednesday", time: "6:00 AM", focus: "Tempo intervals", duration: "35 min" },
      { day: "Saturday", time: "7:30 AM", focus: "Long run and mobility", duration: "60 min" },
    ],
  },
  {
    slug: "upper-body-strength",
    name: "Upper Body Strength",
    type: "Strength",
    level: "Intermediate",
    intensity: "High",
    duration: "10 weeks",
    price: 69,
    dropIn: 24,
    calories: 280,
    coachSlug: "andre-silva",
    summary: "Four focused lifting sessions a week for pressing, pulling, and shoulder health.",
    description:
      "A barbell progression for people who already know the lifts and want a plan that holds them accountable. Each week pairs a heavy day with a volume day, then closes with accessory work that keeps your shoulders and elbows in the program. Loads are written per person, not per group.",
    outcomes: [
      "A tested 1-3 rep max on bench and row",
      "Cleaner pressing mechanics under load",
      "A repeatable warm-up for heavy days",
    ],
    includes: [
      "4 coached sessions per week",
      "Individual load sheet updated each block",
      "Video review of one lift per week",
      "Access to the open gym floor",
    ],
    schedule: [
      { day: "Monday", time: "6:30 PM", focus: "Press and pull, heavy", duration: "50 min" },
      { day: "Tuesday", time: "6:30 PM", focus: "Upper volume and arms", duration: "45 min" },
      { day: "Thursday", time: "6:30 PM", focus: "Bench technique", duration: "50 min" },
      { day: "Sunday", time: "9:00 AM", focus: "Accessory and shoulder care", duration: "40 min" },
    ],
  },
  {
    slug: "yoga-flow",
    name: "Yoga Flow",
    type: "Flexibility",
    level: "All levels",
    intensity: "Low",
    duration: "6 weeks",
    price: 39,
    dropIn: 15,
    calories: 150,
    coachSlug: "priya-raman",
    summary: "Slow, structured flows for hips, spine, and the breath between sets.",
    description:
      "Thirty minutes, three times a week, built for people who lift or run the rest of the week. Every class opens with breath work, moves through a short standing sequence, and ends on the floor. Props are provided and modifications are offered before you have to ask.",
    outcomes: [
      "A twenty-minute home flow you can run alone",
      "More comfortable hips and thoracic rotation",
      "A breathing drill for rest days",
    ],
    includes: [
      "3 studio classes per week",
      "Recorded flows for missed sessions",
      "Mat, blocks, and straps on site",
      "Monthly mobility assessment",
    ],
    schedule: [
      { day: "Tuesday", time: "7:00 AM", focus: "Hips and hamstrings", duration: "30 min" },
      { day: "Thursday", time: "7:00 AM", focus: "Spine and shoulders", duration: "30 min" },
      { day: "Sunday", time: "5:00 PM", focus: "Restorative flow", duration: "40 min" },
    ],
  },
  {
    slug: "hiit-circuit",
    name: "HIIT Circuit",
    type: "Cardio",
    level: "Advanced",
    intensity: "High",
    duration: "4 weeks",
    price: 59,
    dropIn: 20,
    calories: 380,
    coachSlug: "andre-silva",
    summary: "Short lunchtime intervals with a strength bias and a hard stop at 25 minutes.",
    description:
      "A four-week block of circuits that alternate a loaded station with a conditioning station. Rounds are capped, rest is measured, and the whole session fits inside a lunch break. This is the program for people who are already training regularly and want a sharper engine without losing strength.",
    outcomes: [
      "Faster recovery between hard efforts",
      "A measurable improvement in circuit rounds",
      "A short session you can repeat while travelling",
    ],
    includes: [
      "3 coached lunchtime sessions per week",
      "Heart-rate zones in the dashboard",
      "Weekly circuit scorecard",
      "Towel service and locker access",
    ],
    schedule: [
      { day: "Monday", time: "12:15 PM", focus: "Loaded circuit A", duration: "25 min" },
      { day: "Wednesday", time: "12:15 PM", focus: "Sled and carry intervals", duration: "25 min" },
      { day: "Friday", time: "12:15 PM", focus: "Loaded circuit B", duration: "25 min" },
    ],
  },
  {
    slug: "leg-day-protocol",
    name: "Leg Day Protocol",
    type: "Strength",
    level: "Intermediate",
    intensity: "High",
    duration: "8 weeks",
    price: 65,
    dropIn: 22,
    calories: 310,
    coachSlug: "andre-silva",
    summary: "Two heavy lower-body sessions a week built around the squat and the hinge.",
    description:
      "Lower-body strength without the guesswork. One session leads with a squat pattern, the other with a hinge, and both finish with unilateral work that exposes the side you have been avoiding. You will squat twice a week, but not the same way twice.",
    outcomes: [
      "A heavier, more stable back squat",
      "A deadlift you can brace for",
      "Better single-leg control on stairs and trails",
    ],
    includes: [
      "2 coached sessions per week",
      "Loading plan for the full eight weeks",
      "Squat and deadlift video review",
      "Recovery slot on the studio floor",
    ],
    schedule: [
      { day: "Tuesday", time: "6:30 PM", focus: "Squat focus", duration: "55 min" },
      { day: "Thursday", time: "6:30 PM", focus: "Hinge and unilateral", duration: "50 min" },
    ],
  },
  {
    slug: "swim-lab",
    name: "Swimming Lab",
    type: "Cardio",
    level: "All levels",
    intensity: "Medium",
    duration: "8 weeks",
    price: 55,
    dropIn: 20,
    calories: 400,
    coachSlug: "maya-chen",
    summary: "Technique-first pool sessions for runners, lifters, and anyone chasing a quieter engine.",
    description:
      "Two sessions a week in the 25-metre studio pool. The first is all technique: catch, rotation, and breathing on a fixed rhythm. The second takes those drills into short sets. If you can swim a length without stopping, you belong here; if you cannot, the coach will meet you at the shallow end.",
    outcomes: [
      "A repeatable 400-metre swim",
      "Fewer strokes per length",
      "A pool warm-up that carries into open water",
    ],
    includes: [
      "2 coached pool sessions per week",
      "Kickboard, pull buoy, and fins provided",
      "Stroke video review in week two",
      "Open water session in week seven",
    ],
    schedule: [
      { day: "Tuesday", time: "7:00 PM", focus: "Technique and drills", duration: "45 min" },
      { day: "Saturday", time: "8:00 AM", focus: "Set work and open water skills", duration: "50 min" },
    ],
  },
];

export interface Coach {
  slug: string;
  name: string;
  role: string;
  focus: string;
  initials: string;
  bio: string;
  certifications: string[];
}

export const FITNESS_COACHES: Coach[] = [
  {
    slug: "maya-chen",
    name: "Maya Chen",
    role: "Endurance coach",
    focus: "Running, swimming, aerobic base",
    initials: "MC",
    bio: "Maya has coached runners and triathletes for twelve years, most of them on the same waterfront loop this studio still uses. She writes paces in ranges, not absolutes, and would rather you finish a session slightly under than miss the next one.",
    certifications: ["USATF Level 2 Endurance", "Swim Smooth Coach", "Adult CPR and AED"],
  },
  {
    slug: "andre-silva",
    name: "Andre Silva",
    role: "Strength coach",
    focus: "Barbell strength, hypertrophy, return to lifting",
    initials: "AS",
    bio: "Andre came to coaching from competitive powerlifting and a decade of gym floors. He is patient with technique and impatient with exercises nobody can explain. Every program he writes starts with a movement you can already do well.",
    certifications: ["NSCA Certified Strength Coach", "USA Weightlifting Level 1", "Precision Nutrition Level 1"],
  },
  {
    slug: "priya-raman",
    name: "Priya Raman",
    role: "Mobility and recovery coach",
    focus: "Yoga, breathwork, joint mobility",
    initials: "PR",
    bio: "Priya teaches the classes that make the rest of the week possible. Her flows are short, specific, and built around the joints her clients actually complain about. She keeps a folder of modifications for every pose and uses all of them.",
    certifications: ["RYT-500 Yoga Alliance", "FRC Mobility Specialist", "Breathwork Facilitator"],
  },
];

export const FITNESS_METHOD: ReadonlyArray<{ step: string; title: string; body: string }> = [
  {
    step: "01",
    title: "Assess",
    body: "A ninety-minute first session covers movement, current load, and the week you actually have. You leave with numbers, not opinions.",
  },
  {
    step: "02",
    title: "Program",
    body: "Your coach picks one of the six programs and adjusts the sessions around your schedule. No program is sold as one-size-fits-all.",
  },
  {
    step: "03",
    title: "Train",
    body: "Coached sessions run in small groups of six or fewer. Loads, paces, and rest are written on the board before you arrive.",
  },
  {
    step: "04",
    title: "Review",
    body: "Every four weeks the dashboard numbers and the session notes get read together. The plan changes when the evidence does.",
  },
];

export function getFitnessProgram(slug: string) {
  return FITNESS_PROGRAMS.find((program) => program.slug === slug);
}

export function getFitnessCoach(slug: string) {
  return FITNESS_COACHES.find((coach) => coach.slug === slug);
}

export function formatPrice(value: number) {
  return `$${value}`;
}

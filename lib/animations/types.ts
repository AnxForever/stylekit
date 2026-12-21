/**
 * Animation module type definitions
 *
 * Separate from DesignStyle: styles target visual appearance,
 * animations target motion effects. Completely different data models.
 */

export type AnimationCategory =
  | "entrance"
  | "exit"
  | "hover"
  | "pointer"
  | "scroll"
  | "text"
  | "loading"
  | "background"
  | "transition"
  | "micro-interaction";

export type AnimationTrigger =
  | "on-mount"
  | "on-scroll"
  | "on-hover"
  | "on-click"
  | "continuous"
  | "manual";

export interface AnimationCodeSnippet {
  label: string;
  language: "css" | "tsx";
  code: string;
}

export type PlaygroundMode = "keyframe" | "js-driven" | "scroll-driven";

export interface Animation {
  slug: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  category: AnimationCategory;
  tags: string[];
  trigger: AnimationTrigger;
  difficulty: "beginner" | "intermediate" | "advanced";
  duration: string;
  easing: string;
  cssProperties: string[];
  isGPUAccelerated: boolean;
  codeSnippets: AnimationCodeSnippet[];
  attribution?: { source: string; author: string; license: string; url: string };
  previewBg?: "dark" | "light" | "gradient";
  keywords: string[];
  useCases: string[];
  relatedAnimations?: string[];
  recommendedStyles?: string[];
  playgroundMode?: PlaygroundMode;
  intensity?: "low" | "medium" | "high";
  input?: "pointer-fine" | "pointer-any" | "mouse" | "touch";
  performanceNotes?: string;
  accessibilityNotes?: string;
  recommendedUseCases?: string[];
}

export interface AnimationMeta {
  slug: string;
  name: string;
  nameEn: string;
  description: string;
  category: AnimationCategory;
  tags: string[];
  trigger: AnimationTrigger;
  difficulty: "beginner" | "intermediate" | "advanced";
  duration: string;
  attribution?: Animation["attribution"];
  keywords: string[];
  playgroundMode?: PlaygroundMode;
  intensity?: "low" | "medium" | "high";
  input?: "pointer-fine" | "pointer-any" | "mouse" | "touch";
}

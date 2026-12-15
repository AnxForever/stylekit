import { promptTopics } from ".";
import { getPromptTopicHref } from "./routes";
import { getStyleScenarios } from "@/lib/styles/scenarios";
import type { StyleMeta } from "@/lib/styles/meta";

const DIRECT_TOPIC_BY_STYLE: Record<string, string> = {
  glassmorphism: "glassmorphism",
  "dark-mode": "dark-mode",
  "minimalist-flat": "minimalist",
  "neo-brutalist": "neo-brutalist",
  "corporate-clean": "corporate-saas",
  "stripe-style": "corporate-saas",
  "linear-style": "corporate-saas",
  "retro-vintage": "retro-vintage",
  y2k: "retro-vintage",
  "frutiger-aero": "retro-vintage",
  "anime-aesthetic": "anime-manga",
  "swiss-style": "minimalist",
  editorial: "minimalist",
  cyberpunk: "cyberpunk",
  "neon-tokyo": "cyberpunk",
  "sci-fi-hud": "cyberpunk",
  "japanese-fresh": "japanese-aesthetic",
};

export interface RelatedPromptTopic {
  slug: string;
  href: string;
  titleEn: string;
  titleZh: string;
  descriptionEn: string;
  descriptionZh: string;
  promptCount: number;
}

export function getPromptTopicsForStyle(
  style: Pick<StyleMeta, "slug" | "tags">,
  limit = 3
): RelatedPromptTopic[] {
  const scenarios = getStyleScenarios(style as StyleMeta, 3);
  const candidates: string[] = [];

  const direct = DIRECT_TOPIC_BY_STYLE[style.slug];
  if (direct) candidates.push(direct);
  if (style.tags?.includes("dark-theme")) candidates.push("dark-mode");
  if (scenarios.some((scenario) => scenario === "dashboard" || scenario === "admin")) {
    candidates.push("dashboard-design");
  }
  if (scenarios.some((scenario) => ["marketing", "saas", "ecommerce"].includes(scenario))) {
    candidates.push("landing-page");
  }
  if (scenarios.some((scenario) => ["portfolio", "blog", "editorial", "docs"].includes(scenario))) {
    candidates.push("minimalist");
  }
  if (style.tags?.includes("anime-aesthetic")) candidates.push("anime-manga");
  if (style.tags?.includes("retro")) candidates.push("retro-vintage");
  const seen = new Set<string>();
  const selected = candidates
    .filter((slug) => {
      if (seen.has(slug)) return false;
      seen.add(slug);
      return true;
    })
    .slice(0, Math.max(0, limit - 1));
  selected.push("tailwind-ui");

  return selected
    .map((slug) => promptTopics.find((topic) => topic.slug === slug))
    .filter((topic): topic is NonNullable<typeof topic> => topic !== undefined)
    .slice(0, limit)
    .map((topic) => ({
      slug: topic.slug,
      href: getPromptTopicHref(topic.slug),
      titleEn: topic.titleEn,
      titleZh: topic.titleZh,
      descriptionEn: topic.descriptionEn,
      descriptionZh: topic.descriptionZh,
      promptCount: topic.prompts.length,
    }));
}

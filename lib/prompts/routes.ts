export function getPromptTopicHref(slug: string): string {
  if (slug === "dashboard-design") return "/dashboard-prompts";
  if (slug === "landing-page") return "/landing-page-prompts";
  if (slug === "tailwind-ui") return "/tailwind-ui-prompts";
  if (slug === "dark-mode") return "/dark-mode-ui-prompts";
  return `/prompts/${slug}`;
}

import { styles } from "@/lib/styles";
import { getStyleTokens } from "@/lib/styles/tokens-registry";
import { getStyleRecipes } from "@/lib/recipes";
import { localizedString } from "@/lib/styles/locale-content";
import { getSiteBaseUrl } from "@/lib/site-url";
import { getCanonicalDesignDocumentUrl } from "@/lib/ai-access/design-document-url";
import { listPromotedCommunityStyles } from "@/lib/styles/community-runtime";
import { promptTopics } from "@/lib/prompts";
import { getPromptTopicHref } from "@/lib/prompts/routes";

export const dynamic = "force-dynamic";

const BASE_URL = getSiteBaseUrl();

/**
 * /llms.md - Markdown variant of llms.txt
 *
 * Per the llms.txt specification (https://llmstxt.org/),
 * providing .md variants allows LLMs to parse content more effectively.
 */
export async function GET() {
  const sections: string[] = [];

  sections.push(`# StyleKit

> Open-source visual style library for AI-generated web interfaces with ${styles.length} curated styles and machine-readable constraints.

Use a style's design.md for its visual rules, component examples and implementation constraints. Layout and motion are separate choices.

- [Connect an agent through MCP](${BASE_URL}/en/developers) · [中文接入指南](${BASE_URL}/zh/developers). One connection covers the catalog.
- [Animation vocabulary](${BASE_URL}/en/animations/vocabulary) · [动效术语词典](${BASE_URL}/zh/animations/vocabulary). Match motion terms to live examples.
- [Interaction atlas](${BASE_URL}/en/animations/interactions) · [交互图鉴](${BASE_URL}/zh/animations/interactions). Compare triggers, feedback and reduced-motion behavior.

## Community

- [Style discussions and contributions](${BASE_URL}/en/community): Public feedback on existing styles and reviewed creator submissions. Comments are user feedback, not official guidance.
- [中文风格社区](${BASE_URL}/zh/community): 参与风格讨论、浏览社区投稿。

## Prompt References

- [UI prompt library](${BASE_URL}/en/ui-prompts) · [中文提示词库](${BASE_URL}/zh/ui-prompts): Task-based entry points for websites, dashboards, landing pages and implementation prompts.
${promptTopics.map((topic) => {
  const path = getPromptTopicHref(topic.slug);
  const examples = topic.prompts.slice(0, 3).map((prompt) => prompt.titleEn).join("; ");
  return `- [${topic.titleEn}](${BASE_URL}/en${path}) · [中文](${BASE_URL}/zh${path}): ${topic.descriptionEn} Includes ${topic.prompts.length} copy-ready examples, including ${examples}.`;
}).join("\n")}

## Available Styles

`);

  for (const style of styles) {
    const tokens = getStyleTokens(style.slug);
    const recipes = getStyleRecipes(style.slug);
    sections.push(
      `- [${style.nameEn}](${BASE_URL}/en/styles/${style.slug}): ${localizedString("en", style.description, style.descriptionEn)} ([design.md](${getCanonicalDesignDocumentUrl(BASE_URL, style.slug, "en")}); Tokens: ${tokens ? "Yes" : "No"}; Recipes: ${recipes ? "Yes" : "No"})`
    );
  }

  const promotedCommunityStyles = await listPromotedCommunityStyles();
  sections.push(`

## Promoted Community Styles

These approved community contributions were selected for the curated catalog. Their read-only Markdown endpoint remains available until a complete canonical design.md spec is authored.

`);

  for (const style of promotedCommunityStyles) {
    sections.push(
      `- [${style.nameEn || style.name}](${BASE_URL}/en/community/${style.slug}): ${style.descriptionEn || style.description} ([Markdown](${BASE_URL}/api/styles/${style.slug}/md); Category: ${style.category}; Tags: ${style.tags.join(", ")})\n`
    );
  }

  sections.push(`
## Core Workflows

### Path A: Style -> Rules -> Code

1. Browse preset styles in [Styles](${BASE_URL}/en/styles)
2. Copy the target style tokens, component recipes, and AI rules
3. Use those constraints in your editor or AI coding workflow

### Path B: Template -> Prompt -> Build

1. Choose a page structure from [Templates](${BASE_URL}/en/templates)
2. Copy a prompt from [UI Prompts](${BASE_URL}/en/ui-prompts) or a focused prompt page
3. Combine the template structure with the selected style rules

## Documentation

- [Generated catalog reference](${BASE_URL}/llms-full.txt): Larger machine-readable catalog export
- [GitHub repository](https://github.com/AnxForever/stylekit)
`);

  const content = sections.join("\n");

  return new Response(content, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Language": "en",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}

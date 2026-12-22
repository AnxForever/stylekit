// IDE Config File Export - Generate .cursorrules, Claude rules, Windsurf rules, etc.
// For integration with AI-powered coding tools

import type { DesignStyle } from "../styles";
import type { StyleTokens } from "../styles/tokens";
import { getStyleBySlug } from "../styles";
import { getStyleTokens } from "../styles/tokens-registry";
import { getStyleRecipes } from "../recipes";
import { localizedList, localizedString } from "../styles/locale-content";

export type IdeConfigFormat =
  | "cursorrules"
  | "claude-rules"
  | "windsurf-rules"
  | "generic";

interface StyleData {
  style: DesignStyle;
  tokens: StyleTokens | undefined;
  copy: StyleCopy;
}

interface StyleCopy {
  description: string;
  philosophy: string;
  doList: string[];
  dontList: string[];
  aiRules: string;
}

function resolveStyleData(slug: string): StyleData | null {
  const style = getStyleBySlug(slug);
  if (!style) return null;
  const tokens = getStyleTokens(slug);
  // Section headings are English, so the prose follows: English copy first,
  // Chinese only where a style has no translation yet.
  const copy: StyleCopy = {
    description: localizedString("en", style.description, style.descriptionEn),
    philosophy: localizedString("en", style.philosophy, style.philosophyEn),
    doList: localizedList("en", style.doList, style.doListEn),
    dontList: localizedList("en", style.dontList, style.dontListEn),
    aiRules: localizedString("en", style.aiRules, style.aiRulesEn),
  };
  return { style, tokens, copy };
}

function formatDoList(items: string[]): string {
  return items.map((item) => `- ${item}`).join("\n");
}

function formatTokenReference(tokens: StyleTokens): string {
  const lines: string[] = [];
  lines.push(`- Font (heading): ${tokens.typography.heading}`);
  lines.push(`- Font (body): ${tokens.typography.body}`);
  if (tokens.typography.mono) {
    lines.push(`- Font (mono): ${tokens.typography.mono}`);
  }
  // The type scale used to be missing here, so an agent reading .cursorrules
  // knew the radius and shadow of this style but had to guess every heading
  // size - the fastest way to drift off a style.
  lines.push(`- Type scale (hero): ${tokens.typography.sizes.hero}`);
  lines.push(`- Type scale (h1): ${tokens.typography.sizes.h1}`);
  lines.push(`- Type scale (h2): ${tokens.typography.sizes.h2}`);
  lines.push(`- Type scale (h3): ${tokens.typography.sizes.h3}`);
  lines.push(`- Type scale (body): ${tokens.typography.sizes.body}`);
  lines.push(`- Type scale (small): ${tokens.typography.sizes.small}`);
  lines.push(`- Border radius: ${tokens.border.radius}`);
  lines.push(`- Border width: ${tokens.border.width}`);
  lines.push(`- Border color: ${tokens.border.color}`);
  lines.push(`- Shadow (sm): ${tokens.shadow.sm}`);
  lines.push(`- Shadow (md): ${tokens.shadow.md}`);
  lines.push(`- Shadow (lg): ${tokens.shadow.lg}`);
  lines.push(`- Shadow (hover): ${tokens.shadow.hover}`);
  lines.push(`- Shadow (focus): ${tokens.shadow.focus}`);
  lines.push(`- Spacing (section): ${tokens.spacing.section}`);
  lines.push(`- Spacing (container): ${tokens.spacing.container}`);
  lines.push(`- Spacing (card): ${tokens.spacing.card}`);
  lines.push(`- Gap (sm/md/lg): ${tokens.spacing.gap.sm} / ${tokens.spacing.gap.md} / ${tokens.spacing.gap.lg}`);
  lines.push(`- Transition: ${tokens.interaction.transition}`);
  const hover =
    tokens.interaction.hoverTranslate ??
    tokens.interaction.hoverScale ??
    tokens.interaction.hoverOpacity;
  if (hover) lines.push(`- Hover: ${hover}`);
  if (tokens.interaction.active) {
    lines.push(`- Active: ${tokens.interaction.active}`);
  }
  return lines.join("\n");
}

function formatColorPalette(style: DesignStyle): string {
  const lines: string[] = [];
  lines.push(`- Primary: ${style.colors.primary}`);
  lines.push(`- Secondary: ${style.colors.secondary}`);
  for (let i = 0; i < style.colors.accent.length; i++) {
    lines.push(`- Accent ${i + 1}: ${style.colors.accent[i]}`);
  }
  return lines.join("\n");
}

function formatForbiddenClasses(tokens: StyleTokens, limit = 15): string {
  if (!tokens.forbidden || tokens.forbidden.classes.length === 0) return "";
  const lines: string[] = [];
  for (const cls of tokens.forbidden.classes.slice(0, limit)) {
    const reason = tokens.forbidden.reasons[cls];
    lines.push(`- \`${cls}\`${reason ? `: ${reason}` : ""}`);
  }
  return lines.join("\n");
}

function formatRecipeSummary(slug: string): string {
  const recipes = getStyleRecipes(slug);
  if (!recipes) return "No component recipes available.";

  const lines: string[] = [];
  for (const [id, recipe] of Object.entries(recipes.recipes)) {
    const baseClasses = recipe.skeleton.baseClasses.join(" ");
    lines.push(`### ${recipe.name}`);
    lines.push(`- ID: ${id}`);
    lines.push(`- Base classes: \`${baseClasses}\``);

    const variantEntries = Object.entries(recipe.variants);
    if (variantEntries.length > 0) {
      lines.push("- Variants:");
      for (const [, v] of variantEntries.slice(0, 5)) {
        lines.push(`  - ${v.label}: \`${v.classes.join(" ")}\``);
      }
    }

    if (recipe.states?.hover) {
      lines.push(`- Hover: \`${recipe.states.hover.join(" ")}\``);
    }
    lines.push("");
  }
  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// Cursor Rules (.cursorrules)
// ---------------------------------------------------------------------------

export function generateCursorRules(slug: string): string | null {
  const data = resolveStyleData(slug);
  if (!data) return null;
  const { style, tokens, copy } = data;

  const sections: string[] = [];

  sections.push(`# Style: ${style.nameEn}
# Generated by StyleKit (https://www.stylekit.top)
# Slug: ${style.slug}`);

  sections.push(`## Design Philosophy
${copy.philosophy.split("\n\n")[0]}`);

  sections.push(`## Do's
${formatDoList(copy.doList)}`);

  sections.push(`## Don'ts
${formatDoList(copy.dontList)}`);

  sections.push(`## AI Rules
${copy.aiRules}`);

  sections.push(`## Color Palette
${formatColorPalette(style)}`);

  if (tokens) {
    sections.push(`## Token Reference
${formatTokenReference(tokens)}`);

    const forbidden = formatForbiddenClasses(tokens);
    if (forbidden) {
      sections.push(`## Forbidden Classes
${forbidden}`);
    }
  }

  const recipeSummary = formatRecipeSummary(slug);
  if (recipeSummary !== "No component recipes available.") {
    sections.push(`## Component Guidelines
${recipeSummary}`);
  }

  sections.push(`---
Generated by StyleKit · https://www.stylekit.top
Style: ${style.name} (${style.nameEn})`);

  return sections.join("\n\n");
}

// ---------------------------------------------------------------------------
// Claude Rules (.claude/rules/{slug}.md)
// ---------------------------------------------------------------------------

export function generateClaudeRules(slug: string): string | null {
  const data = resolveStyleData(slug);
  if (!data) return null;
  const { style, tokens, copy } = data;

  const sections: string[] = [];

  sections.push(`# StyleKit: ${style.nameEn} Design Rules

> ${copy.description}`);

  sections.push(`## Philosophy
${copy.philosophy.split("\n\n")[0]}`);

  sections.push(`## Rules

### Do
${formatDoList(copy.doList)}

### Don't
${formatDoList(copy.dontList)}

### AI-Specific Rules
${copy.aiRules}`);

  sections.push(`## Colors
${formatColorPalette(style)}`);

  if (tokens) {
    sections.push(`## Design Tokens
${formatTokenReference(tokens)}`);

    const forbidden = formatForbiddenClasses(tokens);
    if (forbidden) {
      sections.push(`## Forbidden Classes
${forbidden}`);
    }
  }

  const recipeSummary = formatRecipeSummary(slug);
  if (recipeSummary !== "No component recipes available.") {
    sections.push(`## Component Recipes
${recipeSummary}`);
  }

  sections.push(`---
Generated by StyleKit · https://www.stylekit.top
Style: ${style.name} (${style.nameEn})`);

  return sections.join("\n\n");
}

// ---------------------------------------------------------------------------
// Windsurf Rules
// ---------------------------------------------------------------------------

export function generateWindsurfRules(slug: string): string | null {
  const data = resolveStyleData(slug);
  if (!data) return null;
  const { style, tokens, copy } = data;

  const sections: string[] = [];

  sections.push(`# ${style.nameEn} - Windsurf Rules
# Generated by StyleKit

Style: ${style.slug}
Type: ${style.styleType}`);

  sections.push(`## Design Philosophy
${copy.philosophy.split("\n\n")[0]}`);

  sections.push(`## Core Rules
${copy.aiRules}`);

  sections.push(`## Do
${formatDoList(copy.doList)}`);

  sections.push(`## Don't
${formatDoList(copy.dontList)}`);

  sections.push(`## Colors
${formatColorPalette(style)}`);

  if (tokens) {
    sections.push(`## Key Tokens
${formatTokenReference(tokens)}`);

    const forbidden = formatForbiddenClasses(tokens);
    if (forbidden) {
      sections.push(`## Forbidden
${forbidden}`);
    }
  }

  sections.push(`---
Generated by StyleKit · https://www.stylekit.top`);

  return sections.join("\n\n");
}

// ---------------------------------------------------------------------------
// Generic Rules (works with any AI tool)
// ---------------------------------------------------------------------------

export function generateGenericRules(slug: string): string | null {
  const data = resolveStyleData(slug);
  if (!data) return null;
  const { style, tokens, copy } = data;

  const sections: string[] = [];

  sections.push(`# ${style.nameEn} Design Style
# Generated by StyleKit (https://www.stylekit.top)

${copy.description}`);

  sections.push(`## Philosophy
${copy.philosophy.split("\n\n")[0]}`);

  sections.push(`## Do
${formatDoList(copy.doList)}`);

  sections.push(`## Don't
${formatDoList(copy.dontList)}`);

  sections.push(`## AI Generation Rules
${copy.aiRules}`);

  sections.push(`## Colors
${formatColorPalette(style)}`);

  if (tokens) {
    sections.push(`## Design Tokens
${formatTokenReference(tokens)}`);

    const forbidden = formatForbiddenClasses(tokens);
    if (forbidden) {
      sections.push(`## Forbidden Classes
${forbidden}`);
    }
  }

  const recipeSummary = formatRecipeSummary(slug);
  if (recipeSummary !== "No component recipes available.") {
    sections.push(`## Component Reference
${recipeSummary}`);
  }

  sections.push(`---
Generated by StyleKit · https://www.stylekit.top
Style: ${style.name} (${style.nameEn})`);

  return sections.join("\n\n");
}

// ---------------------------------------------------------------------------
// Unified generator
// ---------------------------------------------------------------------------

export function generateIdeConfig(
  slug: string,
  format: IdeConfigFormat
): string | null {
  switch (format) {
    case "cursorrules":
      return generateCursorRules(slug);
    case "claude-rules":
      return generateClaudeRules(slug);
    case "windsurf-rules":
      return generateWindsurfRules(slug);
    case "generic":
      return generateGenericRules(slug);
  }
}

export function getIdeConfigFilename(
  slug: string,
  format: IdeConfigFormat
): string {
  switch (format) {
    case "cursorrules":
      return ".cursorrules";
    case "claude-rules":
      return `${slug}.md`;
    case "windsurf-rules":
      return `.windsurf-rules`;
    case "generic":
      return `${slug}-rules.md`;
  }
}

export function getIdeConfigMimeType(format: IdeConfigFormat): string {
  switch (format) {
    case "cursorrules":
      return "text/plain";
    case "claude-rules":
    case "windsurf-rules":
    case "generic":
      return "text/markdown";
  }
}

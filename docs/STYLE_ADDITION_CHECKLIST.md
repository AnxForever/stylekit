# StyleKit - New Style Addition Checklist

## Overview

Complete checklist for adding a new design style to StyleKit.
Use the checks below to review a complete style. Choose showcase content to match its task.

## Pre-Flight

- [ ] Define style slug (kebab-case, e.g., `warm-dashboard`)
- [ ] Choose a real user task and set `scenarios` to 1–3 distinct IDs from `STYLE_SCENARIOS`, best fit first.
- [ ] Prepare 3-5 primary colors with hex codes
- [ ] Identify 5-10 characteristic visual traits
- [ ] Determine styleType: `visual` | `layout`
- [ ] Choose category: `modern` | `retro` | `minimal` | `expressive` (see `lib/styles/meta-types.ts`)

## Phase 1: Core Definition Files (CREATE)

### 1.1 Style Definition

- [ ] `lib/styles/{slug}.ts` - Main DesignStyle object
  - `slug`, `name`, `nameEn`, `description`
  - `cover`: `/styles/{slug}.svg`
  - `styleType`, `tags`, `category`
  - `colors`: primary, secondary, accent[]
  - `keywords`: Chinese search terms
  - `philosophy`: Design principles (multi-line string)
  - `doList`: 6-8 required patterns
  - `dontList`: 4-6 forbidden patterns
  - `components`: button, card, input, nav, hero, footer (with code snippets)
  - `globalCss`: CSS custom properties
  - `aiRules`: Comprehensive AI generation guidelines
  - `examplePrompts`: 2-3 example use cases

### 1.2 Style Tokens

- [ ] `lib/styles/{slug}-tokens.ts` - AI-consumable Tailwind mappings
  - Use `createStyleTokens()` from `./token-defaults` (provides sensible defaults via deep-merge)
  - Only override fields that differ from defaults
  - Required override sections:
    - `colors`: background, text, button (style-specific)
    - `forbidden`: classes to never use
    - `required`: classes that must be used
      - Required utilities must occur in every recipe variant and parameter combination.
      - Keep optional colors, sizes and interactive-only treatments in recipes.
      - Keep any curated `lint-rules.ts` required entries identical to token requirements.
      - Review changes with `pnpm run align:recipe-required --report .tmp/required-review.json`;
        only use `--write` after reviewing the proposed per-style decisions.
  - Optional overrides (inherit defaults if omitted):
    - `border`: radius, width, style
    - `shadow`: default, hover variants
    - `interaction`: hover, active, focus states
    - `typography`: fonts, sizes, weights
    - `spacing`: padding, margin, gap
  - Example:
    ```ts
    import { createStyleTokens } from "./token-defaults";

    export const myStyleTokens = createStyleTokens({
      colors: { background: { primary: "bg-black" } },
      border: { radius: "rounded-none" },
      forbidden: { classes: ["rounded-lg"], patterns: [], reasons: {} },
      required: { button: ["font-mono"], card: ["border-2"], input: ["bg-transparent"] },
    });
    ```

### 1.3 Recipe Definition

- [ ] `lib/recipes/{slug}.ts` - Component recipes
  - Use `createStyleRecipes()` and helpers from `./factory`
  - **MUST include**: button, card, input (minimum)
  - **Optional**: nav, badge, table, alert, hero, footer, etc.
  - Available helpers:
    - `sizeParam({ sm, md, lg })` - Size select parameter
    - `paddingParam({ sm, md, lg })` - Padding select parameter
    - `fullWidthParam` - Full width boolean toggle
    - `interactiveParam(classes, default?)` - Interactive boolean
    - `visibleParam` - Visibility toggle
    - `buttonSlots(label?)`, `cardSlots(title?, content?)`, `inputSlots(placeholder?)` - Common slot presets
    - `childrenSlot()`, `labelSlot(default)`, `iconSlot()` - Single-slot presets
    - `defaultVariant`, `variant(id, label, labelZh, classes)` - Variant builders
  - Example:
    ```ts
    import { sizeParam, fullWidthParam, buttonSlots, variant, createStyleRecipes } from "./factory";

    export const myStyleRecipes = createStyleRecipes("my-style", "My Style", {
      button: {
        id: "button", name: "Button", nameZh: "按钮",
        description: "My style button",
        skeleton: { element: "button", baseClasses: ["font-bold", "border-2"] },
        parameters: [sizeParam({ sm: "px-3 py-1", md: "px-5 py-2", lg: "px-7 py-3" }), fullWidthParam],
        variants: {
          primary: variant("primary", "Primary", "主要", ["bg-black text-white"]),
        },
        slots: buttonSlots("Click"),
        states: { hover: ["hover:opacity-80"] },
      },
      // ... card, input, etc.
    });
    ```

### 1.4 Complete Design Document

- [ ] `lib/design-spec/samples/{slug}.ts` - Full bilingual `DesignSpec` derived from the style definition and showcase
- [ ] Register the spec in `lib/design-spec/registry.ts`
- [ ] Set `completeness: "full"` and cover every section used by the shared renderer
- [ ] Verify the style page previews, copies and downloads the same complete `design.md`
- [ ] After registration, run `pnpm run check:catalog` - the publish preflight also requires a full `DesignSpec` for every curated style

## Phase 2: Registration Files (MODIFY)

Preferred workflow: submit one `StyleScaffoldInput` through `publishStyle` from
`@/lib/style-publication`. It plans and validates its file and registry projections before commit and rolls back a
partial commit. The authored DesignSpec and its registration in phase 1.4 remain separate required work;
the publisher does not generate a replacement design document. Run the full test suite before merging.
Treat the registry items below as review assertions or manual recovery steps, not
independent publication operations. The input must contain an explicitly approved `previewModule`;
publication never invents a generic preview.

### 2.1 Full Style Registry

- [ ] `lib/styles/registry.ts`
  - Add import statement: `import { styleName } from "./{slug}";`
  - Add to the `rawStyles` array (`styleName,`). The public `styles` array applies rule normalization and the catalog tags.

### 2.2 Style Metadata Registry

- [ ] `lib/styles/meta-registry.ts`
  - Add entry to `stylesMeta` array with:
    - `slug`, `name`, `nameEn`, `description`, `descriptionEn`
    - `cover`: `/styles/{slug}.svg`
    - `styleType`, `tags`, `category`
    - `colors`: primary, secondary, accent[]
    - `keywords`: Chinese search terms
    - `compatibleWith` when the layout declares compatible styles

Use the same metadata in both records for new styles. The publication tool
generates both from a single input. Identity, classification, cover and
compatibility must match exactly. Catalog tags drive both discovery and
detail pages and include every tag in the authored definition.

Some older cards have shorter descriptions, additional filter tags, distinct
search terms or a reduced palette. Full definitions retain their original
colors for exports and accessibility scoring. Run
`pnpm run check:catalog --metadata=apple-style` with the affected slug to
inspect both sides. Fix unintentional drift at its source. For an intentional
display difference, review the values and update only that slug's field list
and digests in `tests/fixtures/style-metadata-differences.json`. Remove the
entry if both records now match. Run `pnpm run check:catalog` to verify the
complete library.

### 2.3 Token Registry

- [ ] `lib/styles/tokens-registry-data.ts`
  - Add import statement: `import { styleNameTokens } from "./{slug}-tokens";`
  - Add to `styleTokensRegistry`: `"{slug}": styleNameTokens,`

### 2.4 Recipe Registry

- [ ] `lib/recipes/registry.ts`
  - Add import statement: `import { styleNameRecipes } from "./{slug}";`
  - Add to `recipeRegistry` object: `"{slug}": styleNameRecipes,`

### 2.5 Preview Module

- [ ] `components/style-preview/styles/{slug}.tsx`
  - Export preview renderers explicitly authored and approved for this style
  - Keep the existing visual contract unchanged when editing an approved style
  - Include `coverPreview`; add `button`, `card`, and `input` when the style supports them
  - Pick a cover composition from [`STYLE_COVER_ARCHETYPES.md`](STYLE_COVER_ARCHETYPES.md); the cover must not print the style's own name
  - Do not leave the generated TODO placeholder in a publication request

### 2.6 Preview Delivery Registries

- [ ] `components/style-preview/registry.ts`
  - Add the preview module import and `{slug}` entry
- [ ] `components/style-preview/delivery.ts`
  - Add the lazy loader and `{slug}` to `stylePreviewSlugs`

### 2.7 Scenario assignment

- [ ] Verify the published `lib/styles/scenarios.ts` entry preserves the order you chose.
- [ ] Check the gallery filters and both adjacent showcases. Navigation follows the metadata order automatically.

## Phase 3: Showcase Pages (CREATE)

### 3.1 Showcase Directory

- [ ] Create `app/styles/{slug}/showcase/` directory

### 3.2 Page Wrapper

- [ ] `app/styles/{slug}/showcase/page.tsx`
  - Dynamic import with loading skeleton
  - Loading skeleton styled to match theme colors
  - Example:
    ```tsx
    import dynamic from "next/dynamic";

    const ShowcaseContent = dynamic(() => import("./_content"), {
      loading: () => (
        <div className="min-h-screen bg-[#BACKGROUND] flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block w-8 h-8 border-2 border-[#PRIMARY] border-t-transparent animate-spin rounded-full mb-4" />
            <p className="text-[#MUTED]">Loading...</p>
          </div>
        </div>
      ),
    });

    export default function StyleShowcase() {
      return <ShowcaseContent />;
    }
    ```

### 3.3 Showcase Content

- [ ] In `app/styles/{slug}/showcase/_content.tsx`, demonstrate the chosen task with realistic content. For example, open a series in a photography portfolio, filter orders in a dashboard, or compare sizes on a product page.
- [ ] Make the style recognizable through typography, composition, imagery and spacing. Compare it to the closest existing style without relying on the name.
- [ ] Demonstrate only the components the task needs. Keep the required component recipes in phase 1.3 available independently.
- [ ] Verify the main action and its feedback with a keyboard and a pointer. Respect reduced motion; use client components only where interaction requires them.

## Phase 4: Visual Assets (CREATE)

### 4.1 Cover SVG (CRITICAL)

- [ ] `public/styles/{slug}.svg`
  - Dimensions: `1200x630` viewBox
  - **MUST show miniaturized UI components** (NOT just style name)
  - Show a miniature of the actual scenario. Use the approved preview composition and keep text legible at card size.

**Reference examples:**

| Style | Approach |
|-------|----------|
| `neo-brutalist.svg` | Hard shadows, grid background, bold colors |
| `neumorphism.svg` | Soft embossed shadows, rounded shapes |
| `dark-academia.svg` | Leather texture, gold accents, serif headings |

## Phase 5: Verification

### 5.1 TypeScript Check

- [ ] Run `pnpm run typecheck` - generates current route types and reports no errors

### 5.2 Test Suite

- [ ] Run `pnpm run check:recipe-lint` - no forbidden or required contract violations
- [ ] Run `pnpm test` - all tests pass
  - `styles-consistency.test.ts` validates index + meta alignment
  - `style-assets.test.ts` validates SVG + coverPreview existence
  - `recipes-integrity.test.ts` validates recipe structure

### 5.3 Visual Check

- [ ] Run `pnpm run dev`
- [ ] Visit `/styles` - verify style appears in gallery with correct cover
- [ ] Visit `/styles/{slug}` - verify docs page loads
- [ ] Visit `/styles/{slug}/showcase` and complete the main task in both locales.
- [ ] Test responsive behavior (mobile/tablet/desktop)

## File Summary

| Phase | Action | File |
|-------|--------|------|
| 1.1 | CREATE | `lib/styles/{slug}.ts` |
| 1.2 | CREATE | `lib/styles/{slug}-tokens.ts` |
| 1.3 | CREATE | `lib/recipes/{slug}.ts` |
| 1.4 | CREATE | `lib/design-spec/samples/{slug}.ts` |
| 1.4 | MODIFY | `lib/design-spec/registry.ts` |
| 2.1 | MODIFY | `lib/styles/registry.ts` |
| 2.2 | MODIFY | `lib/styles/meta-registry.ts` |
| 2.3 | MODIFY | `lib/styles/tokens-registry-data.ts` |
| 2.4 | MODIFY | `lib/recipes/registry.ts` |
| 2.5 | CREATE | `components/style-preview/styles/{slug}.tsx` |
| 2.6 | MODIFY | `components/style-preview/registry.ts` |
| 2.6 | MODIFY | `components/style-preview/delivery.ts` |
| 2.7 | MODIFY | `lib/styles/scenarios.ts` |
| 3.1 | CREATE | `app/styles/{slug}/showcase/` (directory) |
| 3.2 | CREATE | `app/styles/{slug}/showcase/page.tsx` |
| 3.3 | CREATE | `app/styles/{slug}/showcase/_content.tsx` |
| 4.1 | CREATE | `public/styles/{slug}.svg` |

The publisher creates the scaffold and updates its registries together. Author and register the bilingual DesignSpec separately.

## Common Mistakes to Avoid

1. **Forgetting showcase pages** - Always create both `page.tsx` and `_content.tsx`
2. **Cover SVG shows only text** - MUST show UI components
3. **Missing coverPreview in the preview module** - Required for gallery preview
4. **Mismatched slugs** - Use exact same slug everywhere
5. **Missing or generic scenarios** - Choose actual uses of the style rather than matching keywords.
6. **Decorative controls** - Make actions work or remove controls unrelated to the task.

# Codebase map

StyleKit is one Next.js application with three developer packages and one Agent
Skill. The catalog contains individual style definitions and showcases; their
separate files let authors change one style without editing the entire catalog.

## Find a feature

| Responsibility | Location | Start here |
| --- | --- | --- |
| Pages and HTTP handlers | `app/` | Locale wrappers in `app/[locale]/`; style detail in `app/styles/[slug]/` |
| Product UI | `components/` | `components/ui/` for shared primitives; feature directories for composed UI |
| Style previews | `components/style-preview/` | `delivery.ts` for lazy loading, `registry.ts` for eager lookup, `styles/` for renderers. Asset and HTML helpers live in `lib/style-preview/` |
| Domain behavior | `lib/` | Use the relevant feature entry point rather than adding behavior to pages |
| Style definitions, metadata and tokens | `lib/styles/` | `registry.ts`, `meta-registry.ts`, `tokens-registry-data.ts` |
| Component recipes | `lib/recipes/` | `registry.ts` and the style's recipe file |
| Complete design documents | `lib/design-spec/` | `types.ts`, `registry.ts`, `samples/`, `render/design-md.ts` |
| AI client setup | `lib/ai-access/`, `components/ai/` | `client-setups.ts`, `connect-ai-button.tsx` |
| Templates and source delivery | `app/templates/`, `lib/templates/`, `lib/assets/` | Follow the asset catalog before moving source files |
| Blog and reference content | `content/`, `knowledge/`, `experience-packs/` | Some handlers read these files at runtime |
| Public browser assets | `public/` | Keep product images and downloadable assets here |
| Developer packages | `packages/core/`, `packages/cli/`, `packages/mcp/` | Each package has its own entry point and build/test lifecycle |
| Agent Skill | `agent-skills/stylekit/` | `SKILL.md`, supporting scripts/references, and its verified release manifest |
| Verification | `tests/`, colocated `__tests__/` | Root Vitest config is `tests/vitest.config.ts`; E2E config is `tests/playwright.config.ts` |
| Maintainer utilities | `tools/scripts/` | Discover the corresponding command in `package.json` |

## Shared asset catalog

`lib/assets/` owns the public asset types, registry, and generated shader
catalog. The website's `/api/assets` routes and the `stylekit-core/assets`
entrypoint both use this source. Core packages a snapshot for offline
consumers and provides a live client for the website API. Site modules use
the shared `lib` entrypoints, and ESLint restricts imports from Core except
for its package metadata.

## Kit sync

Guest kits stay in browser storage. Legacy browser snapshots open in the
guest kit on sign-out. Signed-in kits use a separate browser snapshot per
account, and each sync request identifies its expected authenticated account.

Apply Supabase migration `045_user_kit_deletions.sql` before releasing the
updated sync route. The database retains deleted kit IDs so stale devices
cannot restore them. The row's `updated_at` value guards concurrent writes.

## One complete design document

The curated style's `DesignSpec` is the source for the complete `design.md`.
The style detail page renders it on the server and uses that same string for
preview, clipboard and download. The AI setup dialog copies a short instruction
with the canonical URL for the selected style and locale, not the document body.
The MCP-facing brief adds the shared server document with its independent hash.

```mermaid
flowchart LR
  Spec[DesignSpec samples] --> Renderer[Shared Markdown renderer]
  Renderer --> Page[Style detail and AI dialog]
  Renderer --> Document[Design document HTTP API]
  Renderer --> Brief[Brief designDocument extension]
  Brief --> MCP[Existing MCP clients]
```

`lib/ai-access/index.ts` and `client-setups.ts` remain safe for the client bundle.
The document helper imports server dependencies and is imported by server
handlers directly, not re-exported through the client entry point.

## Compatibility surfaces

The public `/api/styles/[slug]/md`, IDE rule exports and existing brief fields
have consumers outside the website. They remain compatibility interfaces even
though the style-page UI offers the complete `design.md`. Keep their domain
builders and package exports when retiring unused UI. Historical analytics
event values and changelog entries are also retained.

For a style change, follow [the complete checklist](STYLE_ADDITION_CHECKLIST.md).
For a public API change, inspect Core, CLI, MCP and existing clients before
changing response formats or deleting exports.

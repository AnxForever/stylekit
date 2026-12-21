---
name: stylekit
description: Use StyleKit for visual styles, responsive layouts, animation timing, interaction feedback, and public assets when building, restyling, or reviewing UI. Preserve the target platform and existing product behavior.
triggers:
  - stylekit
  - pick a visual style
  - apply a visual style
  - visual style library
  - 视觉风格
  - 选一个视觉风格
  - 应用视觉风格
od:
  mode: utility
  surface: web
  scenario: design
  category: style
  preview:
    type: markdown
  design_system:
    requires: false
  craft:
    requires:
      - typography
      - color
      - anti-ai-slop
  critique:
    policy: opt-in
  example_prompt: "Apply a StyleKit visual style to the current page and verify the result against the saved spec."
  example_prompt_i18n:
    zh-CN: "把 StyleKit 的视觉风格应用到当前页面，并对照保存的 spec 校验结果。"
---

# StyleKit

Use StyleKit to give frontend UI a recognizable visual direction. Begin with the user's goal and the target project's existing structure; a style spec guides the design but does not replace product decisions.

## Start with the installed copy

`<skill-root>` is the directory containing this file, not the target project's `scripts/` directory. Scripts require Python 3.10+. Replace placeholders with real paths and keep paths quoted. Save task artifacts in a new task-specific directory (`<work-dir>` below); do not reuse another task's spec file.

For a pinned tag/commit installation, disable updates before the first check. Otherwise run:

```bash
python3 "<skill-root>/scripts/update-skill.py" --auto
```

On `UPDATED`, reread this file. Other statuses continue with the installed instructions; offline checks do not block work. Updates follow GitHub `main` at most once per 24 hours and skip the entire update when managed files have local changes or path collisions. Host-staged copies (for example an Open Design run staging under `.od-skills/`, or a process with `OD_PROJECT_ID` or `OD_DAEMON_URL` set) need no check: `--auto` reports `SKIPPED` and writes nothing. If Python 3.10+ is unavailable, use the MCP tools first, then the published CLI (`npx -y stylekit-cli@latest --help`), and state which steps could not be verified rather than inventing results. See [updates](references/updates.md) for pinning, controls, migration, and recovery; do not remove local protections to make a check pass.

## Route the actual task

| Request | Approach |
| --- | --- |
| Build new UI | Choose a direction, load its spec, implement the actual content and states. |
| Restyle or fix existing UI | Preserve behavior, routing, and data; change the relevant visual decisions. |
| Change layout, animation or interaction | Use the scoped prompt below. Keep the current visual style unless a change was requested. |
| Compare or recommend libraries | Identify the platform, compare suitable candidates with official sources; implement only if requested. |
| Review consistency | Inspect the existing result against the saved spec; report concrete findings. |
| Retrieve an asset or template | Follow [assets](references/assets.md); use exact returned `kind/id`, availability, and license. |

For mobile screens, responsive interactions, or libraries such as ChunUI, read [mobile UI](references/mobile-ui.md). Establish Web/H5, React Native/Expo, SwiftUI, or Flutter before choosing components. A mobile-looking browser page is still a web implementation.

## Scoped web UI prompts

When available, call `stylekit_design_prompt` once with the requested patterns, e.g. `{"query":"masonry, staggered cards, hover lift"}`. Use `focus` only to limit the answer to `layout`, `animation` or `interaction`. The installed CLI equivalent is `stylekit prompt "瀑布流，依次淡入，悬停抬升" --json`. Use one transport, not both.

For an open-ended request or no match, explore a short page of names with `{"browse":true,"focus":"animation","query":"scroll"}` or `stylekit prompt --browse --focus animation scroll`. Pick an ID, then use it as the query. Avoid listing the catalog for a known pattern.

Apply the returned `prompt` to the actual task. For source code only, use `stylekit_get_asset` with a returned `assetKind` as `kind` and its `id`. When the tool is absent, use [assets](references/assets.md) instead. Check narrow screens, keyboard, touch and reduced motion as relevant. Skip style selection for a scoped change.

## Understand and select

Inspect the target app and reuse its installed primitives. If the stack is unclear:

```bash
python3 "<skill-root>/scripts/detect-project.py" "<project-root>"
```

Detection is evidence, not a compatibility guarantee. Dependencies are declared ranges; inspect the lockfile and app subdirectory when versions or workspace boundaries matter. Do not migrate frameworks to match a suggested library.

For an explicit style, use its exact slug. Otherwise search and choose a fitting direction from the user's context; ask only when an unresolved choice materially changes the outcome. Library recommendations alone do not require fetching a style spec.

```bash
python3 "<skill-root>/scripts/fetch-style.py" --search "frosted glass"
python3 "<skill-root>/scripts/fetch-style.py" "<slug>" --json > "<work-dir>/spec.json"
```

Use the same saved spec for implementation and evaluation. `_stylekitSource.degraded` marks legacy data that may lack curated lint rules; explain that limit. If fetching fails, reuse an identified saved spec or state that the current catalog could not be verified; do not invent a successful fetch, slug, or rule.

For saved CLI/API/MCP inputs or a local API, read [spec sources and checks](references/spec-workflow.md). The Skill does not install MCP packages or edit client configuration.

## Implement in context

Use philosophy, tokens, signature elements, and recipes where they fit the product. Preserve explicit user choices, existing interactions, and accessibility when they conflict with a style rule. Recipes are starting points. For native targets, translate the visual intent into platform components; DOM markup and Tailwind classes are not native APIs.

Keep focused changes focused. For new UI, include its required loading, empty, error, and success states. Use [design principles](references/design-principles.md) for visual review and [style signatures](references/style-signatures.md) only for the styles it covers.

Integrate `globalCss` with the existing cascade. In Tailwind v4, put generic resets that should yield to utilities in `@layer base` or scope them deliberately; unlayered selectors can override utility styles.

## Verify what was built

For compatible web class rules, check isolated controls against the saved spec:

```bash
python3 "<skill-root>/scripts/eval-check.py" "<slug>" "<component-file>" --spec "<work-dir>/spec.json" --component button --strict
```

Required classes are matched across the entire input file, not per element. A full-page strict pass cannot prove every control passed. Missing rules or dynamic classes can be `inconclusive`; inspect them. This evaluator is not a SwiftUI, React Native, Flutter, asset, or accessibility validator. For scan modes and conflicting spec rules, read [spec sources and checks](references/spec-workflow.md).

Run the target project's relevant checks, render at appropriate sizes, and exercise the changed states. Inspect computed colors and focus behavior, not just class names. For native work, distinguish source review, build, simulator, and device checks. Report the implementation and actual verification separately, including any unavailable runtime. See [forward testing](references/forward-test.md) for repeatable agent evaluation.

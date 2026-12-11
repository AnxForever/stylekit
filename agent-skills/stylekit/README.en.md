# StyleKit Agent Skill

[简体中文](README.md) · **English**

> An Agent Skill for applying a named visual direction to frontend UI in the context of an existing product.

[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

This is the Agent Skill for [StyleKit](https://github.com/AnxForever/stylekit). It reads the style catalogue, implementation specs and public asset catalogue, then helps create or restyle UI in the target project. It can fetch public APIs directly or reuse a saved full API spec, CLI brief, or MCP brief.

## Workflow

```text
Understand the project → Pick a style → Read its spec → Implement in context → Review the result
```

| Step | What happens |
| --- | --- |
| **1. Understand context** | Check the framework, Tailwind version and existing components |
| **2. Pick a style** | Match the user's intent to a catalogue slug |
| **3. Read the spec** | Get the available style guidance, tokens, recipes and checks |
| **4. Implement and review** | Apply the style to the product, then inspect code and the actual page |

The Skill routes between new UI, focused restyles, migrations and consistency reviews. For a focused restyle, it keeps the current structure and states unless the user asks to change them.

## Mobile UI and component choices

The Skill distinguishes a mobile web page from a native app. ChunUI and ShipSwift target SwiftUI; Ant Design Mobile and Radix Dialog serve React Web; Vant serves Vue; React Native Paper and Bottom Sheet serve RN. A request for a ChunUI-like Next.js page should adapt the visual direction to the existing Web stack, not install SwiftUI as an npm component.

[Mobile guidance](references/mobile-ui.md) covers library selection, navigation and sheets, touch targets, safe areas, keyboard overlap, and theme reloads. Recommendations link to official sources and require compatibility/license checks. These are external ecosystem references, not promised entries in the StyleKit asset API.

Example requests:

- “Polish this Next.js product page for mobile, retaining cart behavior and borrowing ChunUI's neutral surfaces and tactile controls.”
- “Compare suitable bottom-sheet components for this Expo app; do not install anything yet.”
- “Check whether this SwiftUI app can adopt ChunUI, including its deployment and toolchain requirements.”

## Scripts and spec files

The scripts require Python 3.10 or newer. After installation, they live inside the Skill's own `scripts/` directory. When running from a target project, use the installed Skill path; do not assume the target project has its own `scripts/` copy.

Fetch one spec and use that same saved file for generation and evaluation. Replace placeholders with real paths and create a separate work directory for each task:

```bash
python3 "<skill-root>/scripts/fetch-style.py" neo-brutalist --json > "<work-dir>/spec.json"
python3 "<skill-root>/scripts/eval-check.py" neo-brutalist ./button.tsx --spec "<work-dir>/spec.json" --component button --strict
```

`--spec` accepts a full `stylekit-brief-v1` (including CLI `brief` output) or supported legacy API spec; CLI summaries and token-only output are not substitutes. `--from-file` accepts an MCP tool-result JSON envelope, preferring `structuredContent` and then a text block containing the complete JSON. `_stylekitSource.degraded` marks a legacy spec that may not include the full lint contract. For a local StyleKit API, pass `--base-url http://127.0.0.1:3189/api/styles`. See [spec sources and checks](references/spec-workflow.md) for the exact npm package, verified version, and commands.

`detect-project.py` preserves the existing Web fields and adds `platforms`, `componentLibraries`, and relative-path `projects`. These are manifest/source-derived candidates, possibly including shared packages or a workspace root with framework dev dependencies; they do not prove a runnable application entrypoint exists. In a workspace, the top-level platforms and library names combine discovered evidence; `framework` still describes the selected directory itself. Rerun in the target app directory. A SwiftUI import does not identify an Apple OS, and declared dependencies do not prove installed versions or compatibility.

`eval-check.py` checks statically readable Web class rules only; it is not a SwiftUI, React Native, or Flutter validator. Its `pass` does not prove that UI compiles, looks right, behaves correctly or meets accessibility needs. Dynamic expressions or unavailable rules can produce `inconclusive`, which needs manual review.

The default benchmark uses four fixed template tasks to check the evaluator and sample data; it does not measure real model output quality. `--llm` calls an OpenAI-compatible endpoint for a small comparison. To observe whether an agent actually applies the Skill, run a manual forward test in an isolated consumer project; [the protocol and evidence limits are here](references/forward-test.md).

## Public assets

The asset script searches StyleKit's `/api/assets` catalogue; the returned catalogue defines its available kinds. It can retrieve specific animations, backgrounds, gradients, shadows, typography, component patterns, prompt resources, templates and experience packs. It reports availability, content level, sources, license and dependencies instead of implying every search result includes reusable code.

```bash
python3 <skill-root>/scripts/fetch-asset.py search "grain texture" --kind background
python3 <skill-root>/scripts/fetch-asset.py get background ASSET_ID --json > /tmp/stylekit-asset.json
python3 <skill-root>/scripts/fetch-asset.py get template editorial-blog --output-dir ./stylekit-editorial-blog
python3 <skill-root>/scripts/fetch-asset.py get template editorial-blog --download-to /tmp/editorial-blog.zip
```

Replace the example ID with an exact `kind/id` from search results. Template files are written only to a new directory; a template ZIP requires an explicit destination. Neither action extracts a ZIP, installs dependencies or changes app configuration. Restricted assets show metadata only, and external sources are not followed automatically. See [references/assets.md](references/assets.md) for the workflow and limits. `--spec` accepts saved API JSON; `--from-file` accepts a compatible MCP structured result or complete JSON text block. For a local server, pass `--base-url http://127.0.0.1:3189/api/assets`.

## References

- `references/design-principles.md` — visual review and interaction guidance
- `references/assets.md` — asset search, licensing, template import and verification
- `references/style-signatures.md` — recognizable signatures for selected styles
- `references/mobile-ui.md` — mobile patterns, ChunUI and other library boundaries, and verification
- `references/spec-workflow.md` — CLI / API / MCP input contracts and static checks
- `references/updates.md` — pinning, update controls, and local-change protection

## Install the Skill

```bash
npx skills@latest add https://github.com/AnxForever/stylekit/tree/main/agent-skills/stylekit
```

This only installs the Agent Skill; the canonical source and release manifest live in this repository at `agent-skills/stylekit/`. It does not install or configure MCP. On each invocation, the updater checks this repository's GitHub `main` path at most once every 24 hours. Offline checks continue with the installed version; local edits to managed files skip the whole update.

Installations sourced from the standalone `AnxForever/stylekit-skill` repository need a one-time migration because the Skills CLI does not change repository sources. Back up local edits, run `npx skills@latest remove AnxForever/stylekit-skill`, then reinstall with the command above. For each project, run both commands in that project; add `--global` to both for a global install. The CLI may replace the existing Skill directory.

Use these commands to inspect or control automatic updates:

```bash
python3 <skill-root>/scripts/update-skill.py --status
python3 <skill-root>/scripts/update-skill.py --disable
python3 <skill-root>/scripts/update-skill.py --enable
python3 <skill-root>/scripts/update-skill.py --force-check
```

A forced check bypasses only the 24-hour interval and never overwrites local changes. Disabling updates stops both automatic and forced checks until re-enabled.

## Optional MCP server

To call StyleKit through MCP, add this stdio server entry to your client's MCP configuration:

```json
{
  "mcpServers": {
    "stylekit": {
      "command": "npx",
      "args": ["-y", "--prefer-online", "stylekit-mcp@latest"]
    }
  }
}
```

This is a separate integration. The Skill does not edit client configuration. StyleKit MCP provides read-only style briefs and public asset catalogue/detail access; use the [official package documentation](https://github.com/AnxForever/stylekit/tree/main/packages/mcp) and the connected server's tool list for current capabilities. With `@latest`, npm checks for the current package when the client starts the MCP process; an already running process must be restarted to use a new version.

## Related projects

| Project | What it is |
| --- | --- |
| [stylekit](https://github.com/AnxForever/stylekit) | The single source repository for the site, developer packages, and this Agent Skill · [stylekit.top](https://stylekit.top) |

## Release maintenance

After changing `SKILL.md`, `scripts/`, `references/`, `agents/` or `assets/`, increment `RELEASE_VERSION` in `agent-skills/stylekit/scripts/generate-release-manifest.py` and run `python3 agent-skills/stylekit/scripts/generate-release-manifest.py` from the repository root. CI checks payload hashes and requires a version increase whenever managed files change. The manifest excludes itself and local update state.

## License

MIT — see [LICENSE](LICENSE)

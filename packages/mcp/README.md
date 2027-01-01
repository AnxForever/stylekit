# stylekit-mcp

MCP server for [StyleKit](https://stylekit.top) — search design styles and retrieve templates, assets, tokens, recipes, and lint checks from Claude, Cursor, or Windsurf.

[Connect your agent](https://www.stylekit.top/en/developers) once to `https://www.stylekit.top/mcp` (Streamable HTTP, no API key). The same connection serves styles, layouts, animation code and interactions. No package or theme installation is needed.

## Tools

All tools are read-only. If you use the optional local stdio server, restart it to pick up an update.

| Tool | What it does |
|------|--------------|
| `stylekit_search_styles` | Search styles by keyword and/or category |
| `stylekit_design_prompt` | One short UI task → scoped layout, animation and interaction guidance from the bundled catalog |
| `stylekit_list_assets` | Browse public templates and design assets by kind or query, with pagination and source provenance |
| `stylekit_get_asset` | Retrieve a namespaced public asset detail and any source files the license permits |
| `stylekit_get_style` | Full style profile, plus optional `include: ["tokens" \| "recipe" \| "brief"]` sections |
| `stylekit_lint_code` | Check generated UI code against a style's rules, with a reason and a fix per violation |

`stylekit_get_style` returns the philosophy, palette, do/don't rules, quality
signals and the shadcn install command. Pass `include` to attach:

- `tokens` — typed design tokens: border, shadow, typography, spacing, colors;
- `recipe` — one component's `className` + JSX (`component` picks the recipe id);
- `brief` — the complete `stylekit-brief-v1` contract (tokens, recipes, global
  CSS, merged lint rules, provenance).

`stylekit_lint_code` is the one worth building into your loop: call it after the
agent writes UI code, so a style's constraints are **verified rather than
assumed**. It resolves variant prefixes (`dark:`, `md:`, `hover:`) before
matching, and understands JSX/HTML class attributes, `cn()`/`clsx()` calls, and
template literals.

## Setup

Add this configuration once to your MCP client:

```json
{
  "mcpServers": {
    "stylekit": {
      "command": "npx",
      "args": ["-y", "stylekit-mcp@latest"]
    }
  }
}
```

- **Claude Desktop / Claude Code**: `claude_desktop_config.json` or `.mcp.json`
- **Cursor**: `.cursor/mcp.json`
- **Windsurf**: the Windsurf MCP config

Use this only for clients that cannot connect over HTTP. For reproducible installs, replace `@latest` with the desired release version.

To run a locally built copy instead, point your client at the absolute path:

```json
{
  "mcpServers": {
    "stylekit": { "command": "node", "args": ["/abs/path/to/packages/mcp/dist/index.js"] }
  }
}
```

Set `STYLEKIT_MCP_BASE_URL` in the MCP server environment to target a local or self-hosted StyleKit API. The override applies to stdio and HTTP modes; without it, tools use `https://www.stylekit.top`.

## Paging and data sources

On both stdio and HTTP, initialization includes tool selection instructions.
Use `stylekit_search_styles` to find slugs and `stylekit_get_style` for a style's
tokens, recipes or implementation brief. For assets, use a kind and ID from
`stylekit_list_assets`.

Search, asset lists and design prompt browsing return `hasMore`. When it is
true, pass `nextOffset` as the new `offset` with the same filters. The last
page omits `nextOffset`. Search retains `has_more` as a deprecated alias.

All six tools report `source` as `live` or `bundled`. Style sections can have
different sources, so check their own `source` and optional `fallbackReason`.
The previous `origin` field remains a deprecated alias. A brief's
`provenance.source` and a lint report's `contentSource` identify the original
content, independently of how the server retrieved it.

## Public assets

`stylekit_list_assets` accepts optional `kind` and `query` filters plus
`offset`/`limit`. It returns a structured page with the namespace, content level,
availability, license, attribution and source metadata, and whether the page
came from the live API or bundled snapshot. It covers style collections, motion
vocabulary, mobile patterns and library references, shader presets, interaction
rooms and primitives, reusable visual effects, versioned brand files, templates
and reviewed external design references. An offset beyond the last result is an
empty successful page.

`stylekit_get_asset` returns namespaced detail and provenance. `contentLevel`
tells you what is actually available: `source` assets include reusable source or
configuration; `remote` assets resolve to files served by StyleKit; `metadata`
and `restricted` entries do not include copied source. External project
references preserve their license, attribution, platform and source URLs without
mirroring upstream code. Brand file records return canonical URLs and media
types; they do not grant trademark rights.

For hosted templates, discover paths before requesting code.

```json
{"kind":"template","id":"brutal-landing","listFiles":true}
```

`data.files` lists each `path`, its `size` in bytes and a `binary` flag.
The manifest includes dependencies and the total file count without source
text or base64 content. Use `listFiles` alone, then request one of those paths
in a separate call. Omitting both options retains the full-project response
when it fits the public API limit.

```json
{"kind":"template","id":"brutal-landing","file":"app/page.tsx"}
```

The result contains `data.selectedFile` and `data.fileSelection`. If
`fileSelection.hasMore` is true, repeat with `fileOffset` set to
`fileSelection.nextOffset`. Text chunks use UTF-8; binary chunks use base64 and
can be concatenated before decoding. Chunk limits are 4–20,000 characters.
Missing paths return a clear tool error. A source outage returns an unavailable
error instead of treating a download URL as project code.

## Example

For “商品列表用瀑布流，卡片依次淡入，悬停抬升”, call `stylekit_design_prompt`
with `{"query":"瀑布流，依次淡入，悬停抬升"}`. No style lookup required. The text is
the prompt; `structuredContent.methods` identifies the matches. Use `focus`
(`layout`, `animation`, `interaction`) to restrict scope or `locale` (`zh`, `en`)
to override the query language. For source, pass a method's `assetKind` and `id`
to `stylekit_get_asset` as `kind` and `id`. Methods without an asset are guidance only.

Explicit exclusions such as “不要使用悬停发光” or “don't use hover glow”
suppress that effect. A global “不要动画” or “without animation” also suppresses
animation assets; it does not disable functional interaction guidance.

To explore options, pass `{"browse":true,"focus":"animation","query":"scroll"}`.
The keyword is optional in browse mode. Browse returns names and IDs only (8 by
default, `limit` up to 20). Pass `nextOffset` as `offset` for the next page.
Use a returned ID as the next query for its full instructions.

In your editor's AI chat:

> "Search StyleKit for a frosted glass style, then give me its button recipe and the shadcn install command."

The agent calls `stylekit_search_styles` → `stylekit_get_style` with `include: ["recipe", "brief"]` and hands back ready-to-use code.

## Development

```bash
pnpm --filter stylekit-mcp build # compile to dist/
node scripts/smoke.mjs  # smoke-test all tools over stdio
```

## License

MIT

## Release contents

The published MCP package includes the public asset tools, source provenance,
and discovery reliability fixes described above. It bundles `stylekit-core`;
the runtime npm dependencies remain the MCP SDK and Zod.

Call `stylekit_get_style` with `include: ["brief"]` before generation and save
its `stylekit-brief-v1` payload for later validation. `provenance.source`
identifies the data origin; `contentHash` detects drift.

Lint returns `status: pass | fail | inconclusive`. `ok` is true only for a
conclusive static pass. Runtime expressions are reported as inconclusive unless
known literals already contain a violation. Missing requirements are advisory;
pass `strict: true` and `checkRequired: ["button"]` to fail them in a static
component snippet. Required checks cover the entire input, not each element.
These checks do not certify visual quality or accessibility.

# stylekit-cli

Command-line tool for [StyleKit](https://stylekit.top) — browse design styles, inspect public assets, and pull design tokens, component recipes, and shadcn install commands from your terminal. The npm package bundles stylekit-core for offline catalogue access.

## Usage

```bash
npx -y stylekit-cli@latest <command> [args] [flags]
```

The npm package includes the prompt and public asset commands. Use the hosted
MCP endpoint instead if you do not want to install a package.

## Commands

| Command | What it does |
|---------|--------------|
| `list` | List all styles (`--category <c>`, `--limit <n>`) |
| `search <query>` | Search styles by keyword; unquoted words are joined into one query |
| `prompt <task>` | Compose layout, animation and interaction instructions offline; `--focus layout\|animation\|interaction`, `--locale en\|zh` optional |
| `show <slug>` | Show a style's full detail (philosophy, palette, do/don't, quality signals) |
| `tokens <slug>` | Print a style's design tokens as JSON |
| `recipe <slug> <component>` | Print a rendered component recipe (className + code) |
| `brief <slug>` | Complete implementation JSON, merged lint rules and provenance (0.2.0) |
| `lint <slug> <files...>` | Static rule checks, JSON/GitHub output and exit codes (0.2.0) |
| `add <slug>` | Print the `npx shadcn add` command for the style's theme |
| assets | List public assets with kind, query, offset and limit filters |
| asset <kind> <id> | Inspect one asset by namespace and ID |

Commands accept --json for machine-readable output. Style list/search use a
{ total, count, results } envelope. Asset commands preserve the Core source
envelope and namespaced metadata. List data includes schemaVersion, assets,
total, offset, limit, hasMore and kindCounts. Each list entry carries its kind,
ID, name and availability (bundled, remote, external or restricted). Detail
results contain the namespaced metadata object. Empty pages are successful.
Errors use { error, code } plus source metadata when relevant. --help and
--version are available.

## Examples

Ask for one combination or browse just the relevant methods:

```bash
npx -y stylekit-cli@latest prompt "地图找房，依次淡入，双指缩放"
stylekit prompt "split screen, scroll reveal" --focus animation --json
stylekit prompt --browse --focus animation scroll --limit 5 --json
stylekit prompt scroll-exploded-view --locale zh
```

Browsing returns short names and IDs (8 by default, 20 maximum). Continue with
`--offset` set to the returned `nextOffset`. Use any ID as a prompt query.

Plain text is ready for the agent. JSON adds the locale, bundled source and matched
method IDs. With no match, the CLI exits with code 1 and reports `NO_MATCH` on stderr in JSON mode.

```bash
stylekit list --category retro
stylekit search glass
stylekit show neo-brutalist
stylekit tokens glassmorphism > tokens.json
stylekit recipe glassmorphism button
stylekit add synthwave
stylekit assets --kind template --limit 10
stylekit assets --query "dashboard" --offset 10 --limit 5 --json
```

Copy a result's kind and ID from the asset list when running the detail command. The CLI bundles the public asset catalogue available at its release date; use `https://www.stylekit.top/mcp` to query newly published live assets without upgrading the CLI.

## License

MIT

## Implementation briefs and static checks

The brief and lint commands are included in the published 0.2.0 release.
The asset commands are included in CLI 0.3.x and use
stylekit-core@beta. Changes in the working tree require a release before
npm consumers receive them.

```bash
node packages/cli/dist/index.js brief neo-brutalist > style-spec.json
node packages/cli/dist/index.js lint neo-brutalist 'src/**/*.tsx' --json
node packages/cli/dist/index.js lint --style neo-brutalist --files 'src/**/*.tsx' --format github
node packages/cli/dist/index.js lint neo-brutalist --stdin --component button --strict --json
node packages/cli/dist/index.js assets --kind template --limit 10 --json
```

Lint returns `pass`, `fail`, or `inconclusive`; exit codes are 0, 1, and 3.
Usage/file errors use exit 1; invalid lint flags report `INVALID_ARGUMENTS` in
JSON mode. Runtime expressions and unreadable sources cannot pass.
`--component` takes any recipe id (`button`, `card`, `input`, `nav`, `badge`,
`heading` or a style-specific id, as in the MCP `checkRequired`). Required
checks cover the whole input file and are advisory unless
`--strict` is used with `--component`. A strict check of a component the style
has no required classes for is `inconclusive` instead of `pass`; violations
still `fail`. Use a single component snippet for
strict checks. Paths, directories, repeated `--files`, and `*`/`**`/`?` globs are
supported.
Completed JSON lint reports go to stdout even when the check fails. An
unavailable remote asset returns a nonzero exit code with explicit source
metadata and no bundled placeholder presented as full source. External and
restricted assets retain their availability metadata and URLs without
invented source content.

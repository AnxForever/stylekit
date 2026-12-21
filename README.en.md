<p align="center">
  <a href="https://stylekit.top">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/readme/logo-dark.svg">
      <source media="(prefers-color-scheme: light)" srcset="public/readme/logo-light.svg">
      <img alt="StyleKit" src="public/readme/logo-light.svg" width="280">
    </picture>
  </a>
</p>

<p align="center">
  <strong>An open-source visual style library for AI-generated web interfaces.</strong><br>
  Curated styles, each with design tokens, component recipes, Tailwind-ready constraints, and copy-ready prompts.<br>
  Available over MCP, as an Agent Skill, and via npm CLI.
</p>

<p align="center">
  <a href="https://stylekit.top"><img src="https://img.shields.io/badge/Live-www.stylekit.top-black?style=flat-square" alt="Live Site"></a>
  <a href="https://github.com/AnxForever/stylekit/stargazers"><img src="https://img.shields.io/github/stars/AnxForever/stylekit?style=flat-square&color=f59e0b" alt="Stars"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License"></a>
  <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js" alt="Next.js 16"></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript" alt="TypeScript"></a>
</p>

<p align="center">
  <a href="README.md">简体中文</a> &middot; <strong>English</strong>
</p>

<br>

<p align="center">
  <a href="https://stylekit.top">
    <img src="public/readme/home-hero.png" alt="StyleKit Preview" width="100%">
  </a>
</p>

<p align="center">
  <a href="https://www.stylekit.top/en/styles"><strong>Styles</strong></a> &middot;
  <a href="https://www.stylekit.top/en/layouts"><strong>Layouts</strong></a> &middot;
  <a href="https://www.stylekit.top/en/templates"><strong>Templates</strong></a> &middot;
  <a href="https://www.stylekit.top/en/animations"><strong>Animations</strong></a> &middot;
  <a href="#contributing"><strong>Contributing</strong></a>
</p>

<br>

---

## What is StyleKit?

Ask an AI to build you a landing page and you get something that works and looks
like every other AI-built landing page. The problem is not the model — it is that
"make it look good" is not a specification.

StyleKit turns a visual direction into something an agent can actually follow: a
named style with real tokens, hard constraints, and a demo you can look at first.
Pick one, and the output stops drifting.

It does not guarantee a production-ready interface. Integration and completeness
still depend on your project.

## Connect your agent

[Choose your agent’s logo](https://www.stylekit.top/en/developers) and follow its setup once. For any compatible remote MCP client, add `https://www.stylekit.top/mcp` using Streamable HTTP without an API key.

> Use StyleKit to give my product list an editorial style, a masonry layout, staggered entrances and a subtle hover lift.

Switch styles or motion in the same chat. No theme, CLI or Skill install required.

## Local development

```bash
git clone https://github.com/AnxForever/stylekit.git
cd stylekit
pnpm install
pnpm dev
```

Start with the [codebase map](docs/ARCHITECTURE.md), [documentation index](docs/README.md), and [local workspace guide](docs/LOCAL_WORKSPACE.md).

Open [localhost:3000](http://localhost:3000). See [`.env.example`](.env.example)
for optional Supabase and admin configuration.

## Optional tools

### 1. Install a style into an existing shadcn project

Every style is published as a [shadcn registry](https://ui.shadcn.com/docs/registry)
theme. One command adds its light and dark `cssVars` to your `globals.css`:

```bash
npx shadcn add https://stylekit.top/r/glassmorphism.json
```

Swap `glassmorphism` for any slug. Works with Tailwind v4.

> The target project needs a `tsconfig.json`, or the shadcn CLI exits with
> `Couldn't find tsconfig.json`. Full guide: [`docs/registry.md`](docs/registry.md).

### 2. Give your coding agent the whole library

```bash
npx skills@latest add https://github.com/AnxForever/stylekit/tree/main/agent-skills/stylekit
```

Claude Code, Cursor, Windsurf, and any Agent-Skills-compatible tool can apply
catalog styles using the correct tokens and rules. The Skill source and release
manifest now live in this repository at
[`agent-skills/stylekit/`](agent-skills/stylekit/).

Compatible agents check for updates when they run the Skill instructions, at
most once every 24 hours; this is not a background service. Installations from
the standalone `AnxForever/stylekit-skill` repository need a one-time source
migration because the Skills CLI does not change repository sources. Back up
customizations, run `npx skills@latest remove AnxForever/stylekit-skill`, then
reinstall with the command above. Add `--global` to both commands for a global
install. The CLI may replace the old Skill directory.

### 3. Local stdio-only clients

Use `npx -y stylekit-mcp@latest` as the [MCP launch command](packages/mcp/README.md). Skip this if you already connected to the remote server.

## Styles

The catalog spans ten families — Modern & Tech, Brutalist, Brand-Inspired (Apple,
Stripe, Notion, GitHub), Retro & Vintage, Artistic, Japanese & Anime, Cyberpunk
& Sci-Fi, Layout Patterns, Cultural & Regional, Nature & Cozy.

Every style ships tokens, component code, AI rules, and a full-page live demo.

**[Browse all styles →](https://www.stylekit.top/en/styles)**

## What else is in here

- **[Interaction atlas](https://www.stylekit.top/en/animations/interactions)** — try 25 interactions and copy agent prompts. The [animation library](https://www.stylekit.top/en/animations) includes 92 code examples, including 18 adjustable loaders from [UI Moments](https://github.com/guanmo-ai/ui-moments) and MIT-licensed designs from Animata, Motion Primitives, and Magic UI.
- **37 page templates** — SaaS, dashboard, e-commerce, portfolio, blog
- **18 layout patterns** — choose page structure independently from visual style, then pair one style with three recommended layouts, a motion pack, and a complete Design Kit export
- **Export anywhere** — Tailwind preset, shadcn theme, CSS variables, Figma tokens
- **IDE rules** — `.cursorrules`, `claude-rules`, `windsurf-rules`
- **Bilingual** — full English and Chinese, with localized routing
- **Machine-readable** — [`/llms.txt`](https://stylekit.top/llms.txt),
  [`/llms.md`](https://stylekit.top/llms.md),
  [`/llms-full.txt`](https://stylekit.top/llms-full.txt), and a documented HTTP
  API ([`docs/API.md`](docs/API.md))

## Guides for building frontends with AI

Practical walkthroughs on the site, for when the problem is the workflow rather
than the style:

- [Fix an AI-generated website that looks bad](https://www.stylekit.top/en/ai-generated-website-fix)
- [How to choose AI web design tools](https://www.stylekit.top/en/ai-web-design-tools)
- [AI UI generation](https://www.stylekit.top/en/ai-ui-generator) — turn a page brief into a usable interface structure
- [AI frontend workflow](https://www.stylekit.top/en/ai-frontend-workflow)
- [中文：AI 网页设计工具](https://www.stylekit.top/zh/ai-web-design-tools) · [AI 前端工作流](https://www.stylekit.top/zh/ai-frontend-workflow)

## Contributing

Contributions welcome. Read these before opening a PR:

1. [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md)
2. [`docs/STYLE_ADDITION_CHECKLIST.md`](docs/STYLE_ADDITION_CHECKLIST.md) — required for new styles
3. [`docs/STYLE_AUTHORING.md`](docs/STYLE_AUTHORING.md) — how a style is written, before you add or change one

```bash
git checkout -b feat/your-feature
pnpm lint && pnpm test && pnpm build
git commit -m "feat: add your feature"
```

Working on the codebase? Start with the contribution guides above and the
repository's [`AGENTS.md`](AGENTS.md) for coding rules.

## Support this project

If StyleKit helped you, a star is already a lot. If you want to go further,
there is a support page on the site covering server and domain costs —
[stylekit.top/contact#support-maintenance](https://stylekit.top/contact#support-maintenance).
中文读者欢迎扫码支持，金额随意。

## Star history

<a href="https://star-history.com/#AnxForever/stylekit&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=AnxForever/stylekit&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=AnxForever/stylekit&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=AnxForever/stylekit&type=Date" />
  </picture>
</a>

## Contributors

<a href="https://github.com/AnxForever/stylekit/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=AnxForever/stylekit" alt="StyleKit contributors" />
</a>

## License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <a href="https://stylekit.top"><strong>www.stylekit.top</strong></a>
  <br>
  Built by <a href="https://github.com/AnxForever">AnxForever</a>
</p>

# Publishing the StyleKit Agent Skill

How to package a project as a [Vercel Agent Skill](https://vercel.com/docs/agent-resources/skills)
so any AI coding agent (Cursor, Claude Code, Windsurf, Codex, Trae, …) can install
it with one command:

```bash
npx skills add <owner>/<repo>
```

StyleKit's Agent Skill is maintained with the canonical application and
developer packages in `AnxForever/stylekit/agent-skills/stylekit/`. Install the
subdirectory directly from GitHub with the Skills CLI; there is no separate
Skill source repository.

---

## 1. What an Agent Skill is

A skill is **one `SKILL.md` file**. Nothing else is required. It has two parts:

```markdown
---
name: stylekit
description: Apply a specific, consistent visual style to frontend UI you are
  generating. Use when building or styling web UI... you want a named aesthetic
  — Glassmorphism, Neo-Brutalist, Cyberpunk... instead of generic AI defaults.
---

# StyleKit

Instructions the agent follows when this skill activates.
```

- **YAML frontmatter** (between the `---` lines): required `name` and
  `description`. Optional `metadata` (e.g. `homepage`, or `internal: true` to
  hide it from discovery).
- **Markdown body**: the runbook the agent reads once the skill is active.

Required frontmatter fields:

| Field | Rule |
|-------|------|
| `name` | lowercase, hyphens allowed (`stylekit`, `pr-review`) |
| `description` | what it does **and when to use it** — see §2 |

### Optional host metadata

Hosts that ignore unknown frontmatter keys keep using `name` and `description`. StyleKit also declares two optional blocks for hosts that read them:

```yaml
triggers:
  - stylekit
  - pick a visual style
  - 视觉风格
od:
  mode: utility
  surface: web
  design_system:
    requires: false
  craft:
    requires: [typography, color, anti-ai-slop]
  critique:
    policy: opt-in
  example_prompt: "Apply a StyleKit visual style to the current page..."
  example_prompt_i18n:
    zh-CN: "把 StyleKit 的视觉风格应用到当前页面..."
```

- `triggers`: explicit matching phrases (English and Chinese) for hosts that route by trigger list instead of free-text description matching.
- `od`: Open Design skill metadata (Open Design's `docs/skills-protocol.md`). `design_system.requires: false` is required for StyleKit because the Skill supplies its own saved spec; leaving it at the default would inject a second `DESIGN.md` and `tokens.css` into the same prompt. `craft.requires` lists the universal rules StyleKit expects to coexist with its own lint rules.

Open Design stages each selected Skill as a real copy under `<project>/.od-skills/<name>-<hash>/` before every run. The bundled updater detects that staging path (or `OD_PROJECT_ID` / `OD_DAEMON_URL`) and reports `SKIPPED` without writing state or network calls.

---

## 2. The `description` is a trigger, not a blurb

This is the single most important idea.

An agent with many skills installed decides **which skill to activate by reading
each skill's `description`** against the user's request. The body is only read
*after* activation. So the description must be keyword-rich and phrased the way
users actually ask:

> "Use when building or styling web UI (pages, components, dashboards, landing
> pages) and you want a named aesthetic — Glassmorphism, Neo-Brutalist,
> Cyberpunk, Bauhaus, Apple, Stripe, Linear… instead of generic AI defaults."

When a user says *"make me a cyberpunk dashboard"*, the words `cyberpunk`,
`dashboard`, and `named aesthetic` are what get the skill picked. Write the
description for the match, not for marketing.

---

## 3. The body is a runbook — with real, verified endpoints

Structure the body as concrete steps the agent can execute. StyleKit's skill is
three steps: **pick a style → install it → apply its rules**, each with real
commands and URLs.

**Rule: verify every URL and command before you write it in.** A skill that
teaches an agent a dead endpoint is worse than no skill. Before shipping, each
reference was checked to return `200`:

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://www.stylekit.top/api/styles       # 200
curl -s -o /dev/null -w "%{http_code}\n" https://www.stylekit.top/r/glassmorphism.json  # 200
```

Keep the body tight — the agent pays for every token it reads. Link out to full
docs rather than pasting them.

---

## 4. Distribution: just git + a convention

There is no npm publish, backend, or review queue. The Skills CLI accepts a
GitHub tree URL that points directly to one Skill directory:

```bash
npx skills add https://github.com/AnxForever/stylekit/tree/main/agent-skills/stylekit
```

The source path is `agent-skills/stylekit/SKILL.md`. Keep it outside the ignored
`skills/` directory, which the local installer uses for downloaded development
skills. The Skill updater reads its manifest and verified payload files from
this same path on `main`.

For older users of the standalone `AnxForever/stylekit-skill` repository, the
CLI does not migrate source URLs on update. Back up local changes, remove the
exact old repository source, then install the canonical subdirectory URL. Add
`--global` to both operations for a global installation.

---

## 5. Verify — actually run the installer

Do not assume it works. Run it in a throwaway directory:

```bash
cd /tmp && mkdir skilltest && cd skilltest
npx -y skills@latest add https://github.com/AnxForever/stylekit/tree/main/agent-skills/stylekit
```

Expected output for a correctly published single-skill repo:

```
◇  Repository cloned
◇  Found 1 skill
●  Skill: stylekit
   Apply a specific, consistent visual style to frontend UI...
```

`Found 1 skill` (not several) confirms nothing leaked from ignored dev-skill
folders. The agent list the CLI prints (`claude-code`, `cursor`, `windsurf`,
`codex`, `gemini-cli`, `trae`, …) is the set of tools that can install it —
use the exact name (`claude-code`, not `claude`) if you pass `--agent`.

---

## Checklist

- [ ] `SKILL.md` at `agent-skills/stylekit/` and not under ignored `skills/`
- [ ] `name` (lowercase-hyphen) + trigger-rich `description` in frontmatter
- [ ] Body is a runbook with steps the agent can execute
- [ ] Every URL/command in the body verified `200`/working
- [ ] `git check-ignore agent-skills/stylekit/SKILL.md` prints nothing
- [ ] Pushed to GitHub (`main`)
- [ ] `npx skills add https://github.com/AnxForever/stylekit/tree/main/agent-skills/stylekit --list` shows only the StyleKit Skill
- [ ] Advertise the install command (README, site, `llms.txt`)
- [ ] Keep `triggers` (list) and `od` (mapping) valid when editing `SKILL.md`

## Worked example

StyleKit's Skill: [`agent-skills/stylekit/SKILL.md`](../agent-skills/stylekit/SKILL.md)
in this repository. The install command is surfaced in the
[README](../README.md), on the `/developers` page, and in
[`public/llms.txt`](../public/llms.txt).

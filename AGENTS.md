# StyleKit Agent Rules

Rules for any AI assistant working in this repository. Checked into version
control on purpose: `CLAUDE.md` is a local, gitignored file, so anything that
should reach every contributor and every assistant belongs here.

If instructions conflict, follow this order:

1. `AGENTS.md` (this file)
2. `docs/CONTRIBUTING.md`
3. `docs/STYLE_ADDITION_CHECKLIST.md`

## Branch Workflow

- `dev` is the development branch. All feature, fix and experiment work goes
  here.
- `main` is the release branch. Do not commit, rebase or force-push `main`
  unless the owner asks for a release.
- The owner decides when dev is ready. Only then merge `dev` into `main` (or
  open a PR from `dev`) and deploy the merged `main`.
- Deploy from a clean, committed branch. Never rsync an uncommitted working
  tree, and never push dev work to main early.

## Development Flow

Concrete loop for work that ships from `dev`:

1. `dev` tracks `origin/dev`. Production is `main`; nothing on `dev` is
   deployed.
2. Commit or stash before pulling. Rebase onto the remote tip:
   `git fetch origin dev && git rebase origin/dev`. The rebase prints
   `skipped previously applied` for local commits whose patch is already on
   `origin/dev`; that is the expected outcome after pushing a cherry-picked
   commit, not an error.
3. Push from a clean tree: `git push origin dev`.
4. When `origin/dev` moved and the dirty tree touches the same files, do not
   rebase a dirty tree and do not `reset --hard`. Create a temporary worktree at
   `origin/dev` (`git worktree add --detach ../stylekit-push origin/dev`),
   cherry-pick the commit there, `git push origin HEAD:dev`, remove the
   worktree, then rebase locally.
5. Release: the owner merges `dev` into `main` (fast-forward or PR) and deploys
   `main`. `main` takes no direct commits and is never force-pushed.
6. PRs to `main` require eight status checks, including `Developer packages`.
   Pushes to `dev` do not deploy.
7. `.impeccable/` is local tool state: ignored, never committed.
8. `dev` is covered by the `protect-dev` ruleset: it takes updates through a
   pull request with the required checks. Repository-owner pushes bypass the
   ruleset; a `GITHUB_TOKEN` push does not. Automation that has to change `dev`
   (Record Visual Baselines, for example) therefore downloads its artifact and
   the owner commits it.
9. `main` is covered by the `protect-main` ruleset. Release merges arrive as a
   PR from `dev`; `main` is deployed from the merged commit.
10. Release helpers run from a host-local copy under
    `/www/stylekit/tools/scripts/release/`. Compare
    `sha256sum tools/scripts/release/activate.py` with that copy before staging:
    it has lagged the repository before. `guarded_target()` accepts `app/`,
    `components/`, `lib/` and `public/`, so a `public/` change belongs in the
    release manifest like any other file. Refresh a stale host copy (back up the
    file, copy the repository version, run `python3 -m py_compile`) before
    packaging a release that touches `public/`.

### Verification Before Pushing

| Change touches | Required commands |
| --- | --- |
| Any code | `pnpm run typecheck` + `pnpm run test` |
| Style tokens, recipes, lint rules | add `pnpm run check:recipe-lint` + `pnpm run check:style-catalog` |
| Catalog, metadata, assets | add `pnpm run check:catalog` |
| `packages/core`, `packages/cli`, `packages/mcp` | add `pnpm run test:developer-packages` |
| Release to `main` | everything above + `pnpm run lint` + `pnpm run build` |

New rules data lands with an executable gate: contracts and rule lists are
checked by the commands above, so a rule change that ships without its check
fails CI rather than drifting silently.

## Database Migrations (Supabase)

- Migrations live in `lib/supabase/migrations/NNN_name.sql`; the Stylekit
  project ref is `ktconteogvofbwetnmlz`. Apply them through the Magpie-managed
  Supabase MCP (`mcp-supabase apply_migration <name> @lib/supabase/migrations/<file>`).
  The dashboard SQL editor is the fallback, not the default: MCP writes a
  history row, which a pasted statement does not.
- Run `pnpm run check:migrations` after touching migrations or the database. It
  needs `SUPABASE_ACCESS_TOKEN` and `SUPABASE_PROJECT_REF` in `.env.local`, so it
  is a local gate rather than a CI job. It compares every declared table, column,
  index, policy, function, type and trigger with the live schema, then reports
  history rows that are missing. Its
  `SUPERSEDED` list holds objects a later change replaced on purpose (currently
  `003_user_binding`: three favorites policies replaced by `042`, two indexes
  replaced by newer ones) — those are reported, not failed.
- `supabase_migrations.schema_migrations` versions are 14-digit timestamps, not
  file numbers. Backfilled rows use `2026122107` plus the 4-digit file number
  (`001` → `20261221070001`) so they sort before apply timestamps recorded on
  2026-12-21. Generate them with
  `node tools/scripts/audit-supabase-migrations.mjs --backfill`, then assert 14
  characters and uniqueness before inserting: `on conflict (version) do nothing`
  silently drops a collision, and a truncated version merged five rows into one
  timestamp during the 2026-12-21 audit.
- Audit 2026-12-21, everything below applied and verified against the live
  project: `015_product_validation` and `044_analytics_accuracy` had never been
  applied (missing product-validation tables, `visitor_id`,
  `idx_analytics_event_id`, `idx_analytics_v2_scan`,
  `admin_analytics_style_insights`); `019` was missing two analytics indexes;
  `016` was missing `update_stylekit_project` and `delete_stylekit_project`;
  `001` was missing `idx_analytics_session`. History now holds 46 rows: 44 file
  entries plus `016_stylekit_workspace_mutations` and `user_kit_deletions`.
- Analytics writes go to the self-hosted backend when `ANALYTICS_BACKEND_URL` or
  `ANALYTICS_BACKEND_TOKEN` is set (`lib/analytics/storage-server.ts`); the
  Supabase `analytics_events` table is the fallback sink, so verify schema fixes
  there through `pnpm run check:migrations` rather than through traffic counts.

## Tech Stack

- Next.js 16 (App Router, NOT Pages Router)
- React 19
- TypeScript strict mode
- Tailwind CSS v4 (CSS-based config, NO `tailwind.config.js`)
- pnpm (NOT npm or yarn)
- Vitest for unit tests, Playwright for E2E
- Radix UI primitives for accessible components

## Interface Rules

- **Never use a native `<select>` in product UI.** Its dropdown is drawn by the
  operating system, so the arrow, option typography, highlight color and radius
  cannot follow the design system. Use segmented buttons when the option set is
  short (see `Segmented` in `app/submit/_style-form.tsx`), or a custom listbox
  built on Radix when it is long.
  - Exempt: `app/styles/*/showcase/` pages. Their form controls are demo content
    illustrating what a style looks like, not product chrome.
- Do not use emoji in code, UI text, or docs unless explicitly requested.
- Prefer existing components in `components/ui/` over adding duplicates.
- Keep UI components in `components/` and domain logic in `lib/`.

## Code Rules

- Use TypeScript strict-safe changes.
- Keep formatting consistent: 2 spaces, double quotes, semicolons.
- Never commit secrets, API keys, or real `.env` files.
- Keep server keys server-side only (never expose via `NEXT_PUBLIC_`).

## Verification

Run the narrowest checks that cover the change. For full repository validation, run:

```bash
pnpm run lint
pnpm run typecheck
pnpm run test
pnpm run build
```

## Commits

Conventional Commits, one concern per commit: `feat:` `fix:` `refactor:`
`docs:` `chore:` `test:` `perf:`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

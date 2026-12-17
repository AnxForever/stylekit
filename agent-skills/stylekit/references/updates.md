# Installed Skill updates

Read this for update controls, pinned installations, or migration from older releases. The normal invocation check is in `SKILL.md`.

The updater reads the release manifest and only its hash-verified files from `AnxForever/stylekit` at `agent-skills/stylekit/` on GitHub `main`. It changes only files recorded by the manifest. It does not update the target project, install packages, or configure MCP.

If a managed file was edited or removed, or an incoming file collides with an untracked local file, the whole update is skipped. A forced check bypasses only the time interval, never local protection. Do not reset, delete, or overwrite local edits to make the check succeed.

## Controls

Use the script inside the installed Skill directory:

```bash
python3 "<skill-root>/scripts/update-skill.py" --status
python3 "<skill-root>/scripts/update-skill.py" --disable
python3 "<skill-root>/scripts/update-skill.py" --enable
python3 "<skill-root>/scripts/update-skill.py" --force-check
```

`--disable` stops automatic and forced checks until re-enabled. For an installation explicitly pinned to a tag or commit, disable updates before the first check: the updater does not detect installer pins and otherwise follows `main`. Do not change a user's deliberate pin or disabled setting.

Host-staged copies are read-only to the updater: when the Skill directory contains a `.od-skills` path component (for example an Open Design run staging copy) or the process has `OD_PROJECT_ID` or `OD_DAEMON_URL` set, `--auto` and `--force-check` report `SKIPPED` and write nothing.

On `UPDATED`, reopen `SKILL.md` before continuing. `UP_TO_DATE`, `CHECK_DEFERRED`, `UNAVAILABLE`, `LOCAL_CHANGES_PROTECTED`, `DISABLED`, `BUSY`, and `SKIPPED` continue with the installed version. An offline result does not block the user's task. Unexpected errors should be reported without attempting destructive repair. The updater has transaction recovery and rollback; its regression tests cover interrupted writes and preservation of later edits.

## Older installations

The standalone `AnxForever/stylekit-skill` source has been consolidated into the StyleKit monorepo. The Skills CLI follows each installation's recorded source; `skills update` will not migrate a lock entry between repositories.

Back up local customizations, then remove the exact old source and add the canonical subdirectory URL from the project directory:

```bash
npx skills@latest remove AnxForever/stylekit-skill
npx skills@latest add https://github.com/AnxForever/stylekit/tree/main/agent-skills/stylekit
```

For a global installation, add `--global` to both commands. Repeat in each project where the old source was installed. The CLI may replace the existing Skill directory; save customizations first. After migration, the bundled updater's local-change protection applies.

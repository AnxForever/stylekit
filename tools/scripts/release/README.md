# StyleKit release helpers

Keep reusable operator code here. Put each release's private configuration,
manifest, package script, archive, logs, screenshots and receipts under the
repository's ignored `.tmp/releases/<release-id>/` directory. Never add real
environment files or receipts containing personal information to Git.

These helpers target the existing `/www/stylekit` installation and
`stylekit.service`. They do not build on the production host or change the
separate MCP service. Run them only for an owner-approved release.

## Inputs

Prepare a clean committed application build and an archive named
`/tmp/stylekit-<release-id>.tar.gz`. The archive contains `.next/`,
`sources/<relative path>`, `database-rollback.sql`, and `manifest.json`.
The manifest records the release ID, current and candidate commit/build IDs,
dependency/environment hashes, approved file preimages and candidate hashes.
Local package scripts can live in the ignored release directory; they must
exclude environment files, dependencies, build caches and unrelated work.

## Public build environment

`NEXT_PUBLIC_*` and the site-verification keys are compiled into the client
bundle. Build release artifacts with the manual `workflow_dispatch` release job,
which validates and inlines the production public environment; a local
`pnpm run build` without those values produces chunks that read
`env.NEXT_PUBLIC_*` at runtime and cannot authenticate in the browser.

Staging rejects a candidate whose `.next/static/**/*.js` still references any
public key configured in `/www/stylekit/.env.production`. The release job runs
the same check before packaging. If it fires, rebuild the artifact through the
manual CI workflow instead of deploying the local build.

## Staging, compatibility check and activation

On the target host, use the same reviewed archive checksum and release ID for
all three steps:

```sh
python3 activate.py <archive-sha256> <release-id> stage-only
python3 canary.py <release-id>
python3 activate.py <archive-sha256> <release-id>
```

Staging verifies archive paths, artifact identity, live source preimages and
concurrent changes before touching the live application. The canary serves the
candidate on loopback port 13001 under a separate transient systemd unit capped
at 256 MB and 30% CPU. It performs read-only health and authenticated analytics
checks, then stops its unit. Credentials stay in the existing server environment.

Activation takes the deployment lock, backs up approved source files and release
markers, retains the current build, preserves old immutable assets, switches the
build and restarts only the website service. Health and representative public
routes must pass before a receipt is written. A failed activation restores the
previous build, source files and markers. The backup stays under
`/www/stylekit-backups/<release-id>/`.

## Guarded roots, `public/` assets and the host operator copy

`guarded_target()` accepts `app/`, `components/`, `lib/` and `public/`. Every
changed file under those roots belongs in `sources/` and `manifest.json`, so
activation can hash its preimage, reject concurrent changes and restore it on
failure. Build the source list from the same diff the manifest describes:

```sh
git diff --name-status --no-renames <base> <candidate> -- app components lib public
```

A `public/` change left out of the manifest still ships if it is copied by hand,
but the release neither backs it up nor verifies it, and a rollback silently
keeps the new asset.

The host runs its own copy of these helpers under
`/www/stylekit/tools/scripts/release/`, which is not updated by activation.
Compare before staging and refresh it when it differs:

```sh
sha256sum tools/scripts/release/{activate.py,canary.py,color_map.py,retired_files.py} tools/scripts/generate-nginx-color-allow-map.mjs
ssh stylekit-prod 'cd /www/stylekit && sha256sum tools/scripts/release/activate.py tools/scripts/release/canary.py tools/scripts/release/color_map.py tools/scripts/release/retired_files.py tools/scripts/generate-nginx-color-allow-map.mjs'
# on the host: cp -a activate.py activate.py.bak-$(date +%Y%m%d)
#              then copy the repository version and run:
python3 -m py_compile activate.py canary.py color_map.py retired_files.py
```

Release `61400e9e` hit this: the host copy's `guarded_target()` accepted only
`app/`, `components/` and `lib/` (191 lines; the repository copy has 219 and
allows `public/`), so `public/llms.txt` and
`public/images/onboarding-welcome-grassland.webp` were copied by hand after
activation and backed up under
`/www/stylekit-public-backup/release-20261221-61400e9e/`. Manifest-covered files
roll back from `/www/stylekit-backups/<release-id>/sources/`; an untracked
public file rolls back from that manual backup directory.

Database migrations are a separate reviewed step. Save the previous function
definitions before changing them; do not manufacture analytics events for testing.

For an explicitly retired file, set its manifest status to `D`, record the
verified old digest in `beforeSha256`, set `afterSha256` to null and omit
the path from the archive. Canary and activation verify the old file before
removing it. Activation saves the original in the usual source backup so
rollback also restores retired files. Never infer deletion from an absent file.

## Color detail routes

Keep `color_map.py` alongside `activate.py`. After the new app passes the
loopback checks, activation runs the map generator as `www` against its
`/sitemap.xml`. The three URL forms for every curated color must agree. If
the entries changed, activation saves `stylekit-color-allow.map.conf` in the
release backup, atomically replaces the include under `/etc/nginx/conf.d/`,
tests the configuration and gracefully reloads Nginx. A failure rolls back
the app and any changed map. Unchanged maps skip the reload.

Check the receipt's `colorMap` count and verify a newly added color through
the public HTTPS endpoint after activation. Confirm an unlisted hex still
returns 404. For a manual rollback, restore the backed-up map with the build
and run `nginx -t && systemctl reload nginx` if the backup contains a map.

Run `python3 -B -m unittest discover -s tools/scripts/release -p 'test_*.py'`
to exercise the generator, validation, reload and rollback offline.

# Factory automation

This repository documents the Factory automation used for the Guildmas challenge.
Factory stores and runs the actual schedule; this file is its shareable prompt and setup record.

- **Name:** Droid Todo Repository Check
- **Trigger:** Schedule, every 2 minutes (`*/2 * * * *`)
- **Target:** `droid-environment` (a fresh environment for each run)
- **Purpose:** Check that the public todo site still has its basic features.

## Run instructions

1. Clone `https://github.com/adityavardhansharma/droid-todo`.
2. Read `index.html` and run `node scripts/smoke-check.mjs`.
3. Report the repository URL, the check result, and any missing feature.
4. Do not edit or publish files.

Factory starts a remote scheduled automation's first run immediately when it is
created. The schedule then repeats every two minutes until paused.

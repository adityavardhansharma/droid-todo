# Factory automation

This repository documents the Factory automation used for the Guildmas challenge.
Factory stores and runs the actual schedule; this file is its shareable prompt and setup record.

- **Name:** Droid Todo Local Smoke Check
- **Factory automation ID:** `2bf6c1b2-777e-42f7-b712-58d1e81f3e9d`
- **Trigger:** Schedule, every 2 minutes (`*/2 * * * *`)
- **Target:** This machine, at `/home/adityavardhansharma/guildmas-todo`
- **Purpose:** Check that the todo site still has its basic features.

## Run instructions

1. Run `node /home/adityavardhansharma/guildmas-todo/scripts/smoke-check.mjs`.
2. Inspect `index.html` to confirm task creation, completion, filters, and `localStorage` persistence.
3. Report the check result and any missing feature.
4. Do not edit or publish files.

The Factory desktop app or `droid daemon` must be running for this local schedule to fire.
A remote schedule was also created, but Factory blocked its run because the organization
reached its compute limit; that remote schedule is paused to prevent repeat failures.

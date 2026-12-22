# Streaks

Personal PWA habit tracker: one column per streak, one row per day, one dot per cell. Vite, React, TypeScript, pnpm. Data lives in the browser's `localStorage`; there is no backend. Visual brief: `docs/design/design-prompt.md` with the mockup `docs/design/main-screen.png`. Spec and plan: `docs/superpowers/`.

## Git

- Commit directly on `main`. This repo has one maintainer and no outside contributors, so a branch and PR add nothing. Revert to branches and PRs if the repo ever takes outside contributions.
- Push as the personal GitHub account: `GH_TOKEN=$(gh auth token --user victormasson21) git push`. The active `gh` account is a work account with no access here.
- A push to `main` deploys to `streaks.vicm.dev` through `.github/workflows/deploy.yml`.

## Commands

- `pnpm dev` — dev server on `localhost:5173`
- `pnpm test` — Vitest unit tests on the pure logic (`date`, `streaks`, `backup`)
- `pnpm lint` — oxlint
- `pnpm build` — type-check, then build `dist` with the PWA manifest, icons and service worker

## Data contract

The `localStorage` key `streaks` and the export file hold the same JSON document, `StreaksData` in `src/streaks.ts` (`version: 1`). `parseData` in `src/backup.ts` validates both. A change to the shape breaks existing backups and stored data: bump `version` and add its migration there.

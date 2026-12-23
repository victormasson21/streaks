# Streaks — design

## Intent

A personal, single-screen habit tracker. Each habit is a column. Each day is a row, from the earliest start date down to today. A dot per day is green (done), red (missed) or empty. It runs as an installed PWA on a phone, offline, with no account.

The visual design and interaction brief is `docs/design/design-prompt.md`, with the approved mockup `docs/design/main-screen.png`. This spec adds the platform, the decisions taken after the brief, and the technical constraints the brief left open. Where they differ, this spec wins.

## Goals

- Everything in the brief's acceptance checklist (§8).
- Install to the home screen, run standalone and offline, update itself without a reinstall.
- Export and import the full data as JSON, so streaks survive a reinstall or a move to another device.

## Non-goals

- Ending a streak while keeping its history. Delete only; export first to keep the history.
- Reminders, notifications, statistics beyond the current count, sync, accounts, backend.
- Reordering columns or changing a streak's start date after creation.

## Anti-goals

- Losing data silently: a corrupt store or an invalid import must surface an error, never wipe data.
- Any data leaving the device except through the user's own export.

## Decisions after the brief

| Topic          | Decision                                                                                                   | Source  |
| -------------- | ---------------------------------------------------------------------------------------------------------- | ------- |
| Edit trigger   | A tap on a column header opens Rename / Delete. No long-press. The header is a real button.                | Victor  |
| Ending streaks | Delete only.                                                                                               | Victor  |
| Confirmations  | In-sheet second step (Delete → "Delete Run and its history?"; Import → "Replace all current data?").       | Claude  |
| Export         | Web Share with the file when `navigator.canShare({ files })` allows it, else a file download.              | Claude  |
| Fonts          | Bundled locally with `@fontsource` (Inter 200/600, Mulish 400/600, Roboto Mono 400/500, Latin subset).     | Claude  |
| Scrolling      | One scroll container for both axes. Headers are `sticky` top, day numbers `sticky` left. Top bar outside. | Claude  |
| Column width   | Columns are 56–60px wide and stack from the left, whatever their number. The today row still spans the full width. | Victor |
| Future start   | Start date input has `max` = today. Imported future start dates are accepted; rows run from the earlier of the minimum start and today. | Claude |

## Platform (copied from `counters`)

- Vite, React 19, TypeScript (TS 6, `strict` on by default, plus `noUncheckedIndexedAccess`), pnpm, oxlint, Vitest on the pure logic.
- `vite-plugin-pwa`, `registerType: "autoUpdate"`, `display: "standalone"`, `theme_color` and `background_color` `#001946`.
- Icons rendered from `app-icon.svg` with `rsvg-convert`: `icon-192.png`, `icon-512.png` (each listed as `any` and as `maskable`: the mark sits inside the maskable safe zone), `apple-touch-icon.png` (180), `favicon.svg`, `favicon-32.png`.
- GitHub Actions deploy on push to `main` to GitHub Pages at `streaks.vicm.dev` (custom domain set in the repo's Pages settings). Vite `base` is `/`.
- Public repo `victormasson21/streaks`. Commits on `main` permitted by the project `CLAUDE.md`.

## Data

One JSON document, the brief's §4 schema. `localStorage` key `streaks` and the export file hold the same document.

```ts
type EntryState = "done" | "missed"
type Streak = { id: string; name: string; startDate: LocalDate; createdAt: string }
type StreaksData = { version: 1; streaks: Streak[]; entries: Record<string, Record<LocalDate, EntryState>> }
```

Validation (`parseData`, used for both storage and import) rejects: wrong `version`; a streak with a non-string id, a duplicate id, a name empty or over 20 characters after trim, an invalid `YYYY-MM-DD` start date, a `createdAt` that does not parse; an `entries` key that names no streak; a date key that is not a valid local date; a value other than `done` / `missed`. Export then import gives back deep-equal data.

`navigator.storage.persist()` is requested on start.

## Behaviour notes the brief implies

- "Today" is the device's local date. A timer fires at the next local midnight and on `visibilitychange`, so a new row appears without a reload, also after the phone sleeps.
- Current count: consecutive `done` days ending today; if today is not `done`, ending yesterday. Never counts before the streak's start date.
- Entries before a streak's start date (possible only by import) are kept but not shown or counted.
- The list scrolls to the bottom on open and when a new day row appears.

## Left to the builder

File layout inside `src/`, component split, CSS details not pinned by the brief.

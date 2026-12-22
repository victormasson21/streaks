# Build "streaks" — design prompt

You are building **streaks**, a single-screen habit tracker. The user tracks several habits ("streaks") day by day. Each day of each streak is a dot, and the dots are green (done), red (missed) or empty (not logged yet). The look is the "Midnight" design: a dark navy screen with glowing green and red dots. It should be minimal but colourful.

Match the reference screenshot `reference/main-screen.png` (390 × 844, a phone-sized screen) and the spec below. Where the two differ, the spec wins.

> **Technical constraints:** see the section at the end. They override anything in this document.

---

## 1. Concept and core rules

- **Time runs vertically**, oldest at the top and **most recent at the bottom**.
- **The bottom row is always today.** On a new day, a new row is added at the bottom for that day, with empty circles for every active streak.
- **The first row is the day the earliest streak started.** There are no rows before that.
- **Each streak is a column.** A new streak adds a new column on the right.
- A streak column only shows circles from its own start date onward. Rows before that date are blank in that column (no circle, nothing to tap).
- **The left column holds the day of the month, as a number only** (e.g. `21`). Weekend days use a different colour (see tokens).
- **Tapping a circle cycles its state:** empty → green → red → empty. Every day can be edited, past days as well as today.
- On open, the list is scrolled to the bottom so today is in view. Older days scroll up.

## 2. Screen layout (top to bottom)

```
┌───────────────────────────────────────────┐
│ [logo] STREAKS            (⇅)   (+)       │  Top bar
│                                           │
│        RUN   READ  NO SUGAR GUITAR STRETCH│  Column headers
│         3     1      7       4      3     │  (current streak count)
│                                           │
│  6      ●     ●                           │
│  7      ●     ●                           │  Scrollable day rows
│  …                                        │  (oldest at the top)
│ 20      ●     ●      ●       ●      ●     │
│╭21──────○─────○──────○───────○──────○────╮│  Today row (pinned to the bottom of the list)
└───────────────────────────────────────────┘
```

### 2.1 Top bar
- Padding: `18px 20px 14px`. A flex row with space-between, items vertically centred.
- **Left:** the logo mark (`assets/logo-mark.svg`, 34 × 22) with a 12px gap, then the wordmark **STREAKS**: Inter 600, 15px / 20px, letter-spacing 4px, uppercase, white. Each logo circle has a soft glow (drop-shadow `0 0 5px` in its own colour at about 65% alpha).
- **Right:** two 44 × 44 circular buttons with an 8px gap.
  - **Export / import** (`assets/icons/swap-vert.svg`, 22px): transparent fill, 1px border `rgba(255,255,255,0.16)`, icon `rgba(255,255,255,0.75)`. `aria-label="Export or import data"`.
  - **Add streak** (`assets/icons/add.svg`, 22px): fill **Green** `#00D68F`, icon in Navy `#001946`, glow `0 0 12px 1px rgba(0,214,143,0.45)`. `aria-label="New streak"`.

### 2.2 Column headers
- Padding `14px 16px`. Uses the same grid as the day rows (see 2.3), so each header sits exactly above its column.
- Each header is a centred vertical stack with a 4px gap:
  - **Name:** Mulish 600, 10px / 14px, letter-spacing 0.8px, uppercase, `rgba(255,255,255,0.62)`. A single line, cut off with an ellipsis if too long.
  - **Current streak count:** Inter 200 (ExtraLight), 26px / 28px, white, tabular numbers.
- **The count is the number of consecutive green days ending today.** If today is not green yet, count back from yesterday instead, so a run isn't shown as broken before the user has logged today. Red or empty breaks the run. It updates live as the user taps.

### 2.3 Day rows (scrollable)
- Container: fills the remaining height, scrolls vertically, padding `4px 16px 20px`, 2px between rows. **Hide the scrollbar.**
- Each row is a grid: `grid-template-columns: 28px repeat(N, minmax(0, 1fr))`, column gap 6px, height **40px**, items centred. N = number of streaks.
- **Day number:** Roboto Mono, 12px, centred, tabular numbers.
  - Weekday: weight 400, `rgba(255,255,255,0.55)`
  - Weekend (Sat/Sun): weight 500, **Peach** `#FF9960`
  - Today: weight 500, **Mint** `#78F8DE`
- **Today row:** fully rounded (radius 999px), background `rgba(120,248,222,0.08)`, plus a 1px inset outline `rgba(120,248,222,0.45)`.

### 2.4 Dots (the core element)
Each dot is a real `<button>` (or the platform equivalent), centred in its cell.

| State | Size (past days / today) | Look |
|---|---|---|
| **Empty** | 24px / 28px | Transparent fill, 2px border `rgba(255,255,255,0.22)`. On today's row the border is `rgba(120,248,222,0.8)`. |
| **Done (green)** | 24px / 28px | Fill `#00D68F`, glow `0 0 12px 1px rgba(0,214,143,0.6)` |
| **Missed (red)** | 24px / 28px | Fill `#FF5468`, glow `0 0 12px 1px rgba(255,84,104,0.55)` |

- Every dot is fully round. Make each cell's tap target at least 44px tall (the whole 40px row plus the gap is fine).
- Each dot has an accessible label: `"{Streak name}, {day} {Month}: {not logged | done | missed}"`, e.g. "Run, 14 December: done".
- Transition between states: about 150–200ms ease-out on background and glow. No bounce. Respect reduced-motion settings (switch the transition off).

## 3. Design tokens

| Token | Value | Use |
|---|---|---|
| `bg` | `#001946` (rgb 0, 25, 70) | Screen background |
| `green` | `#00D68F` | Done dots, + button, logo |
| `red` | `#FF5468` | Missed dots, logo |
| `mint` | `#78F8DE` | Today highlights |
| `peach` | `#FF9960` | Weekend day numbers |
| `text` | `#FFFFFF` | Wordmark, counts |
| `text-muted` | `rgba(255,255,255,0.62)` | Column names |
| `text-dim` | `rgba(255,255,255,0.55)` | Weekday numbers |
| `ring` | `rgba(255,255,255,0.22)` | Empty dot border |
| `hairline` | `rgba(255,255,255,0.16)` | Outlined button border |

**Fonts** (all on Google Fonts, all under the open-source OFL licence; bundle them locally if the constraints require):
- **Inter**: wordmark (600) and streak counts (200)
- **Mulish**: column names and any body or UI text (600 for labels)
- **Roboto Mono**: day numbers

**Icons:** Material-style filled 24 × 24 SVGs coloured with `currentColor` (in `assets/icons/`). No emoji, and no unicode glyphs as icons.

## 4. Data model

```json
{
  "version": 1,
  "streaks": [
    { "id": "uuid", "name": "Run", "startDate": "2026-12-01", "createdAt": "2026-12-01T08:00:00Z" }
  ],
  "entries": {
    "<streakId>": { "2026-12-01": "done", "2026-12-04": "missed" }
  }
}
```

- Dates are **local calendar dates** (`YYYY-MM-DD`) in the device's timezone. "Today" changes at local midnight. If the app is open across midnight, the new row appears without a reload.
- A missing entry means empty. Store only `done` or `missed`. Cycling back to empty deletes the entry.
- Column order = streak creation order (`createdAt`).
- Rows run from the minimum `startDate` across all streaks up to today, inclusive.

## 5. Interactions not drawn in the mockup (keep them minimal, same style)

- **Add streak (+):** open a bottom sheet on the navy background. It has a single text field ("Name", max 20 characters, autofocused), a start date that defaults to today and can be changed to a past date, and a green pill button "Add streak". The new column appears on the right.
- **Edit or delete a streak:** long-press a column header to open a small sheet with Rename and Delete. Delete needs a confirmation step.
- **Export / import (⇅):** open a small sheet with two actions:
  - *Export*: download or share the full data as a `streaks-YYYY-MM-DD.json` file (schema in §4).
  - *Import*: pick a JSON file, validate it against the schema, then confirm "Replace all current data?" before applying it. Show a clear error if the file is invalid.
- **Empty state (no streaks):** the top bar, then a centred line in `text-muted` reading "Add your first streak", with the + button as the only action.

## 6. Layout behaviour

- Design width is 390px. The layout should work from 320px to tablet widths. On wider screens, cap the content width at about 480px and centre it.
- **More than 5 streaks:** keep columns at least 56px wide. When they don't fit, the dot grid and its headers scroll **horizontally together**, while the day-number column and the top bar stay fixed.
- Respect safe areas (notch and home indicator). Keep the today row clear of the home indicator.

## 7. Assets in this package

| File | What it is |
|---|---|
| `reference/main-screen.png` | The approved mockup (Midnight), at 390 × 844 |
| `assets/logo-mark.svg` | Logo mark: two overlapping circles, green and red (add the glow in the UI, not in the SVG) |
| `assets/app-icon.svg`, `assets/app-icon-1024.png` | App icon: the mark on navy, with glow |
| `assets/icons/add.svg` | + icon |
| `assets/icons/swap-vert.svg` | Export / import icon |

## 8. Acceptance checklist

- [ ] The bottom row is today. A new row appears automatically at local midnight.
- [ ] The first row is the earliest streak's start date. Each column is blank before its own start.
- [ ] Tapping cycles empty → green → red → empty, and the change is saved straight away.
- [ ] Header counts follow the rule in §2.2 and update live.
- [ ] Weekend day numbers are peach and today's row has the mint outline.
- [ ] The app opens scrolled to today, with no visible scrollbar.
- [ ] Export, then import, gives back identical data.
- [ ] Every dot and button has an accessible label, and tap targets are at least 44px.
- [ ] Reduced motion switches off the transitions.

---

## Technical constraints

<!-- Add stack, platform, storage, build and testing constraints here. -->

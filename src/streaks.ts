import { addDays, dateRange, type LocalDate } from "./date"

export const DATA_VERSION = 1
export const NAME_MAX_LENGTH = 20
export const ENTRY_STATES = ["done", "missed"] as const

export type EntryState = (typeof ENTRY_STATES)[number]
export type Entries = Readonly<Record<LocalDate, EntryState>>

export type Streak = {
  readonly id: string
  readonly name: string
  readonly startDate: LocalDate
  readonly createdAt: string
}

export type StreaksData = {
  readonly version: typeof DATA_VERSION
  readonly streaks: readonly Streak[]
  readonly entries: Readonly<Record<string, Entries>>
}

export const EMPTY_DATA: StreaksData = { version: DATA_VERSION, streaks: [], entries: {} }

export function nextState(state: EntryState | undefined): EntryState | undefined {
  switch (state) {
    case undefined:
      return "done"
    case "done":
      return "missed"
    case "missed":
      return undefined
  }
}

export function cycleEntry(data: StreaksData, streakId: string, date: LocalDate): StreaksData {
  const { [date]: current, ...others } = data.entries[streakId] ?? {}
  const next = nextState(current)
  const entries = next === undefined ? others : { ...others, [date]: next }
  return { ...data, entries: { ...data.entries, [streakId]: entries } }
}

export function addStreak(data: StreaksData, streak: Streak): StreaksData {
  return { ...data, streaks: [...data.streaks, streak] }
}

export function renameStreak(data: StreaksData, id: string, name: string): StreaksData {
  return { ...data, streaks: data.streaks.map((streak) => (streak.id === id ? { ...streak, name } : streak)) }
}

export function deleteStreak(data: StreaksData, id: string): StreaksData {
  const { [id]: _deleted, ...entries } = data.entries
  return { ...data, streaks: data.streaks.filter((streak) => streak.id !== id), entries }
}

export function normaliseName(raw: string): string | null {
  const name = raw.trim()
  return name.length > 0 && name.length <= NAME_MAX_LENGTH ? name : null
}

export function currentCount(streak: Streak, entries: Entries, today: LocalDate): number {
  const isDone = (date: LocalDate): boolean => date >= streak.startDate && entries[date] === "done"
  let count = 0
  const firstDay = entries[today] === undefined ? addDays(today, -1) : today
  for (let date = firstDay; isDone(date); date = addDays(date, -1)) {
    count += 1
  }
  return count
}

export function visibleDays(streaks: readonly Streak[], today: LocalDate): readonly LocalDate[] {
  if (streaks.length === 0) {
    return []
  }
  const earliest = streaks.reduce((min, streak) => (streak.startDate < min ? streak.startDate : min), today)
  return dateRange(earliest, today)
}

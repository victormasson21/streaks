import { isLocalDate, type LocalDate } from "./date"
import { DATA_VERSION, ENTRY_STATES, normaliseName, type Entries, type EntryState, type Streak, type StreaksData } from "./streaks"

const JSON_INDENT = 2

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value)

const isEntryState = (value: unknown): value is EntryState => ENTRY_STATES.some((state) => state === value)

function isStreak(value: unknown): value is Streak {
  if (!isRecord(value)) {
    return false
  }
  const { id, name, startDate, createdAt } = value
  return (
    typeof id === "string" &&
    typeof name === "string" &&
    normaliseName(name) === name &&
    isLocalDate(startDate) &&
    typeof createdAt === "string" &&
    !Number.isNaN(Date.parse(createdAt))
  )
}

const isEntries = (value: unknown): value is Entries =>
  isRecord(value) && Object.entries(value).every(([date, state]) => isLocalDate(date) && isEntryState(state))

const isEntriesOf = (ids: ReadonlySet<string>, value: unknown): value is Record<string, Entries> =>
  isRecord(value) && Object.entries(value).every(([id, entries]) => ids.has(id) && isEntries(entries))

function toData(value: unknown): StreaksData | null {
  if (!isRecord(value) || value.version !== DATA_VERSION) {
    return null
  }
  const { streaks, entries } = value
  if (!Array.isArray(streaks) || !streaks.every(isStreak)) {
    return null
  }
  const ids = new Set(streaks.map((streak) => streak.id))
  return ids.size === streaks.length && isEntriesOf(ids, entries) ? { version: DATA_VERSION, streaks, entries } : null
}

export function parseData(json: string): StreaksData | null {
  try {
    return toData(JSON.parse(json))
  } catch (error) {
    if (error instanceof SyntaxError) {
      return null
    }
    throw error
  }
}

export function serialise(data: StreaksData): string {
  return JSON.stringify(data, null, JSON_INDENT)
}

export function exportFileName(today: LocalDate): string {
  return `streaks-${today}.json`
}

function download(file: File): void {
  const url = URL.createObjectURL(file)
  const link = document.createElement("a")
  link.href = url
  link.download = file.name
  link.click()
  setTimeout(() => URL.revokeObjectURL(url))
}

export async function exportData(data: StreaksData, today: LocalDate): Promise<void> {
  const file = new File([serialise(data)], exportFileName(today), { type: "application/json" })
  if (!navigator.canShare?.({ files: [file] })) {
    download(file)
    return
  }
  try {
    await navigator.share({ files: [file] })
  } catch (error) {
    if (!(error instanceof DOMException && error.name === "AbortError")) {
      throw error
    }
  }
}

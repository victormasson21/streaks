import { parseData, serialise } from "./backup"
import { EMPTY_DATA, type StreaksData } from "./streaks"

const STORAGE_KEY = "streaks"

export function loadData(): StreaksData {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === null) {
    return EMPTY_DATA
  }
  const data = parseData(stored)
  if (data === null) {
    throw new Error(`localStorage "${STORAGE_KEY}" does not hold valid streaks data`)
  }
  return data
}

export function saveData(data: StreaksData): void {
  localStorage.setItem(STORAGE_KEY, serialise(data))
}

export function requestPersistentStorage(): void {
  void navigator.storage?.persist()
}

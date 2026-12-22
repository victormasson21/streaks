import { useRef, useState, type ChangeEvent, type JSX } from "react"
import { exportData, parseData } from "./backup"
import buttons from "./buttons.module.css"
import type { LocalDate } from "./date"
import { Sheet } from "./sheet"
import styles from "./sheet.module.css"
import type { StreaksData } from "./streaks"

type BackupSheetProps = {
  readonly data: StreaksData
  readonly today: LocalDate
  readonly onImport: (data: StreaksData) => void
  readonly onClose: () => void
}

const streakCount = ({ streaks }: StreaksData): string =>
  streaks.length === 1 ? "1 streak" : `${streaks.length} streaks`

export function BackupSheet({ data, today, onImport, onClose }: BackupSheetProps): JSX.Element {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [pending, setPending] = useState<StreaksData | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function exportFile(): Promise<void> {
    setError(null)
    try {
      await exportData(data, today)
    } catch (exportError) {
      setError(`Export failed: ${exportError instanceof Error ? exportError.message : String(exportError)}`)
    }
  }

  async function readFile(event: ChangeEvent<HTMLInputElement>): Promise<void> {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (!file) {
      return
    }
    const imported = parseData(await file.text())
    setError(imported === null ? `${file.name} is not a valid streaks backup. Nothing was changed.` : null)
    setPending(imported)
  }

  if (pending !== null) {
    return (
      <Sheet title="Import" onClose={onClose}>
        <p className={styles.message}>
          Replace all current data? The file holds {streakCount(pending)}. Your current {streakCount(data)} will be
          lost.
        </p>
        <div className={styles.actions}>
          <button type="button" className={buttons.secondary} onClick={() => setPending(null)}>
            Cancel
          </button>
          <button type="button" className={buttons.danger} onClick={() => onImport(pending)}>
            Replace
          </button>
        </div>
      </Sheet>
    )
  }

  return (
    <Sheet title="Export or import" onClose={onClose}>
      <p className={styles.message}>
        Export saves every streak and day to a file. Import a file to restore it on a new install or device.
      </p>
      <div className={styles.actions}>
        <button type="button" className={buttons.secondary} onClick={() => void exportFile()}>
          Export
        </button>
        <button type="button" className={buttons.secondary} onClick={() => fileInputRef.current?.click()}>
          Import
        </button>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        hidden
        onChange={(event) => void readFile(event)}
      />
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </Sheet>
  )
}

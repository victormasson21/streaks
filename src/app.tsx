import { useEffect, useState, type JSX } from "react"
import { AddSheet } from "./add-sheet"
import styles from "./app.module.css"
import { BackupSheet } from "./backup-sheet"
import buttons from "./buttons.module.css"
import { EditSheet } from "./edit-sheet"
import { Grid } from "./grid"
import { AddIcon, LogoMark, SwapIcon } from "./icons"
import { loadData, saveData } from "./storage"
import { addStreak, cycleEntry, deleteStreak, renameStreak, type Streak, type StreaksData } from "./streaks"
import { useToday } from "./use-today"

type OpenSheet = { readonly kind: "add" } | { readonly kind: "backup" } | { readonly kind: "edit"; readonly streak: Streak }

export function App(): JSX.Element {
  const today = useToday()
  const [data, setData] = useState(loadData)
  const [sheet, setSheet] = useState<OpenSheet | null>(null)

  useEffect(() => saveData(data), [data])

  function apply(change: (current: StreaksData) => StreaksData): void {
    setData(change)
    setSheet(null)
  }

  function renderSheet(open: OpenSheet): JSX.Element {
    const close = (): void => setSheet(null)
    switch (open.kind) {
      case "add":
        return <AddSheet today={today} onAdd={(streak) => apply((current) => addStreak(current, streak))} onClose={close} />
      case "backup":
        return <BackupSheet data={data} today={today} onImport={(imported) => apply(() => imported)} onClose={close} />
      case "edit":
        return (
          <EditSheet
            streak={open.streak}
            onRename={(name) => apply((current) => renameStreak(current, open.streak.id, name))}
            onDelete={() => apply((current) => deleteStreak(current, open.streak.id))}
            onClose={close}
          />
        )
    }
  }

  return (
    <main className={styles.app}>
      <header className={styles.topBar}>
        <div className={styles.brand}>
          <LogoMark />
          <h1 className={styles.wordmark}>Streaks</h1>
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            className={buttons.round}
            aria-label="Export or import data"
            onClick={() => setSheet({ kind: "backup" })}
          >
            <SwapIcon />
          </button>
          <button
            type="button"
            className={buttons.roundPrimary}
            aria-label="New streak"
            onClick={() => setSheet({ kind: "add" })}
          >
            <AddIcon />
          </button>
        </div>
      </header>
      {data.streaks.length === 0 ? (
        <p className={styles.empty}>Add your first streak</p>
      ) : (
        <Grid
          data={data}
          today={today}
          onCycle={(streakId, date) => setData((current) => cycleEntry(current, streakId, date))}
          onEdit={(streak) => setSheet({ kind: "edit", streak })}
        />
      )}
      {sheet && renderSheet(sheet)}
    </main>
  )
}

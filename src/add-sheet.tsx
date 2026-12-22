import { useState, type FormEvent, type JSX } from "react"
import buttons from "./buttons.module.css"
import { isLocalDate, type LocalDate } from "./date"
import { Sheet } from "./sheet"
import styles from "./sheet.module.css"
import { NAME_MAX_LENGTH, normaliseName, type Streak } from "./streaks"

type AddSheetProps = {
  readonly today: LocalDate
  readonly onAdd: (streak: Streak) => void
  readonly onClose: () => void
}

export function AddSheet({ today, onAdd, onClose }: AddSheetProps): JSX.Element {
  const [name, setName] = useState("")
  const [startDate, setStartDate] = useState(today)
  const validName = normaliseName(name)
  const validStart = isLocalDate(startDate) && startDate <= today

  function submit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    if (validName === null || !validStart) {
      return
    }
    onAdd({ id: crypto.randomUUID(), name: validName, startDate, createdAt: new Date().toISOString() })
  }

  return (
    <Sheet title="New streak" onClose={onClose}>
      <form className={styles.form} onSubmit={submit}>
        <label className={styles.field}>
          Name
          <input
            className={styles.input}
            value={name}
            maxLength={NAME_MAX_LENGTH}
            autoFocus
            required
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <label className={styles.field}>
          Start date
          <input
            className={styles.input}
            type="date"
            value={startDate}
            max={today}
            required
            onChange={(event) => setStartDate(event.target.value)}
          />
        </label>
        <button type="submit" className={buttons.primary} disabled={validName === null || !validStart}>
          Add streak
        </button>
      </form>
    </Sheet>
  )
}

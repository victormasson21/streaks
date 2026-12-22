import { useState, type FormEvent, type JSX } from "react"
import buttons from "./buttons.module.css"
import { Sheet } from "./sheet"
import styles from "./sheet.module.css"
import { NAME_MAX_LENGTH, normaliseName, type Streak } from "./streaks"

type EditSheetProps = {
  readonly streak: Streak
  readonly onRename: (name: string) => void
  readonly onDelete: () => void
  readonly onClose: () => void
}

export function EditSheet({ streak, onRename, onDelete, onClose }: EditSheetProps): JSX.Element {
  const [name, setName] = useState(streak.name)
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const validName = normaliseName(name)

  function submit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    if (validName !== null) {
      onRename(validName)
    }
  }

  if (confirmingDelete) {
    return (
      <Sheet title="Delete streak" onClose={onClose}>
        <p className={styles.message}>Delete {streak.name} and its history? This cannot be undone.</p>
        <div className={styles.actions}>
          <button type="button" className={buttons.secondary} onClick={() => setConfirmingDelete(false)}>
            Cancel
          </button>
          <button type="button" className={buttons.danger} onClick={onDelete}>
            Delete
          </button>
        </div>
      </Sheet>
    )
  }

  return (
    <Sheet title="Edit streak" onClose={onClose}>
      <form className={styles.form} onSubmit={submit}>
        <label className={styles.field}>
          Name
          <input
            className={styles.input}
            value={name}
            maxLength={NAME_MAX_LENGTH}
            required
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <div className={styles.actions}>
          <button type="button" className={buttons.secondary} onClick={() => setConfirmingDelete(true)}>
            Delete
          </button>
          <button type="submit" className={buttons.primary} disabled={validName === null}>
            Rename
          </button>
        </div>
      </form>
    </Sheet>
  )
}

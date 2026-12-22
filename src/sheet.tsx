import { useEffect, useRef, type JSX, type MouseEvent, type ReactNode } from "react"
import styles from "./sheet.module.css"

type SheetProps = {
  readonly title: string
  readonly onClose: () => void
  readonly children: ReactNode
}

export function Sheet({ title, onClose, children }: SheetProps): JSX.Element {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) {
      dialog.showModal()
    }
  }, [])

  function closeOnScrim(event: MouseEvent<HTMLDialogElement>): void {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  return (
    <dialog ref={dialogRef} className={styles.sheet} aria-label={title} onClose={onClose} onClick={closeOnScrim}>
      <div className={styles.body}>
        <h2 className={styles.title}>{title}</h2>
        {children}
      </div>
    </dialog>
  )
}

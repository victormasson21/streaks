import { useLayoutEffect, useRef, type CSSProperties, type JSX } from "react"
import { dayMonthLabel, dayOfMonth, isWeekend, type LocalDate } from "./date"
import styles from "./grid.module.css"
import { currentCount, visibleDays, type Streak, type StreaksData } from "./streaks"

const DAY_COLUMN_WIDTH = "28px"
const STREAK_WIDTH = "minmax(56px, 60px)"
const FILLER_WIDTH = "minmax(0, 1fr)"
const STATE_LABEL = { done: "done", missed: "missed", empty: "not logged" } as const

type GridProps = {
  readonly data: StreaksData
  readonly today: LocalDate
  readonly onCycle: (streakId: string, date: LocalDate) => void
  readonly onEdit: (streak: Streak) => void
}

function dayClass(date: LocalDate, today: LocalDate): string {
  if (date === today) {
    return `${styles.day} ${styles.dayToday}`
  }
  return isWeekend(date) ? `${styles.day} ${styles.dayWeekend}` : `${styles.day}`
}

export function Grid({ data, today, onCycle, onEdit }: GridProps): JSX.Element {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const days = visibleDays(data.streaks, today)

  useLayoutEffect(() => {
    const scroller = scrollerRef.current
    if (scroller) {
      scroller.scrollTop = scroller.scrollHeight
    }
  }, [today])

  const columns: CSSProperties = {
    gridTemplateColumns: `${DAY_COLUMN_WIDTH} repeat(${data.streaks.length}, ${STREAK_WIDTH}) ${FILLER_WIDTH}`,
  }

  return (
    <div ref={scrollerRef} className={styles.scroller}>
      <div className={styles.table} style={columns}>
        <div className={`${styles.row} ${styles.header}`}>
          <div className={styles.day} />
          {data.streaks.map((streak) => {
            const count = currentCount(streak, data.entries[streak.id] ?? {}, today)
            return (
              <button
                key={streak.id}
                type="button"
                className={styles.heading}
                aria-label={`Edit ${streak.name}, current streak ${count}`}
                onClick={() => onEdit(streak)}
              >
                <span className={styles.name}>{streak.name}</span>
                <span className={styles.count}>{count}</span>
              </button>
            )
          })}
        </div>
        {days.map((date) => (
          <div key={date} className={date === today ? `${styles.row} ${styles.today}` : styles.row}>
            <div className={dayClass(date, today)}>{dayOfMonth(date)}</div>
            {data.streaks.map((streak) => {
              if (date < streak.startDate) {
                return <div key={streak.id} />
              }
              const state = data.entries[streak.id]?.[date]
              return (
                <button
                  key={streak.id}
                  type="button"
                  className={styles.cell}
                  aria-label={`${streak.name}, ${dayMonthLabel(date)}: ${STATE_LABEL[state ?? "empty"]}`}
                  onClick={() => onCycle(streak.id, date)}
                >
                  <span className={styles.dot} data-state={state ?? "empty"} />
                </button>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

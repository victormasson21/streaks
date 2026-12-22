import { useEffect, useState } from "react"
import { msUntilNextDay, toLocalDate, type LocalDate } from "./date"

export function useToday(): LocalDate {
  const [today, setToday] = useState(() => toLocalDate(new Date()))

  useEffect(() => {
    const refresh = (): void => setToday(toLocalDate(new Date()))
    const timer = setTimeout(refresh, msUntilNextDay(new Date()))
    document.addEventListener("visibilitychange", refresh)
    return () => {
      clearTimeout(timer)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [today])

  return today
}

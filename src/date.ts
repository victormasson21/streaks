export type LocalDate = string

const LOCAL_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/
const NOON = 12
const SATURDAY = 6
const SUNDAY = 0
const DAY_MONTH_FORMAT = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long" })

const pad = (value: number): string => String(value).padStart(2, "0")

export function toLocalDate(date: Date): LocalDate {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function toNoon(date: LocalDate, dayOffset = 0): Date {
  const match = LOCAL_DATE_PATTERN.exec(date)
  if (!match) {
    throw new Error(`"${date}" is not a YYYY-MM-DD date`)
  }
  const [, year, month, day] = match.map(Number)
  return new Date(year ?? 0, (month ?? 1) - 1, (day ?? 1) + dayOffset, NOON)
}

export function isLocalDate(value: unknown): value is LocalDate {
  return typeof value === "string" && LOCAL_DATE_PATTERN.test(value) && toLocalDate(toNoon(value)) === value
}

export function addDays(date: LocalDate, days: number): LocalDate {
  return toLocalDate(toNoon(date, days))
}

export function dateRange(from: LocalDate, to: LocalDate): readonly LocalDate[] {
  const dates: LocalDate[] = []
  for (let date = from; date <= to; date = addDays(date, 1)) {
    dates.push(date)
  }
  return dates
}

export function isWeekend(date: LocalDate): boolean {
  const weekday = toNoon(date).getDay()
  return weekday === SATURDAY || weekday === SUNDAY
}

export function dayOfMonth(date: LocalDate): number {
  return toNoon(date).getDate()
}

export function dayMonthLabel(date: LocalDate): string {
  return DAY_MONTH_FORMAT.format(toNoon(date))
}

export function msUntilNextDay(now: Date): number {
  const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
  return nextMidnight.getTime() - now.getTime()
}

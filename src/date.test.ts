import { describe, expect, it } from "vitest"
import { addDays, dateRange, dayMonthLabel, dayOfMonth, isLocalDate, isWeekend, msUntilNextDay, toLocalDate } from "./date"

describe("toLocalDate", () => {
  it("uses the local calendar date", () => {
    expect(toLocalDate(new Date(2026, 11, 21, 23, 59))).toBe("2026-12-21")
    expect(toLocalDate(new Date(2026, 0, 5, 0, 0))).toBe("2026-01-05")
  })
})

describe("isLocalDate", () => {
  it("accepts real calendar dates", () => {
    expect(isLocalDate("2026-12-21")).toBe(true)
    expect(isLocalDate("2028-02-29")).toBe(true)
  })

  it("rejects impossible dates and other shapes", () => {
    expect(isLocalDate("2026-02-30")).toBe(false)
    expect(isLocalDate("2026-13-01")).toBe(false)
    expect(isLocalDate("2026-1-01")).toBe(false)
    expect(isLocalDate("2026-12-21T00:00")).toBe(false)
    expect(isLocalDate(20261221)).toBe(false)
  })
})

describe("addDays", () => {
  it("steps one calendar day across a DST change", () => {
    expect(addDays("2026-03-28", 2)).toBe("2026-03-30")
    expect(addDays("2026-10-24", 2)).toBe("2026-10-26")
  })

  it("crosses months and years both ways", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01")
    expect(addDays("2027-03-01", -1)).toBe("2027-02-28")
  })
})

describe("dateRange", () => {
  it("includes both ends", () => {
    expect(dateRange("2026-12-30", "2027-01-01")).toEqual(["2026-12-30", "2026-12-31", "2027-01-01"])
  })

  it("is empty when the start is after the end", () => {
    expect(dateRange("2026-12-22", "2026-12-21")).toEqual([])
  })
})

describe("day helpers", () => {
  it("marks Saturday and Sunday as the weekend", () => {
    expect(isWeekend("2026-12-19")).toBe(true)
    expect(isWeekend("2026-12-20")).toBe(true)
    expect(isWeekend("2026-12-21")).toBe(false)
  })

  it("reads the day of the month", () => {
    expect(dayOfMonth("2026-12-06")).toBe(6)
  })

  it("labels a date as day and month", () => {
    expect(dayMonthLabel("2026-12-14")).toBe("14 December")
  })
})

describe("msUntilNextDay", () => {
  it("counts to the next local midnight", () => {
    expect(msUntilNextDay(new Date(2026, 11, 21, 23, 59, 0))).toBe(60_000)
  })
})

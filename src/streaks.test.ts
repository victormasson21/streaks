import { describe, expect, it } from "vitest"
import {
  addStreak,
  currentCount,
  cycleEntry,
  deleteStreak,
  EMPTY_DATA,
  normaliseName,
  renameStreak,
  visibleDays,
  type Entries,
  type Streak,
  type StreaksData,
} from "./streaks"

const run: Streak = { id: "run", name: "Run", startDate: "2026-12-10", createdAt: "2026-12-10T08:00:00.000Z" }
const read: Streak = { id: "read", name: "Read", startDate: "2026-12-06", createdAt: "2026-12-11T08:00:00.000Z" }
const today = "2026-12-21"

const withRun: StreaksData = addStreak(EMPTY_DATA, run)

describe("cycleEntry", () => {
  it("cycles empty → done → missed → empty, and empty removes the key", () => {
    const done = cycleEntry(withRun, "run", today)
    expect(done.entries).toEqual({ run: { [today]: "done" } })
    const missed = cycleEntry(done, "run", today)
    expect(missed.entries).toEqual({ run: { [today]: "missed" } })
    const empty = cycleEntry(missed, "run", today)
    expect(empty.entries).toEqual({ run: {} })
  })
})

describe("streak list", () => {
  it("adds streaks in creation order", () => {
    expect(addStreak(withRun, read).streaks.map((streak) => streak.id)).toEqual(["run", "read"])
  })

  it("renames a streak", () => {
    expect(renameStreak(withRun, "run", "Jog").streaks[0]?.name).toBe("Jog")
  })

  it("deletes a streak and its entries", () => {
    const logged = cycleEntry(addStreak(withRun, read), "run", today)
    const deleted = deleteStreak(logged, "run")
    expect(deleted.streaks).toEqual([read])
    expect(deleted.entries).toEqual({})
  })
})

describe("normaliseName", () => {
  it("trims and rejects empty or over-long names", () => {
    expect(normaliseName("  Run  ")).toBe("Run")
    expect(normaliseName("   ")).toBeNull()
    expect(normaliseName("x".repeat(21))).toBeNull()
    expect(normaliseName("x".repeat(20))).toBe("x".repeat(20))
  })
})

describe("currentCount", () => {
  const count = (entries: Entries): number => currentCount(run, entries, today)

  it("counts consecutive done days ending today", () => {
    expect(count({ "2026-12-19": "done", "2026-12-20": "done", "2026-12-21": "done" })).toBe(3)
  })

  it("counts back from yesterday while today is empty", () => {
    expect(count({ "2026-12-19": "done", "2026-12-20": "done" })).toBe(2)
  })

  it("is zero when today is missed", () => {
    expect(count({ "2026-12-20": "done", "2026-12-21": "missed" })).toBe(0)
  })

  it("stops at a missed or empty day", () => {
    expect(count({ "2026-12-17": "done", "2026-12-18": "missed", "2026-12-19": "done", "2026-12-20": "done" })).toBe(2)
    expect(count({ "2026-12-17": "done", "2026-12-19": "done", "2026-12-20": "done" })).toBe(2)
  })

  it("never counts before the start date", () => {
    expect(count({ "2026-12-09": "done", "2026-12-10": "done", "2026-12-11": "done" })).toBe(0)
    expect(currentCount(run, { "2026-12-09": "done", "2026-12-10": "done" }, "2026-12-10")).toBe(1)
  })
})

describe("visibleDays", () => {
  it("runs from the earliest start date to today", () => {
    const days = visibleDays([run, read], today)
    expect(days[0]).toBe("2026-12-06")
    expect(days.at(-1)).toBe(today)
    expect(days).toHaveLength(16)
  })

  it("shows today alone when a start date is in the future", () => {
    expect(visibleDays([{ ...run, startDate: "2026-12-25" }], today)).toEqual([today])
  })

  it("is empty with no streaks", () => {
    expect(visibleDays([], today)).toEqual([])
  })
})

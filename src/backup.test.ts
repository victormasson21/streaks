import { describe, expect, it } from "vitest"
import { exportFileName, parseData, serialise } from "./backup"
import type { StreaksData } from "./streaks"

const valid: StreaksData = {
  version: 1,
  streaks: [
    { id: "a", name: "Run", startDate: "2026-12-01", createdAt: "2026-12-01T08:00:00Z" },
    { id: "b", name: "Read", startDate: "2026-12-04", createdAt: "2026-12-04T08:00:00Z" },
  ],
  entries: { a: { "2026-12-01": "done", "2026-12-04": "missed" }, b: {} },
}

describe("parseData", () => {
  it("round-trips exported data", () => {
    expect(parseData(serialise(valid))).toEqual(valid)
  })

  it("accepts data without entries for a streak", () => {
    const noEntries = { ...valid, entries: {} }
    expect(parseData(JSON.stringify(noEntries))).toEqual(noEntries)
  })

  it("rejects text that is not JSON", () => {
    expect(parseData("not json")).toBeNull()
  })

  it.each([
    ["a wrong version", { ...valid, version: 2 }],
    ["missing streaks", { version: 1, entries: {} }],
    ["a duplicate streak id", { ...valid, streaks: [valid.streaks[0], valid.streaks[0]] }],
    ["an empty name", { ...valid, streaks: [{ ...valid.streaks[0], name: "  " }] }],
    ["a name over 20 characters", { ...valid, streaks: [{ ...valid.streaks[0], name: "x".repeat(21) }] }],
    ["an invalid start date", { ...valid, streaks: [{ ...valid.streaks[0], startDate: "2026-02-30" }] }],
    ["an unparsable createdAt", { ...valid, streaks: [{ ...valid.streaks[0], createdAt: "yesterday" }] }],
    ["entries for no streak", { ...valid, entries: { ...valid.entries, c: {} } }],
    ["an invalid entry date", { ...valid, entries: { a: { "2026-12-32": "done" } } }],
    ["an unknown entry state", { ...valid, entries: { a: { "2026-12-01": "skipped" } } }],
    ["an array of entries", { ...valid, entries: [] }],
  ])("rejects %s", (_case, data) => {
    expect(parseData(JSON.stringify(data))).toBeNull()
  })
})

describe("exportFileName", () => {
  it("names the file after the date", () => {
    expect(exportFileName("2026-12-21")).toBe("streaks-2026-12-21.json")
  })
})

import assert from "node:assert/strict";
import { test } from "node:test";
import { fromCalendar, lastWeeks, placeholderDays } from "./contributions.ts";

const DAY_MS = 86_400_000;

test("fromCalendar flattens weeks and maps levels", () => {
  const day = (date, contributionCount, contributionLevel) => ({ date, contributionCount, contributionLevel });
  const days = fromCalendar([
    { contributionDays: [day("2026-12-26", 0, "UNKNOWN")] },
    { contributionDays: [day("2026-12-27", 9, "FOURTH_QUARTILE")] },
  ]);
  assert.deepEqual(days, [
    { date: "2026-12-26", count: 0, level: 0 },
    { date: "2026-12-27", count: 9, level: 4 },
  ]);
});

test("lastWeeks keeps 52 Sunday-first columns and the last day", () => {
  for (const today of ["2026-12-27", "2026-12-30", "2027-01-02"]) {
    const year = Array.from({ length: 371 }, (_, index) => ({
      date: new Date(Date.parse(today) - (370 - index) * DAY_MS).toISOString().slice(0, 10),
      count: 1,
      level: 1,
    }));
    const days = lastWeeks(year);
    assert.equal(days.at(-1).date, today);
    assert.equal(new Date(days[0].date).getUTCDay(), 0);
    assert.equal(Math.ceil(days.length / 7), 52);
  }
  assert.deepEqual(lastWeeks([]), []);
});

test("lastWeeks rejects a short or malformed calendar", () => {
  const year = Array.from({ length: 368 }, (_, index) => ({
    date: new Date(Date.parse("2026-12-30") - (367 - index) * DAY_MS).toISOString().slice(0, 10),
    count: 1,
    level: 1,
  }));
  const broken = (change) => year.map((day, index) => (index === 300 ? { ...day, ...change } : day));
  assert.equal(lastWeeks(year).length, 361);
  for (const days of [
    year.slice(-100),
    year.slice(-1),
    broken({ level: 9 }),
    broken({ date: undefined }),
    broken({ count: null }),
    year.map((day) => ({ ...day, date: "soon" })),
  ]) {
    assert.deepEqual(lastWeeks(days), []);
  }
});

test("placeholderDays fills the same grid with levels 0 and 1 and no counts", () => {
  for (const today of ["2026-12-27", "2026-12-29", "2027-01-02"]) {
    const days = placeholderDays(new Date(`${today}T23:00:00Z`));
    assert.equal(days.at(-1).date, today);
    assert.equal(new Date(days[0].date).getUTCDay(), 0);
    assert.equal(Math.ceil(days.length / 7), 52);
    assert.ok(days.every((day) => day.count === null));
    assert.deepEqual([...new Set(days.map((day) => day.level))].sort(), [0, 1]);
  }
});

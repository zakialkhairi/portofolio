import assert from "node:assert/strict";
import { test } from "node:test";
import { fromCalendar, sampleDays } from "./contributions.ts";

test("fromCalendar keeps the last 52 weeks and maps levels", () => {
  const weeks = Array.from({ length: 53 }, (_, week) => ({
    contributionDays: Array.from({ length: week === 52 ? 3 : 7 }, () => ({
      date: `week-${week}`,
      contributionCount: week,
      contributionLevel: week === 52 ? "FOURTH_QUARTILE" : "UNKNOWN",
    })),
  }));
  const days = fromCalendar(weeks);
  assert.equal(days.length, 51 * 7 + 3);
  assert.equal(days[0].date, "week-1");
  assert.equal(days[0].level, 0);
  assert.deepEqual(days.at(-1), { date: "week-52", count: 52, level: 4 });
});

test("sampleDays starts on a Sunday, ends today, and carries no counts", () => {
  for (const today of ["2026-12-27", "2026-12-29", "2027-01-02"]) {
    const days = sampleDays(new Date(`${today}T23:00:00Z`));
    assert.equal(days.at(-1).date, today);
    assert.equal(new Date(days[0].date).getUTCDay(), 0);
    assert.equal(Math.ceil(days.length / 7), 52);
    assert.ok(days.every((day) => day.count === null));
    assert.equal(new Set(days.map((day) => day.level)).size, 5);
  }
});

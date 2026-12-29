import assert from "node:assert/strict";
import { test } from "node:test";
import { describeWibOffset, formatWib } from "./wib.ts";

test("formatWib is UTC+7 and wraps past midnight", () => {
  assert.equal(formatWib(Date.UTC(2026, 0, 1, 0, 0, 5) / 1000), "07:00:05");
  assert.equal(formatWib(Date.UTC(2026, 0, 1, 18, 30, 0) / 1000), "01:30:00");
});

test("describeWibOffset covers same, west, east and partial-hour zones", () => {
  assert.equal(describeWibOffset(-420), "same time as you"); // Jakarta
  assert.equal(describeWibOffset(0), "7h ahead of you"); // London, winter
  assert.equal(describeWibOffset(-330), "1h 30m ahead of you"); // India
  assert.equal(describeWibOffset(-540), "2h behind you"); // Tokyo
  assert.equal(describeWibOffset(-450), "30m behind you"); // under one hour
});

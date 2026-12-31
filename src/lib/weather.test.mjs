import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import {
  AUTUMN_WIND_RADIUS,
  clampDpr,
  computeWindImpulse,
  formatWeatherSpeed,
  getParticleBudget,
  interpolateWipeSegment,
  sampleEdgeBiasedX,
  stepWeatherSpeed,
  WEATHER_SPEEDS,
} from "./weather.ts";

test("clampDpr caps backing store at 1.5x and guards invalid input", () => {
  assert.equal(clampDpr(1), 1);
  assert.equal(clampDpr(1.25), 1.25);
  assert.equal(clampDpr(2), 1.5);
  assert.equal(clampDpr(3), 1.5);
  assert.equal(clampDpr(0), 1);
  assert.equal(clampDpr(Number.NaN), 1);
});

test("stepWeatherSpeed steps cleanly and clamps at both ends", () => {
  assert.deepEqual([...WEATHER_SPEEDS], [0.5, 1, 1.5, 2]);
  assert.equal(stepWeatherSpeed(1, 1), 1.5);
  assert.equal(stepWeatherSpeed(1.5, 1), 2);
  assert.equal(stepWeatherSpeed(2, 1), 2);
  assert.equal(stepWeatherSpeed(1, -1), 0.5);
  assert.equal(stepWeatherSpeed(0.5, -1), 0.5);
  assert.equal(formatWeatherSpeed(1.5), "1.5x");
});

test("mobile viewports cut active particle budgets by roughly half", () => {
  for (const mode of ["rain", "snow", "autumn"]) {
    const desktop = getParticleBudget(mode, 1440);
    const mobile = getParticleBudget(mode, 390);
    assert.ok(mobile <= Math.ceil(desktop * 0.55), `${mode}: mobile ${mobile} vs desktop ${desktop}`);
    assert.ok(mobile >= Math.floor(desktop * 0.45), `${mode}: mobile ${mobile} vs desktop ${desktop}`);
  }
});

test("interpolateWipeSegment bridges fast pointer sweeps without gaps", () => {
  const short = interpolateWipeSegment(10, 10, 15, 14, 12);
  assert.deepEqual(short, [{ x: 15, y: 14 }]);

  const long = interpolateWipeSegment(0, 0, 120, 0, 12);
  assert.equal(long.length, 10);
  assert.deepEqual(long[0], { x: 12, y: 0 });
  assert.deepEqual(long[long.length - 1], { x: 120, y: 0 });
});

test("sampleEdgeBiasedX stays within viewport bounds on desktop and mobile", () => {
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (const width of [390, 768, 1440]) {
    for (let i = 0; i < 100; i++) {
      const x = sampleEdgeBiasedX(width, rand);
      assert.ok(x >= 0 && x <= width, `out of bounds x=${x} for width=${width}`);
    }
  }
});

test("computeWindImpulse only triggers inside radius when cursor moves", () => {
  assert.equal(computeWindImpulse(200, 200, 100, 100, 400, 0, AUTUMN_WIND_RADIUS), null);
  assert.equal(computeWindImpulse(110, 100, 100, 100, 5, 0, AUTUMN_WIND_RADIUS), null);

  const push = computeWindImpulse(120, 100, 100, 100, 450, -40, AUTUMN_WIND_RADIUS);
  assert.ok(push);
  assert.ok(push.vx > 0, "wind should push leaf in positive cursor x direction");
  assert.ok(push.vy < 0, "wind should lift leaf gently upward");
  assert.notEqual(push.spin, 0);
});

test("weather machine asset exists on disk", () => {
  assert.ok(existsSync("src/images/elements/weather-machine.png"));
});

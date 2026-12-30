import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { catAt, homeOf, isRunning, pointAt, SPRITES, spriteOf, step } from "./pixel-cat.ts";

const [W, H] = [1200, 3000];
const home = homeOf(W, H);

/** Runs frames until the cat stops, at the given frame rate. Returns the time it stopped. */
function run(cat, now, fps = 60) {
  const start = now;
  while (isRunning(cat)) {
    now += 1000 / fps;
    step(cat, home, now, 1 / fps);
    assert.ok(now - start < 60_000, "never stops");
  }
  return now;
}

test("the upper half of the page leaves it asleep, the lower half wakes it", () => {
  const cat = catAt(home);
  pointAt(cat, { x: 600, y: H / 2 - 1 }, W, H, 0);
  assert.equal(cat.state, "HOME_LOAF");
  pointAt(cat, { x: 600, y: H / 2 }, W, H, 0);
  assert.equal(cat.state, "CHASING");
});

test("it stops 26px from the pointer after the same time at any frame rate", () => {
  for (const fps of [30, 60, 144]) {
    const cat = catAt(home);
    pointAt(cat, { x: 700, y: 2500 }, W, H, 0);
    const took = run(cat, 0, fps);
    assert.equal(cat.state, "ALERT_SIT");
    assert.equal(Math.round(Math.hypot(700 - cat.x, 2500 - cat.y)), 26);
    const expected = ((Math.hypot(700 - home.x, 2500 - home.y) - 26) / 210) * 1000;
    assert.ok(Math.abs(took - expected) <= 1000 / fps + 1, `${fps} fps took ${took}`);
  }
});

test("it follows into the upper half, ignores a small tremble, and sits until 10s without movement", () => {
  const cat = catAt(home);
  pointAt(cat, { x: 700, y: 2500 }, W, H, 0);
  pointAt(cat, { x: 700, y: 300 }, W, H, 10);
  const now = run(cat, 10);
  assert.ok(cat.y < H / 2);
  pointAt(cat, { x: 703, y: 300 }, W, H, now);
  assert.equal(cat.state, "ALERT_SIT");
  step(cat, home, now + 9_999, 0);
  assert.equal(cat.state, "ALERT_SIT");
  step(cat, home, now + 10_000, 0);
  assert.equal(cat.state, "RETURNING");
  pointAt(cat, { x: 200, y: 300 }, W, H, now + 10_100);
  assert.equal(cat.state, "CHASING");
});

test("it goes home exactly and stops there, also from a corner it cannot reach", () => {
  const cat = catAt(home);
  pointAt(cat, { x: 0, y: H }, W, H, 0);
  const now = run(cat, 0);
  assert.ok(cat.x >= 16 + 24);
  step(cat, home, now + 10_000, 0);
  run(cat, now + 10_000);
  assert.deepEqual([cat.x, cat.y, cat.state], [home.x, home.y, "HOME_LOAF"]);
  assert.match(spriteOf(cat, 0), /loaf-left/);
});

test("every sprite exists", () => {
  for (const path of SPRITES) assert.ok(existsSync(`public${path}`), path);
});

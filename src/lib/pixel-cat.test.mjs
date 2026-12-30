import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import {
  bedCornerOf,
  bedFacingOf,
  clampBed,
  getBedRestPoint,
  isRunning,
  pointAt,
  scrollSpeed,
  sleepingCat,
  SPRITES,
  spriteOf,
  step,
  wake,
} from "./pixel-cat.ts";

const [W, H] = [1200, 3000];
const corner = bedCornerOf(W, H);
const rest = getBedRestPoint(corner);

/** A cat that the pointer woke, at the same moment. */
function awake(pointer) {
  const cat = sleepingCat();
  wake(cat, corner, pointer);
  pointAt(cat, pointer, W, H, 0);
  return cat;
}

/** Runs frames until the cat stops, at the given frame rate. Returns the time it stopped. */
function run(cat, now, { bed = corner, fps = 60 } = {}) {
  const start = now;
  while (isRunning(cat)) {
    now += 1000 / fps;
    step(cat, bed, false, now, 1 / fps);
    assert.ok(now - start < 60_000, "never stops");
  }
  return Math.ceil(now);
}

test("a pointer that moves elsewhere never wakes it, only a touch does", () => {
  const cat = sleepingCat();
  for (const y of [0, H / 2, H]) pointAt(cat, { x: 600, y }, W, H, 0);
  assert.equal(cat.state, "RESTING_ON_BED");
  assert.equal(spriteOf(cat, 0), null);
  wake(cat, corner, rest);
  assert.equal(cat.state, "CHASING");
});

test("it gets up 18px to the side of the pointer, already running that way", () => {
  for (const [x, side, offset] of [
    [200, "left", -18],
    [W - 10, "right", 18],
  ]) {
    const cat = awake({ x, y: 2500 });
    step(cat, corner, false, 0, 0);
    assert.deepEqual([cat.x, cat.y], [rest.x + offset, rest.y]);
    assert.match(spriteOf(cat, 0), new RegExp(`run[12]-${side}`));
  }
});

test("it stops 26px from the pointer after the same time at any frame rate", () => {
  for (const fps of [30, 60, 144]) {
    const cat = awake({ x: 700, y: 2500 });
    const way = Math.hypot(700 - cat.x, 2500 - cat.y) - 26;
    const took = run(cat, 0, { fps });
    assert.equal(cat.state, "ALERT_SIT");
    assert.equal(Math.round(Math.hypot(700 - cat.x, 2500 - cat.y)), 26);
    assert.ok(Math.abs(took - (way / 215) * 1000) <= 1000 / fps + 1, `${fps} fps took ${took}`);
  }
});

test("it follows anywhere, ignores a small tremble, and sits until 5s without movement", () => {
  const cat = awake({ x: 700, y: 2200 });
  let now = 0;
  for (const y of [2200, 1300, 400]) {
    pointAt(cat, { x: 700, y }, W, H, now);
    now = run(cat, now);
  }
  assert.ok(cat.y < H / 2);
  pointAt(cat, { x: 703, y: 400 }, W, H, now);
  assert.equal(cat.state, "ALERT_SIT");
  step(cat, corner, false, now + 4_999, 0);
  assert.equal(cat.state, "ALERT_SIT");
  step(cat, corner, false, now + 5_000, 0);
  assert.equal(cat.state, "RETURNING");
  pointAt(cat, { x: 200, y: 400 }, W, H, now + 5_100);
  assert.equal(cat.state, "CHASING");
});

test("it turns back after 5s without movement, also when the pointer is too far to reach", () => {
  const cat = awake({ x: 700, y: 300 }); // 12s away.
  step(cat, corner, false, 4_999, 1);
  assert.equal(cat.state, "CHASING");
  step(cat, corner, false, 5_000, 0);
  assert.equal(cat.state, "RETURNING");
});

test("it goes home to where the bed is now, also when that changes on the way", () => {
  const cat = awake({ x: W, y: H }); // A corner it cannot reach.
  const now = run(cat, 0);
  assert.equal(cat.state, "ALERT_SIT");
  assert.ok(cat.x <= W - 40);
  step(cat, { x: 1000, y: 100 }, false, now + 5_000, 0.05);
  assert.equal(cat.state, "RETURNING");
  const bed = { x: 300, y: 400 };
  run(cat, now + 5_000, { bed });
  const home = getBedRestPoint(bed);
  assert.equal(cat.state, "RESTING_ON_BED");
  assert.equal(Math.round(Math.hypot(home.x - cat.x, home.y - cat.y)), 10);
  assert.equal(spriteOf(cat, 0), null);
});

test("it never sits down or goes home during a drag, and does not run on the spot", () => {
  const cat = awake({ x: 700, y: 2500 });
  let now = 0;
  const hold = (x, ms) => {
    for (const end = now + ms; now < end; ) {
      now += 16;
      pointAt(cat, { x, y: 2500 }, W, H, now);
      step(cat, corner, true, now, 0.016);
    }
  };
  hold(700, 12_000);
  assert.equal(cat.state, "CHASING");
  assert.match(spriteOf(cat, now), /sit-left/);
  hold(760, 100);
  assert.match(spriteOf(cat, now), /run[12]-right/);
  run(cat, now);
  assert.equal(cat.state, "ALERT_SIT");
});

test("the bed stays on the page, below the header, and the cat looks to the middle", () => {
  assert.deepEqual(clampBed({ x: -50, y: -50 }, W, H), { x: 12, y: 72 });
  assert.deepEqual(clampBed({ x: 9e9, y: 9e9 }, W, H), { x: W - 84, y: H - 65 });
  assert.deepEqual(clampBed(corner, W, H), corner);
  assert.equal(bedFacingOf(corner, W), "left");
  assert.equal(bedFacingOf({ x: 12, y: 72 }, W), "right");
});

test("a drag scrolls the page only past the edge of the window and past the grip", () => {
  assert.equal(scrollSpeed(400, 400, 800), 0);
  assert.equal(scrollSpeed(780, 780, 800), 0);
  assert.equal(scrollSpeed(770, 780, 800), 0);
  assert.equal(scrollSpeed(790, 780, 800), 80);
  assert.equal(scrollSpeed(46, 400, 800), -400);
  assert.equal(scrollSpeed(-500, 400, 800), -768);
  assert.equal(scrollSpeed(2000, 400, 800), 768);
});

test("every sprite exists", () => {
  for (const path of SPRITES) assert.ok(existsSync(`public${path}`), path);
});

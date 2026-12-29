import assert from "node:assert/strict";
import { test } from "node:test";
import { PILE_CAP, step } from "./particles.ts";

const grain = () => ({ x: 20, y: 99, vx: 0, vy: 100, size: 2 });

test("sand piles up, stops at the cap, and respawns above the screen", () => {
  const piles = new Float32Array(25);
  let p;
  for (let i = 0; i < 100; i++) {
    p = grain();
    step(p, piles, 100, 100, 0.05, "sand");
  }
  assert.equal(piles[5], PILE_CAP);
  assert.equal(piles[10], 0);
  assert.ok(p.y < 0);
});

test("rain never piles", () => {
  const piles = new Float32Array(25);
  step(grain(), piles, 100, 100, 0.05, "rain");
  assert.ok(piles.every((depth) => depth === 0));
});

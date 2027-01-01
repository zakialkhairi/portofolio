import assert from "node:assert/strict";
import { test } from "node:test";
import { buildScrambleFrame, poolForChar } from "./scramble.ts";

const NAME = "Muhammad Zaki Al Khairi";
const STUDIES = "Computer Engineering, Universitas Indonesia";

test("buildScrambleFrame preserves exact string length, spaces, and comma punctuation", () => {
  for (const input of [NAME, STUDIES]) {
    for (const progress of [0, 0.25, 0.5, 0.75, 0.99]) {
      const frame = buildScrambleFrame(input, progress);
      assert.equal(frame.length, input.length);
      for (let i = 0; i < input.length; i += 1) {
        if (input[i] === " " || input[i] === ",") {
          assert.equal(frame[i], input[i]);
        }
      }
      assert.ok(!frame.includes("·"), "must never emit a middle dot");
    }
  }
});

test("buildScrambleFrame preserves letter case and width buckets", () => {
  const frame = buildScrambleFrame(NAME, 0);
  for (let i = 0; i < NAME.length; i += 1) {
    const targetPool = poolForChar(NAME[i]);
    if (!targetPool) {
      assert.equal(frame[i], NAME[i]);
    } else {
      assert.ok(targetPool.includes(frame[i]), `char ${frame[i]} must stay in pool ${targetPool}`);
    }
  }
});

test("buildScrambleFrame resolves cleanly to exact input at progress >= 1", () => {
  assert.equal(buildScrambleFrame(NAME, 1), NAME);
  assert.equal(buildScrambleFrame(STUDIES, 1), STUDIES);
  assert.equal(buildScrambleFrame(STUDIES, 1.4), STUDIES);
});

test("buildScrambleFrame locks characters monotonically from left to right", () => {
  const mid = buildScrambleFrame(STUDIES, 0.5);
  assert.ok(mid.startsWith("Computer Engineering, "), `expected resolved prefix, got: ${mid}`);
});

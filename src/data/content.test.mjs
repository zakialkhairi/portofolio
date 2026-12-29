import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import { test } from "node:test";

// Copy rules from docs/CONTENT_BRIEF.md: banned words, no em dash, no open marker, no phone number.
const banned =
  /\b(passionate|innovative|cutting-edge|dedicated|seamless(ly)?|synergy|leverag(e|es|ing)|elevate|robust|enthusiast|lifelong learner|crafting digital experiences|turning ideas into reality|pixel-perfect)\b|—|\[(TODO|VERIFY)|(\+62|\b08)[\d -]{8,}/i;

test("site source follows the content brief", () => {
  const files = globSync("src/**/*.{ts,tsx}");
  assert.ok(files.length > 20);
  for (const file of files) assert.doesNotMatch(readFileSync(file, "utf8"), banned, file);
});

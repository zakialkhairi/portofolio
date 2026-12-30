import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { notes } from "./notes.ts";
import { projects } from "./projects.ts";

// Copy rules from docs/CONTENT_BRIEF.md: banned words, no em dash, no open marker, no phone number.
const banned =
  /\b(passionate|innovative|cutting-edge|dedicated|seamless(ly)?|synergy|leverag(e|es|ing)|elevate|robust|enthusiast|lifelong learner|crafting digital experiences|turning ideas into reality|pixel-perfect)\b|—|\[(TODO|VERIFY)|(\+62|\b08)[\d -]{8,}/i;

test("site source follows the content brief", () => {
  const files = globSync("src/**/*.{ts,tsx}");
  assert.ok(files.length > 20);
  for (const file of files) assert.doesNotMatch(readFileSync(file, "utf8"), banned, file);
});

test("all five flagship project slugs and two required technical note slugs exist", () => {
  assert.deepEqual(
    projects.map((item) => item.slug),
    [
      "lintara",
      "finpro-kemjar",
      "esp32-smart-solar-tracker",
      "multimodal-accessibility-route",
      "applytics",
    ],
  );
  assert.deepEqual(
    notes.map((item) => item.slug),
    ["pmtiles-maplibre-transit-maps", "esp32-dual-core-freertos-solar-bms"],
  );
});

test("layout JSON-LD exposes no telephone field", () => {
  const layoutSource = readFileSync("src/app/layout.tsx", "utf8");
  assert.doesNotMatch(layoutSource, /"telephone"|telephone:/i);
});

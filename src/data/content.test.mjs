import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { notes } from "./notes.ts";
import { certifications, education, labs, projects, stack, stackLinks } from "./projects.ts";
import { siteConfig } from "./site-config.ts";

// Copy rules from docs/CONTENT_BRIEF.md: banned words, no em dash, no open marker, no phone number.
const banned =
  /\b(passionate|innovative|cutting-edge|dedicated|seamless(ly)?|synergy|leverag(e|es|ing)|elevate|robust|enthusiast|lifelong learner|crafting digital experiences|turning ideas into reality|pixel-perfect)\b|—|\[(TODO|VERIFY)|(\+62|\b08)[\d -]{8,}/i;

test("site source follows the content brief", () => {
  const files = globSync("src/**/*.{ts,tsx}");
  assert.ok(files.length > 20);
  for (const file of files) assert.doesNotMatch(readFileSync(file, "utf8"), banned, file);
});

test("all flagship project slugs and two required technical note slugs exist", () => {
  assert.deepEqual(
    projects.map((item) => item.slug),
    [
      "lintara",
      "esp32-smart-solar-tracker",
      "ntd",
    ],
  );
  assert.deepEqual(
    notes.map((item) => item.slug),
    ["pmtiles-maplibre-transit-maps", "esp32-dual-core-freertos-solar-bms"],
  );
});

test("the rotating headline has the four lines its CSS is timed for", () => {
  assert.equal(new Set([siteConfig.availability, ...siteConfig.availabilityVariants]).size, 4);
});

test("education and certifications retain required public records", () => {
  const institutions = education.map((item) => item.institution).join(" | ");
  assert.match(institutions, /Universitas Indonesia/);
  assert.match(institutions, /SMA Negeri 8 Jakarta/);
  assert.deepEqual(
    certifications.map((item) => item.id),
    ["ccna-srwe", "ccna-itn", "redhat-rh104"],
  );
});

test("media.ts maps every flagship project slug and certification id", () => {
  const mediaSource = readFileSync("src/data/media.ts", "utf8");
  for (const { slug } of projects) {
    assert.ok(mediaSource.includes(slug), `missing project media mapping for ${slug}`);
  }
  for (const { id } of certifications) {
    assert.ok(mediaSource.includes(id), `missing certificate media mapping for ${id}`);
  }
});

test("every stack item links to a website, and no link is left over", () => {
  const items = stack.flatMap((group) => group.items);
  assert.deepEqual(Object.keys(stackLinks).sort(), items.sort());
  for (const url of Object.values(stackLinks)) assert.match(url, /^https:\/\//);
});

test("layout JSON-LD exposes no telephone field", () => {
  const layoutSource = readFileSync("src/app/layout.tsx", "utf8");
  assert.doesNotMatch(layoutSource, /"telephone"|telephone:/i);
});

test("archive project origin and preparation metadata match expected records", () => {
  const entries = [...projects, ...labs].map(({ title, origin, preparation }) => [
    title,
    origin,
    preparation,
  ]);
  assert.deepEqual(entries, [
    ["Lintara", "Solo Project", "Solo"],
    ["ESP32 Smart Solar Tracker & BMS", "Lecture Project", "Team of 4"],
    ["NTD (Navigation of Transportation for Disabled)", "Lecture Project", "Team of 3"],
    ["AVR Assembly Hardware Modules", "Lecture Project", "Team of 4"],
    ["16-Channel Bitonic Sorting Network", "Lecture Project", "Team of 4"],
    ["Is There Anyone?", "Lecture Project", "Team of 4"],
    ["FAST (Flood Alert System)", "Lecture Project", "Team of 4"],
  ]);
});

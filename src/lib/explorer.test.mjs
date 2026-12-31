import assert from "node:assert/strict";
import { globSync, readFileSync, statSync } from "node:fs";
import { test } from "node:test";
import { certifications, labs, projects } from "../data/projects.ts";
import { dateValue, filterItems, folderFromHash, folderHash, sortItems } from "./explorer.ts";

const item = (name, date, extra = {}) => ({
  id: name,
  name,
  date,
  kind: "flagship",
  status: null,
  type: "",
  detail: "",
  summary: null,
  ...extra,
});
const names = (items) => items.map(({ name }) => name).join(" ");

test("dateValue orders every date format used in src/data", () => {
  const ordered = ["Oct 2025", "Dec 2025", "2026", "Feb to Mar 2026", "Apr to May 2026", "May 28, 2026"];
  assert.deepEqual(
    ordered.toSorted((a, b) => dateValue(b) - dateValue(a)),
    ordered.toReversed(),
  );
});

test("sortItems sorts both ways and never changes its input", () => {
  const items = [item("b", "2026"), item("a", "Dec 2025"), item("c", "May 2026", { status: "Live" })];
  assert.equal(names(sortItems(items, null)), "b a c");
  assert.equal(names(sortItems(items, { key: "name", descending: false })), "a b c");
  assert.equal(names(sortItems(items, { key: "date", descending: true })), "c b a");
  assert.equal(names(sortItems(items, { key: "status", descending: true })).slice(0, 1), "c");
  assert.equal(names(items), "b a c");
});

test("filterItems matches every word, in any field, within one kind", () => {
  const items = [
    item("Lintara", "2026", { detail: "Next.js, Redis" }),
    item("Atlas", "2026", { detail: "Express.js, Redis" }),
    item("Linux Suite", "2026", { kind: "lab" }),
  ];
  assert.equal(names(filterItems(items, null, "redis EXPRESS")), "Atlas");
  assert.equal(names(filterItems(items, null, "  ")), "Lintara Atlas Linux Suite");
  assert.equal(names(filterItems(items, "lab", "lin")), "Linux Suite");
  assert.equal(names(filterItems(items, "lab", "redis")), "");
});

test("only the two folder hashes open a folder", () => {
  assert.equal(folderFromHash(folderHash("projects")), "projects");
  assert.equal(folderFromHash(folderHash("certificates")), "certificates");
  assert.equal(folderFromHash("#projects"), null);
  assert.equal(folderFromHash(""), null);
});

test("every flagship project, lab, and certificate has a picture in media.ts", () => {
  const source = readFileSync("src/data/media.ts", "utf8");
  for (const key of [
    ...projects.map(({ slug }) => slug),
    ...labs.map(({ id }) => id),
    ...certifications.map(({ id }) => id),
  ]) {
    assert.match(source, new RegExp(`^  "?${key}"?[:,]`, "m"), key);
  }
});

test("placeholder drawings stay 16:10 and under 5 KB", () => {
  for (const file of globSync("src/images/projects/*.svg")) {
    assert.ok(statSync(file).size < 5120, file);
    assert.match(readFileSync(file, "utf8"), /viewBox="0 0 640 400"/, file);
  }
});

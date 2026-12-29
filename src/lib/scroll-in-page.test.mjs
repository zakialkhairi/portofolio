import assert from "node:assert/strict";
import { test } from "node:test";
import { scrollInPage } from "./scroll-in-page.ts";

function visit(url) {
  const scrolled = [];
  const target = (id) => ({ scrollIntoView: () => scrolled.push(id) });
  globalThis.window = { location: new URL(url, "https://example.test") };
  globalThis.document = { documentElement: target("top"), getElementById: target };
  return scrolled;
}

test("scrolls on the same page and reports when the URL would not change", () => {
  const scrolled = visit("/#stack");
  assert.equal(scrollInPage("/#stack"), true);
  assert.equal(scrollInPage("/#projects"), false);
  assert.equal(scrollInPage("/"), false);
  assert.deepEqual(scrolled, ["stack", "projects", "top"]);
});

test("leaves other pages to the router", () => {
  const scrolled = visit("/projects");
  assert.equal(scrollInPage("/#stack"), false);
  assert.deepEqual(scrolled, []);
});

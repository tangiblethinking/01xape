import test from "node:test";
import assert from "node:assert/strict";
import { legacyPathRedirect, renderWebManifest, withAppBase } from "./grok-pwa-shared.mjs";

test("old root paths redirect under /aeo", () => {
  assert.equal(legacyPathRedirect("/"), "/aeo");
  assert.equal(legacyPathRedirect("/pricing", "?a=1"), "/aeo/pricing?a=1");
  assert.equal(legacyPathRedirect("/aeo"), "");
  assert.equal(legacyPathRedirect("/aeo/pricing"), "");
  assert.equal(withAppBase("/aeo/og.jpg"), "/aeo/og.jpg");
});

test("manifest is scoped to /aeo", () => {
  const manifest = JSON.parse(renderWebManifest("example.com"));
  assert.equal(manifest.start_url, "/aeo");
  assert.equal(manifest.scope, "/aeo");
});

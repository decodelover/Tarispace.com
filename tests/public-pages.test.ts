import assert from "node:assert/strict";
import test from "node:test";
import { getService, serviceDetails } from "../src/lib/content";
import { isPermanentServiceSlug, permanentServiceSlugs } from "../src/lib/service-slugs";

test("every permanent service route has complete public content", () => {
  assert.equal(serviceDetails.length, permanentServiceSlugs.length);
  for (const slug of permanentServiceSlugs) {
    const service = getService(slug);
    assert.ok(isPermanentServiceSlug(slug));
    assert.ok(service);
    assert.ok(service.summary.length >= 40);
    assert.ok(service.overview.length >= 80);
    assert.ok(service.capabilities.length >= 4);
    assert.ok(service.approach.length >= 4);
  }
});

test("unknown service slugs are not treated as permanent routes", () => {
  assert.equal(isPermanentServiceSlug("example-service"), false);
  assert.equal(getService("example-service"), undefined);
});

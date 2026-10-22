import assert from "node:assert/strict";
import test from "node:test";
import { parseApprovedPublicSettings, siteSettingInputSchema, telephoneHref } from "../src/lib/site-settings";

test("site setting input restricts keys and validates public contact values", () => {
  assert.equal(siteSettingInputSchema.safeParse({ key: "contact.email", value: "hello@example.com", isPublic: "true" }).success, true);
  assert.equal(siteSettingInputSchema.safeParse({ key: "contact.email", value: "not-an-email", isPublic: "true" }).success, false);
  assert.equal(siteSettingInputSchema.safeParse({ key: "secret.api_key", value: "value", isPublic: "false" }).success, false);
  assert.equal(siteSettingInputSchema.safeParse({ key: "social.linkedin", value: "http://example.com", isPublic: "true" }).success, false);
});

test("public settings parser keeps only known valid values", () => {
  const result = parseApprovedPublicSettings([
    { key: "contact.email", value: { text: "hello@example.com" } },
    { key: "contact.website", value: { text: "javascript:alert(1)" } },
    { key: "unknown.value", value: { text: "ignored" } },
  ]);
  assert.equal(result.email, "hello@example.com");
  assert.equal(result.website, null);
});

test("telephone links contain only dialable characters", () => {
  assert.equal(telephoneHref("+234 (0) 800-123-4567"), "tel:+23408001234567");
});

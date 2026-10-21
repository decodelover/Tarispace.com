import assert from "node:assert/strict";
import test from "node:test";
import { hashRateLimitKey } from "../src/lib/security/rate-limit";
import { inquirySchema } from "../src/lib/validation/inquiry";

const validInput = {
  fullName: "  Ada Example  ",
  company: "",
  email: "  ADA@EXAMPLE.COM ",
  phone: "",
  service: "Custom Software Development",
  description: "We need a clearer workflow for an approved internal business process.",
  consent: true as const,
  website: "",
};

test("inquiry validation normalizes email and optional fields", () => {
  const result = inquirySchema.parse(validInput);
  assert.equal(result.fullName, "Ada Example");
  assert.equal(result.email, "ada@example.com");
  assert.equal(result.company, null);
  assert.equal(result.phone, null);
});

test("inquiry validation rejects missing consent", () => {
  assert.equal(inquirySchema.safeParse({ ...validInput, consent: false }).success, false);
});

test("inquiry validation rejects short messages and malformed phone numbers", () => {
  assert.equal(inquirySchema.safeParse({ ...validInput, description: "Too short", phone: "abc" }).success, false);
});

test("honeypot field must remain empty", () => {
  assert.equal(inquirySchema.safeParse({ ...validInput, website: "spam.example" }).success, false);
});

test("rate-limit keys are deterministic, salted, and non-reversible hashes", () => {
  const first = hashRateLimitKey("203.0.113.10", "a-secure-test-salt-that-is-long-enough");
  const repeated = hashRateLimitKey("203.0.113.10", "a-secure-test-salt-that-is-long-enough");
  const other = hashRateLimitKey("203.0.113.11", "a-secure-test-salt-that-is-long-enough");
  assert.equal(first, repeated);
  assert.notEqual(first, other);
  assert.match(first, /^[a-f0-9]{64}$/);
});

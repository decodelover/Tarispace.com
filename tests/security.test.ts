import assert from "node:assert/strict";
import test from "node:test";
import { extensionForMediaType, matchesMediaSignature } from "../src/lib/security/media";
import { richTextPlainText, sanitizeRichText } from "../src/lib/security/rich-text";

test("rich text removes executable markup and unsafe link schemes", () => {
  const sanitized = sanitizeRichText('<p>Approved copy</p><script>alert(1)</script><a href="javascript:alert(2)" target="_blank">bad link</a>');
  assert.doesNotMatch(sanitized, /script|javascript:/i);
  assert.match(sanitized, /rel="noopener noreferrer"/);
  assert.equal(richTextPlainText(sanitized), "Approved copybad link");
});

test("media signatures must match their claimed content type", () => {
  assert.equal(matchesMediaSignature(Uint8Array.from([0xff, 0xd8, 0xff, 0x00]), "image/jpeg"), true);
  assert.equal(matchesMediaSignature(Uint8Array.from([0x25, 0x50, 0x44, 0x46, 0x2d]), "application/pdf"), true);
  assert.equal(matchesMediaSignature(Uint8Array.from([0x3c, 0x68, 0x74, 0x6d, 0x6c]), "image/jpeg"), false);
});

test("storage extensions are derived from trusted media types", () => {
  assert.equal(extensionForMediaType("image/jpeg"), "jpg");
  assert.equal(extensionForMediaType("application/pdf"), "pdf");
});

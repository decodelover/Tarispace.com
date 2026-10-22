import assert from "node:assert/strict";
import test from "node:test";
import { createPageMetadata, getOfficialSiteUrl, isIndexingEnabled, serializeJsonLd } from "../src/lib/metadata";

test("local and malformed site URLs are never treated as official", () => {
  const original = process.env.NEXT_PUBLIC_SITE_URL;
  process.env.NEXT_PUBLIC_SITE_URL = "http://localhost:3000";
  assert.equal(getOfficialSiteUrl(), null);
  process.env.NEXT_PUBLIC_SITE_URL = "not a url";
  assert.equal(getOfficialSiteUrl(), null);
  process.env.NEXT_PUBLIC_SITE_URL = original;
});

test("preview deployments stay non-indexable even with an HTTPS domain", () => {
  const originalUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const originalVercelEnv = process.env.VERCEL_ENV;
  process.env.NEXT_PUBLIC_SITE_URL = "https://preview.example.test";
  process.env.VERCEL_ENV = "preview";
  assert.equal(isIndexingEnabled(), false);
  process.env.NEXT_PUBLIC_SITE_URL = originalUrl;
  process.env.VERCEL_ENV = originalVercelEnv;
});

test("JSON-LD serialization escapes tag-opening characters", () => {
  assert.equal(serializeJsonLd({ value: "</script>" }), '{"value":"\\u003c/script>"}');
});

test("article metadata accepts approved public images and rejects storage paths", () => {
  const approved = createPageMetadata({ title: "Article", description: "Description", path: "/insights/article", type: "article", image: "/images/article-cover.jpg" });
  const storagePath = createPageMetadata({ title: "Article", description: "Description", path: "/insights/article", type: "article", image: "images/private-cover.jpg" });
  assert.deepEqual(approved.openGraph && "images" in approved.openGraph ? approved.openGraph.images : undefined, [{ url: "/images/article-cover.jpg", alt: "Article" }]);
  assert.equal(storagePath.openGraph && "images" in storagePath.openGraph ? storagePath.openGraph.images : undefined, undefined);
});

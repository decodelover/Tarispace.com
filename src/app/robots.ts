import type { MetadataRoute } from "next";
import { getOfficialSiteUrl, isIndexingEnabled } from "@/lib/metadata";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getOfficialSiteUrl()?.toString().replace(/\/$/, "");
  if (!isIndexingEnabled()) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] },
    ...(siteUrl ? { sitemap: `${siteUrl}/sitemap.xml`, host: siteUrl } : {}),
  };
}

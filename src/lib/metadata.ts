import type { Metadata } from "next";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1"]);

export function getConfiguredSiteUrl(): URL | null {
  const value = process.env.NEXT_PUBLIC_SITE_URL;
  if (!value) return null;

  try {
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol)) return null;
    return url;
  } catch {
    return null;
  }
}

export function getOfficialSiteUrl(): URL | null {
  const url = getConfiguredSiteUrl();
  if (!url || url.protocol !== "https:" || LOCAL_HOSTS.has(url.hostname)) return null;
  return url;
}

export function isIndexingEnabled() {
  if (!getOfficialSiteUrl()) return false;
  return process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : process.env.NODE_ENV === "production";
}

export function absoluteSiteUrl(path = "/") {
  const base = getOfficialSiteUrl();
  return base ? new URL(path, base).toString() : null;
}

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  type?: "website" | "article";
  publishedTime?: string | null;
  image?: string | null;
};

function approvedMetadataImage(image: string | null | undefined) {
  if (!image) return null;
  if (image.startsWith("/") && !image.startsWith("//")) return image;
  try {
    const url = new URL(image);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
  type = "website",
  publishedTime,
  image,
}: PageMetadataOptions): Metadata {
  const canonical = absoluteSiteUrl(path);
  const allowIndexing = isIndexingEnabled() && !noIndex;
  const socialImage = approvedMetadataImage(image);

  return {
    title,
    description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      type,
      locale: "en_NG",
      siteName: "Tarispace",
      title,
      description,
      ...(canonical ? { url: canonical } : {}),
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(socialImage ? { images: [{ url: socialImage, alt: title }] } : {}),
    },
    twitter: {
      card: socialImage ? "summary_large_image" : "summary",
      title,
      description,
      ...(socialImage ? { images: [socialImage] } : {}),
    },
    robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

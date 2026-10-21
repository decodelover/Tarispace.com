import { createHmac } from "node:crypto";

export function getClientAddress(headers: Headers) {
  const forwarded = headers.get("x-vercel-forwarded-for") ?? headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

export function hashRateLimitKey(address: string, salt: string) {
  return createHmac("sha256", salt).update(address).digest("hex");
}

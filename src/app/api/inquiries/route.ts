import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getClientAddress, hashRateLimitKey } from "@/lib/security/rate-limit";
import { inquirySchema } from "@/lib/validation/inquiry";

const MAX_BODY_BYTES = 12_000;

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) return response("Request is too large.", 413);
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return response("Content-Type must be application/json.", 415);

  const requestOrigin = request.headers.get("origin");
  if (requestOrigin && requestOrigin !== new URL(request.url).origin) return response("Request origin is not allowed.", 403);

  let payload: unknown;
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).byteLength > MAX_BODY_BYTES) return response("Request is too large.", 413);
    payload = JSON.parse(body);
  } catch {
    return response("Request body must be valid JSON.", 400);
  }

  const parsed = inquirySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: "Review the highlighted fields and try again.", issues: parsed.error.flatten().fieldErrors }, { status: 400 });
  }
  if (parsed.data.website) return response("Unable to process this inquiry.", 400);

  const rateLimitSalt = process.env.INQUIRY_RATE_LIMIT_SALT;
  if (!isSupabaseConfigured() || !process.env.SUPABASE_SECRET_KEY || !rateLimitSalt || rateLimitSalt.length < 32) {
    return response("Online inquiry delivery is not configured yet. No information was stored.", 503);
  }

  const admin = createAdminClient();
  const rateKey = hashRateLimitKey(getClientAddress(request.headers), rateLimitSalt);
  const { data: allowed, error: rateError } = await admin.rpc("consume_inquiry_rate_limit", { p_rate_key: rateKey, p_limit: 5, p_window_seconds: 3600 });
  if (rateError) return response("Inquiry protection is temporarily unavailable. Nothing was stored.", 503);
  if (!allowed) return response("Too many inquiries were attempted. Please try again later.", 429);

  const { error: insertError } = await admin.from("inquiries").insert({
    full_name: parsed.data.fullName,
    company_name: parsed.data.company,
    email: parsed.data.email,
    phone: parsed.data.phone,
    service_interest: parsed.data.service,
    message: parsed.data.description,
    consent_at: new Date().toISOString(),
  });

  if (insertError) return response("The inquiry could not be stored. Please try again later.", 500);
  return NextResponse.json({ ok: true, message: "Your inquiry was submitted securely." }, { status: 201 });
}

function response(message: string, status: number) {
  return NextResponse.json({ ok: false, message }, { status });
}

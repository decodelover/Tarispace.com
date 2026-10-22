import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getSupabasePublicConfig, isSupabaseConfigured } from "@/lib/supabase/config";
import { updateSession } from "@/lib/supabase/proxy";
import { isPermanentServiceSlug } from "@/lib/service-slugs";

const publicDetailTables = {
  services: { table: "services", status: "published" },
  solutions: { table: "solutions", status: "published" },
  insights: { table: "posts", status: "published" },
} as const;

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const detailMatch = pathname.match(/^\/(services|solutions|insights)\/([^/]+)$/);
  if (detailMatch) {
    const section = detailMatch[1] as keyof typeof publicDetailTables;
    const slug = decodeURIComponent(detailMatch[2]);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return notFoundResponse(request);
    if (section === "services" && isPermanentServiceSlug(slug)) return NextResponse.next({ request });
    if (isSupabaseConfigured()) {
      const exists = await publishedRecordExists(section, slug);
      if (exists === false) return notFoundResponse(request);
    }
    return NextResponse.next({ request });
  }

  // These routes establish a new session. Refreshing an old cookie before the
  // sign-in action runs can consume a stale, single-use refresh token and then
  // overwrite the new session written by the action.
  if (pathname === "/admin/sign-in" || pathname === "/admin/accept-invite") {
    return NextResponse.next({ request });
  }

  return updateSession(request);
}

export const config = {
  matcher: ["/admin/:path*", "/services/:slug", "/solutions/:slug", "/insights/:slug"],
};

async function publishedRecordExists(section: keyof typeof publicDetailTables, slug: string) {
  try {
    const { url, publishableKey } = getSupabasePublicConfig();
    const config = publicDetailTables[section];
    const query = new URL(`/rest/v1/${config.table}`, url);
    query.searchParams.set("slug", `eq.${slug}`);
    query.searchParams.set("status", `eq.${config.status}`);
    query.searchParams.set("select", "id");
    query.searchParams.set("limit", "1");
    if (section === "insights") query.searchParams.set("published_at", `lte.${new Date().toISOString()}`);
    const response = await fetch(query, {
      headers: { apikey: publishableKey, authorization: `Bearer ${publishableKey}` },
      cache: "no-store",
    });
    if (!response.ok) return null;
    const rows = await response.json() as Array<{ id: string }>;
    return rows.length > 0;
  } catch {
    return null;
  }
}

function notFoundResponse(request: NextRequest) {
  return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
}

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // These routes establish a new session. Refreshing an old cookie before the
  // sign-in action runs can consume a stale, single-use refresh token and then
  // overwrite the new session written by the action.
  if (pathname === "/admin/sign-in" || pathname === "/admin/accept-invite") {
    return NextResponse.next({ request });
  }

  return updateSession(request);
}

export const config = {
  matcher: ["/admin/:path*"],
};

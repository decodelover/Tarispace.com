import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";
import type { Database } from "@/types/database.types";
import { getSupabasePublicConfig } from "@/lib/supabase/config";

export async function createClient() {
  // Supabase session validation reads the current time and must never run
  // while Next.js is producing a shared prerendered shell.
  await connection();
  const cookieStore = await cookies();
  const { url, publishableKey } = getSupabasePublicConfig();

  return createServerClient<Database>(url, publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Server Components cannot write cookies. The session proxy handles refreshes.
        }
      },
    },
  });
}

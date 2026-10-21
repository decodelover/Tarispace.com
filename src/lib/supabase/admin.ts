import "server-only";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database.types";
import { getSupabasePublicConfig, getSupabaseSecretKey } from "@/lib/supabase/config";

export function createAdminClient() {
  const { url } = getSupabasePublicConfig();

  return createSupabaseClient<Database>(url, getSupabaseSecretKey(), {
    auth: {
      autoRefreshToken: false,
      detectSessionInUrl: false,
      persistSession: false,
    },
  });
}

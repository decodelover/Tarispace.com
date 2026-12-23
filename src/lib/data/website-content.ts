import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import { getSupabasePublicConfig, isSupabaseConfigured } from "@/lib/supabase/config";
import type { Database } from "@/types/database.types";
import { pageSettingsKey, parseWebsiteValues, type WebsitePage, type WebsiteValues } from "@/lib/website-content";

/** Only public fields are read; no authenticated session or service key is used. */
export async function readPublishedPageValues(page:WebsitePage):Promise<WebsiteValues> {
  if(!isSupabaseConfigured())return {};
  try {
    const {url,publishableKey}=getSupabasePublicConfig();
    const db=createClient<Database>(url,publishableKey,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
    const {data,error}=await db.from("site_settings").select("value").eq("key",pageSettingsKey(page)).eq("is_public",true).maybeSingle();
    return error?{}:parseWebsiteValues(page,data?.value);
  }catch{return {};}
}
export async function getPublicPageValues(page:WebsitePage):Promise<WebsiteValues> {
  "use cache";
  cacheLife("minutes");
  cacheTag(pageSettingsKey(page));
  return readPublishedPageValues(page);
}

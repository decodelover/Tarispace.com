import "server-only";
import { cache } from "react";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database.types";
import { parseApprovedPublicSettings, type ApprovedPublicSettings } from "@/lib/site-settings";

type Tables = Database["public"]["Tables"];
export type BackendError = { code: "not_configured" | "query_failed"; message: string };
export type BackendResult<T> = { data: T; error: null } | { data: T; error: BackendError };

function unavailable<T>(fallback: T): BackendResult<T> {
  return { data: fallback, error: { code: "not_configured", message: "Supabase is not configured for this environment." } };
}

async function queryRows<T>(run: () => PromiseLike<{ data: T | null; error: { message: string } | null }>, fallback: T): Promise<BackendResult<T>> {
  if (!isSupabaseConfigured()) return unavailable(fallback);
  try {
    const { data, error } = await run();
    if (error || data === null) return { data: fallback, error: { code: "query_failed", message: error?.message ?? "The content query returned no data." } };
    return { data, error: null };
  } catch {
    return { data: fallback, error: { code: "query_failed", message: "The content service is temporarily unavailable." } };
  }
}

export const getPublishedServices = cache(async function getPublishedServices(): Promise<BackendResult<Tables["services"]["Row"][]>> {
  if (!isSupabaseConfigured()) return unavailable([]);
  const supabase = await createClient();
  return queryRows(() => supabase.from("services").select("*").eq("status", "published").order("sort_order").order("title"), []);
});

export const getPublishedServiceBySlug = cache(async function getPublishedServiceBySlug(slug: string): Promise<BackendResult<Tables["services"]["Row"] | null>> {
  if (!isSupabaseConfigured()) return unavailable(null);
  const supabase = await createClient();
  try { const {data,error}=await supabase.from("services").select("*").eq("slug",slug).eq("status","published").maybeSingle(); return error?{data:null,error:{code:"query_failed",message:error.message}}:{data,error:null}; } catch { return {data:null,error:{code:"query_failed",message:"The service could not be loaded."}}; }
});

export async function getPublishedSolutions(): Promise<BackendResult<Tables["solutions"]["Row"][]>> {
  if (!isSupabaseConfigured()) return unavailable([]);
  const supabase = await createClient();
  return queryRows(() => supabase.from("solutions").select("*").eq("status", "published").order("created_at", { ascending: false }), []);
}

export const getPublishedSolutionBySlug = cache(async function getPublishedSolutionBySlug(slug: string): Promise<BackendResult<Tables["solutions"]["Row"] | null>> {
  if (!isSupabaseConfigured()) return unavailable(null);
  const supabase = await createClient();
  return queryRows(() => supabase.from("solutions").select("*").eq("slug", slug).eq("status", "published").maybeSingle(), null);
});

export async function getPublishedCaseStudies(): Promise<BackendResult<Tables["case_studies"]["Row"][]>> {
  if (!isSupabaseConfigured()) return unavailable([]);
  const supabase = await createClient();
  return queryRows(() => supabase.from("case_studies").select("*").eq("status", "published").order("created_at", { ascending: false }), []);
}

export async function getPublishedArticles(): Promise<BackendResult<Tables["posts"]["Row"][]>> {
  if (!isSupabaseConfigured()) return unavailable([]);
  const supabase = await createClient();
  return queryRows(() => supabase.from("posts").select("*").eq("status", "published").lte("published_at", new Date().toISOString()).order("published_at", { ascending: false }), []);
}

export const getPublishedArticleBySlug = cache(async function getPublishedArticleBySlug(slug: string): Promise<BackendResult<Tables["posts"]["Row"] | null>> {
  if (!isSupabaseConfigured()) return unavailable(null);
  const supabase = await createClient();
  return queryRows(() => supabase.from("posts").select("*").eq("slug", slug).eq("status", "published").lte("published_at", new Date().toISOString()).maybeSingle(), null);
});

export async function getActiveCareerOpenings(): Promise<BackendResult<Tables["career_openings"]["Row"][]>> {
  if (!isSupabaseConfigured()) return unavailable([]);
  const supabase = await createClient();
  return queryRows(() => supabase.from("career_openings").select("*").eq("status", "active").order("created_at", { ascending: false }), []);
}

export async function getPublicSiteSettings(): Promise<BackendResult<Pick<Tables["site_settings"]["Row"], "key" | "value">[]>> {
  if (!isSupabaseConfigured()) return unavailable([]);
  const supabase = await createClient();
  return queryRows(() => supabase.from("site_settings").select("key, value").eq("is_public", true).order("key"), []);
}

export const getApprovedPublicSettings = cache(async function getApprovedPublicSettings(): Promise<BackendResult<ApprovedPublicSettings>> {
  const result = await getPublicSiteSettings();
  return {
    data: parseApprovedPublicSettings(result.data),
    error: result.error,
  } as BackendResult<ApprovedPublicSettings>;
});

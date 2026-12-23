import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database.types";
import { activitySeries, activityWindow } from "./activity-series";

const contentTables = ["services","solutions","posts","case_studies","career_openings"] as const;
const LIMIT = 1000;

/** Only timestamp columns are needed. Refuse incomplete results rather than
 * showing a misleading chart when a dataset exceeds the read limit. */
export async function getRecentActivity(supabase: SupabaseClient<Database>, now = new Date()) {
  const { days,start,end } = activityWindow(now);
  const [inquiries,...content] = await Promise.all([
    supabase.from("inquiries").select("created_at",{count:"exact"}).gte("created_at",start).lte("created_at",end).limit(LIMIT),
    ...contentTables.map(table=>supabase.from(table).select("updated_at",{count:"exact"}).gte("updated_at",start).lte("updated_at",end).limit(LIMIT)),
  ]);
  const incomplete = [inquiries,...content].some(result=>result.error || result.count===null || result.count!==(result.data?.length??0));
  if (incomplete) return null;
  return activitySeries(days,(inquiries.data??[]).map(row=>row.created_at),content.flatMap(result=>(result.data??[]).map(row=>row.updated_at)));
}

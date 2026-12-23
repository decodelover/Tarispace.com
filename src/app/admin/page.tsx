import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/admin-shell";
import { DashboardOverview, dashboardMetrics } from "@/components/admin/dashboard-overview";
import { requireAdmin } from "@/lib/auth/admin";
import { getRecentActivity } from "@/lib/admin/recent-activity";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Administration", robots: { index: false, follow: false } };
export const instant = false;

export default async function Page() {
  const identity = await requireAdmin();
  const supabase = await createClient();
  const [counts, recentResult, activity] = await Promise.all([
    Promise.all(dashboardMetrics.map(async ([, table, filter]) => {
      let query = supabase.from(table).select("*", { count: "exact", head: true });
      if (filter) query = query.eq(filter[0], filter[1]);
      const { count, error } = await query;
      return error ? null : count ?? 0;
    })),
    supabase.from("inquiries").select("id,full_name,company_name,status,created_at").order("created_at", { ascending: false }).limit(5),
    getRecentActivity(supabase),
  ]);
  return <AdminShell identity={identity}><DashboardOverview counts={counts} recent={recentResult.data ?? []} recentError={Boolean(recentResult.error)} activity={activity}/></AdminShell>;
}

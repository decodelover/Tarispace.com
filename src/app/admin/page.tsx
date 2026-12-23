import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Building2, FileText, Image, Inbox, ListChecks, MailPlus, Shapes } from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { AdminHeader, EmptyAdmin, StatusBadge } from "@/components/admin/admin-ui";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Administration", robots: { index: false, follow: false } };
export const instant = false;
const metrics = [
  ["Total inquiries","inquiries",null,Inbox,"/admin/inquiries"],
  ["New inquiries","inquiries",["status","new"],MailPlus,"/admin/inquiries?status=new"],
  ["In progress","inquiries",["status","in_review"],ListChecks,"/admin/inquiries?status=in_review"],
  ["Published services","services",["status","published"],Shapes,"/admin/services"],
  ["Published solutions","solutions",["status","published"],Building2,"/admin/solutions"],
  ["Published articles","posts",["status","published"],FileText,"/admin/insights"],
  ["Active vacancies","career_openings",["status","active"],BriefcaseBusiness,"/admin/careers"],
] as const;
const actions = [
  ["Review inquiries","/admin/inquiries",Inbox],
  ["Create a service","/admin/services?new=1",Shapes],
  ["Write an article","/admin/insights?new=1",FileText],
  ["Upload media","/admin/media",Image],
] as const;

export default async function Page() {
  const supabase = await createClient();
  const counts = await Promise.all(metrics.map(async ([, table, filter]) => {
    let query = supabase.from(table).select("*", { count: "exact", head: true });
    if (filter) query = query.eq(filter[0], filter[1]);
    const { count, error } = await query;
    return error ? null : count ?? 0;
  }));
  const { data: recent, error: recentError } = await supabase.from("inquiries").select("id,full_name,company_name,status,created_at").order("created_at", { ascending: false }).limit(5);

  return (
    <AdminPage>
      <AdminHeader eyebrow="Administration / overview" title="Company overview" description="Review inquiry activity, manage corporate content and access your publishing tools."/>
      <div className="admin-dashboard-grid">
        {metrics.map(([label,,,Icon,href], index) => (
          <Link key={label} href={href} className="admin-metric">
            <div className="flex items-center justify-between gap-2">
              <span className="admin-metric-icon"><Icon size={18} aria-hidden="true"/></span>
              <ArrowUpRight className="text-muted-foreground" size={17} aria-hidden="true"/>
            </div>
            <div><p className="admin-metric-value">{counts[index] ?? "—"}</p><p className="admin-metric-label">{label}</p></div>
          </Link>
        ))}
      </div>
      {counts.some(count => count === null) && <p role="status" className="mt-3 text-xs text-muted-foreground">Some totals could not be loaded. Refresh this page to try again.</p>}
      <div className="admin-dashboard-lower">
        <section className="min-w-0">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="admin-panel-title">Recent inquiries</h2>
            <Link className="flex shrink-0 items-center gap-1 text-sm font-bold text-gold-dark hover:text-foreground" href="/admin/inquiries">View all <ArrowRight size={15} aria-hidden="true"/></Link>
          </div>
          {recentError ? <EmptyAdmin>Recent inquiries could not be loaded.</EmptyAdmin> :
            recent?.length ? (
              <div className="admin-panel-card divide-y divide-foreground/10">
                {recent.map(item => (
                  <Link key={item.id} href={`/admin/inquiries?view=${item.id}`} className="admin-recent-link">
                    <div className="min-w-0"><p className="font-bold">{item.full_name}</p><p className="mt-1 text-xs text-muted-foreground">{item.company_name || "No company"} · {new Intl.DateTimeFormat("en-NG",{dateStyle:"medium"}).format(new Date(item.created_at))}</p></div>
                    <StatusBadge value={item.status}/>
                  </Link>
                ))}
              </div>
            ) : <EmptyAdmin>No inquiries have been submitted.</EmptyAdmin>}
        </section>
        <section className="min-w-0">
          <h2 className="admin-panel-title mb-4">Quick actions</h2>
          <div className="admin-panel-card divide-y divide-foreground/10">
            {actions.map(([label, href, Icon]) => (
              <Link key={href} href={href} className="admin-quick-action">
                <span className="flex items-center gap-3"><Icon size={17} className="shrink-0 text-gold-dark" aria-hidden="true"/>{label}</span>
                <ArrowRight size={17} className="shrink-0 text-muted-foreground" aria-hidden="true"/>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </AdminPage>
  );
}

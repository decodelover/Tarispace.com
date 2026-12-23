import Link from "next/link";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Building2, ChevronRight, FileText, FolderKanban, Image, Inbox, ListChecks, MailPlus, Plus, Shapes } from "lucide-react";
import { ActivityChart } from "@/components/admin/activity-chart";
import type { ActivityDay } from "@/lib/admin/activity-series";
import { StatusBadge } from "@/components/admin/admin-ui";

export const dashboardMetrics = [
  ["All inquiries", "inquiries", null, Inbox, "/admin/inquiries"],
  ["New inquiries", "inquiries", ["status", "new"], MailPlus, "/admin/inquiries?status=new"],
  ["In review", "inquiries", ["status", "in_review"], ListChecks, "/admin/inquiries?status=in_review"],
  ["Services", "services", ["status", "published"], Shapes, "/admin/services"],
  ["Solutions", "solutions", ["status", "published"], Building2, "/admin/solutions"],
  ["Articles", "posts", ["status", "published"], FileText, "/admin/insights"],
  ["Case studies", "case_studies", ["status", "published"], FolderKanban, "/admin/case-studies"],
  ["Vacancies", "career_openings", ["status", "active"], BriefcaseBusiness, "/admin/careers"],
] as const;

const shortcuts = [
  ["Add service", "Manage offerings", "/admin/services?new=1", Plus],
  ["Write article", "Create an insight", "/admin/insights?new=1", FileText],
  ["Add case study", "Showcase verified work", "/admin/case-studies?new=1", FolderKanban],
  ["Upload media", "Manage assets", "/admin/media", Image],
] as const;

type RecentInquiry = { id: string; full_name: string; company_name: string | null; status: string; created_at: string };
type Props = { counts: (number | null)[]; recent: RecentInquiry[]; recentError: boolean; activity: ActivityDay[] | null };

const dateFormat = new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeZone: "Africa/Lagos" });

export function DashboardOverview({ counts, recent, recentError, activity }: Props) {
  const published = counts.slice(3,7).every(value=>value!==null) ? counts.slice(3,7).reduce<number>((sum,value)=>sum+(value??0),0) : null;
  return (
    <div className="admin-overview">
      <div className="admin-dashboard-heading">
        <div className="admin-welcome-copy"><p className="admin-section-kicker"><span/> MANAGEMENT CONSOLE</p><h1>Overview<span>.</span></h1><p>Your company’s inquiries, website content and recent activity, all in one place.</p></div>
        <Link href="/admin/inquiries" className="admin-primary-button"><Inbox size={18} aria-hidden="true"/> Open inbox <ArrowRight size={17} aria-hidden="true"/></Link>
        <span aria-hidden="true" className="admin-welcome-mark">T</span>
      </div>
      <section aria-labelledby="inquiry-overview-title" className="admin-overview-section">
        <div className="admin-section-heading"><h2 id="inquiry-overview-title">Performance snapshot</h2><span>All-time totals</span></div>
        <div className="admin-kpi-strip">
          {dashboardMetrics.slice(0, 3).map(([label,,,Icon,href], index) => (
            <Link key={label} href={href} className={`admin-kpi ${index===1?"admin-kpi-featured":""}`}>
              <span className="admin-kpi-top"><span className="admin-kpi-symbol"><Icon size={22} aria-hidden="true"/></span><ArrowUpRight size={17} aria-hidden="true"/></span>
              <span className="admin-kpi-value">{counts[index] ?? "—"}</span>
              <span className="admin-kpi-label">{label}</span>
              <span className="admin-kpi-note">{["Received messages","Awaiting review","Being handled"][index]}</span>
            </Link>
          ))}
          <a href="#admin-publishing" className="admin-kpi">
            <span className="admin-kpi-top"><span className="admin-kpi-symbol admin-kpi-green"><FileText size={22} aria-hidden="true"/></span><ArrowUpRight size={17} aria-hidden="true"/></span>
            <span className="admin-kpi-value">{published ?? "—"}</span><span className="admin-kpi-label">Published content</span><span className="admin-kpi-note">Services, solutions, articles &amp; cases</span>
          </a>
        </div>
        {counts.some(count => count === null) && <p role="status" className="admin-data-warning">Some totals are unavailable. Refresh to try again.</p>}
      </section>
      <section className="admin-overview-section admin-shortcuts" aria-labelledby="shortcuts-title">
        <div className="admin-section-heading"><h2 id="shortcuts-title">Quick actions</h2><span>Start a new task</span></div>
        <div className="admin-shortcut-grid">
          {shortcuts.map(([label,description,href,Icon]) => <Link key={href} href={href} className="admin-shortcut"><span className="admin-shortcut-icon"><Icon size={22} aria-hidden="true"/></span><span><strong>{label}</strong><small>{description}</small></span><ChevronRight size={16} aria-hidden="true"/></Link>)}
        </div>
      </section>
      <div className="admin-work-grid">
        <section className="admin-surface" aria-labelledby="recent-title">
          <div className="admin-surface-header">
            <div><h2 id="recent-title">Recent inquiries</h2><p>Latest messages from the company website.</p></div>
            <Link href="/admin/inquiries" className="admin-text-link">View all <ChevronRight size={16} aria-hidden="true"/></Link>
          </div>
          {recentError ? <div className="admin-dashboard-empty" role="status"><Inbox size={25} aria-hidden="true"/><strong>Inbox unavailable</strong><p>Refresh the page to try again.</p></div> :
            recent.length ? (
              <div className="admin-recent-table">
                <div className="admin-table-heading" aria-hidden="true"><span>Contact</span><span>Received</span><span>Status</span><span/></div>
                {recent.map(item => (
                  <Link key={item.id} href={`/admin/inquiries?view=${item.id}`} className="admin-inquiry-row">
                    <span className="admin-inquiry-contact"><span className="admin-contact-initial" aria-hidden="true">{item.full_name.trim().slice(0,1).toUpperCase() || "?"}</span><span className="admin-contact-info"><strong>{item.full_name}</strong><small>{item.company_name || "Individual"}</small></span></span>
                    <time dateTime={item.created_at}>{dateFormat.format(new Date(item.created_at))}</time>
                    <StatusBadge value={item.status}/><ChevronRight size={16} aria-hidden="true" className="admin-row-chevron"/>
                  </Link>
                ))}
              </div>
            ) : <div className="admin-dashboard-empty"><span className="admin-empty-icon"><Inbox size={27} aria-hidden="true"/></span><strong>No inquiries yet</strong><p>When someone submits the contact form, their message will appear here.</p><Link href="/admin/inquiries" className="admin-secondary-button">View inbox <ArrowRight size={15} aria-hidden="true"/></Link></div>}
        </section>
        <section id="admin-publishing" className="admin-surface" aria-labelledby="publishing-title">
          <div className="admin-surface-header"><div><h2 id="publishing-title">Content inventory</h2><p>Published and active records.</p></div><span className="admin-panel-mark"><FileText size={19} aria-hidden="true"/></span></div>
          <div className="admin-inventory-list">
            {dashboardMetrics.slice(3).map(([label,,,Icon,href], index) => (
              <Link key={label} href={href} className="admin-inventory-row">
                <Icon size={18} aria-hidden="true"/><span>{label}</span><strong>{counts[index+3] ?? "—"}</strong><ChevronRight size={15} aria-hidden="true"/>
              </Link>
            ))}
          </div>

        </section>
      </div>
      <ActivityChart days={activity}/>

    </div>
  );
}

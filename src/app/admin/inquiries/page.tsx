import { updateInquiry } from "@/app/admin/cms-actions";
import { AdminPage } from "@/components/admin/admin-page";
import { AdminHeader, EmptyAdmin, Notice, StatusBadge, SubmitButton, inputClass, labelClass, textareaClass } from "@/components/admin/admin-ui";
import { createClient } from "@/lib/supabase/server";

export const instant = false;
const statuses = ["new", "in_review", "resolved", "spam"] as const;

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  const supabase = await createClient();
  let query = supabase.from("inquiries").select("*");
  const status = statuses.find((value) => value === params.status);
  if (status) query = query.eq("status", status);
  if (params.q) {
    const term = params.q.replace(/[,%()]/g, "").slice(0, 100);
    query = query.or(`full_name.ilike.%${term}%,email.ilike.%${term}%,company_name.ilike.%${term}%`);
  }
  const { data = [], error } = await query.order("created_at", { ascending: params.sort === "oldest" });

  return (
    <AdminPage>
      <AdminHeader eyebrow="Operations" title="Business inquiries" description="Private submissions are visible only to authenticated administrators." />
      <Notice message={params.notice} tone={params.tone} />
      <form className="mt-6 grid gap-3 rounded-xl border border-foreground/10 bg-white p-4 sm:grid-cols-[1fr_12rem_10rem_auto] sm:items-end">
        <label><span className={labelClass}>Search inquiries</span><input name="q" defaultValue={params.q} placeholder="Name, email, or company" className={inputClass} /></label>
        <label><span className={labelClass}>Status</span><select name="status" defaultValue={params.status ?? ""} className={inputClass}><option value="">All statuses</option>{statuses.map((value) => <option key={value} value={value}>{value.replace("_", " ")}</option>)}</select></label>
        <label><span className={labelClass}>Sort order</span><select name="sort" defaultValue={params.sort ?? "newest"} className={inputClass}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label>
        <button className="h-11 rounded-md bg-foreground px-4 text-sm font-semibold text-white hover:bg-gold-dark">Apply</button>
      </form>
      <div className="mt-6 space-y-4">
        {error ? <Notice message="Inquiries could not be loaded. Refresh the page or try again later." tone="error" /> : data?.length ? data.map((item) => (
          <details key={item.id} open={params.view === item.id} className="rounded-xl border border-foreground/10 bg-white">
            <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4 p-5 hover:bg-milk"><div><p className="font-semibold">{item.full_name}</p><p className="mt-1 text-xs text-muted-foreground">{item.email} · {item.company_name || "No company"} · {new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeStyle: "short" }).format(new Date(item.created_at))}</p></div><StatusBadge value={item.status} /></summary>
            <div className="grid gap-6 border-t border-foreground/10 p-5 lg:grid-cols-2"><div className="space-y-4 text-sm"><p><strong>Phone:</strong> {item.phone || "Not supplied"}</p><p><strong>Service interest:</strong> {item.service_interest}</p><div><strong>Message</strong><p className="mt-2 whitespace-pre-wrap leading-7 text-muted-foreground">{item.message}</p></div><p className="text-xs text-muted-foreground">Consent recorded {new Intl.DateTimeFormat("en-NG", { dateStyle: "long", timeStyle: "short" }).format(new Date(item.consent_at))}</p></div><form action={updateInquiry} className="space-y-4"><input type="hidden" name="id" value={item.id} /><label><span className={labelClass}>Status</span><select name="status" defaultValue={item.status} className={inputClass}>{statuses.map((value) => <option key={value} value={value}>{value.replace("_", " ")}</option>)}</select></label><label><span className={labelClass}>Internal notes</span><textarea name="internalNotes" defaultValue={item.internal_notes ?? ""} className={textareaClass} /></label><SubmitButton>Save inquiry</SubmitButton></form></div>
          </details>
        )) : <EmptyAdmin>No inquiries match this view.</EmptyAdmin>}
      </div>
    </AdminPage>
  );
}

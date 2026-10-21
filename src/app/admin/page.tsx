import type { Metadata } from "next";
import Link from "next/link";
import { AdminPage } from "@/components/admin/admin-page";
import { AdminHeader, EmptyAdmin, StatusBadge } from "@/components/admin/admin-ui";
import { createClient } from "@/lib/supabase/server";

export const metadata:Metadata={title:"Administration",robots:{index:false,follow:false}};
export const instant=false;
const metrics=[
 ["Total inquiries","inquiries",null],["New inquiries","inquiries",["status","new"]],["In progress","inquiries",["status","in_review"]],
 ["Published services","services",["status","published"]],["Published solutions","solutions",["status","published"]],["Published articles","posts",["status","published"]],["Active vacancies","career_openings",["status","active"]],
] as const;

export default async function Page(){
 const supabase=await createClient();
 const counts=await Promise.all(metrics.map(async ([,table,filter])=>{let query=supabase.from(table).select("*",{count:"exact",head:true});if(filter)query=query.eq(filter[0],filter[1]);const {count}=await query;return count??0;}));
 const {data:recent}=await supabase.from("inquiries").select("id,full_name,company_name,status,created_at").order("created_at",{ascending:false}).limit(5);
 return <AdminPage><AdminHeader eyebrow="Administration" title="Company overview" description="Live operational information from the dedicated Tarispace database."/><div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{metrics.map(([label],i)=><article key={label} className="rounded-xl border border-foreground/10 bg-white p-5"><p className="text-xs font-semibold text-muted-foreground">{label}</p><p className="mt-4 text-3xl font-semibold tracking-tight">{counts[i]}</p></article>)}</div><div className="mt-8 grid gap-8 xl:grid-cols-[1.5fr_1fr]"><section><div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-semibold">Recent inquiries</h2><Link className="text-sm font-semibold text-gold-dark hover:text-foreground" href="/admin/inquiries">View all</Link></div>{recent?.length?<div className="divide-y divide-foreground/10 rounded-xl border border-foreground/10 bg-white">{recent.map(item=><Link key={item.id} href={`/admin/inquiries?view=${item.id}`} className="flex items-center justify-between gap-4 p-5 hover:bg-milk"><div><p className="font-semibold">{item.full_name}</p><p className="mt-1 text-xs text-muted-foreground">{item.company_name||"No company"} · {new Intl.DateTimeFormat("en-NG",{dateStyle:"medium"}).format(new Date(item.created_at))}</p></div><StatusBadge value={item.status}/></Link>)}</div>:<EmptyAdmin>No inquiries have been submitted.</EmptyAdmin>}</section><section><h2 className="mb-4 text-xl font-semibold">Quick actions</h2><div className="grid gap-2 rounded-xl border border-foreground/10 bg-white p-4">{[["Review inquiries","/admin/inquiries"],["Create a service","/admin/services?new=1"],["Write an article","/admin/insights?new=1"],["Upload media","/admin/media"]].map(([label,href])=><Link key={href} href={href} className="rounded-lg border border-foreground/10 px-4 py-3 text-sm font-semibold hover:border-gold-dark hover:bg-gold/5 hover:text-gold-dark">{label}</Link>)}</div></section></div></AdminPage>;
}

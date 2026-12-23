import Link from "next/link";
import { ArrowUpRight, Globe2, Image as ImageIcon, Save } from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminHeader, Notice, inputClass, textareaClass } from "@/components/admin/admin-ui";
import { requireAdmin } from "@/lib/auth/admin";
import { createClient } from "@/lib/supabase/server";
import { parseWebsiteValues, pageSettingsKey, websiteFields, websitePages, websitePageSchema, fieldLimit, type WebsiteField } from "@/lib/website-content";
import { publishWebsitePage } from "./actions";

export const instant=false;

export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|undefined>>}){
  const p=await searchParams;
  const admin=await requireAdmin();
  const parsed=websitePageSchema.safeParse(p.page);
  const page=parsed.success?parsed.data:"home";
  const info=websitePages.find(x=>x.id===page)!;
  const client=await createClient();
  const [row,assets]=await Promise.all([
    client.from("site_settings").select("value,updated_at").eq("key",pageSettingsKey(page)).maybeSingle(),
    client.from("media_assets").select("id,file_name,mime_type,alt_text").order("created_at",{ascending:false}),
  ]);
  const values=parseWebsiteValues(page,row.data?.value);
  const images=(assets.data??[]).filter(x=>["image/jpeg","image/png","image/webp","image/avif"].includes(x.mime_type));
  const groups=new Map<string,WebsiteField[]>();
  for(const field of websiteFields[page])groups.set(field.group,[...(groups.get(field.group)??[]),field]);
  return <AdminShell identity={admin}>
    <AdminHeader eyebrow="Website content" title="Website pages" description="Edit your approved public-page text and imagery without changing the layout, code or security."/>
    <Notice message={p.notice} tone={p.tone}/>
    <div className="admin-website-nav" aria-label="Choose website page">{websitePages.map(x=><Link href={"/admin/website?page="+x.id} key={x.id} aria-current={x.id===page?"page":undefined} className={x.id===page?"admin-website-tab active":"admin-website-tab"}><Globe2 size={16} aria-hidden="true"/>{x.label}</Link>)}</div>
    <div className="admin-surface admin-website-panel">
      <div className="admin-surface-header"><div><h2>{info.label} content</h2><p>{websiteFields[page].length} editable fields · Changes are live when published.</p></div><Link className="admin-secondary-button" href={info.href} target="_blank" rel="noopener noreferrer">View page <ArrowUpRight size={15}/></Link></div>
      {row.error?<div className="p-5"><Notice tone="error" message="Could not load saved page content. Refresh before editing."/></div>:<form action={publishWebsitePage} className="admin-website-form">
        <input type="hidden" name="page" value={page}/><input type="hidden" name="version" value={row.data?.updated_at??""}/>
        <p className="admin-website-tip"><ImageIcon size={18} aria-hidden="true"/> Upload images in <Link href="/admin/media">Media library</Link>, then select them here. Only selected photos are made public.</p>
        {Array.from(groups).map(([group,fields],i)=><details key={group} className="admin-website-section" open={i===0}><summary><strong>{group}</strong><span>{fields.length} fields</span></summary><div className="admin-website-fields">{fields.map(field=>{
          const current=values[field.id]??field.defaultValue;
          return <label key={field.id} className={field.kind==="image"?"admin-website-field admin-website-image-field":"admin-website-field"}><span>{field.label}</span>
            {field.kind==="image"?<><select className={inputClass} name={field.id} defaultValue={current}><option value={field.defaultValue}>Original image ({field.defaultValue.split("/").pop()||"default"})</option>{current.startsWith("media:")&&!images.some(x=>"media:"+x.id===current)&&<option value={current}>Previously selected (missing) — choose replacement</option>}{images.map(x=><option value={"media:"+x.id} key={x.id}>{x.file_name} {x.alt_text?" — "+x.alt_text:""}</option>)}</select><small>{assets.error?"Media library could not be loaded.":"Select an uploaded image or keep the original."}</small></>:field.kind==="toggle"?<select className={inputClass} name={field.id} defaultValue={current}><option value="show">Show</option><option value="hide">Hide</option></select>:field.kind==="url"?<input className={inputClass} name={field.id} type="url" defaultValue={current}/>:field.defaultValue.length>80?<textarea className={textareaClass} name={field.id} defaultValue={current} required maxLength={fieldLimit(field)}/>:<input className={inputClass} name={field.id} defaultValue={current} required maxLength={fieldLimit(field)}/>}
          </label>;
        })}</div></details>)}
        <div className="admin-website-save"><p>Publishing replaces the selected page’s content with your edits.</p><button type="submit" className="admin-primary-button"><Save size={18} aria-hidden="true"/> Publish changes</button></div>
      </form>}
    </div>
  </AdminShell>;
}

"use server";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { createClient } from "@/lib/supabase/server";
import { mediaReferenceSchema, pageSettingsKey, validateWebsiteValue, websiteFields, websitePageSchema } from "@/lib/website-content";

export async function publishWebsitePage(formData:FormData){
  await requireAdmin();
  const parsed=websitePageSchema.safeParse(formData.get("page"));
  if(!parsed.success)redirect("/admin/website?notice=Invalid+page&tone=error");
  const page=parsed.data;
  const done=(notice:string,tone="success"):never=>redirect("/admin/website?"+new URLSearchParams({page,notice,tone}));
  const values:Record<string,string>={};
  const ids=new Set<string>();
  for(const field of websiteFields[page]){
    const v=validateWebsiteValue(field,formData.get(field.id));
    if(v===null)done("Review the value for "+field.label+".","error");
    if(v!==field.defaultValue)values[field.id]=v!;
    if(field.kind==="image"&&mediaReferenceSchema.safeParse(v).success)ids.add(v!.slice(6));
  }
  const client=await createClient();
  if(ids.size){
    const {data,error}=await client.from("media_assets").select("id,mime_type").in("id",Array.from(ids));
    if(error||data?.length!==ids.size||data.some(a=>!["image/jpeg","image/png","image/webp","image/avif"].includes(a.mime_type)))done("Select an available image from the media library.","error");
  }
  // Reject stale forms instead of overwriting somebody else's publication.
  const {data:existing,error:readError}=await client.from("site_settings").select("updated_at").eq("key",pageSettingsKey(page)).maybeSingle();
  if(readError)done("Could not load the current page. Try again.","error");
  const version=String(formData.get("version")??"");
  if((existing?.updated_at??"")!==version)done("This page changed while you were editing. Reload before publishing.","error");
  const payload={key:pageSettingsKey(page),value:{version:1,fields:values},is_public:true};
  const result=existing?await client.from("site_settings").update(payload).eq("key",payload.key).eq("updated_at",version).select("key").single():await client.from("site_settings").insert(payload).select("key").single();
  if(result.error)done("The page was not published. Reload and try again.","error");
  updateTag(pageSettingsKey(page));
  revalidatePath("/","layout");
  revalidatePath("/admin/website");
  revalidatePath("/admin");
  done("Changes published to your live website.");
}

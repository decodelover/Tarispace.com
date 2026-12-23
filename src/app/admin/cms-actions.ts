"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { extensionForMediaType, isAllowedMediaType, matchesMediaSignature } from "@/lib/security/media";
import { richTextPlainText, sanitizeRichText } from "@/lib/security/rich-text";
import { createClient } from "@/lib/supabase/server";
import {
  careerSchema, caseStudySchema, inquiryUpdateSchema, mediaMetaSchema,
  postSchema, serviceSchema, settingSchema, solutionSchema,
} from "@/lib/validation/admin";

const routes = {
  services: "/admin/services", solutions: "/admin/solutions", posts: "/admin/insights",
  case_studies: "/admin/case-studies", career_openings: "/admin/careers",
} as const;

function text(formData: FormData, key: string) { return String(formData.get(key) ?? ""); }
function nullableDate(value: string | null) { return value ? new Date(value).toISOString() : null; }
function done(path: string, message: string, tone: "success" | "error" = "success"): never {
  redirect(`${path}?${new URLSearchParams({ notice: message, tone }).toString()}`);
}
async function adminClient() { await requireAdmin(); return createClient(); }
function publicPaths(table: keyof typeof routes, slug?: string) {
  revalidatePath(routes[table]);
  if (table === "services") { revalidatePath("/services"); revalidatePath("/contact"); revalidatePath("/sitemap.xml"); if (slug) revalidatePath(`/services/${slug}`); }
  if (table === "solutions") { revalidatePath("/"); revalidatePath("/portfolio"); revalidatePath("/solutions"); if (slug) revalidatePath(`/solutions/${slug}`); }
  if (table === "posts") { revalidatePath("/about"); revalidatePath("/insights"); if (slug) revalidatePath(`/insights/${slug}`); }
  if (table === "case_studies") { revalidatePath("/"); revalidatePath("/portfolio"); revalidatePath("/case-studies"); }
  if (table === "career_openings") { revalidatePath("/contact"); revalidatePath("/careers"); }
  revalidatePath("/admin");
}

export async function saveService(formData: FormData) {
  const parsed = serviceSchema.safeParse({
    id:text(formData,"id"), title:text(formData,"title"), slug:text(formData,"slug"), summary:text(formData,"summary"),
    description:text(formData,"description"), icon:text(formData,"icon"), imagePath:text(formData,"imagePath"),
    capabilities:text(formData,"capabilities"), status:text(formData,"status"), sortOrder:text(formData,"sortOrder"),
  });
  if (!parsed.success) done(routes.services, parsed.error.issues[0]?.message ?? "Review the service fields.", "error");
  const { id, imagePath, sortOrder, ...rest } = parsed.data;
  const payload = { ...rest, image_path:imagePath, sort_order:sortOrder };
  const supabase = await adminClient();
  const previous = id ? await supabase.from("services").select("slug").eq("id", id).maybeSingle() : null;
  if (previous?.error || (id && !previous?.data)) done(routes.services, "The service no longer exists. Refresh and try again.", "error");
  const previousSlug=previous?.data?.slug;
  const result = id ? await supabase.from("services").update(payload).eq("id",id).select("id").single() : await supabase.from("services").insert(payload).select("id").single();
  if (result.error) done(routes.services, result.error.message, "error");
  publicPaths("services", rest.slug); if(previousSlug&&previousSlug!==rest.slug)revalidatePath(`/services/${previousSlug}`); done(routes.services, id ? "Service updated." : "Service created.");
}

export async function saveSolution(formData: FormData) {
  const parsed=solutionSchema.safeParse({id:text(formData,"id"),title:text(formData,"title"),slug:text(formData,"slug"),summary:text(formData,"summary"),description:text(formData,"description"),thumbnail:text(formData,"thumbnail"),productUrl:text(formData,"productUrl"),status:text(formData,"status")});
  if(!parsed.success) done(routes.solutions,parsed.error.issues[0]?.message??"Review the solution fields.","error");
  const {id,productUrl,...rest}=parsed.data; const payload={...rest,product_url:productUrl}; const supabase=await adminClient();
  const previous=id?await supabase.from("solutions").select("slug").eq("id",id).maybeSingle():null;if(previous?.error||(id&&!previous?.data))done(routes.solutions,"The solution no longer exists. Refresh and try again.","error");
  const previousSlug=previous?.data?.slug;
  const result=id?await supabase.from("solutions").update(payload).eq("id",id).select("id").single():await supabase.from("solutions").insert(payload).select("id").single();
  if(result.error) done(routes.solutions,result.error.message,"error"); publicPaths("solutions",rest.slug); if(previousSlug&&previousSlug!==rest.slug)revalidatePath(`/solutions/${previousSlug}`); done(routes.solutions,id?"Solution updated.":"Solution created.");
}

export async function savePost(formData: FormData) {
  const parsed=postSchema.safeParse({id:text(formData,"id"),title:text(formData,"title"),slug:text(formData,"slug"),excerpt:text(formData,"excerpt"),content:text(formData,"content"),coverImage:text(formData,"coverImage"),category:text(formData,"category"),status:text(formData,"status"),publishedAt:text(formData,"publishedAt"),seoTitle:text(formData,"seoTitle"),metaDescription:text(formData,"metaDescription")});
  if(!parsed.success) done(routes.posts,parsed.error.issues[0]?.message??"Review the article fields.","error");
  const {id,coverImage,publishedAt,seoTitle,metaDescription,...rest}=parsed.data;
  const safeContent=sanitizeRichText(rest.content);
  if(richTextPlainText(safeContent).length<50)done(routes.posts,"Article body must contain at least 50 readable characters after sanitization.","error");
  const payload={...rest,content:safeContent,cover_image:coverImage,published_at:rest.status==="published"?(nullableDate(publishedAt)??new Date().toISOString()):nullableDate(publishedAt),seo_title:seoTitle,meta_description:metaDescription};
  const supabase=await adminClient(); const previous=id?await supabase.from("posts").select("slug").eq("id",id).maybeSingle():null;if(previous?.error||(id&&!previous?.data))done(routes.posts,"The article no longer exists. Refresh and try again.","error");const result=id?await supabase.from("posts").update(payload).eq("id",id).select("id").single():await supabase.from("posts").insert(payload).select("id").single();
  const previousSlug=previous?.data?.slug;
  if(result.error) done(routes.posts,result.error.message,"error"); publicPaths("posts",rest.slug); if(previousSlug&&previousSlug!==rest.slug)revalidatePath(`/insights/${previousSlug}`); done(routes.posts,id?"Article updated.":"Article created.");
}

export async function saveCaseStudy(formData: FormData) {
  const parsed=caseStudySchema.safeParse({id:text(formData,"id"),title:text(formData,"title"),slug:text(formData,"slug"),summary:text(formData,"summary"),content:text(formData,"content"),coverImage:text(formData,"coverImage"),businessChallenge:text(formData,"businessChallenge"),solutionDelivered:text(formData,"solutionDelivered"),verifiedResults:text(formData,"verifiedResults"),status:text(formData,"status")});
  if(!parsed.success) done(routes.case_studies,parsed.error.issues[0]?.message??"Review the case study fields.","error");
  const {id,coverImage,businessChallenge,solutionDelivered,verifiedResults,...rest}=parsed.data;
  const payload={...rest,cover_image:coverImage,business_challenge:businessChallenge,solution_delivered:solutionDelivered,verified_results:verifiedResults};
  const supabase=await adminClient(); const result=id?await supabase.from("case_studies").update(payload).eq("id",id).select("id").single():await supabase.from("case_studies").insert(payload).select("id").single();
  if(result.error) done(routes.case_studies,result.error.message,"error"); publicPaths("case_studies"); done(routes.case_studies,id?"Case study updated.":"Case study created.");
}

export async function saveCareer(formData: FormData) {
  const parsed=careerSchema.safeParse({id:text(formData,"id"),title:text(formData,"title"),department:text(formData,"department"),location:text(formData,"location"),employmentType:text(formData,"employmentType"),description:text(formData,"description"),status:text(formData,"status")});
  if(!parsed.success) done(routes.career_openings,parsed.error.issues[0]?.message??"Review the vacancy fields.","error");
  const {id,employmentType,...rest}=parsed.data; const payload={...rest,employment_type:employmentType}; const supabase=await adminClient();
  const result=id?await supabase.from("career_openings").update(payload).eq("id",id).select("id").single():await supabase.from("career_openings").insert(payload).select("id").single();
  if(result.error) done(routes.career_openings,result.error.message,"error"); publicPaths("career_openings"); done(routes.career_openings,id?"Vacancy updated.":"Vacancy created.");
}

export async function deleteContent(formData: FormData) {
  const table=text(formData,"table") as keyof typeof routes; const id=text(formData,"id");
  if(!(table in routes)||!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) done("/admin","Invalid deletion request.","error");
  const supabase=await adminClient(); const existing=await supabase.from(table).select("id").eq("id",id).maybeSingle();
  if(existing.error||!existing.data)done(routes[table],"The record no longer exists. Refresh and try again.","error");
  const result=await supabase.from(table).delete().eq("id",id).select("id").single();
  if(result.error) done(routes[table],result.error.message,"error"); publicPaths(table); done(routes[table],"Record deleted.");
}

export async function updateInquiry(formData: FormData) {
  const parsed=inquiryUpdateSchema.safeParse({id:text(formData,"id"),status:text(formData,"status"),internalNotes:text(formData,"internalNotes")});
  if(!parsed.success) done("/admin/inquiries",parsed.error.issues[0]?.message??"Review the inquiry fields.","error");
  const supabase=await adminClient(); const {error}=await supabase.from("inquiries").update({status:parsed.data.status,internal_notes:parsed.data.internalNotes}).eq("id",parsed.data.id);
  if(error) done("/admin/inquiries",error.message,"error"); revalidatePath("/admin"); done("/admin/inquiries","Inquiry updated.");
}

export async function saveSetting(formData: FormData) {
  const parsed=settingSchema.safeParse({key:text(formData,"key"),value:text(formData,"value"),isPublic:text(formData,"isPublic")});
  if(!parsed.success) done("/admin/settings",parsed.error.issues[0]?.message??"Review the setting.","error");
  const supabase=await adminClient(); const {error}=await supabase.from("site_settings").upsert({key:parsed.data.key,value:{text:parsed.data.value},is_public:parsed.data.isPublic},{onConflict:"key"});
  if(error) done("/admin/settings",error.message,"error"); revalidatePath("/admin/settings"); revalidatePath("/", "layout"); done("/admin/settings","Setting saved.");
}

export async function uploadMedia(formData: FormData) {
  const admin=await requireAdmin(); const file=formData.get("file"); const meta=mediaMetaSchema.safeParse({altText:text(formData,"altText")});
  if(!(file instanceof File)||!meta.success) done("/admin/media","Choose a valid file and description.","error");
  if(!isAllowedMediaType(file.type)||file.size<1||file.size>4_000_000) done("/admin/media","Use an approved image or PDF no larger than 4 MB.","error");
  const signature=new Uint8Array(await file.slice(0,16).arrayBuffer());
  if(!matchesMediaSignature(signature,file.type))done("/admin/media","The file contents do not match the selected media type.","error");
  if(file.type.startsWith("image/")&&!meta.data.altText)done("/admin/media","Add an accessible description for the image.","error");
  const extension=extensionForMediaType(file.type);
  const folder=file.type==="application/pdf"?"documents":"images"; const path=`${folder}/${crypto.randomUUID()}.${extension}`;
  const supabase=await createClient(); const uploaded=await supabase.storage.from("company-media").upload(path,file,{contentType:file.type,upsert:false});
  if(uploaded.error) done("/admin/media",uploaded.error.message,"error");
  const {error}=await supabase.from("media_assets").insert({storage_path:path,file_name:file.name,mime_type:file.type,size_bytes:file.size,alt_text:meta.data.altText,created_by:admin.id});
  if(error){await supabase.storage.from("company-media").remove([path]);done("/admin/media",error.message,"error");}
  revalidatePath("/admin/media"); done("/admin/media","Media uploaded.");
}

export async function deleteMedia(formData: FormData) {
  const id=text(formData,"id"); if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id))done("/admin/media","Invalid media deletion request.","error");
  const supabase=await adminClient(); const asset=await supabase.from("media_assets").select("storage_path").eq("id",id).maybeSingle();
  if(asset.error||!asset.data)done("/admin/media","The media record no longer exists. Refresh and try again.","error");
  const {data:pages,error:pagesError}=await supabase.from("site_settings").select("value").like("key","website.page.%").eq("is_public",true);
  if(pagesError)done("/admin/media","Could not check website image use. Try again.","error");
  if(pages?.some(row=>row.value&&typeof row.value==="object"&&!Array.isArray(row.value)&&"fields" in row.value&&row.value.fields&&typeof row.value.fields==="object"&&Object.values(row.value.fields).includes("media:"+id)))done("/admin/media","This image is published on your website. Replace it in Website pages before deleting.","error");
  const usage=await Promise.all([
    supabase.from("services").select("id",{count:"exact",head:true}).eq("image_path",asset.data.storage_path).eq("status","published"),
    supabase.from("solutions").select("id",{count:"exact",head:true}).eq("thumbnail",asset.data.storage_path).eq("status","published"),
    supabase.from("case_studies").select("id",{count:"exact",head:true}).eq("cover_image",asset.data.storage_path).eq("status","published"),
  ]);
  if(usage.some(r=>r.error))done("/admin/media","Could not check published content use. Try again.","error");
  if(usage.some(r=>(r.count??0)>0))done("/admin/media","This media asset is used in published content. Replace it before deleting.","error");
  const removed=await supabase.storage.from("company-media").remove([asset.data.storage_path]);
  if(removed.error) done("/admin/media",removed.error.message,"error");
  const {error}=await supabase.from("media_assets").delete().eq("id",id).select("id").single(); if(error) done("/admin/media",error.message,"error");
  revalidatePath("/admin/media"); done("/admin/media","Media deleted.");
}

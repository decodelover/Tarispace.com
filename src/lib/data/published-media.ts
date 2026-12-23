import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient as createPublicClient } from "@supabase/supabase-js";
import { getSupabasePublicConfig } from "@/lib/supabase/config";
import { isAllowedMediaType, matchesMediaSignature } from "@/lib/security/media";
import type { Database } from "@/types/database.types";
const missing=()=>new Response("Image not found",{status:404,headers:{"Cache-Control":"no-store"}});
export async function serveSelectedImage(selector:{id:string}|{path:string}){
  try{
    const client=createAdminClient();
    let query=client.from("media_assets").select("storage_path,mime_type,size_bytes");
    query="id" in selector?query.eq("id",selector.id):query.eq("storage_path",selector.path);
    const {data:asset,error}=await query.maybeSingle();
    if(error||!asset||!isAllowedMediaType(asset.mime_type)||asset.mime_type==="application/pdf"||asset.size_bytes>4_000_000)return missing();
    const {data:file,error:downloadError}=await client.storage.from("company-media").download(asset.storage_path);
    if(downloadError||!file||file.size>4_000_000||!matchesMediaSignature(new Uint8Array(await file.slice(0,16).arrayBuffer()),asset.mime_type))return missing();
    return new Response(file,{headers:{"Content-Type":asset.mime_type,"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
  }catch{return missing();}
}
export async function serveRecordImage(type:string,id:string){
  if(!/^[a-f0-9-]{36}$/i.test(id))return missing();
  try{
    const {url,publishableKey}=getSupabasePublicConfig();
    const client=createPublicClient<Database>(url,publishableKey,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
    let path:string|null|undefined;
    if(type==="service"){const r=await client.from("services").select("image_path").eq("id",id).eq("status","published").maybeSingle();path=r.data?.image_path;}
    else if(type==="case"){const r=await client.from("case_studies").select("cover_image").eq("id",id).eq("status","published").maybeSingle();path=r.data?.cover_image;}
    else if(type==="solution"){const r=await client.from("solutions").select("thumbnail").eq("id",id).eq("status","published").maybeSingle();path=r.data?.thumbnail;}
    if(!path||!/^images\/[0-9a-f-]{36}\.(?:jpe?g|png|webp|avif)$/i.test(path))return missing();
    return serveSelectedImage({path});
  }catch{return missing();}
}

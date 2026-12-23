import { connection } from "next/server";
import { serveSelectedImage } from "@/lib/data/published-media";
import { readPublishedPageValues } from "@/lib/data/website-content";
import { mediaReferenceSchema, websitePageSchema, websiteFields } from "@/lib/website-content";

const missing=()=>new Response("Image not found",{status:404,headers:{"Cache-Control":"no-store"}});
export async function GET(_request:Request,{params}:{params:Promise<{page:string;field:string;id:string}>}){
  await connection();
  const {page:raw,field,id}=await params;
  const page=websitePageSchema.safeParse(raw);
  if(!page.success||!mediaReferenceSchema.safeParse("media:"+id).success||!websiteFields[page.data].some(f=>f.id===field&&f.kind==="image"))return missing();
  // Do not serve arbitrary private storage IDs. This exact asset must be selected
  // in this public page field, checked afresh even if the page was cached.
  const published=await readPublishedPageValues(page.data);
  if(published[field]!=="media:"+id)return missing();
  return serveSelectedImage({id});
}

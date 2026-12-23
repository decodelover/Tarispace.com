import { connection } from "next/server";
import { serveRecordImage } from "@/lib/data/published-media";
export async function GET(_request:Request,{params}:{params:Promise<{type:string;id:string}>}){
  await connection();
  const {type,id}=await params;
  return serveRecordImage(type,id);
}

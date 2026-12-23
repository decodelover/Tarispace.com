import { z } from "zod";
import rawFields from "./website-fields.json";

export const websitePages = [
  {id:"home",label:"Home",href:"/"},
  {id:"about",label:"About us",href:"/about"},
  {id:"services",label:"Our services",href:"/services"},
  {id:"portfolio",label:"Portfolio",href:"/portfolio"},
  {id:"contact",label:"Contact us",href:"/contact"},
  {id:"footer",label:"Brand and footer",href:"/"},
] as const;
export type WebsitePage = typeof websitePages[number]["id"];
export type WebsiteField = { id:string; label:string; group:string; kind:"text"|"image"|"toggle"|"url"; defaultValue:string };
export type WebsiteValues = Record<string,string>;
export const websiteFields = rawFields as Record<WebsitePage,WebsiteField[]>;
export const websitePageSchema = z.enum(["home","about","services","portfolio","contact","footer"]);
export const mediaReferenceSchema = z.string().regex(/^media:[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
export const pageSettingsKey = (page:WebsitePage) => "website.page."+page;
export function fieldLimit(field:WebsiteField) { return Math.min(4000,Math.max(160,field.defaultValue.length*5)); }
export function validateWebsiteValue(field:WebsiteField,value:unknown):string|null {
  if(typeof value!=="string")return null;
  if(field.kind==="image")return value===field.defaultValue || mediaReferenceSchema.safeParse(value).success?value:null;
  if(field.kind==="toggle")return value==="show"||value==="hide"?value:null;
  if(field.kind==="url"){if(value==="")return "";try{const u=new URL(value);return u.protocol==="https:"&&value.length<=500?value:null;}catch{return null;}}
  const clean=value.trim();
  return clean.length>0&&clean.length<=fieldLimit(field)?clean:null;
}
export function parseWebsiteValues(page:WebsitePage,raw:unknown):WebsiteValues {
  if(!raw||typeof raw!=="object"||Array.isArray(raw)||!("fields" in raw))return {};
  const fields=raw.fields;
  if(!fields||typeof fields!=="object"||Array.isArray(fields))return {};
  const values:WebsiteValues={};
  for(const field of websiteFields[page]){
    const value=validateWebsiteValue(field,(fields as Record<string,unknown>)[field.id]);
    if(value!==null)values[field.id]=value;
  }
  return values;
}
export function createPageTranslator(page:WebsitePage,values:WebsiteValues){
  const find=(kind:WebsiteField["kind"],value:string)=>websiteFields[page].find(f=>f.kind===kind&&f.defaultValue===value);
  const get=(id:string)=>values[id]??websiteFields[page].find(f=>f.id===id)?.defaultValue??"";
  const resolveImage=(field:WebsiteField|undefined,defaultValue:string)=>{
    if(!field)return defaultValue;
    const v=get(field.id);
    return mediaReferenceSchema.safeParse(v).success?`/api/site-image/${page}/${field.id}/${v.slice(6)}`:defaultValue;
  };
  return {
    text:(defaultValue:string)=>{const f=find("text",defaultValue);return f?get(f.id):defaultValue;},
    image:(defaultValue:string)=>resolveImage(find("image",defaultValue),defaultValue),
    imageById:(id:string)=>{const f=websiteFields[page].find(f=>f.kind==="image"&&f.id===id);return resolveImage(f,f?.defaultValue??"");},
    get,
  };
}

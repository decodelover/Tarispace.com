import { BriefcaseBusiness, Building2, FileText, FolderKanban, Globe2, Image, Inbox, Settings, Shapes } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const inputClass="mt-2 w-full rounded-md border border-input bg-white px-3.5 py-3 text-base sm:text-sm shadow-xs transition-colors hover:border-gold-dark/55 focus-visible:border-gold-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-dark";
export const textareaClass=cn(inputClass,"min-h-28 resize-y leading-6");
export const labelClass="text-[0.8rem] font-semibold text-foreground/85";

const pageIcons = { "Website pages":Globe2,
  "Business inquiries":Inbox,"Services":Shapes,"Solutions":Building2,"Insights and news":FileText,"Case studies":FolderKanban,"Careers":BriefcaseBusiness,"Media library":Image,"Site settings":Settings,
};
export function AdminHeader({eyebrow,title,description,action}:{eyebrow:string;title:string;description?:string;action?:ReactNode}){
 const Icon = pageIcons[title as keyof typeof pageIcons] ?? FileText;
 return <div className="admin-page-heading"><div className="admin-page-heading-main"><span className="admin-page-icon"><Icon size={27} aria-hidden="true"/></span><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{description?<p className="admin-page-description">{description}</p>:null}</div></div>{action}</div>;
}
export function Notice({message,tone}:{message?:string;tone?:string}){if(!message)return null;return <p role={tone==="error"?"alert":"status"} className={cn("mt-5 rounded-lg border px-4 py-3 text-sm",tone==="error"?"border-red-200 bg-red-50 text-red-800":"border-gold/30 bg-gold/10 text-foreground")}>{message}</p>}
export function StatusBadge({value}:{value:string}){return <span className={cn("inline-flex rounded-full px-2.5 py-1 text-[0.68rem] font-bold capitalize",["published","active","resolved"].includes(value)?"bg-emerald-50 text-emerald-800":value==="archived"||value==="closed"?"bg-foreground/7 text-foreground/60":value==="spam"?"bg-red-50 text-red-800":"bg-gold/15 text-gold-dark")}>{value.replaceAll("_"," ")}</span>}
export function EmptyAdmin({children}:{children:string}){return <div className="rounded-xl border border-dashed border-foreground/20 bg-white p-10 text-center text-sm text-muted-foreground">{children}</div>}
export function FormField({label,name,defaultValue="",children}:{label:string;name?:string;defaultValue?:string|number|null;children?:ReactNode}){return <label className="block"><span className={labelClass}>{label}</span>{children??<input name={name} defaultValue={defaultValue??""} className={inputClass}/>}</label>}
export function SubmitButton({children="Save changes"}:{children?:ReactNode}){return <button type="submit" className="inline-flex h-11 items-center justify-center admin-submit-button rounded-md px-5 text-sm font-semibold transition">{children}</button>}

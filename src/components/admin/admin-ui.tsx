import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const inputClass="mt-2 w-full rounded-md border border-input bg-white px-3.5 py-2.5 text-sm shadow-xs transition-colors hover:border-gold-dark/55 focus-visible:border-gold-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-dark";
export const textareaClass=cn(inputClass,"min-h-28 resize-y leading-6");
export const labelClass="text-xs font-bold uppercase tracking-[0.08em] text-foreground/70";

export function AdminHeader({eyebrow,title,description,action}:{eyebrow:string;title:string;description?:string;action?:ReactNode}){
 return <div className="flex flex-col gap-5 border-b border-foreground/10 pb-7 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow">{eyebrow}</p><h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{title}</h1>{description?<p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{description}</p>:null}</div>{action}</div>;
}
export function Notice({message,tone}:{message?:string;tone?:string}){if(!message)return null;return <p role={tone==="error"?"alert":"status"} className={cn("mt-5 rounded-lg border px-4 py-3 text-sm",tone==="error"?"border-red-200 bg-red-50 text-red-800":"border-gold/30 bg-gold/10 text-foreground")}>{message}</p>}
export function StatusBadge({value}:{value:string}){return <span className={cn("inline-flex rounded-full px-2.5 py-1 text-[0.68rem] font-bold capitalize",["published","active","resolved"].includes(value)?"bg-emerald-50 text-emerald-800":value==="archived"||value==="closed"?"bg-foreground/7 text-foreground/60":value==="spam"?"bg-red-50 text-red-800":"bg-gold/15 text-gold-dark")}>{value.replaceAll("_"," ")}</span>}
export function EmptyAdmin({children}:{children:string}){return <div className="rounded-xl border border-dashed border-foreground/20 bg-white p-10 text-center text-sm text-muted-foreground">{children}</div>}
export function FormField({label,name,defaultValue="",children}:{label:string;name?:string;defaultValue?:string|number|null;children?:ReactNode}){return <label className="block"><span className={labelClass}>{label}</span>{children??<input name={name} defaultValue={defaultValue??""} className={inputClass}/>}</label>}
export function SubmitButton({children="Save changes"}:{children?:ReactNode}){return <button type="submit" className="inline-flex h-11 items-center justify-center rounded-md bg-foreground px-5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-gold-dark">{children}</button>}

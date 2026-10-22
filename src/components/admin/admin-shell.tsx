"use client";

import { BriefcaseBusiness, Building2, FileText, FolderKanban, Image, Inbox, LayoutDashboard, LogOut, Menu, Settings, Shapes, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { signOut } from "@/app/admin/actions";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

const navigation=[
  {href:"/admin",label:"Overview",icon:LayoutDashboard},
  {href:"/admin/inquiries",label:"Inquiries",icon:Inbox},
  {href:"/admin/services",label:"Services",icon:Shapes},
  {href:"/admin/solutions",label:"Solutions",icon:Building2},
  {href:"/admin/insights",label:"Insights",icon:FileText},
  {href:"/admin/case-studies",label:"Case studies",icon:FolderKanban},
  {href:"/admin/careers",label:"Careers",icon:BriefcaseBusiness},
  {href:"/admin/media",label:"Media",icon:Image},
  {href:"/admin/settings",label:"Settings",icon:Settings},
] as const;

export function AdminShell({children,identity}:{children:ReactNode;identity:{email:string|null;fullName:string|null}}){
  const pathname=usePathname(); const [open,setOpen]=useState(false); const menuButtonRef=useRef<HTMLButtonElement>(null); const closeButtonRef=useRef<HTMLButtonElement>(null);
  useEffect(()=>{if(!open)return;const trigger=menuButtonRef.current;const handleKey=(event:KeyboardEvent)=>{if(event.key==="Escape")setOpen(false)};document.addEventListener("keydown",handleKey);closeButtonRef.current?.focus();return()=>{document.removeEventListener("keydown",handleKey);trigger?.focus()};},[open]);
  return <div className="fixed inset-0 z-50 overflow-hidden bg-milk text-foreground">
    <div className="flex h-full">
      <button type="button" aria-label="Close navigation" onClick={()=>setOpen(false)} className={cn("fixed inset-0 z-40 bg-foreground/30 backdrop-blur-sm lg:hidden",open?"block":"hidden")}/>
      <aside id="admin-navigation" aria-label="Administration navigation" className={cn("fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-foreground/10 bg-white transition-transform lg:static lg:translate-x-0",open?"translate-x-0":"-translate-x-full")}>
        <div className="flex h-24 items-center justify-between border-b border-foreground/10 px-6"><Logo/><button ref={closeButtonRef} type="button" onClick={()=>setOpen(false)} className="rounded-md p-2 hover:bg-milk lg:hidden" aria-label="Close menu"><X className="size-5"/></button></div>
        <nav aria-label="Administration" className="flex-1 overflow-y-auto px-4 py-6"><p className="px-3 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted-foreground">Company workspace</p><ul className="mt-4 space-y-1">{navigation.map(item=>{const Icon=item.icon;const active=item.href==="/admin"?pathname===item.href:pathname.startsWith(item.href);return <li key={item.href}><Link onClick={()=>setOpen(false)} href={item.href} className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors",active?"bg-gold/15 text-gold-dark":"text-foreground/65 hover:bg-milk hover:text-foreground")}><Icon className="size-4" aria-hidden="true"/>{item.label}</Link></li>})}</ul></nav>
        <div className="border-t border-foreground/10 p-4"><div className="mb-3 px-3"><p className="truncate text-xs font-semibold">{identity.fullName||"Tarispace administrator"}</p><p className="mt-1 truncate text-[0.7rem] text-muted-foreground">{identity.email}</p></div><form action={signOut}><button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-foreground/65 hover:bg-red-50 hover:text-red-800"><LogOut className="size-4"/>Sign out</button></form></div>
      </aside>
      <div className="min-w-0 flex-1 overflow-y-auto"><header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-foreground/10 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-10"><button ref={menuButtonRef} type="button" onClick={()=>setOpen(true)} className="rounded-md p-2 hover:bg-milk lg:hidden" aria-label="Open administration menu" aria-expanded={open} aria-controls="admin-navigation"><Menu className="size-5"/></button><p className="text-xs font-semibold text-muted-foreground">Tarispace Digital Solutions Ltd</p><Link href="/" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-gold-dark hover:text-foreground">View website</Link></header><main className="mx-auto w-full max-w-[100rem] p-4 sm:p-6 lg:p-10">{children}</main></div>
    </div>
  </div>;
}

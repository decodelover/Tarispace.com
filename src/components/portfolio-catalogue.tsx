"use client";
import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, Code2, ExternalLink, Layers, Monitor, X } from "lucide-react";
import type { PortfolioEntry } from "@/lib/portfolio";

export function PortfolioCover({entry}:{entry:PortfolioEntry}){
 return <div className={"corp-project-cover theme-"+entry.theme}>
  {entry.image?<Image src={entry.image} alt={entry.name+" project cover"} fill unoptimized sizes="(min-width: 1024px) 33vw, 100vw" className="corp-project-image"/>:<div className="corp-project-art" aria-label={entry.name+" project graphic"}>
    <div className="corp-art-top"><span className="flex items-center gap-1"><span className="size-1.5 rounded-full bg-current"/><span className="size-1.5 rounded-full bg-current"/><span className="size-1.5 rounded-full bg-current"/></span><span>PROJECT SHOWCASE</span></div>
    <div className="corp-art-body"><span className="corp-art-kicker">{entry.category}</span><strong>{entry.name}</strong><div className="corp-art-tags">{entry.features.slice(0,2).map(f=><span key={f}>{f}</span>)}</div></div>
    <div className="corp-art-footer"><span>{entry.status}</span><Monitor className="size-5" aria-hidden="true"/></div>
  </div>}
  <span className="corp-project-state">{entry.url&&<span className="size-1.5 rounded-full bg-gold" aria-hidden="true"/>}{entry.status}</span>
 </div>
}

export function PortfolioGrid({entries,compact=false}:{entries:PortfolioEntry[];compact?:boolean}){
 const [category,setCategory]=useState("All Work");
 const [selected,setSelected]=useState<string|null>(null);
 const id=useId();
 const categories=["All Work",...Array.from(new Set(entries.map(e=>e.category)))];
 const visible=category==="All Work"?entries:entries.filter(e=>e.category===category);
 const current=entries.find(e=>e.id===selected);
 return <>
  {!compact&&<div role="group" aria-label="Filter projects by category" className="corp-filter">{categories.map(c=><button type="button" key={c} aria-pressed={category===c} onClick={()=>{setCategory(c);setSelected(null)}} className={category===c?"selected":""}>{c}<span>{c==="All Work"?entries.length:entries.filter(e=>e.category===c).length}</span></button>)}</div>}
  <div className={"corp-project-grid "+(compact?"corp-project-grid-compact":"")}>{visible.slice(0,compact?3:undefined).map((entry,i)=><article id={compact?undefined:`project-${entry.id}`} key={entry.id} className={"corp-project-card "+(!compact&&i===0?(visible.length===1?"corp-project-single":"corp-project-feature"):"")}>
   <PortfolioCover entry={entry}/><div className="corp-project-card-body"><p className="corp-project-category">{entry.category}</p><h3>{entry.name}</h3><p>{entry.summary}</p>
    {!compact&&<div className="corp-project-features">{entry.features.map(f=><span key={f}>{f}</span>)}</div>}
    {compact?<Link href={`/portfolio#project-${entry.id}`} className="corp-card-link">View project <ArrowRight className="size-4" aria-hidden="true"/></Link>:<button type="button" className="corp-card-link" aria-expanded={selected===entry.id} aria-controls={id+"-details"} onClick={()=>setSelected(selected===entry.id?null:entry.id)}>See details <ArrowRight className="size-4" aria-hidden="true"/></button>}
   </div></article>)}</div>
  {!compact&&current&&<section id={id+"-details"} className="corp-project-details" aria-label={current.name+" details"}>
    <div className="flex justify-between items-start gap-5"><div><p className="corp-project-category">{current.category}</p><h3>{current.name}</h3></div><button type="button" aria-label="Close project details" onClick={()=>setSelected(null)} className="grid size-11 place-items-center border border-foreground/15"><X className="size-5"/></button></div>
    <p className="corp-muted whitespace-pre-line mt-4">{current.description}</p>
    <div className="corp-actions">{current.url&&<a href={current.url} target="_blank" rel="noopener noreferrer" className="corp-button corp-button-primary">Visit project <ExternalLink className="size-4" aria-hidden="true"/></a>}{current.source&&<a href={current.source} target="_blank" rel="noopener noreferrer" className="corp-button corp-button-outline">View source <Code2 className="size-4" aria-hidden="true"/></a>}</div>
   </section>}
  {!visible.length&&<div className="corp-card"><Layers className="size-8 text-gold-dark"/><p>More approved project work will appear here as it is published.</p></div>}
 </>
}

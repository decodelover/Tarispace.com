"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type Highlight = {type:string; title:string; summary:string; href:string};

export function HighlightShowcase({entries}:{entries:Highlight[]}) {
  const [index,setIndex]=useState(0);
  if(!entries.length) return null;
  const count=entries.length;
  const activeIndex=index%count;
  const current=entries[activeIndex];
  const change=(delta:number)=>setIndex(i=>(i+delta+count)%count);
  return (
    <div className="grid border border-foreground/10 lg:grid-cols-[1.35fr_0.65fr]">
      <article className="flex min-h-72 flex-col bg-milk p-6 sm:p-10">
        <div key={current.href} className="solution-panel-enter flex flex-1 flex-col">
          <p className="eyebrow">{current.type}</p>
          <h3 className="mt-5 text-balance text-2xl font-semibold tracking-tight sm:text-4xl">{current.title}</h3>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">{current.summary}</p>
          <Link href={current.href} className="mt-auto inline-flex min-h-11 items-center gap-2 pt-6 font-semibold text-gold-dark underline decoration-gold underline-offset-4 hover:text-foreground">View {current.type.toLowerCase()} <ArrowUpRight className="size-4" aria-hidden="true"/></Link>
        </div>
      </article>
      <div className="border-t border-foreground/10 bg-white p-4 sm:p-6 lg:border-t-0 lg:border-l">
        <p className="eyebrow mb-3">Explore highlights</p>
        <ol className="divide-y divide-foreground/10">
          {entries.map((entry,i)=><li key={entry.href}><button type="button" aria-pressed={i===activeIndex} onClick={()=>setIndex(i)} className={cn("flex min-h-14 w-full items-center gap-3 px-3 py-3 text-left text-sm font-semibold transition-colors hover:bg-milk",i===activeIndex && "bg-milk text-gold-dark")}><span className="font-mono text-xs">{String(i+1).padStart(2,"0")}</span><span>{entry.title}</span></button></li>)}
        </ol>
        {count>1 && <div className="mt-5 flex items-center justify-between gap-2">
          <p className="text-sm font-semibold tabular-nums text-muted-foreground" aria-live="polite">{activeIndex+1} / {count}</p>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous highlight" className="grid size-11 place-items-center border border-foreground/15 hover:border-gold-dark hover:text-gold-dark" onClick={()=>change(-1)}><ArrowLeft className="size-4" aria-hidden="true"/></button>
            <button type="button" aria-label="Next highlight" className="grid size-11 place-items-center border border-foreground/15 hover:border-gold-dark hover:text-gold-dark" onClick={()=>change(1)}><ArrowRight className="size-4" aria-hidden="true"/></button>
          </div>
        </div>}
      </div>
    </div>
  );
}

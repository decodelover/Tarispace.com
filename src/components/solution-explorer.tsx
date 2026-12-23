"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, ArrowUpRight, Bot, Boxes, ClipboardList, Cloud, Database, LayoutDashboard, PanelsTopLeft, ShieldCheck, Workflow } from "lucide-react";
import Link from "next/link";

const solutions = [
  {
    slug: "customer-portals", label: "Customer portals", icon: PanelsTopLeft,
    heading: "Give customers one place to get things done.",
    description: "A dedicated portal can help people request services, submit documents, manage their account and follow progress without relying on scattered messages.",
    examples: ["Service requests and self-service", "Customer account dashboards", "Partner and member portals"],
    steps: [{ label:"Request", icon:ClipboardList }, { label:"Secure portal", icon:ShieldCheck }, { label:"Status & service", icon:LayoutDashboard }],
  },
  {
    slug: "operations", label: "Business operations", icon: Workflow,
    heading: "Bring teams, approvals and records together.",
    description: "Design internal tools around your actual process, so the right people can route requests, track work, and access the records they need.",
    examples: ["Internal task and approval systems", "Operational reporting", "Records and workflow management"],
    steps: [{ label:"Request", icon:ClipboardList }, { label:"Workflow", icon:Workflow }, { label:"Reporting", icon:LayoutDashboard }],
  },
  {
    slug: "automation", label: "AI & automation", icon: Bot,
    heading: "Reduce repetitive work without losing oversight.",
    description: "Start with a well-defined task, connect the right data and tools, and keep people involved when decisions require judgement.",
    examples: ["Document and information processing", "AI-assisted internal tools", "System-to-system automation"],
    steps: [{ label:"Information", icon:Database }, { label:"AI workflow", icon:Bot }, { label:"Human review", icon:ShieldCheck }],
  },
  {
    slug: "platforms", label: "Connected platforms", icon: Boxes,
    heading: "Connect the systems your business relies on.",
    description: "Integrated applications can eliminate duplicated work and make information available across different teams and services.",
    examples: ["API integrations", "Connected business applications", "Phased platform modernization"],
    steps: [{ label:"Applications", icon:PanelsTopLeft }, { label:"Integration", icon:Cloud }, { label:"Shared data", icon:Database }],
  },
] as const;

export function SolutionExplorer() {
  const id = useId();
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  function onKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch(event.key) {
      case "ArrowDown": case "ArrowRight": next = (index + 1) % solutions.length; break;
      case "ArrowUp": case "ArrowLeft": next = (index + solutions.length - 1) % solutions.length; break;
      case "Home": next = 0; break;
      case "End": next = solutions.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  }

  return (
    <div className="grid overflow-hidden border border-foreground/10 bg-white lg:grid-cols-[0.8fr_1.6fr]">
      <div role="tablist" aria-label="Explore solution areas" aria-orientation="vertical" className="divide-y divide-foreground/10 border-b border-foreground/10 p-3 lg:border-r lg:border-b-0 sm:p-5">
        {solutions.map((solution, index) => {
          const Icon = solution.icon;
          return <button type="button" key={solution.slug} ref={node => { refs.current[index] = node; }} id={`${id}-tab-${index}`} aria-controls={`${id}-panel-${index}`} role="tab" aria-selected={active===index} tabIndex={active===index?0:-1} onClick={()=>setActive(index)} onKeyDown={e=>onKey(e,index)} className={`group flex min-h-16 w-full items-center gap-4 px-3 py-4 text-left font-semibold transition-colors duration-200 sm:px-5 ${active===index?"bg-milk text-foreground border-l-2 border-l-gold-dark":"border-l-2 border-l-transparent text-muted-foreground hover:bg-milk/75 hover:text-foreground"}`}>
            <Icon className="size-5 shrink-0 text-gold-dark" aria-hidden="true"/>
            <span className="flex-1">{solution.label}</span>
            <ArrowRight className={`size-4 shrink-0 transition-transform duration-200 ${active===index?"text-gold-dark translate-x-1":"text-muted-foreground group-hover:translate-x-1"}`} aria-hidden="true"/>
          </button>;
        })}
      </div>
      {solutions.map((solution,index)=>(
        <div key={solution.slug} role="tabpanel" id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`} hidden={active!==index} tabIndex={0} className="p-5 sm:p-8 lg:p-10">
          <div className="solution-panel-enter">
            <div className="grid items-center gap-2 border border-gold/20 bg-milk/70 p-4 sm:grid-cols-3 sm:gap-4 sm:p-6" aria-label="Illustrative workflow">
              {solution.steps.map((step,i)=>{const Icon=step.icon; return <div key={step.label} className="relative flex items-center gap-3 sm:flex-col sm:gap-2 sm:text-center">
                <span className="grid size-12 shrink-0 place-items-center border border-gold/40 bg-white text-gold-dark"><Icon className="size-5" aria-hidden="true"/></span>
                <span className="text-xs font-semibold leading-5">{step.label}</span>
                {i<solution.steps.length-1 && <ArrowRight className="absolute -right-3 hidden size-4 text-gold-dark sm:block" aria-hidden="true"/>}
              </div>})}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Illustrative workflow</p>
            <h3 className="mt-7 text-balance text-2xl font-semibold leading-tight tracking-[-0.035em] sm:text-3xl">{solution.heading}</h3>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">{solution.description}</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {solution.examples.map(item=><li key={item} className="flex items-start gap-2 text-sm leading-6"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-dark" aria-hidden="true"/>{item}</li>)}
            </ul>
            <Link href={`/solutions#${solution.slug}`} className="mt-7 inline-flex min-h-11 items-center gap-2 font-semibold text-gold-dark underline decoration-gold underline-offset-4 hover:text-foreground">Explore this solution<ArrowUpRight className="size-4" aria-hidden="true"/></Link>
          </div>
        </div>
      ))}
    </div>
  );
}

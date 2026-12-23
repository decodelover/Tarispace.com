import { WebsiteImage } from "@/components/website-image";
import type { Metadata } from "next";
import { ArrowRight, Check, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CorporateHero, CorporateCta, Kicker, SectionTitle, Wrap, ButtonLink } from "@/components/corporate-ui";
import { getPublicPageValues } from "@/lib/data/website-content";
import { createPageTranslator } from "@/lib/website-content";
import { getService } from "@/lib/content";
import { getPublishedServices, getPublishedServiceBySlug } from "@/lib/data/public-content";
import { createPageMetadata } from "@/lib/metadata";
type Props={params:Promise<{slug:string}>};
export const instant=false;
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params;
 const [result,fallback]=await Promise.all([getPublishedServiceBySlug(slug),Promise.resolve(getService(slug))]);
 const service=result.error?fallback:result.data;if(!service)notFound();
 return createPageMetadata({title:service.title,description:service.summary,path:`/services/${slug}`});
}
export default async function ServicePage({params}:Props){
 const {slug}=await params;
 const [result,values,all]=await Promise.all([getPublishedServiceBySlug(slug),getPublicPageValues("services"),getPublishedServices()]);const c=createPageTranslator("services",values);
 const detail=getService(slug);const service=result.error?detail:result.data;if(!service)notFound();
 const overview="description" in service?service.description:service.overview;
 return <div className="corp-page">
 <CorporateHero kicker={c.get("detail_kicker")} title={<>{service.title}<br/><span className="corp-gold">{c.get("detail_headline")}</span></>} description={service.summary} breadcrumb="Our Services"><div className="corp-actions"><ButtonLink href="/contact">Discuss Your Project</ButtonLink><ButtonLink href="#overview" kind="outline">Explore This Service</ButtonLink></div></CorporateHero>
 {"image_path" in service&&service.image_path?.startsWith("images/")&&<section className="corp-section corp-light"><Wrap><div className="corp-feature-image"><WebsiteImage src={"/api/content-image/service/"+service.id} alt={service.title} fill sizes="100vw"/></div></Wrap></section>}
 <section id="overview" className="corp-section"><Wrap className="corp-row">
 <div><Kicker>SERVICE OVERVIEW</Kicker><h2>{c.get("detail_overview_title")}</h2><p className="corp-muted whitespace-pre-line">{overview}</p>{detail&&<ul className="mt-6 grid gap-4">{detail.challenges.map((x,i)=><li key={i} className="flex items-start gap-3 text-sm leading-6"><CheckCircle2 className="size-4 mt-0.5 shrink-0 text-gold-dark"/>{c.get("detail_"+slug+"_challenges_"+i)||x}</li>)}</ul>}</div>
 <article className="corp-card corp-light"><Kicker>WHAT WE CAN DO</Kicker><h3 className="!text-2xl mt-3">Capabilities</h3><ul className="mt-4 divide-y divide-foreground/10">{service.capabilities.map(x=><li className="flex gap-3 py-3 text-sm" key={x}><Check className="size-4 shrink-0 text-gold-dark"/>{x}</li>)}</ul></article>
 </Wrap></section>
 {detail&&<><section className="corp-section corp-dark"><Wrap><SectionTitle kicker="HOW WE WORK" title={c.get("detail_approach_title")} description={c.get("detail_approach_desc")} light/><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">{detail.approach.map((step,i)=><article key={i} className="corp-card"><p className="corp-kicker corp-kicker-light">STEP 0{i+1}</p><p className="mt-5">{c.get("detail_"+slug+"_approach_"+i)||step}</p></article>)}</div></Wrap></section><section className="corp-section corp-light"><Wrap><SectionTitle kicker="POTENTIAL OUTCOMES" title={c.get("detail_benefits_title")}/><div className="grid gap-5 md:grid-cols-2">{detail.benefits.map((b,i)=><article key={i} className="corp-card"><div className="flex items-start gap-3"><CheckCircle2 className="size-5 shrink-0 text-gold-dark"/><p>{c.get("detail_"+slug+"_benefits_"+i)||b}</p></div></article>)}</div></Wrap></section></>}
 <section className="corp-section"><Wrap><SectionTitle kicker="RELATED SERVICES" title="Explore Other Capabilities."/><div className="grid gap-4 md:grid-cols-3">{(all.error?(detail?.related??[]).map(s=>getService(s)).filter(Boolean):all.data.filter(s=>(detail?.related??all.data.filter(x=>x.slug!==slug).slice(0,3).map(x=>x.slug)).includes(s.slug))).map(s=><Link className="corp-card" href={`/services/${s!.slug}`} key={s!.slug}><h3>{s!.title}</h3><p className="corp-muted">{s!.summary}</p><span className="corp-card-link">View service<ArrowRight className="size-4"/></span></Link>)}</div><div className="mt-8"><ButtonLink href="/services" kind="outline">View All Services</ButtonLink></div></Wrap></section>
 <CorporateCta title={c.get("detail_cta_title")} description={c.get("detail_cta_desc")}/>
 </div>
}

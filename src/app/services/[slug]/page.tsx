import { WebsiteImage } from "@/components/website-image";
import type { Metadata } from "next";
import { ArrowRight, Check, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CorporateHero, CorporateCta, Kicker, SectionTitle, Wrap, ButtonLink } from "@/components/corporate-ui";
import { getService } from "@/lib/content";
import { getPublishedServiceBySlug } from "@/lib/data/public-content";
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
 const result=await getPublishedServiceBySlug(slug);
 const detail=getService(slug);const service=result.error?detail:result.data;if(!service)notFound();
 const overview="description" in service?service.description:service.overview;
 return <div className="corp-page">
 <CorporateHero kicker="TARISPACE SERVICES" title={<>{service.title}<br/><span className="corp-gold">Built Around Your Needs.</span></>} description={service.summary} breadcrumb="Our Services"><div className="corp-actions"><ButtonLink href="/contact">Discuss Your Project</ButtonLink><ButtonLink href="#overview" kind="outline">Explore This Service</ButtonLink></div></CorporateHero>
 {"image_path" in service&&service.image_path?.startsWith("images/")&&<section className="corp-section corp-light"><Wrap><div className="corp-feature-image"><WebsiteImage src={"/api/content-image/service/"+service.id} alt={service.title} fill sizes="100vw"/></div></Wrap></section>}
 <section id="overview" className="corp-section"><Wrap className="corp-row">
 <div><Kicker>SERVICE OVERVIEW</Kicker><h2>Technology That Fits the Work.</h2><p className="corp-muted whitespace-pre-line">{overview}</p>{detail&&<ul className="mt-6 grid gap-4">{detail.challenges.map(x=><li key={x} className="flex items-start gap-3 text-sm leading-6"><CheckCircle2 className="size-4 mt-0.5 shrink-0 text-gold-dark"/>{x}</li>)}</ul>}</div>
 <article className="corp-card corp-light"><Kicker>WHAT WE CAN DO</Kicker><h3 className="!text-2xl mt-3">Capabilities</h3><ul className="mt-4 divide-y divide-foreground/10">{service.capabilities.map(x=><li className="flex gap-3 py-3 text-sm" key={x}><Check className="size-4 shrink-0 text-gold-dark"/>{x}</li>)}</ul></article>
 </Wrap></section>
 {detail&&<><section className="corp-section corp-dark"><Wrap><SectionTitle kicker="HOW WE WORK" title="A Clear Path to Delivery." description="We work in defined stages, with the scope and decisions visible along the way." light/><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">{detail.approach.map((step,i)=><article key={step} className="corp-card"><p className="corp-kicker corp-kicker-light">STEP 0{i+1}</p><p className="mt-5">{step}</p></article>)}</div></Wrap></section><section className="corp-section corp-light"><Wrap><SectionTitle kicker="POTENTIAL OUTCOMES" title="What This Service Can Help Achieve."/><div className="grid gap-5 md:grid-cols-2">{detail.benefits.map(b=><article key={b} className="corp-card"><div className="flex items-start gap-3"><CheckCircle2 className="size-5 shrink-0 text-gold-dark"/><p>{b}</p></div></article>)}</div></Wrap></section></>}
 <section className="corp-section"><Wrap><SectionTitle kicker="RELATED SERVICES" title="Explore Other Capabilities."/><div className="grid gap-4 md:grid-cols-3">{(detail?.related??[]).map(s=>getService(s)).filter(Boolean).map(s=><Link className="corp-card" href={`/services/${s!.slug}`} key={s!.slug}><h3>{s!.title}</h3><p className="corp-muted">{s!.summary}</p><span className="corp-card-link">View service<ArrowRight className="size-4"/></span></Link>)}</div><div className="mt-8"><ButtonLink href="/services" kind="outline">View All Services</ButtonLink></div></Wrap></section>
 <CorporateCta title="Let’s Discuss Your Requirements." description="Tell us what you want to build or improve, and we can agree on the right approach."/>
 </div>
}

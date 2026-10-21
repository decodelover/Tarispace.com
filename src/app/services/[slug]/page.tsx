import type { Metadata } from "next";
import { Check } from "lucide-react";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { getPublishedServiceBySlug } from "@/lib/data/public-content";
type Props={params:Promise<{slug:string}>};
export const instant=false;
export async function generateMetadata({params}:Props):Promise<Metadata>{const r=await getPublishedServiceBySlug((await params).slug);return r.data?{title:r.data.title,description:r.data.summary}:{title:"Service unavailable",robots:{index:false,follow:false}}}
export default async function Page({params}:Props){const r=await getPublishedServiceBySlug((await params).slug);if(!r.data&&r.error?.code!=="query_failed")notFound();if(!r.data)return <PageHero eyebrow="Service unavailable" title="This service cannot be loaded right now." description="Please return to the services page and try again later." image="/images/hero-technology.png" variant="compact" breadcrumbs={[{label:"Home",href:"/"},{label:"Services",href:"/services"},{label:"Unavailable"}]}/>;const service=r.data;return <><PageHero eyebrow="Tarispace service" title={service.title} description={service.summary} image="/images/hero-technology.png" variant="compact" breadcrumbs={[{label:"Home",href:"/"},{label:"Services",href:"/services"},{label:service.title}]}/><section className="bg-white py-20 sm:py-24"><Container><div className="grid gap-12 lg:grid-cols-12"><MotionReveal className="lg:col-span-7"><p className="eyebrow">Service overview</p><p className="mt-5 whitespace-pre-line text-lg leading-8 text-muted-foreground">{service.description}</p></MotionReveal><MotionReveal delay={.05} className="lg:col-span-5"><p className="eyebrow">Capabilities</p>{service.capabilities.length?<ul className="mt-5 divide-y divide-foreground/12 border-y border-foreground/12">{service.capabilities.map(item=><li key={item} className="flex gap-3 py-4 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-gold-dark"/>{item}</li>)}</ul>:<p className="mt-5 text-sm text-muted-foreground">Capability details will be added after approval.</p>}</MotionReveal></div></Container></section><PageCta title={`Discuss ${service.title.toLowerCase()} with Tarispace.`}/></>}

import { getPublicPageValues } from "@/lib/data/website-content";
import { createPageTranslator } from "@/lib/website-content";
import { PublicMotion } from "@/components/public-motion";
import { Suspense } from "react";
import { getPublishedServices } from "@/lib/data/public-content";
import type {Metadata} from "next";
import Link from "next/link";
import { WebsiteImage as Image } from "@/components/website-image";
import { ArrowRight, Blocks, Bot, Building2, Code2, LayoutTemplate, Rocket, Smartphone, Check } from "lucide-react";
import { CorporateHero, CorporateCta, Facts, SectionTitle, Wrap, ButtonLink, capabilities } from "@/components/corporate-ui";
import { serviceDetails } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";
export async function generateMetadata():Promise<Metadata>{const c=createPageTranslator("services",await getPublicPageValues("services"));return createPageMetadata({title:c.get("seo_title"),description:c.get("seo_description"),path:"/services"});}


export default async function ServicesPage(){
 const {text,image}=createPageTranslator("services",await getPublicPageValues("services"));
 const intent=[
 {title:text("I need a website or business app"),text:text("Build a responsive website, customer portal or custom system for your organisation."),href:"#software",icon:Code2},
 {title:text("I’m developing a digital product"),text:text("Shape your product experience and build the software that supports it."),href:"#mobile",icon:Rocket},
 {title:text("I want to automate my operations"),text:text("Connect your tools and reduce repetitive work with practical automation."),href:"#automation",icon:Bot},
 {title:text("I need enterprise technology"),text:text("Modernise internal processes, services and connected business systems."),href:"#enterprise",icon:Building2},
];
const groups=[
 {id:"software",title:text("Software & Web Development"),desc:text("We build responsive web applications, business platforms and custom software around agreed requirements."),items:[text("Company websites and portals"),text("Custom business applications"),text("Frontend and backend engineering"),text("API integration")],links:[[text("Custom software"),"/services/custom-software-development"],[text("Web applications"),"/services/web-application-development"]]},
 {id:"mobile",title:text("Mobile Applications"),desc:text("Develop mobile products around user journeys, platform requirements and reliable backend services."),items:[text("Cross-platform apps"),text("API integration"),text("Mobile product design")],links:[[text("Explore mobile development"),"/services/mobile-application-development"]]},
 {id:"automation",title:text("AI & Automation"),desc:text("Identify suitable repetitive workflows, connect systems, and integrate AI with clear oversight."),items:[text("AI services"),text("Workflow design"),text("Data integration")],links:[[text("Explore automation"),"/services/artificial-intelligence-automation"]]},
 {id:"design",title:text("Product & Experience Design"),desc:text("Define clear interfaces and useful digital experiences before and during engineering."),items:[text("UI/UX design"),text("Prototypes"),text("Design systems")],links:[[text("Explore product design"),"/services/ui-ux-design"]]},
 {id:"enterprise",title:text("Enterprise Digital Solutions"),desc:text("Plan and build internal systems and integrations that improve operations."),items:[text("Internal portals"),text("Process digitisation"),text("System architecture")],links:[[text("Explore enterprise solutions"),"/services/enterprise-digital-solutions"]]},
];
return <div className="corp-page"><PublicMotion/>
 <CorporateHero kicker={text("WHAT WE OFFER")} breadcrumb={text("Our Services")} title={<>{text("Connected Capabilities.")}<br/> <span className="corp-gold">{text("One Way Forward.")}</span></>} description={text("Tarispace brings software engineering, mobile development, product design and AI automation together. Whether you need a new digital product or an improved business system, we can discuss an approach that fits.")}><div className="corp-actions"><ButtonLink href="#arms">{text("Explore Our Services")}</ButtonLink><ButtonLink kind="outline" href="/contact">{text("Talk to Us")}</ButtonLink></div></CorporateHero>
 <Facts items={[[text("5"),text("Capability areas")],[text("6"),text("Core services")],[text("AI"),text("Automation ready")],[text("End-to-End"),text("Discovery to release")]]}/>
 <section className="corp-section"><Wrap><SectionTitle kicker={text("START HERE")} title={text("What Are You Building?")} description={text("Choose the challenge that sounds closest to your business need.")}/><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{intent.map(x=><Link href={x.href} className="corp-card corp-light" key={x.href}><div className="corp-card-icon"><x.icon className="size-6"/></div><h3>{x.title}</h3><p className="corp-muted">{x.text}</p><span className="corp-card-link">{text("Explore this area")}{" "}<ArrowRight className="size-4"/></span></Link>)}</div></Wrap></section>
 <section id="arms" className="corp-section corp-dark"><Wrap><SectionTitle kicker={text("OUR CAPABILITIES")} title={<>{text("Five Areas.")}<br/>{" "}{text("One Connected Approach.")}</>} description={text("Each capability supports a distinct need. Together, they offer a complete path from the initial idea to a working digital solution.")} light/><div className="grid gap-5 lg:grid-cols-3">
 {groups.map((g,i)=>{const Icon=capabilities[i].icon;return <article id={g.id} key={g.id} className={"corp-card "+(i===0?"lg:col-span-2 lg:row-span-2":"")}><div className="flex items-start justify-between"><div className="corp-card-icon"><Icon className="size-6"/></div><span className="text-xs font-semibold tracking-widest text-gold">{text("0")}{i+1}</span></div><h3 className={i===0?"!text-3xl":""}>{g.title}</h3><p>{g.desc}</p><ul className="grid gap-2 my-5 text-sm sm:grid-cols-2">{g.items.map(item=><li key={item} className="flex gap-2 items-center"><Check className="size-4 text-gold shrink-0"/>{item}</li>)}</ul><div className="mt-auto flex gap-4 flex-wrap"><Suspense fallback={null}><PublishedGroupLinks links={g.links}/></Suspense></div>{i===0&&<div className="relative mt-5 aspect-[16/6] overflow-hidden"><Image src={image("/images/hero-technology.png")} alt="" fill sizes="(min-width:1024px) 66vw, 100vw" className="object-cover"/></div>}</article>})}
 </div></Wrap></section>
 <section className="corp-section corp-light"><Wrap><SectionTitle kicker={text("POPULAR SERVICES")} title={text("What We Can Build for You.")} description={text("Explore specific technology services and the types of work they support.")}/><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><Suspense fallback={<p>Loading services…</p>}><PublishedServiceCards/></Suspense></div></Wrap></section>
 <section className="corp-section"><Wrap><SectionTitle kicker={text("HOW WE WORK")} title={text("Getting Started Is Straightforward.")} description={text("We explain the next steps, define the scope and deliver in stages.")}/><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{[["01",text("Reach Out"),text("Tell us what you want to build, automate or improve.")],["02",text("Discovery"),text("We discuss your goals, users and constraints.")],["03",text("Plan & Proposal"),text("We agree on the work, priorities and delivery plan.")],["04",text("Build & Deliver"),text("We design, develop, test and prepare the product for release.")]].map(([n,t,d])=><div key={n} className="border-t-2 border-gold pt-6"><b className="text-gold-dark text-3xl">{n}</b><h3 className="mt-4">{t}</h3><p className="corp-muted mt-3">{d}</p></div>)}</div></Wrap></section>
 <section className="corp-dark corp-section"><Wrap><SectionTitle kicker={text("WHY TARISPACE")} title={text("Built Around Your Business.")} light/><div className="grid gap-4 md:grid-cols-2">{[{icon:Blocks,title:text("Connected capabilities"),text:text("Design, engineering and integration support the same project goals.")},{icon:LayoutTemplate,title:text("User-centred design"),text:text("We focus on clear interactions and real user needs.")},{icon:Smartphone,title:text("Practical development"),text:text("We consider the devices, services and processes involved.")},{icon:Building2,title:text("Maintainable systems"),text:text("We plan the work so it can be maintained and extended.")}].map(x=><article className="corp-card" key={x.title}><div className="corp-card-icon"><x.icon/></div><h3>{x.title}</h3><p>{x.text}</p></article>)}</div></Wrap></section>
 <CorporateCta title={text("Let’s Find the Right Technology Solution.")} description={text("Share your requirements with us and we can discuss a practical next step.")}/>
 </div>}

async function PublishedServiceCards(){
 const result=await getPublishedServices();
 const services=result.error?serviceDetails:result.data.map(row=>({...row,icon:serviceDetails.find(x=>x.slug===row.slug)?.icon??Code2}));
 return services.length?<>{services.map(s=><Link className="corp-card" key={s.slug} href={"/services/"+s.slug}><div className="corp-card-icon"><s.icon/></div><h3>{s.title}</h3><p className="corp-muted">{s.summary}</p><span className="corp-card-link">Learn more <ArrowRight className="size-4"/></span></Link>)}</>:<p>No services are currently published.</p>;
}

async function PublishedGroupLinks({links}:{links:string[][]}){const result=await getPublishedServices();return <>{links.filter(([,href])=>result.error||result.data.some(row=>"/services/"+row.slug===href)).map(([label,href])=><Link href={href} key={href} className="corp-card-link">{label}<ArrowRight className="size-4"/></Link>)}</>;}

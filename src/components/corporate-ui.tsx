import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDown, Bot, Boxes, Building2, Code2, Layers3, Smartphone } from "lucide-react";
import type { ReactNode } from "react";
import { MotionReveal } from "@/components/motion-reveal";

export const capabilities = [
 { id:"software", title:"Software & Web Development", summary:"Custom software · Web applications · Business platforms", icon:Code2, image:"/images/hero-technology.png", position:"center 45%", href:"/services#software" },
 { id:"mobile", title:"Mobile Applications", summary:"Mobile experiences · API integration · App development", icon:Smartphone, image:"/images/hero-home.png", position:"right center", href:"/services#mobile" },
 { id:"automation", title:"AI & Automation", summary:"AI integration · Workflow automation · Intelligent systems", icon:Bot, image:"/images/hero-technology.png", position:"right center", href:"/services#automation" },
 { id:"design", title:"Product & Experience Design", summary:"UI/UX · Digital products · Design systems", icon:Layers3, image:"/images/hero-company.png", position:"left center", href:"/services#design" },
 { id:"enterprise", title:"Enterprise Digital Solutions", summary:"Business systems · Integrations · Digital operations", icon:Building2, image:"/images/hero-home.png", position:"left center", href:"/services#enterprise" },
] as const;

export function Wrap({children,className=""}:{children:ReactNode;className?:string}){return <div className={"corp-wrap "+className}>{children}</div>}
export function Mark({className=""}:{className?:string}){return <div aria-hidden="true" className={"corp-watermark "+className}><svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg"><path d="M35 50H465V140H305V450H195V140H35Z" fill="currentColor"/><path d="M35 50L195 140M465 50L305 140M195 140L305 140" stroke="white" strokeOpacity=".44" strokeWidth="4" fill="none"/></svg></div>}
export function Kicker({children,light=false}:{children:ReactNode;light?:boolean}){return <p className={light?"corp-kicker corp-kicker-light":"corp-kicker"}>{children}</p>}
export function ButtonLink({href,children,kind="primary",arrow=true}:{href:string;children:ReactNode;kind?:"primary"|"gold"|"outline"|"light";arrow?:boolean}){return <Link href={href} className={"corp-button corp-button-"+kind}>{children}{arrow&&<ArrowRight className="size-4" aria-hidden="true"/>}</Link>}
export function SectionTitle({kicker,title,description,center=false,light=false}:{kicker:string;title:ReactNode;description?:string;center?:boolean;light?:boolean}){return <div className={"corp-section-title"+(center?" corp-center":"")}><Kicker light={light}>{kicker}</Kicker><h2>{title}</h2>{description&&<p>{description}</p>}</div>}
export function CorporateHero({kicker,title,description,children,breadcrumb,home=false}:{kicker:string;title:ReactNode;description?:string;children?:ReactNode;breadcrumb?:string;home?:boolean}){
 return <section className={"corp-hero "+(home?"corp-hero-home":breadcrumb?"corp-hero-inner corp-hero-with-breadcrumb":"corp-hero-inner")}><Mark/><Wrap className="relative z-10">
  {breadcrumb&&<p className="corp-breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">›</span>{breadcrumb}</p>}
  <p className="hero-enter corp-kicker">{kicker}</p><h1 className="hero-enter hero-enter-title">{title}</h1>
  {description&&<p className="hero-enter hero-enter-description corp-hero-copy">{description}</p>}
  {children&&<div className="hero-enter hero-enter-actions">{children}</div>}
 </Wrap></section>
}
export function Facts({items}:{items:readonly (readonly [string,string])[]}){return <section className="corp-facts"><Wrap className="corp-facts-grid">{items.map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</Wrap></section>}
export function ImageCapabilities(){return <div className="corp-image-grid">{capabilities.map((item,i)=>{const Icon=item.icon;return <MotionReveal key={item.id} className={"corp-image-item "+(i>2?"corp-image-wide":"")} delay={i*.04}><Link href={item.href} className="corp-image-card"><Image src={item.image} alt="" fill sizes={i>2?"(min-width: 768px) 50vw, 100vw":"(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"} style={{objectPosition:item.position}}/><div className="corp-image-shade"/><div className="relative z-10"><Icon className="size-8 text-gold" aria-hidden="true"/><h3>{item.title}</h3><p>{item.summary}</p></div><span className="corp-image-action">Explore capability <ArrowRight className="size-4" aria-hidden="true"/></span></Link></MotionReveal>})}</div>}
export function CorporateCta({kicker="LET'S WORK TOGETHER",title,description,primary="Start a Project",secondary="Our Services"}:{kicker?:string;title:ReactNode;description:string;primary?:string;secondary?:string}){return <section className="corp-dark corp-cta"><Mark/><Wrap className="relative z-10"><Kicker light>{kicker}</Kicker><h2>{title}</h2><p>{description}</p><div className="corp-actions"><ButtonLink href="/contact" kind="gold">{primary}</ButtonLink><ButtonLink href="/services" kind="light">{secondary}</ButtonLink></div></Wrap></section>}
export function FocusPills(){return <div className="corp-pills">{capabilities.map(item=>{const Icon=item.icon;return <Link href={item.href} key={item.id}><Icon aria-hidden="true" className="size-4 text-gold-dark"/>{item.title}</Link>})}<Link href="/services#enterprise"><Boxes className="size-4 text-gold-dark" aria-hidden="true"/>Systems Integration</Link></div>}
export function DownLink({href="#main-section",children="SCROLL TO EXPLORE"}:{href?:string;children?:ReactNode}){return <Link className="corp-down" href={href}>{children}<ArrowDown className="size-4" aria-hidden="true"/></Link>}

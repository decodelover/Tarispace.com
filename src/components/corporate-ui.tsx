import { WebsiteImage as Image } from "@/components/website-image";
import { getPublicPageValues } from "@/lib/data/website-content";
import { createPageTranslator } from "@/lib/website-content";
import Link from "next/link";
import { ArrowRight, ArrowDown, Bot, Boxes, Building2, Code2, Layers3, Smartphone } from "lucide-react";
import type { ReactNode } from "react";

export const capabilities = [
  { id: "software", title: "Software & Web Development", summary: "Custom software · Web applications · Business platforms", icon: Code2, image: "/images/capability-software-web-agent.webp", position: "center", href: "/services#software" },
  { id: "mobile", title: "Mobile Applications", summary: "Mobile experiences · API integration · App development", icon: Smartphone, image: "/images/capability-mobile-app-stores.webp", position: "center", href: "/services#mobile" },
  { id: "automation", title: "AI & Automation", summary: "AI integration · Workflow automation · Intelligent systems", icon: Bot, image: "/images/capability-automation.webp", position: "center", href: "/services#automation" },
  { id: "design", title: "Product & Experience Design", summary: "UI/UX · Digital products · Design systems", icon: Layers3, image: "/images/capability-design.webp", position: "center", href: "/services#design" },
  { id: "enterprise", title: "Enterprise Digital Solutions", summary: "Business systems · Integrations · Digital operations", icon: Building2, image: "/images/capability-enterprise.webp", position: "center", href: "/services#enterprise" },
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
export async function getCapabilityCards() {
  const {text,image}=createPageTranslator("home",await getPublicPageValues("home"));
  return capabilities.map(item=>({...item,title:text(item.title),summary:text(item.summary),image:image(item.image)}));
}
export async function ImageCapabilities() {
  const cards=await getCapabilityCards();
  return (
    <div className="corp-image-grid">
      {cards.map((item, index) => {
        const Icon = item.icon;
        return (
          <div key={item.id} className={"corp-image-item " + (index > 2 ? "corp-image-wide" : "")}>
            <Link href={item.href} className="corp-image-card corp-capability-card">
              <div className="corp-capability-photo">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes={index > 2
                    ? "(max-width: 520px) 100vw, (max-width: 1248px) 50vw, 600px"
                    : "(max-width: 520px) 100vw, (max-width: 850px) 50vw, (max-width: 1248px) 33vw, 400px"}
                  style={{ objectPosition: item.position }}
                />
              </div>
              <div className="corp-capability-copy">
                <div className="corp-capability-heading"><h3>{item.title}</h3><span className="corp-capability-icon" aria-hidden="true"><Icon size={22}/></span></div>
                <p>{item.summary}</p>
                <span className="corp-image-action">Explore capability <ArrowRight className="size-4" aria-hidden="true"/></span>
              </div>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
export function CorporateCta({kicker="LET'S WORK TOGETHER",title,description,primary="Start a Project",secondary="Our Services"}:{kicker?:string;title:ReactNode;description:string;primary?:string;secondary?:string}){return <section className="corp-dark corp-cta"><Mark/><Wrap className="relative z-10"><Kicker light>{kicker}</Kicker><h2>{title}</h2><p>{description}</p><div className="corp-actions"><ButtonLink href="/contact" kind="gold">{primary}</ButtonLink><ButtonLink href="/services" kind="light">{secondary}</ButtonLink></div></Wrap></section>}
export async function FocusPills(){const cards=await getCapabilityCards();return <div className="corp-pills">{cards.map(item=>{const Icon=item.icon;return <Link href={item.href} key={item.id}><Icon aria-hidden="true" className="size-4 text-gold-dark"/>{item.title}</Link>})}<Link href="/services#enterprise"><Boxes className="size-4 text-gold-dark" aria-hidden="true"/>Systems Integration</Link></div>}
export function DownLink({href="#main-section",children="SCROLL TO EXPLORE"}:{href?:string;children?:ReactNode}){return <Link className="corp-down" href={href}>{children}<ArrowDown className="size-4" aria-hidden="true"/></Link>}

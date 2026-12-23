import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/logo";
import { getPublicPageValues } from "@/lib/data/website-content";
import { createPageTranslator } from "@/lib/website-content";
import { CopyrightYear } from "@/components/copyright-year";
import { getApprovedPublicSettings } from "@/lib/data/public-content";
import { telephoneHref } from "@/lib/site-settings";
const explore=[["Home","/"],["About Us","/about"],["Our Services","/services"],["Portfolio","/portfolio"],["Contact Us","/contact"]] as const;
const services=[["Software & Web","/services#software"],["Mobile Apps","/services#mobile"],["AI & Automation","/services#automation"],["Product Design","/services#design"],["Enterprise Solutions","/services#enterprise"]] as const;
async function FooterContact(){const{data}=await getApprovedPublicSettings();const email=data.email||"contact@tarispace.com";return <ul><li><a href={`mailto:${email}`} className="break-all">{email}</a></li>{data.phone&&<li><a href={telephoneHref(data.phone)}>{data.phone}</a></li>}{data.address&&<li className="whitespace-pre-line">{data.address}</li>}{[["LinkedIn",data.linkedin],["Instagram",data.instagram],["Facebook",data.facebook],["X",data.x]].filter(([,href])=>Boolean(href)).map(([label,href])=><li key={label}><a href={href!} rel="noopener noreferrer" target="_blank">{label}</a></li>)}<li><Link href="/contact">Contact us</Link></li></ul>}
export async function SiteFooter(){const content=createPageTranslator("footer",await getPublicPageValues("footer"));return <footer className="corp-footer"><div className="corp-wrap"><div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_.72fr_1fr_1fr]">
 <div><div className="inline-block bg-white p-3 mb-4"><Logo stacked imageSrc={content.imageById("brand_logo")}/></div><p className="max-w-xs">{content.get("footer_description")}</p></div>
 <nav aria-label="Footer navigation"><h3>EXPLORE</h3><ul>{explore.map(([label,href])=><li key={href}><Link href={href}>{label}</Link></li>)}</ul></nav>
 <div><h3>CAPABILITIES</h3><ul>{services.map(([label,href])=><li key={href}><Link href={href}>{label}</Link></li>)}</ul></div>
 <div><h3>CONNECT</h3><Suspense fallback={<p>Contact Tarispace</p>}><FooterContact/></Suspense></div>
 </div><div className="mt-12 border-t border-white/15 pt-5 flex flex-col sm:flex-row gap-3 justify-between text-xs text-white/70"><span>© <Suspense fallback="2026"><CopyrightYear/></Suspense> Tarispace Digital Solutions Ltd. All rights reserved.</span><div className="flex gap-4"><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Service</Link></div></div></div></footer>}

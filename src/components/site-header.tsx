import { Suspense } from "react";
import Link from "next/link";
import { DesktopNav } from "@/components/site-nav";
import { Logo } from "@/components/logo";
import { MobileNav } from "@/components/mobile-nav";
import { navigation } from "@/lib/site";
export function SiteHeader(){
 return <header className="corp-header"><div className="corp-header-inner">
  <Logo stacked/>
  <Suspense fallback={<nav aria-label="Primary navigation" className="hidden lg:block"><ul className="flex items-center gap-8">{navigation.map(item=><li key={item.href}><Link href={item.href} className="nav-item relative inline-flex items-center">{item.label}</Link></li>)}</ul></nav>}><DesktopNav/></Suspense>
  <MobileNav/>
 </div></header>
}

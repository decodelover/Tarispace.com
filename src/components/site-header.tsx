import { Suspense } from "react";
import Link from "next/link";
import { DesktopNav } from "@/components/site-nav";
import { Logo } from "@/components/logo";
import { getPublicPageValues } from "@/lib/data/website-content";
import { createPageTranslator } from "@/lib/website-content";
import { MobileNav } from "@/components/mobile-nav";
import { navigation } from "@/lib/site";
import "./site-header.css";

export async function SiteHeader() {
  const logo=createPageTranslator("footer",await getPublicPageValues("footer")).imageById("brand_logo");
  return (
    <header className="corp-header corp-header-polished">
      <div className="corp-header-inner">
        <Logo stacked imageSrc={logo} className="corp-header-logo shrink-0" />
        <Suspense fallback={
          <nav aria-label="Primary navigation" className="corp-desktop-nav">
            <ul>{navigation.map(item => <li key={item.href}><Link href={item.href} className="nav-item">{item.label}</Link></li>)}</ul>
          </nav>
        }>
          <DesktopNav />
        </Suspense>
        <MobileNav />
      </div>
    </header>
  );
}

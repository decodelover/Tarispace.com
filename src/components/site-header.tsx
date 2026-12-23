import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { DesktopNav } from "@/components/site-nav";
import { Logo } from "@/components/logo";
import { MobileNav } from "@/components/mobile-nav";
import { buttonVariants } from "@/components/ui/button";
import { navigation } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 lg:px-6">
      <div className="pointer-events-auto mx-auto flex h-[4.75rem] max-w-[90rem] items-center justify-between gap-6 rounded-xl border border-foreground/10 bg-white/96 px-4 shadow-[0_10px_35px_rgba(49,45,31,0.08)] backdrop-blur-md sm:h-20 sm:px-6 lg:px-8">
        <Logo stacked />
        <Suspense fallback={<nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-block rounded-md px-2.5 py-2 text-[0.76rem] font-semibold text-foreground/70 transition-[background-color,color] duration-200 hover:bg-milk hover:text-gold-dark xl:px-3"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>}><DesktopNav /></Suspense>
        <Link
          href="/contact"
          className={cn(buttonVariants({ size: "sm" }), "hidden lg:inline-flex")}
        >
          Start a Project
          <ArrowRight aria-hidden="true" />
        </Link>
        <MobileNav />
      </div>
    </header>
  );
}

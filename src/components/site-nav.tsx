"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/site";
import { cn } from "@/lib/utils";

export function DesktopNav() {
  const pathname = usePathname();
  return <nav aria-label="Primary navigation" className="hidden lg:block">
    <ul className="flex items-center gap-1 xl:gap-2">
      {navigation.map(item => {
        const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href + "/"));
        return <li key={item.href}><Link href={item.href} aria-current={active?"page":undefined}
          className={cn("nav-item relative inline-flex min-h-11 items-center rounded-sm px-2.5 text-[0.78rem] font-semibold text-foreground/75 transition-colors duration-200 hover:text-gold-dark xl:px-3",active && "text-gold-dark")}>
          {item.label}
        </Link></li>;
      })}
    </ul>
  </nav>;
}

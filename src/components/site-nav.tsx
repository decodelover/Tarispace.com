"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/site";

export function DesktopNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Primary navigation" className="corp-desktop-nav">
      <ul>
        {navigation.map(item => {
          const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href + "/"));
          return <li key={item.href}>
            <Link href={item.href} aria-current={active ? "page" : undefined} className="nav-item">
              {item.label}
            </Link>
          </li>;
        })}
      </ul>
    </nav>
  );
}

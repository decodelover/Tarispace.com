import { ChevronRight } from "lucide-react";
import Link from "next/link";

export type BreadcrumbItem = { label: string; href?: string };

export function Breadcrumbs({ items, light = false }: { items: BreadcrumbItem[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-2 text-xs font-semibold ${light ? "text-white/70" : "text-muted-foreground"}`}>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 ? <ChevronRight className="size-3 opacity-55" aria-hidden="true" /> : null}
            {item.href ? (
              <Link href={item.href} className={`transition-colors ${light ? "hover:text-gold" : "hover:text-gold-dark"}`}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={light ? "text-white" : "text-foreground"}>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

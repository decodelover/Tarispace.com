import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Service } from "@/lib/site";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group grid gap-4 border-t border-foreground/12 py-7 transition-[background-color,border-color] duration-200 hover:border-gold-dark hover:bg-white/65 sm:grid-cols-[3rem_1fr_auto] sm:items-start sm:gap-6 sm:px-3"
    >
      <span className="font-mono text-[0.7rem] font-semibold tracking-[0.12em] text-gold-dark">
        {service.number}
      </span>
      <div>
        <h3 className="max-w-md text-[1.05rem] font-semibold leading-snug tracking-[-0.025em] transition-colors duration-200 group-hover:text-gold-dark">
          {service.title}
        </h3>
        <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
          {service.description}
        </p>
      </div>
      <ArrowRight
        className="mt-0.5 size-4 text-foreground/40 transition-[color,transform] duration-200 group-hover:translate-x-1 group-hover:text-gold-dark"
        aria-hidden="true"
      />
    </Link>
  );
}

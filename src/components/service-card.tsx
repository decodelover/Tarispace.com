import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ServiceDetail } from "@/lib/content";

export function ServiceCard({ service }: { service: ServiceDetail }) {
  const Icon = service.icon;
  return (
    <Link href={`/services/${service.slug}`} className="group flex h-full min-h-64 flex-col rounded-lg border border-foreground/10 bg-white p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-gold-dark/60 hover:shadow-[0_16px_36px_rgba(26,26,26,0.07)] focus-visible:border-gold-dark sm:p-7">
      <div className="flex items-start justify-between">
        <span className="grid size-12 place-items-center rounded-md border border-gold/30 bg-milk text-gold-dark"><Icon className="size-6" aria-hidden="true" /></span>
        <span className="font-mono text-xs font-semibold tracking-wider text-muted-foreground">{service.number}</span>
      </div>
      <h3 className="mt-7 text-xl font-semibold leading-snug tracking-[-0.035em] group-hover:text-gold-dark">{service.title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{service.summary}</p>
      <span className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm font-semibold">
        Explore service
        <ArrowUpRight className="size-5 text-gold-dark transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

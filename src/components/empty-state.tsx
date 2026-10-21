import { ArrowRight, Inbox } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export function EmptyState({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: { label: string; href: string } }) {
  return (
    <div className="border-y border-foreground/12 py-12 sm:py-16">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-2"><span className="grid size-14 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold-dark"><Inbox className="size-5" aria-hidden="true" /></span></div>
        <div className="lg:col-span-7">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">{title}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">{description}</p>
        </div>
        {action ? <div className="lg:col-span-3 lg:flex lg:justify-end"><Link href={action.href} className={buttonVariants({ variant: "outline", size: "lg" })}>{action.label}<ArrowRight aria-hidden="true" /></Link></div> : null}
      </div>
    </div>
  );
}

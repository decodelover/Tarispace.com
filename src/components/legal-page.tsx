import { AlertTriangle } from "lucide-react";
import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { PageHero } from "@/components/page-hero";

type LegalSection = { title: string; body: string[] };

export function LegalPage({ title, description, sections }: { title: string; description: string; sections: LegalSection[] }) {
  return <><PageHero eyebrow="Legal draft" title={title} description={description} image="/images/hero-company.png" variant="compact" imagePosition="object-[60%_center] lg:object-center" breadcrumbs={[{ label: "Home", href: "/" }, { label: title }]} /><section className="bg-white py-16 sm:py-20 lg:py-24"><Container><div className="mx-auto max-w-4xl"><MotionReveal><div className="flex gap-3 rounded-md border border-gold/40 bg-gold/10 p-4 text-sm leading-6"><AlertTriangle className="mt-0.5 size-4 shrink-0 text-gold-dark" aria-hidden="true" /><p><strong>Draft — legal review required.</strong> Do not treat this page as an approved policy or publish it as final legal content.</p></div></MotionReveal><div className="mt-12">{sections.map((section, index) => <MotionReveal key={section.title} delay={Math.min(index * 0.03, 0.15)}><section className="grid gap-4 border-t border-foreground/12 py-7 sm:grid-cols-[3rem_1fr]"><span className="font-mono text-xs font-semibold text-gold-dark">0{index + 1}</span><div><h2 className="text-xl font-semibold tracking-[-0.03em]">{section.title}</h2><div className="mt-3 space-y-3 text-sm leading-7 text-muted-foreground">{section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></div></section></MotionReveal>)}</div></div></Container></section></>;
}

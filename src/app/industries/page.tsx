import type { Metadata } from "next";
import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { industryFocus } from "@/lib/content";

export const metadata: Metadata = { title: "Industries", description: "Explore potential industry focus areas that Tarispace's technical capabilities can support." };

export default function IndustriesPage() {
  return (
    <>
      <PageHero eyebrow="Industry focus" title="Technology must respect the environment where it operates." description="Our capabilities can support organizations across several sectors. These are intended focus areas, not claims of completed engagements or specialist regulatory credentials." image="/images/hero-technology.png" variant="compact" imagePosition="object-[73%_center] lg:object-center" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]} />
      <section className="bg-white py-20 sm:py-24 lg:py-28"><Container><div className="grid gap-12 lg:grid-cols-12 lg:gap-16"><MotionReveal className="lg:col-span-5"><SectionHeading eyebrow="Operating context" title="The same technology choice does not fit every sector." description="Users, responsibilities, risks, access conditions, and operational realities differ. Our intended approach is to understand those conditions before defining a solution." /></MotionReveal><MotionReveal delay={0.06} className="lg:col-span-7"><blockquote className="border-l-2 border-gold pl-6 text-2xl font-semibold leading-snug tracking-[-0.035em] sm:text-3xl">Sector knowledge should sharpen discovery—not become a substitute for listening, evidence, or due diligence.</blockquote></MotionReveal></div></Container></section>
      <section className="border-y border-foreground/8 bg-milk py-20 sm:py-24"><Container><MotionReveal><p className="eyebrow">Potential focus areas</p></MotionReveal><div className="mt-8 border-t border-foreground/12">{industryFocus.map((industry, index) => { const Icon = industry.icon; return <MotionReveal key={industry.title} delay={index * 0.03}><article className="group grid gap-5 border-b border-foreground/12 py-7 sm:grid-cols-[3rem_3rem_1fr] sm:items-start lg:grid-cols-[4rem_4rem_1fr_1fr]"><span className="font-mono text-xs font-semibold text-gold-dark">{industry.number}</span><Icon className="size-5 text-foreground/40 transition-colors group-hover:text-gold-dark" aria-hidden="true" /><h2 className="text-xl font-semibold tracking-[-0.03em] transition-colors group-hover:text-gold-dark">{industry.title}</h2><p className="text-sm leading-6 text-muted-foreground sm:col-start-3 lg:col-start-auto">{industry.description}</p></article></MotionReveal>; })}</div></Container></section>
      <PageCta title="Bring us the context, not just the category." description="A useful first conversation covers the people, process, constraints, and outcome behind the technology need." />
    </>
  );
}

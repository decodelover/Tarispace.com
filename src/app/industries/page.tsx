import type { Metadata } from "next";
import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { industryFocus } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Industries",
  description: "Explore the industries and operating environments Tarispace digital capabilities can support.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero eyebrow="Industry focus" title="Industry-focused digital solutions." description="We bring software engineering, product design and automation to different sectors, with attention to their users and operating requirements." image="/images/hero-technology.png" variant="compact" imagePosition="object-[73%_center] lg:object-center" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]} />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <MotionReveal className="lg:col-span-5"><SectionHeading eyebrow="Operating context" title="Every industry has different requirements." description="We consider the users, existing systems, operational processes and relevant constraints before recommending a technical approach." /></MotionReveal>
            <MotionReveal delay={0.06} className="lg:col-span-7"><blockquote className="border-l-2 border-gold pl-6 text-2xl font-semibold leading-snug tracking-[-0.035em] sm:text-3xl">Understanding how people and organisations work is the starting point for a useful digital system.</blockquote></MotionReveal>
          </div>
        </Container>
      </section>

      <section className="border-y border-foreground/8 bg-milk py-20 sm:py-24">
        <Container>
          <MotionReveal><SectionHeading eyebrow="Industry areas" title="Sectors we can support." /></MotionReveal>
          <div className="mt-10 border-t border-foreground/12">
            {industryFocus.map((industry, index) => { const Icon = industry.icon; return <MotionReveal key={industry.title} delay={index * 0.03}><article id={`sector-${industry.number}`} className="group scroll-mt-28 grid gap-5 border-b border-foreground/12 py-7 sm:grid-cols-[3rem_3rem_1fr] sm:items-start lg:grid-cols-[4rem_4rem_1fr_1fr]"><span className="font-mono text-xs font-semibold text-gold-dark">{industry.number}</span><Icon className="size-5 text-foreground/40 transition-colors group-hover:text-gold-dark" aria-hidden="true" /><h2 className="text-xl font-semibold tracking-[-0.03em] transition-colors group-hover:text-gold-dark">{industry.title}</h2><p className="text-sm leading-7 text-muted-foreground sm:col-start-3 lg:col-start-auto">{industry.description}</p></article></MotionReveal>; })}
          </div>
        </Container>
      </section>
      <PageCta title="Technology for your organisation." description="Tell us about your sector, the problem and the result you want to achieve." />
    </>
  );
}

import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/metadata";
import { Compass, Eye, Gem, Lightbulb, Scale, ShieldCheck, UsersRound } from "lucide-react";
import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = createPageMetadata({ title: "About Us", description: "Learn about Tarispace Digital Solutions Ltd, a Nigerian information technology and digital solutions company.", path: "/about" });

const values = [
  { title: "Business purpose", text: "We choose technology based on the result the business needs, not the latest trend.", icon: Compass },
  { title: "Quality and accountability", text: "We value careful engineering, sound design, testing and clear ownership of decisions.", icon: Gem },
  { title: "Integrity", text: "We communicate honestly about scope, progress, limitations and responsibilities.", icon: ShieldCheck },
  { title: "Responsible innovation", text: "We consider privacy, security and the people affected when introducing new technology.", icon: Scale },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Tarispace" title="About Tarispace." description="We are a Nigerian technology company focused on software development, product design and digital solutions for organisations." image="/images/hero-company.png" imagePosition="object-[62%_center] lg:object-center" breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <MotionReveal className="lg:col-span-5"><SectionHeading eyebrow="Company introduction" title="Our company and what we stand for." /></MotionReveal>
            <MotionReveal delay={0.06} className="lg:col-span-7">
              <div className="space-y-5 text-base leading-8 text-muted-foreground">
                <p>Tarispace Digital Solutions Ltd was incorporated in Nigeria on October 15, 2025 as a Private Company Limited by Shares.</p>
                <p>Tarispace brings together custom software, web and mobile development, UI/UX design, AI integrations and enterprise digital systems. Our focus is on practical technology that supports how organisations operate and serve their customers.</p>
                <p>We work with clients to understand their priorities, define a clear scope, develop and test the solution, and plan for its operation after launch.</p>
              </div>
              <dl className="mt-10 grid gap-6 border-t border-foreground/12 pt-7 sm:grid-cols-2">
                <div><dt className="eyebrow">Legal identity</dt><dd className="mt-2 text-sm font-semibold">Tarispace Digital Solutions Ltd</dd></div>
                <div><dt className="eyebrow">Company type</dt><dd className="mt-2 text-sm font-semibold">Private Company Limited by Shares</dd></div>
                <div><dt className="eyebrow">Incorporated</dt><dd className="mt-2 text-sm font-semibold">October 15, 2025 · Nigeria</dd></div>
                <div><dt className="eyebrow">Industry</dt><dd className="mt-2 text-sm font-semibold">Information Technology and Digital Solutions</dd></div>
              </dl>
            </MotionReveal>
          </div>
        </Container>
      </section>

      <section className="border-y border-foreground/8 bg-milk py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <MotionReveal><article className="h-full border-t-2 border-gold bg-white p-7 sm:p-9"><Compass className="size-6 text-gold-dark" aria-hidden="true" /><p className="eyebrow mt-8">Our mission</p><h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em]">Make technology a practical advantage.</h2><p className="mt-5 text-sm leading-7 text-muted-foreground">To design and develop dependable software that helps organisations improve operations, reach customers and build for the future.</p></article></MotionReveal>
            <MotionReveal delay={0.06}><article className="h-full border-t-2 border-foreground bg-white p-7 sm:p-9"><Eye className="size-6 text-gold-dark" aria-hidden="true" /><p className="eyebrow mt-8">Our vision</p><h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em]">Become a trusted African technology company.</h2><p className="mt-5 text-sm leading-7 text-muted-foreground">To earn trust through strong engineering, reliable delivery and digital products that address meaningful needs.</p></article></MotionReveal>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <MotionReveal><SectionHeading eyebrow="Core values" title="The principles behind our work." description="These standards guide how we approach projects and work with our clients." /></MotionReveal>
          <div className="mt-12 grid border-t border-foreground/12 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => { const Icon = value.icon; return <MotionReveal key={value.title} delay={index * 0.04}><article className="h-full border-b border-foreground/12 px-0 py-7 sm:px-5 lg:border-r"><Icon className="size-5 text-gold-dark" aria-hidden="true" /><h3 className="mt-7 text-lg font-semibold tracking-[-0.025em]">{value.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{value.text}</p></article></MotionReveal>; })}
          </div>
        </Container>
      </section>

      <section className="bg-milk py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <MotionReveal className="lg:col-span-5"><SectionHeading eyebrow="What we do" title="One connected approach to design and engineering." description="We bring business analysis, product design and software development together so the technical solution supports the business." /></MotionReveal>
            <div className="lg:col-span-7">
              <MotionReveal><article className="border-t border-foreground/12 py-7"><Lightbulb className="size-5 text-gold-dark" aria-hidden="true" /><h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em]">Our approach to innovation</h3><p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">We evaluate new tools against specific use cases. Where AI is involved, we consider data quality, oversight and the limits of automation before deciding how it should be used.</p></article></MotionReveal>
              <MotionReveal delay={0.06}><article className="border-y border-foreground/12 py-7"><UsersRound className="size-5 text-gold-dark" aria-hidden="true" /><h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em]">Working with teams</h3><p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">We involve the people who understand the work, agree on the important requirements and discuss trade-offs before they become expensive changes.</p></article></MotionReveal>
            </div>
          </div>
        </Container>
      </section>
      <PageCta />
    </>
  );
}

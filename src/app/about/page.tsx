import type { Metadata } from "next";
import { Compass, Eye, Gem, Lightbulb, Scale, ShieldCheck, UsersRound } from "lucide-react";
import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = { title: "About Us", description: "Learn about Tarispace Digital Solutions Ltd, our mission, vision, values, and approach to responsible technology innovation." };

const values = [
  { title: "Purpose before technology", text: "We begin with the real need and choose technology only when it serves a clear outcome.", icon: Compass },
  { title: "Quality with discipline", text: "We value thoughtful decisions, maintainable foundations, and care in the details.", icon: Gem },
  { title: "Integrity in practice", text: "We communicate honestly, protect trust, and avoid claims that evidence cannot support.", icon: ShieldCheck },
  { title: "Responsible progress", text: "We pursue useful innovation with attention to people, context, risk, and long-term operation.", icon: Scale },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Tarispace" title="Technology shaped by purpose, context, and care." description="Tarispace Digital Solutions Ltd is a Nigerian technology and digital solutions company focused on creating useful software, platforms, and digital capabilities for modern organizations." image="/images/hero-company.png" imagePosition="object-[62%_center] lg:object-center" breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <MotionReveal className="lg:col-span-5"><SectionHeading eyebrow="Company introduction" title="A Nigerian company building for real operating needs." /></MotionReveal>
            <MotionReveal delay={0.06} className="lg:col-span-7">
              <div className="space-y-5 text-base leading-8 text-muted-foreground">
                <p>Tarispace Digital Solutions Ltd was incorporated in Nigeria on October 15, 2026. The company is being established to design and develop thoughtful digital solutions for businesses and organizations.</p>
                <p>At this early stage, our focus is on building the foundations for responsible delivery: understanding problems clearly, defining services honestly, and creating technology that can remain useful as needs evolve.</p>
                <p>Our corporate profile will continue to develop as verified company information, approved work, and official leadership details become available.</p>
              </div>
              <dl className="mt-10 grid gap-6 border-t border-foreground/12 pt-7 sm:grid-cols-2">
                <div><dt className="eyebrow">Legal identity</dt><dd className="mt-2 text-sm font-semibold">Tarispace Digital Solutions Ltd</dd></div>
                <div><dt className="eyebrow">Incorporated</dt><dd className="mt-2 text-sm font-semibold">October 15, 2026 · Nigeria</dd></div>
              </dl>
            </MotionReveal>
          </div>
        </Container>
      </section>

      <section className="border-y border-foreground/8 bg-milk py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <MotionReveal><article className="h-full border-t-2 border-gold bg-white p-7 sm:p-9"><Compass className="size-6 text-gold-dark" aria-hidden="true" /><p className="eyebrow mt-8">Our mission</p><h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em]">Build thoughtful digital solutions around real needs.</h2><p className="mt-5 text-sm leading-7 text-muted-foreground">To design and develop useful, maintainable technology that helps organizations improve how they operate, serve, and grow responsibly.</p></article></MotionReveal>
            <MotionReveal delay={0.06}><article className="h-full border-t-2 border-foreground bg-white p-7 sm:p-9"><Eye className="size-6 text-gold-dark" aria-hidden="true" /><p className="eyebrow mt-8">Our vision</p><h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em]">A trusted African technology company with lasting relevance.</h2><p className="mt-5 text-sm leading-7 text-muted-foreground">To become a trusted technology company known for clear thinking, responsible innovation, and digital products that create meaningful value.</p></article></MotionReveal>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <MotionReveal><SectionHeading eyebrow="Core values" title="Principles for how we intend to work." description="These values define the standard Tarispace is setting as the company, its services, and its team develop." /></MotionReveal>
          <div className="mt-12 grid border-t border-foreground/12 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => { const Icon = value.icon; return <MotionReveal key={value.title} delay={index * 0.04}><article className="h-full border-b border-foreground/12 px-0 py-7 sm:px-5 lg:border-r"><Icon className="size-5 text-gold-dark" aria-hidden="true" /><h3 className="mt-7 text-lg font-semibold tracking-[-0.025em]">{value.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{value.text}</p></article></MotionReveal>; })}
          </div>
        </Container>
      </section>

      <section className="bg-milk py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <MotionReveal className="lg:col-span-5"><SectionHeading eyebrow="What we do" title="From product thinking to dependable delivery." description="Our proposed capabilities span custom software, web and mobile applications, AI and automation, experience design, and enterprise digital solutions. Final service descriptions remain subject to company approval." /></MotionReveal>
            <div className="lg:col-span-7">
              <MotionReveal><article className="border-t border-foreground/12 py-7"><Lightbulb className="size-5 text-gold-dark" aria-hidden="true" /><h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em]">Our approach to innovation</h3><p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">Innovation should improve something that matters. We intend to explore new technology through defined use cases, responsible experimentation, clear human oversight, and evidence-led iteration.</p></article></MotionReveal>
              <MotionReveal delay={0.06}><article className="border-y border-foreground/12 py-7"><UsersRound className="size-5 text-gold-dark" aria-hidden="true" /><h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em]">Leadership</h3><p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">Verified leadership profiles have not yet been approved for publication. This section is intentionally reserved and will be completed only with confirmed names, roles, biographies, and approved photography.</p><span className="mt-5 inline-flex rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-muted-foreground">Information pending verification</span></article></MotionReveal>
            </div>
          </div>
        </Container>
      </section>
      <PageCta />
    </>
  );
}

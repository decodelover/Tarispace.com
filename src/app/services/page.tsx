import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { serviceDetails } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";
import { approach } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Services",
  description: "Explore Tarispace software development, web, mobile, AI, design, and enterprise digital services.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology services"
        title="Software engineering and digital services."
        description="We design and build custom software, web and mobile applications, digital experiences and business automation for organisations."
        image="/images/hero-technology.png"
        variant="centered"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <MotionReveal>
            <SectionHeading
              eyebrow="Service portfolio"
              title="Six services, one engineering approach."
              description="Choose a specific service or combine capabilities for a complete product or business system."
            />
          </MotionReveal>
          <div className="mt-14 grid border-t border-foreground/12 lg:grid-cols-2">
            {serviceDetails.map((service, index) => {
              const Icon = service.icon;
              return (
                <MotionReveal key={service.slug} delay={(index % 2) * 0.04}>
                  <Link
                    href={`/services/${service.slug}`}
                    className={`group grid h-full min-h-80 content-between border-b border-foreground/12 py-8 transition-[background-color,border-color] hover:border-gold-dark hover:bg-milk/70 sm:px-7 ${index % 2 ? "lg:border-l" : ""}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-gold-dark">{service.number}</span>
                      <Icon className="size-5 text-foreground/35 transition-colors group-hover:text-gold-dark" aria-hidden="true" />
                    </div>
                    <div className="mt-14">
                      <h2 className="text-2xl font-semibold tracking-[-0.04em] transition-colors group-hover:text-gold-dark">{service.title}</h2>
                      <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">{service.summary}</p>
                      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                        {service.capabilities.slice(0, 3).map((capability) => <span key={capability} className="inline-flex items-center gap-2 text-xs font-semibold text-foreground/65"><Check className="size-3 text-gold-dark" aria-hidden="true" />{capability}</span>)}
                      </div>
                      <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">View service <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
                    </div>
                  </Link>
                </MotionReveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-y border-foreground/8 bg-milk py-20 sm:py-24 lg:py-28">
        <Container>
          <MotionReveal><SectionHeading eyebrow="Delivery process" title="How we take projects from idea to release." description="We establish requirements, agree on priorities, build in stages and plan for operation. The details are specific to each project." /></MotionReveal>
          <div className="mt-12 border-t border-foreground/12">
            {approach.map(([number, title, description], index) => (
              <MotionReveal key={title} delay={index * 0.03}>
                <article className="grid gap-3 border-b border-foreground/12 py-6 sm:grid-cols-12 sm:items-center sm:gap-6">
                  <span className="font-mono text-xs font-semibold text-gold-dark sm:col-span-1">{number}</span>
                  <h3 className="text-xl font-semibold tracking-[-0.03em] sm:col-span-3">{title}</h3>
                  <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:col-span-8">{description}</p>
                </article>
              </MotionReveal>
            ))}
          </div>
        </Container>
      </section>
      <PageCta title="Have a project in mind?" description="Tell us what you need to build or improve, and we can discuss the most useful next step." />
    </>
  );
}

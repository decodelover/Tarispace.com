import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SolutionExplorer } from "@/components/solution-explorer";
import { Suspense } from "react";
import { industryFocus, serviceDetails } from "@/lib/content";
import { PublishedHighlights } from "@/components/published-highlights";
import { Container } from "@/components/container";
import { FullScreenHero } from "@/components/full-screen-hero";
import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { buttonVariants } from "@/components/ui/button";
import { approach, principles } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <>
      <FullScreenHero
        image="/images/hero-home.png"
        eyebrow="Tarispace Digital Solutions Ltd"
        title={
          <>
            <span className="block">Software that</span>{" "}
            <span className="block">makes business</span>{" "}
            <span className="block text-gold-dark">work better.</span>
          </>
        }
        description="Tarispace is a Nigerian technology company designing web and mobile applications, business software and AI-powered workflows for organisations."
      >
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link href="/contact" className={buttonVariants({ variant: "default", size: "xl" })}>
            Start a Project
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link
            href="/services"
            className={cn(
              buttonVariants({ variant: "outline", size: "xl" }),
              "border-foreground/25",
            )}
          >
            Explore Our Services
          </Link>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-foreground/15 pt-5 text-xs font-semibold tracking-[0.02em] text-muted-foreground">
          <span>Software engineering</span>
          <span className="size-1 rounded-full bg-gold" aria-hidden="true" />
          <span>Digital platforms</span>
          <span className="size-1 rounded-full bg-gold" aria-hidden="true" />
          <span>AI &amp; automation</span>
        </div>
        <Link href="#expertise" className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-gold-dark transition-colors hover:text-foreground">
          <ArrowDown className="size-4" aria-hidden="true" /> Discover our capabilities
        </Link>
      </FullScreenHero>

      <section id="expertise" className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <MotionReveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <SectionHeading
                  eyebrow="Our expertise"
                  title="What we build."
                  description="From the first product idea to a working system, we combine software engineering, design and automation around your organisation’s goals."
                />
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Link href="/services" className={buttonVariants({ variant: "link" })}>
                  View all services
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </MotionReveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {serviceDetails.map((service, index) => (
              <MotionReveal key={service.title} delay={(index % 2) * 0.05}>
                <ServiceCard service={service} />
              </MotionReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-foreground/8 bg-milk py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <MotionReveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="Why Tarispace"
                title="Engineering with a business purpose."
                description="Before writing code, we need to know what the software must do, who will use it and how it fits into the business."
              />
              <p className="mt-8 max-w-md border-l-2 border-gold pl-5 text-sm font-medium leading-6 text-foreground/75">
                The result should be a system your team can use, maintain and build on.
              </p>
              <Link href="/about" className={cn(buttonVariants({ variant: "link" }), "mt-7")}>Get to know Tarispace <ArrowRight aria-hidden="true" /></Link>
            </MotionReveal>
            <div className="grid gap-x-8 sm:grid-cols-2 lg:col-span-7">
              {principles.map((principle, index) => (
                <MotionReveal key={principle.title} delay={(index % 2) * 0.05}>
                  <article className="border-t border-foreground/12 py-6 sm:min-h-48">
                    <span className="font-mono text-[0.65rem] font-semibold tracking-[0.12em] text-gold-dark">
                      0{index + 1}
                    </span>
                    <h3 className="mt-7 text-lg font-semibold tracking-[-0.025em]">{principle.title}</h3>
                    <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">{principle.text}</p>
                  </article>
                </MotionReveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-24 lg:py-28">
        <Container>
          <MotionReveal>
            <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading eyebrow="Digital solutions" title="Find the right system for your business." description="Explore four ways software can improve customer service, internal operations and the flow of information." />
              <Link href="/solutions" className={buttonVariants({ variant:"link" })}>Explore all solutions <ArrowRight aria-hidden="true"/></Link>
            </div>
          </MotionReveal>
          <SolutionExplorer />
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <MotionReveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <SectionHeading
                  eyebrow="Focus areas"
                  title="Different industries. Different priorities."
                  description="We adapt the technology to the people, processes and responsibilities of each sector."
                />
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Link href="/industries" className={buttonVariants({ variant: "link" })}>
                  Explore focus areas
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </MotionReveal>
          <div className="mt-12 grid border-t border-foreground/12 sm:grid-cols-2">
            {industryFocus.map((industry, index) => (
              <MotionReveal key={industry.title} delay={(index % 2) * 0.05}>
                <Link
                  href={`/industries#sector-${industry.number}`}
                  className={cn(
                    "group flex min-h-32 items-center justify-between gap-6 border-b border-foreground/12 py-6 transition-[background-color,border-color,color] duration-200 hover:border-gold/60 hover:bg-milk hover:text-gold-dark sm:px-5",
                    index % 2 === 1 && "sm:border-l",
                  )}
                >
                  <div className="flex items-center gap-5">
                    <span className="font-mono text-[0.65rem] font-semibold text-gold-dark">0{index + 1}</span>
                    <h3 className="text-base font-semibold tracking-[-0.02em]">{industry.title}</h3>
                  </div>
                  <ArrowRight className="size-4 text-foreground/35 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </MotionReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-foreground/8 bg-milk py-20 sm:py-24 lg:py-28">
        <Container>
          <MotionReveal>
            <SectionHeading
              eyebrow="Our approach"
              title="From discovery to delivery."
              description="We make the scope, priorities and progress visible at every stage of the engagement."
            />
          </MotionReveal>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {approach.map(([number, title, description], index) => (
              <li key={title}>
                <MotionReveal delay={index * 0.055} className="h-full">
                  <article className="flex h-full flex-col border-t-2 border-gold/75 bg-white p-6 sm:min-h-56">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold tracking-widest text-gold-dark">STEP {number}</span>
                      {index < approach.length - 1 && <ArrowRight className="size-4 text-gold-dark" aria-hidden="true" />}
                    </div>
                    <h3 className="mt-7 text-xl font-semibold tracking-[-0.035em]">{title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
                  </article>
                </MotionReveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <Suspense fallback={null}><PublishedHighlights /></Suspense>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <MotionReveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow="Insights"
                  title="Ideas for better technology decisions."
                  description="Practical perspectives on building, improving and operating digital systems."
                />
              </div>
              <div className="lg:col-span-5">
                <Link href="/case-studies" className="group mb-4 flex min-h-20 items-center justify-between gap-5 rounded-lg border border-foreground/10 p-5 hover:border-gold-dark"><span><span className="eyebrow block">Project work</span><span className="mt-2 block text-lg font-semibold">How we deliver</span></span><ArrowUpRight className="size-5 text-gold-dark" aria-hidden="true" /></Link>
                <div className="rounded-lg bg-milk p-6 sm:p-8">
                  <p className="text-[0.68rem] font-semibold tracking-[0.1em] text-gold-dark uppercase">From the Tarispace desk</p>
                  <p className="mt-4 text-lg font-semibold tracking-[-0.02em]">Make the next technology decision with clarity.</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">Explore how to define project scope, choose useful automation and plan for the life of a product.</p>
                  <Link href="/insights" className={cn(buttonVariants({ variant: "link" }), "mt-6")}>
                    Visit Insights
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </MotionReveal>
        </Container>
      </section>

      <section className="border-t border-foreground/10 bg-milk py-6 sm:py-8">
        <Container>
          <MotionReveal>
            <div className="rounded-xl border border-foreground/10 bg-white px-6 py-12 shadow-[0_18px_55px_rgba(62,55,33,0.06)] sm:px-10 sm:py-14 lg:px-14">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <p className="eyebrow">Start a conversation</p>
                  <h2 className="text-balance mt-4 max-w-3xl text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.05em]">
                    Let&apos;s build what&apos;s next.
                  </h2>
                  <p className="mt-5 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
                    Tell us about your project, the challenge you want to solve and the outcome you have in mind.
                  </p>
                </div>
                <div className="lg:col-span-4 lg:flex lg:justify-end">
                  <Link href="/contact" className={buttonVariants({ size: "xl" })}>
                    Contact Tarispace
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </MotionReveal>
        </Container>
      </section>
    </>
  );
}

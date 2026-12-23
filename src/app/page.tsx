import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { serviceDetails } from "@/lib/content";
import { PublishedHighlights } from "@/components/published-highlights";
import { Container } from "@/components/container";
import { FullScreenHero } from "@/components/full-screen-hero";
import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { buttonVariants } from "@/components/ui/button";
import { approach, industries, principles } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <>
      <FullScreenHero
        image="/images/hero-home.png"
        eyebrow="Tarispace Digital Solutions Ltd"
        title={
          <>
            <span className="sm:block">Technology Built for</span>{" "}
            <span className="sm:block text-gold">Real-World Impact.</span>
          </>
        }
        description="We build software, digital platforms and automation that help organizations solve real problems and move forward."
      >
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link href="/services" className={buttonVariants({ variant: "accent", size: "xl" })}>
            Explore Our Services
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "xl" }),
              "border-white/45 text-white hover:border-white hover:bg-white hover:text-foreground",
            )}
          >
            Start a Project
          </Link>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/20 pt-5 text-[0.7rem] font-semibold tracking-[0.02em] text-white/70">
          <span>Software engineering</span>
          <span className="size-1 rounded-full bg-gold" aria-hidden="true" />
          <span>Digital platforms</span>
          <span className="size-1 rounded-full bg-gold" aria-hidden="true" />
          <span>AI &amp; automation</span>
        </div>
        <Link href="#expertise" className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-gold">
          <ArrowDown className="size-4" aria-hidden="true" /> Discover our capabilities
        </Link>
      </FullScreenHero>

      <section id="expertise" className="bg-milk py-20 sm:py-24 lg:py-28">
        <Container>
          <MotionReveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <SectionHeading
                  eyebrow="Our expertise"
                  title="Technology capabilities shaped around business needs."
                  description="Service areas span product planning, experience design, software development, enterprise systems, and automation."
                />
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Link href="/services" className={buttonVariants({ variant: "link" })}>
                  View all capabilities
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

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <MotionReveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="Why Tarispace"
                title="Clear decisions from strategy through delivery."
                description="Good technology begins with a clear understanding of the problem and the people affected by it."
              />
              <p className="mt-8 max-w-md border-l-2 border-gold pl-5 text-sm font-medium leading-6 text-foreground/75">
                We connect business strategy with engineering discipline from the first conversation.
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

      <section className="border-y border-foreground/8 bg-milk py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <MotionReveal className="lg:col-span-6">
              <SectionHeading
                eyebrow="Our solutions"
                title="Digital products designed to remain useful as needs evolve."
                description="Tarispace designs customer portals, workflow systems, automation tools, and connected digital platforms around specific operating needs."
              />
              <Link href="/solutions" className={cn(buttonVariants({ variant: "link" }), "mt-8")}>
                Explore the solutions space
                <ArrowRight aria-hidden="true" />
              </Link>
            </MotionReveal>
            <MotionReveal delay={0.08} className="lg:col-span-6">
              <div className="group overflow-hidden rounded-lg border border-foreground/10 bg-white">
                <div className="relative aspect-[16/9] overflow-hidden bg-milk">
                  <Image src="/images/hero-technology.png" alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.025]" />
                </div>
                <div className="grid gap-3 p-6 sm:p-7">
                  <p className="eyebrow">Built around real needs</p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {[["Customer portals", "customer-portals"], ["Internal operations", "operations"], ["AI & automation", "automation"], ["Integrated platforms", "platforms"]].map(([item, anchor]) => (
                      <Link key={item} href={`/solutions#${anchor}`} className="flex min-h-12 items-center justify-between gap-2 border-b border-foreground/10 py-2 text-sm font-semibold transition-colors hover:text-gold-dark">
                        {item}<ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-gold-dark" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </MotionReveal>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <MotionReveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <SectionHeading
                  eyebrow="Focus areas"
                  title="Technology that respects the operating context."
                  description="Each industry has different users, responsibilities, access conditions, and operating constraints."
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
            {industries.map((industry, index) => (
              <MotionReveal key={industry.name} delay={(index % 2) * 0.05}>
                <Link
                  href="/industries"
                  className={cn(
                    "group flex min-h-32 items-center justify-between gap-6 border-b border-foreground/12 py-6 transition-[background-color,border-color,color] duration-200 hover:border-gold/60 hover:bg-milk hover:text-gold-dark sm:px-5",
                    index % 2 === 1 && "sm:border-l",
                  )}
                >
                  <div className="flex items-center gap-5">
                    <span className="font-mono text-[0.65rem] font-semibold text-gold-dark">0{index + 1}</span>
                    <h3 className="text-base font-semibold tracking-[-0.02em]">{industry.name}</h3>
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
              title="A deliberate path from question to launch."
              description="A transparent working rhythm keeps decisions grounded, progress visible, and the final product connected to its purpose."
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
                  title="Useful thinking, published with care."
                  description="Read Tarispace perspectives on product planning, software delivery, automation, and digital operations."
                />
              </div>
              <div className="lg:col-span-5">
                <Link href="/case-studies" className="group mb-4 flex min-h-20 items-center justify-between gap-5 rounded-lg border border-foreground/10 p-5 hover:border-gold-dark"><span><span className="eyebrow block">Project work</span><span className="mt-2 block text-lg font-semibold">How we deliver</span></span><ArrowUpRight className="size-5 text-gold-dark" aria-hidden="true" /></Link>
                <div className="rounded-lg bg-milk p-6 sm:p-8">
                  <p className="text-[0.68rem] font-semibold tracking-[0.1em] text-gold-dark uppercase">From the Tarispace desk</p>
                  <p className="mt-4 text-lg font-semibold tracking-[-0.02em]">Practical thinking for better digital decisions.</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">Explore concise perspectives on scoping, automation, delivery, and operating software well.</p>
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
                    Bring the business need. We&apos;ll help shape a practical technology path forward.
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

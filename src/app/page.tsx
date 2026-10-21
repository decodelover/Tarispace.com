import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/container";
import { FullScreenHero } from "@/components/full-screen-hero";
import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { buttonVariants } from "@/components/ui/button";
import { approach, industries, principles, services } from "@/lib/site";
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
            <span className="sm:block">Real-World Impact.</span>
          </>
        }
        description="Tarispace creates intelligent software, digital platforms, and scalable technology solutions for modern businesses."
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
            Contact Us
          </Link>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/20 pt-5 text-[0.7rem] font-semibold tracking-[0.02em] text-white/70">
          <span>Software engineering</span>
          <span className="size-1 rounded-full bg-gold" aria-hidden="true" />
          <span>Digital platforms</span>
          <span className="size-1 rounded-full bg-gold" aria-hidden="true" />
          <span>AI &amp; automation</span>
        </div>
      </FullScreenHero>

      <section id="expertise" className="bg-milk py-20 sm:py-24 lg:py-28">
        <Container>
          <MotionReveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <SectionHeading
                  eyebrow="Our expertise"
                  title="Technology capabilities shaped around business needs."
                  description="A proposed, editable capability set spanning product thinking, experience design, and dependable software delivery. Final offerings remain subject to company approval."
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
          <div className="mt-12 grid gap-x-10 lg:grid-cols-2">
            {services.map((service, index) => (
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
                description="Good technology starts with understanding the problem and earns trust through disciplined execution."
              />
              <p className="mt-8 max-w-md border-l-2 border-gold pl-5 text-sm font-medium leading-6 text-foreground/75">
                No inflated claims. No technology for its own sake.
              </p>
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
                description="Tarispace is developing a focused portfolio of digital platforms and software products. A solution will appear here only when it is real, verified, and ready to be introduced."
              />
              <Link href="/solutions" className={cn(buttonVariants({ variant: "link" }), "mt-8")}>
                Explore the solutions space
                <ArrowRight aria-hidden="true" />
              </Link>
            </MotionReveal>
            <MotionReveal delay={0.08} className="lg:col-span-6">
              <div className="rounded-xl border border-foreground/10 bg-white p-6 shadow-[0_18px_55px_rgba(62,55,33,0.07)] sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-foreground/10 pb-5">
                  <div>
                    <p className="text-[0.68rem] font-semibold tracking-[0.1em] text-gold-dark uppercase">Product principles</p>
                    <p className="mt-1.5 text-sm font-semibold">The standard for future Tarispace solutions</p>
                  </div>
                  <span className="rounded-full bg-milk px-3 py-1 text-[0.65rem] font-semibold text-muted-foreground">In development</span>
                </div>
                <div className="divide-y divide-foreground/10">
                  {[
                    ["01", "Useful by design", "Built around a defined operational or customer need."],
                    ["02", "Ready to evolve", "Structured for responsible iteration as requirements change."],
                    ["03", "Fit to operate", "Designed with maintainability, clarity, and support in mind."],
                  ].map(([number, title, description]) => (
                    <div key={number} className="grid gap-3 py-5 sm:grid-cols-[2.5rem_1fr] sm:gap-4">
                      <span className="font-mono text-[0.65rem] font-semibold text-gold-dark">{number}</span>
                      <div>
                        <h3 className="text-sm font-semibold">{title}</h3>
                        <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{description}</p>
                      </div>
                    </div>
                  ))}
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
                  description="These are intended areas of focus, not claims of completed client work. Each sector brings different users, responsibilities, and constraints."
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
          <div className="mt-12 border-t border-foreground/12">
            {approach.map(([number, title, description], index) => (
              <MotionReveal key={title} delay={index * 0.035}>
                <article className="grid gap-3 border-b border-foreground/12 py-6 sm:grid-cols-12 sm:items-center sm:gap-6">
                  <span className="font-mono text-[0.65rem] font-semibold text-gold-dark sm:col-span-1">{number}</span>
                  <h3 className="text-xl font-semibold tracking-[-0.035em] sm:col-span-3 sm:text-2xl">{title}</h3>
                  <p className="max-w-2xl text-sm leading-6 text-muted-foreground sm:col-span-7">{description}</p>
                  <span className="hidden justify-self-end text-xs font-semibold text-foreground/30 sm:col-span-1 sm:block">/ 05</span>
                </article>
              </MotionReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <MotionReveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow="Insights"
                  title="Useful thinking, published with care."
                  description="The Tarispace editorial space is being prepared for approved perspectives, practical guides, and company news."
                />
              </div>
              <div className="lg:col-span-5">
                <div className="rounded-lg bg-milk p-6 sm:p-8">
                  <p className="text-[0.68rem] font-semibold tracking-[0.1em] text-gold-dark uppercase">Publication status</p>
                  <p className="mt-4 text-lg font-semibold tracking-[-0.02em]">Editorial desk in preparation.</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">No placeholder articles or fabricated company news.</p>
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

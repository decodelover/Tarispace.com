import type { Metadata } from "next";
import { ChevronDown, MessageSquareText, Route, ShieldCheck } from "lucide-react";
import { Suspense } from "react";
import { ApprovedContactDetails } from "@/components/approved-contact";
import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({ title: "Contact", description: "Send a business, project, or partnership inquiry to Tarispace Digital Solutions Ltd.", path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Start a conversation" title="Let’s build something that works." description="Have a project in mind? Let’s talk about the problem, the opportunity and what success looks like." image="/images/hero-company.png" variant="compact" imagePosition="object-[62%_center] lg:object-center" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <section className="bg-white py-20 sm:py-24 lg:py-28"><Container><div className="grid gap-14 lg:grid-cols-12 lg:gap-16"><MotionReveal className="lg:col-span-5"><SectionHeading eyebrow="Business inquiries" title="Start a conversation with Tarispace." description="A helpful starting point is the business problem, who it affects, what happens today, and the outcome you want to reach." /><div className="mt-10 space-y-6 border-t border-foreground/12 pt-7"><Suspense fallback={<p className="text-sm text-muted-foreground">Loading contact details…</p>}><ApprovedContactDetails /></Suspense>{[
                { title: "Your inquiry", text: "Describe the problem, the people affected, the current process, and the result you need.", icon: MessageSquareText },
                { title: "First discussion", text: "The conversation covers goals, constraints, priorities, and the information needed to define the work.", icon: ShieldCheck },
                { title: "A practical next step", text: "We determine whether there is a clear fit and what should happen next before a larger commitment is made.", icon: Route },
              ].map((item) => { const Icon = item.icon; return <div key={item.title} className="flex gap-4"><Icon className="mt-1 size-4 shrink-0 text-gold-dark" aria-hidden="true" /><div><h2 className="text-sm font-semibold">{item.title}</h2><p className="mt-1 text-sm leading-6 text-muted-foreground">{item.text}</p></div></div>; })}</div></MotionReveal><MotionReveal delay={0.06} className="lg:col-span-7"><div id="inquiry" className="rounded-xl border border-foreground/10 bg-milk p-5 shadow-[0_16px_48px_rgba(26,26,26,0.06)] sm:p-8 lg:p-10"><ContactForm /></div></MotionReveal></div></Container></section>
      <section className="border-t border-foreground/10 bg-milk py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
            <SectionHeading eyebrow="Before we begin" title="A few helpful answers." description="Find out what to prepare for a first conversation with our team." />
            <div className="divide-y divide-foreground/10 border-y border-foreground/10">
              {[
                ["What should I include in my inquiry?", "Tell us the business problem, who will use the solution, what is in place today and the outcome you want. If you have a timeline or constraints, mention them."],
                ["Can I discuss an idea without a finished specification?", "Yes. The first discussion is an opportunity to clarify the problem, priorities and possible approach before defining a project scope."],
                ["How is the scope of a project determined?", "We consider the users, requirements, technical constraints and delivery priorities together. The next step depends on what the project needs."],
                ["Can Tarispace work on an existing application?", "Describe your existing system, its current challenges and the improvement you need. That context helps us assess the work and the best starting point."],
              ].map(([question, answer]) => (
                <details key={question} className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 text-base font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                    {question}<ChevronDown aria-hidden="true" className="size-5 shrink-0 text-gold-dark transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <p className="max-w-2xl pb-5 pr-8 text-sm leading-7 text-muted-foreground">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
